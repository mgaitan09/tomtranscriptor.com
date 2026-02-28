# tomtranscriptor.com

Public repository for the **landing page** of [tomtranscriptor.com](https://tomtranscriptor.com), a WhatsApp bot that helps users process voice notes faster.

This is a **public repository**. Do not commit secrets, private customer data, or internal-only credentials.

## What Tom Does (X, Y, Z)
Tom works inside WhatsApp and lets users:
- **Transcribe** voice notes to text in seconds (OpenAI Whisper).
- **Summarize** longer notes into key bullet points (AI summary).
- **Translate** transcriptions by replying with `translate to [language]`.

No app install is required for end users.

## Product Features Highlighted on This Page
- Instant transcription in 50+ languages
- AI summaries for longer voice notes
- On-demand translation flow
- Privacy-first messaging (audio processed then discarded)
- Simple pricing (Free, Essentials, Pro)

## Technical Details (Landing Page)
- Framework: **Astro 5** (`output: static`)
- Styling: **Tailwind CSS 4** via Vite plugin
- Language setup: i18n routes for `en` (default), `es`, `pt`
- SEO: `@astrojs/sitemap` integration
- Frontend interactions: lightweight scripts in `src/scripts/` (scroll reveal, counters, accordion, smooth scroll)

## Project Structure
- `src/pages/`: route entrypoints (`/`, `/es/`, `/pt/`, `404`)
- `src/components/`: reusable landing page sections
- `src/layouts/`: shared page layout
- `src/i18n/`: translations and locale utilities
- `src/styles/`: global and animation styles
- `public/`: static assets served as-is

## Development Commands
Run from repository root:

```bash
npm install
npm run dev
npm run build
npm run preview
```

Made in Panama 🇵🇦 with ❤️ — coded with Claude Code and OpenAI Codex. Tom bot backend was 100% organic old-school coding.
