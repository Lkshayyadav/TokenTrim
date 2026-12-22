import { describe, expect, it } from "vitest";
import { MODELS, getModelsByProvider } from "./pricing";
import { ProviderId } from "./types";

describe("pricing catalog", () => {
  it("includes 6 providers with 18 distinct models", () => {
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
      expect(models.length).toBeGreaterThanOrEqual(2);
      expect(models.some((m) => m.sizeTier === "flagship")).toBe(true);
      expect(models.some((m) => m.sizeTier === "small")).toBe(true);
    }
    const uniqueIds = new Set(MODELS.map((m) => m.id));
    expect(uniqueIds.size).toBe(18);
    expect(MODELS.length).toBe(18);
  });
});
