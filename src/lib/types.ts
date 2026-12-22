export type ProviderId =
  | "openai"
  | "anthropic"
  | "google"
  | "mistral"
  | "deepseek"
  | "together";

export type ModelSizeTier = "flagship" | "mid" | "small";

export type TaskType =
  | "chat"
  | "classification"
  | "summarisation"
  | "code_generation"
  | "rag_qa"
  | "agentic";

export type QualityRequirement = "frontier" | "good_enough" | "cheapest";

/** Quality tier per task type: 3 = frontier, 2 = strong mid-tier, 1 = lightweight/budget */
export type QualityTierScore = 1 | 2 | 3;

export interface ModelPricing {
  id: string;
  provider: ProviderId;
  providerName: string;
  name: string;
  sizeTier: ModelSizeTier;
  /** USD per 1M input tokens */
  inputPer1M: number;
  /** USD per 1M output tokens */
  outputPer1M: number;
  /** Prompt caching support and rates (USD per 1M tokens) */
  supportsCaching: boolean;
  cacheWritePer1M: number;
  cacheReadPer1M: number;
  /** Fraction discount for 24h async batch API (e.g. 0.5 for 50% off, 0 if unsupported) */
  batchDiscount: number;
  /** Quality tier capability per task type (documented in MODEL_TIERS.md) */
  taskTiers: Record<TaskType, QualityTierScore>;
  pricingUrl: string;
  checkedDate: string;
}

export interface WorkloadLine {
  id: string;
  label: string;
  provider: ProviderId;
  modelId: string;
  requestsPerMonth: number;
  avgInputTokens: number;
  avgOutputTokens: number;
  taskType: TaskType;
  qualityRequirement: QualityRequirement;
  /** Share of input tokens that are a repeated prefix (0 to 1) */
  repeatedPrefixShare: number;
  /** Share of requests that can wait up to 24h for batch processing (0 to 1) */
  batchEligibleShare: number;
  /** Optional metadata for UI display when parsed by AI intake */
  inferredFields?: string[];
}

export interface LeverBreakdown {
  downgradeSavings: number;
  routingSavings: number;
  cachingSavings: number;
  batchSavings: number;
  committedCapacitySavings: number;
}

export interface ModelOptionSummary {
  modelId: string;
  modelName: string;
  providerName: string;
  monthlyCost: number;
  qualityTier: QualityTierScore;
  tradeOff: string;
}

export interface LineCostResult {
  lineId: string;
  label: string;
  currentModel: ModelPricing;
  recommendedModel: ModelPricing;
  currentMonthlyCost: number;
  optimisedMonthlyCost: number;
  monthlySavings: number;
  levers: LeverBreakdown;
  reason: string;
  topOptions: ModelOptionSummary[];
}

export interface CostAnalysisResult {
  currentMonthlySpend: number;
  optimisedMonthlySpend: number;
  monthlySavings: number;
  annualSavings: number;
  /** Savings before Meterline's 20% committed-capacity discount */
  listOptimisedMonthlySpend: number;
  totalLevers: LeverBreakdown;
  lines: LineCostResult[];
  tier: "high_savings" | "moderate_savings" | "already_efficient";
}
