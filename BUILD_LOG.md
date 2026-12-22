# Build Log

## Day 1 — 2026-12-22
**Hours worked:** 2.0
**Shipped today:** Initialized Next.js 16 + TypeScript + Tailwind CSS project (`TokenTrim`) from scratch, configured GitHub Actions CI (`lint`, `next typegen && tsc --noEmit`, `test`, and `next build`), replaced boilerplate `README.md`, researched and documented live official pricing for 6 LLM providers (18 distinct models) in `PRICING_SOURCES.md`, and created typed data models in `src/lib/types.ts` and `src/lib/pricing.ts`.
**Learned:** Groq moved flagship Meta Llama models to Enterprise "Contact Sales", so I used Together AI (`Llama 4 Maverick`, `Llama 3.3 70B`, `Llama 3.1 8B`) verified directly from `together.ai/pricing`. Also caught that OpenAI's default 30-minute cache write rate is 1.25x base input, and replaced DeepSeek's Peak/Off-Peak duplicate with Mistral's `Codestral` so all 18 models are distinct.
**Stuck on:** `vitest@5` had a peer-dependency conflict with `@types/node@20` (resolved by pinning `vitest@^3.2.0`), and `tsc --noEmit` needed `next typegen` beforehand on a fresh clone.
**Tomorrow:** Implement the deterministic cost engine (`src/lib/costEngine.ts`), document quality placements in `MODEL_TIERS.md`, and write 6+ unit tests proving no lever double-counting.
