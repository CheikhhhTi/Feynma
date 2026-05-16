import { OPENROUTER_API_KEY, FREE_MODELS } from '../constants/config';

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

function buildPrompt(subject, transcript) {
  return `You are evaluating whether someone has successfully applied the Feynman Technique to explain a complex concept.

The Feynman Technique requires:
- Simple, everyday language (as if explaining to a 12-year-old)
- No unexplained technical jargon
- Accurate core concept captured
- Use of analogies or concrete examples
- Concise and clear explanation

Subject: "${subject.title}"
Field: ${subject.field}

Key concepts the explanation should cover:
${subject.keyPoints.map((p, i) => `${i + 1}. ${p}`).join('\n')}

Evaluation guide:
${subject.evaluationGuide}

The user's explanation:
"${transcript}"

Respond ONLY with a valid JSON object (no markdown, no code blocks, no extra text):
{
  "score": <integer 0-100>,
  "passed": <boolean, true if score >= 65>,
  "feedback": "<2-3 sentence overall assessment>",
  "simplicity": { "rating": "<good|needs_work|poor>", "comment": "<one sentence>" },
  "accuracy": { "rating": "<good|needs_work|poor>", "comment": "<one sentence>" },
  "clarity": { "rating": "<good|needs_work|poor>", "comment": "<one sentence>" },
  "tips": ["<tip 1>", "<tip 2>", "<tip 3>"],
  "missingConcepts": ["<missing concept if any>"]
}

Score >= 65 = Feynman Technique applied successfully. Penalize unexplained jargon. Reward simple analogies.`;
}

function extractJSON(raw) {
  const cleaned = raw
    .replace(/<think>[\s\S]*?<\/think>/g, '')
    .replace(/```(?:json)?\s*/gi, '')
    .replace(/```/g, '')
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (match) return JSON.parse(match[0]);
    throw new Error('Could not parse AI response. Please try again.');
  }
}

async function callModel(model, body, onStatus) {
  const shortName = model.split('/')[1]?.split(':')[0] ?? model;
  onStatus?.(`Trying ${shortName}...`);

  let response;
  try {
    response = await fetch(OPENROUTER_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'HTTP-Referer': 'https://feynma.app',
        'X-Title': 'Feynma',
      },
      body: JSON.stringify({ ...body, model }),
    });
  } catch (e) {
    throw new Error('Network error — check your internet connection.');
  }

  if (response.status === 429) {
    return { skip: true };
  }

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    let msg = `API error ${response.status}`;
    try { msg = JSON.parse(text)?.error?.message || msg; } catch {}

    // Bad model ID or upstream not available — try the next model
    if (response.status === 400 || response.status === 404 || response.status === 503) {
      return { skip: true };
    }

    // Auth error, quota, etc. — no point trying other models
    throw new Error(msg);
  }

  return { rateLimited: false, response };
}

export async function evaluateExplanation(subject, transcript, onStatus) {
  if (!transcript || transcript.trim().length < 10) {
    throw new Error('Explanation is too short to evaluate.');
  }

  const body = {
    max_tokens: 2048,
    messages: [{ role: 'user', content: buildPrompt(subject, transcript) }],
  };

  // First pass: try each model, skip only on 429, throw on any other error
  for (const model of FREE_MODELS) {
    const result = await callModel(model, body, onStatus);
    if (result.skip) continue;
    const data = await result.response.json();
    const raw = data.choices?.[0]?.message?.content || '';
    return extractJSON(raw);
  }

  // All models rate-limited — wait 30s and try one more time
  onStatus?.('All models busy — waiting 30s...');
  await new Promise((r) => setTimeout(r, 30000));

  for (const model of FREE_MODELS) {
    const result = await callModel(model, body, onStatus);
    if (result.skip) continue;
    const data = await result.response.json();
    const raw = data.choices?.[0]?.message?.content || '';
    return extractJSON(raw);
  }

  throw new Error('All AI models are rate-limited right now. Please wait a minute and try again.');
}
