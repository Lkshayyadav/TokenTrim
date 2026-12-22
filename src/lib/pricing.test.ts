import { describe, expect, it } from "vitest";
import { MODELS, getModelsByProvider } from "./pricing";
import { ProviderId } from "./types";

describe("pricing catalog", () => {
  it("includes 3+ tiers for 5 providers and both active DeepSeek model families (18 distinct models)", () => {
    const threeTierProviders: ProviderId[] = [
      "openai",
      "anthropic",
      "google",
      "mistral",
      "together",
    ];
    for (const provider of threeTierProviders) {
      const models = getModelsByProvider(provider);
      expect(models.length).toBeGreaterThanOrEqual(3);
      expect(models.some((m) => m.sizeTier === "flagship")).toBe(true);
      expect(models.some((m) => m.sizeTier === "mid")).toBe(true);
      expect(models.some((m) => m.sizeTier === "small")).toBe(true);
    }

    // DeepSeek only offers two distinct model families (deepseek-v4-pro and deepseek-flash)
    const deepseekModels = getModelsByProvider("deepseek");
    expect(deepseekModels.length).toBe(2);
    expect(deepseekModels.some((m) => m.sizeTier === "flagship")).toBe(true);
    expect(deepseekModels.some((m) => m.sizeTier === "small")).toBe(true);

    const uniqueIds = new Set(MODELS.map((m) => m.id));
    expect(uniqueIds.size).toBe(18);
    expect(MODELS.length).toBe(18);
  });
});
