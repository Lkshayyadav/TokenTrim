# Build Log

## Day 1 — 2026-12-22
**Hours worked:** 1.5
**Shipped today:** Initialized Next.js 16 + TypeScript + Tailwind CSS project (`TokenTrim`) from scratch, configured GitHub Actions CI (`lint`, `typecheck`, `test`), researched and documented live official pricing for 6 LLM providers (18 models across flagship, mid-tier, and small tiers) in `PRICING_SOURCES.md`, and created typed data models in `src/lib/types.ts` and `src/lib/pricing.ts`.
**Learned:** Groq moved its flagship Meta Llama models to Enterprise "Contact Sales", so I chose Together AI as the hosted open-weight Llama provider with transparent public per-token pricing.
**Stuck on:** `vitest@5` had a peer-dependency conflict with `@types/node@20`, resolved cleanly by pinning `vitest@^3.2.0` so `npm ci` runs without flags in CI.
**Tomorrow:** Implement the deterministic cost engine (`src/lib/costEngine.ts`), document quality placements in `MODEL_TIERS.md`, and write 6+ unit tests proving no lever double-counting.
