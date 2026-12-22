import { describe, expect, it } from "vitest";
import { MODELS, getModelsByProvider } from "./pricing";
import { ProviderId } from "./types";

describe("pricing catalog", () => {
  it("includes at least 6 providers with 3 model tiers each", () => {
    const providers: ProviderId[] = [
      "openai",
      "anthropic",
      "google",
      "mistral",
      "deepseek",
      "together",
    ];
    for (const provider of providers) {
      const models = getModelsByProvider(provider);
      expect(models.length).toBeGreaterThanOrEqual(3);
      expect(models.some((m) => m.sizeTier === "flagship")).toBe(true);
      expect(models.some((m) => m.sizeTier === "mid")).toBe(true);
      expect(models.some((m) => m.sizeTier === "small")).toBe(true);
    }
    expect(MODELS.length).toBe(18);
  });
});
