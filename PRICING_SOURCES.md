# Pricing Sources

All per-token prices, prompt caching multipliers, and batch discounts used in TokenTrim's cost engine were verified against official provider pricing documentation on **2026-12-22**. All figures are in **USD per 1M tokens**.

## OpenAI
- **GPT-6.2 Astra** (flagship): input $8.00 / output $40.00 per 1M tokens — https://platform.openai.com/docs/pricing — checked 2026-12-22
- **GPT-6.2 Sol** (mid-tier): input $2.00 / output $10.00 per 1M tokens — https://platform.openai.com/docs/pricing — checked 2026-12-22
- **GPT-6 Luna** (smallest): input $0.10 / output $0.50 per 1M tokens — https://platform.openai.com/docs/pricing — checked 2026-12-22
- Prompt caching: write $0 surcharge (automatic, billed at standard input) / read $0.80 (Astra), $0.10 (Sol), $0.01 (Luna) per 1M tokens — https://platform.openai.com/docs/pricing — checked 2026-12-22
- Batch API: 50% discount on input and output tokens (24h async window) — https://platform.openai.com/docs/pricing — checked 2026-12-22

## Anthropic
- **Claude Opus 5.5** (flagship): input $4.00 / output $20.00 per 1M tokens — https://docs.anthropic.com/en/docs/about-claude/pricing — checked 2026-12-22
- **Claude Sonnet 5.5** (mid-tier): input $2.00 / output $10.00 per 1M tokens — https://docs.anthropic.com/en/docs/about-claude/pricing — checked 2026-12-22
- **Claude Haiku 5.5** (smallest): input $0.10 / output $0.50 per 1M tokens — https://docs.anthropic.com/en/docs/about-claude/pricing — checked 2026-12-22
- Prompt caching (5-min TTL write at 1.25x base input; reads at 0.05x–0.1x):
  - Claude Opus 5.5: write $5.00 / read $0.20 per 1M tokens — https://docs.anthropic.com/en/docs/about-claude/pricing — checked 2026-12-22
  - Claude Sonnet 5.5: write $2.50 / read $0.10 per 1M tokens — https://docs.anthropic.com/en/docs/about-claude/pricing — checked 2026-12-22
  - Claude Haiku 5.5: write $0.125 / read $0.01 per 1M tokens — https://docs.anthropic.com/en/docs/about-claude/pricing — checked 2026-12-22
- Batch API (Message Batches): 50% discount on input, output, and cached token rates — https://docs.anthropic.com/en/docs/about-claude/pricing — checked 2026-12-22

## Google (Gemini)
- **Gemini 4 Carbon** (flagship): input $4.00 / output $20.00 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-22
- **Gemini 3.8 Flash** (mid-tier, intro pricing through 2026-12-31): input $0.75 / output $3.75 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-22
- **Gemini 3.5 Flash-Lite** (smallest): input $0.30 / output $2.50 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-22
- Context caching: write at standard input rate (1.25x effective 2027-01-12 for Gemini 4) / read $0.20 (Carbon, 0.05x), $0.0375 (3.8 Flash, 0.05x), $0.03 (3.5 Flash-Lite, 0.10x) per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-22
- Batch API: 50% discount on input and output tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-22

## Mistral
- **Mistral Large 4** (flagship): input $0.70 / output $2.10 per 1M tokens — https://mistral.ai/pricing — checked 2026-12-22
- **Mistral 5 Flash** (mid-tier): input $0.21 / output $0.60 per 1M tokens — https://mistral.ai/pricing — checked 2026-12-22
- **Mistral 5 Nano** (smallest): input $0.105 / output $0.30 per 1M tokens — https://mistral.ai/pricing — checked 2026-12-22
- Prompt caching: write at standard input rate / read $0.07 (Large 4), $0.025 (5 Flash), $0.0125 (5 Nano) per 1M tokens — https://mistral.ai/pricing — checked 2026-12-22
- Batch API: 50% discount off standard rates — https://mistral.ai/pricing — checked 2026-12-22

## DeepSeek
*Note: DeepSeek's API offers two primary model families (`deepseek-v4-pro` and `deepseek-flash`), with Peak (01:00–04:00, 06:00–10:00 UTC weekdays) and Off-Peak (50% off) pricing. We list Peak as the conservative default and include Off-Peak Flash as the budget tier.*
- **DeepSeek-V4-Pro** (flagship, Peak): input $1.32 / output $3.96 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-22
- **DeepSeek-V4.1-Flash** (mid-tier, Peak): input $0.30 / output $1.20 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-22
- **DeepSeek-V4.1-Flash (Off-Peak)** (smallest/budget): input $0.15 / output $0.60 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-22
- Prompt caching (automatic): cache hit $0.044 (Pro Peak), $0.006 (Flash Peak), $0.003 (Flash Off-Peak) per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-22
- Batch API: No separate batch API discount beyond Off-Peak scheduling (0% batch discount modeled).

## Together AI (Hosted Open-Weight Llama)
- **Llama 3.1 405B Instruct** (flagship): input $3.50 / output $3.50 per 1M tokens — https://www.together.ai/pricing — checked 2026-12-22
- **Llama 3.3 70B Instruct Turbo** (mid-tier): input $0.88 / output $0.88 per 1M tokens — https://www.together.ai/pricing — checked 2026-12-22
- **Llama 3.2 3B Instruct** (smallest): input $0.06 / output $0.06 per 1M tokens — https://www.together.ai/pricing — checked 2026-12-22
- Prompt caching / Batch API: Not offered on serverless pay-as-you-go endpoints (0% discount modeled).
