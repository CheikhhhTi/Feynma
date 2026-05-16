const WHISPER_URL = 'https://api.openai.com/v1/audio/transcriptions';

export async function transcribeAudio(audioUri, openaiKey) {
  const formData = new FormData();
  formData.append('file', {
    uri: audioUri,
    type: 'audio/m4a',
    name: 'recording.m4a',
  });
  formData.append('model', 'whisper-1');
  formData.append('language', 'en');

  const response = await fetch(WHISPER_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${openaiKey}`,
    },
    body: formData,
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    if (response.status === 401) throw new Error('Invalid OpenAI API key. Please check Settings.');
    if (response.status === 429) throw new Error('OpenAI rate limit reached. Try again in a moment.');
    throw new Error(err?.error?.message || `Transcription error ${response.status}`);
  }

  const data = await response.json();
  return data.text || '';
}
