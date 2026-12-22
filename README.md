# TokenTrim

**Live URL:** *(deploying to Vercel — link will be added right after first deployment)*

TokenTrim is a free, no-login LLM cost optimizer built for Meterline. Engineering teams and founders describe their AI workloads in plain English (or via a structured form) and get an instant, deterministic breakdown of how much they can save through model downgrades, prompt caching, batch pricing, routing, and committed capacity.

## Demo & Screenshots

*(Screenshots and demo video link will be added once the UI is complete.)*

## Quick Start

### Prerequisites
- Node.js 20.9+ (developed on Node 22 LTS)
- npm

### Install & Run Locally
```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables
See [.env.example](./.env.example):
- `GEMINI_API_KEY` — Server-side LLM key for plain-English workload intake (optional; manual form works without it)
- `DATABASE_URL` — Postgres connection string (Supabase or Neon) for saved reports and leads
- `RESEND_API_KEY` — Transactional email API key for sending report links
- `RESEND_FROM_EMAIL` — Verified sender address
- `NEXT_PUBLIC_APP_URL` — Public base URL for shareable `/r/[id]` links and Open Graph metadata

### Quality Checks
```bash
npm run lint
npm run typecheck
npm test
npm run build
```

### Deploy
Deploy directly to Vercel by importing this GitHub repository and adding the environment variables above in Project Settings.

## Decisions

*(5 architectural and product trade-offs will be documented here as the build progresses.)*
