# Feynma

**Learn anything by teaching it.**

Feynma is a mobile app built around the Feynman Technique — a learning method that says: *if you can't explain something simply, you don't truly understand it.* Pick an advanced subject, study it, explain it like you're teaching a 12-year-old, and get AI feedback on how well you did.

---

## How It Works

1. **Browse subjects** — Choose from 20+ curated academic topics across Physics, Biology, Mathematics, Computer Science, and more.
2. **Study** — Read a concept summary and key points before your session.
3. **Explain** — Record your voice or type your explanation in plain language, no jargon allowed.
4. **Get evaluated** — An AI model scores your explanation on simplicity, accuracy, and clarity. A score of **65 or above** means you've applied the Feynman Technique successfully.
5. **Improve** — Review tips, missing concepts, and detailed feedback. Retry until you master it.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native + Expo SDK 54 |
| Routing | Expo Router 6 (file-based) |
| Auth & Database | Supabase (email/password auth + PostgreSQL) |
| AI Evaluation | OpenRouter API (Qwen — free) |
| Voice Recording | expo-av |
| Icons | @expo/vector-icons (Ionicons) |
| Theme | React Context + AsyncStorage (dark/light persistence) |

---

## Project Structure

```
app/
├── _layout.jsx              # Root layout — auth gate + ThemeProvider
├── (auth)/
│   ├── sign-in.jsx          # Email/password sign in
│   └── sign-up.jsx          # Account creation + email confirmation
├── (tabs)/
│   ├── index.jsx            # Home — daily challenge, stats, recent sessions
│   ├── subjects.jsx         # Subject browser with search and field filter
│   ├── progress.jsx         # Session history, score chart, stats
│   └── settings.jsx         # Theme toggle, how-it-works, account
├── subject/[id].jsx         # Subject detail — concept, key points, CTA
├── session/[id].jsx         # Feynman session — Study → Explain → Processing
└── results/[id].jsx         # AI evaluation results

components/
├── SubjectCard.jsx          # Subject grid card with field icon and difficulty dots
├── CategoryFilter.jsx       # Horizontal scrollable field filter chips
├── ScoreRing.jsx            # Circular score display with pass/fail color
├── RecordButton.jsx         # Animated mic button for voice recording
└── FeedbackCard.jsx         # Rating rows, tips, missing concepts, summary

services/
├── supabase.js              # Supabase client
├── storage.js               # Session CRUD (Supabase sessions table)
├── claude.js                # AI evaluation via OpenRouter
└── transcription.js         # Voice → text (OpenAI Whisper, optional)

constants/
├── theme.js                 # Design tokens — colors, spacing, typography, radius, shadows + dark palette
├── subjects.js              # 20 curated subjects (offline fallback)
└── config.js                # Supabase URL/key + AI model list

contexts/
└── ThemeContext.jsx          # Global dark/light theme state + AsyncStorage persistence

hooks/
└── useSubjects.js           # Fetches subjects from Supabase, falls back to local data
```

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure Supabase

Open `constants/config.js` and fill in your project credentials:

```js
export const SUPABASE_URL = 'https://your-project.supabase.co';
export const SUPABASE_ANON_KEY = 'your-anon-key';
```

### 3. Set up the database

Run the contents of `supabase/schema.sql` in your Supabase SQL Editor. This creates:
- `subjects` table (public read, admin write) — seeded with 20 subjects
- `sessions` table (per-user row-level security)

### 4. Start the app

```bash
npx expo start
```

Scan the QR code with Expo Go (iOS/Android) or press `i`/`a` for simulator.

---

## Features

- **Dark / Light theme** — Toggle in Settings, persists across app restarts
- **Daily challenge** — A different subject highlighted each day on the Home tab
- **Score history chart** — Bar chart of your last 15 sessions on the Progress tab
- **Streak tracking** — Weekly streak counter shown on Home and Progress
- **Voice or text mode** — Record yourself speaking, then transcribe; or type directly
- **Detailed AI breakdown** — Simplicity, accuracy, and clarity ratings with per-criterion comments
- **Offline subject fallback** — App works without a Supabase connection using local subject data

---

## Scoring

| Score | Meaning |
|---|---|
| 80 – 100 | Excellent — clear, simple, accurate |
| 65 – 79 | Passed — Feynman technique applied |
| 50 – 64 | Needs work — some jargon or gaps |
| 0 – 49 | Poor — concept not well understood yet |

A session is marked **Passed** at a score of 65 or above.

---

## AI Model

Evaluation is powered by **Qwen via OpenRouter** — completely free, no API key required beyond what's in `config.js`. The model assesses whether the explanation:
- Uses simple language a non-expert could follow
- Covers the core ideas accurately
- Is clear and logically structured

---

## Subjects Included

Physics · Biology · Mathematics · Computer Science · Chemistry · Philosophy · Economics · Psychology · Neuroscience · Astronomy · and more — 20 subjects total, each with a concept summary, key points, and difficulty rating.
