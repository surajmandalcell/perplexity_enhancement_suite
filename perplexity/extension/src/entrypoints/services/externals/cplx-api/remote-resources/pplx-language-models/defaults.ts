import type { LanguageModelsListBase } from "@/entrypoints/services/externals/cplx-api/remote-resources/pplx-language-models/types";

export const pplxLocalLanguageModels = {
  /*
   * Fallback only. The live roster comes from /rest/models/config/v2, which is
   * what Perplexity's own picker reads; this list exists for a signed-out or
   * offline load and for nothing else.
   *
   * Captured 2026-08-22. Every code in the previous version of this list had
   * already been retired, which is what shipping a static roster buys you.
   * `limitKeyPath` is omitted: the rate-limit shape moved and nothing reads it
   * any more.
   */
  search: [
    {
      label: "Sonar 2",
      shortLabel: "Sonar 2",
      code: "experimental",
      isReasoning: false,
      icon: "perplexity",
    },
    {
      label: "GPT-5.6 Terra",
      shortLabel: "Terra",
      code: "gpt56_terra",
      isReasoning: false,
      icon: "openai",
    },
    {
      label: "GPT-5.6 Terra Thinking",
      shortLabel: "Terra Thinking",
      code: "gpt56_terra_thinking",
      isReasoning: true,
      icon: "openai",
    },
    {
      label: "GPT-5.6 Sol",
      shortLabel: "Sol",
      code: "gpt56_sol",
      isReasoning: false,
      isMax: true,
      icon: "openai",
    },
    {
      label: "GPT-5.6 Sol Thinking",
      shortLabel: "Sol Thinking",
      code: "gpt56_sol_thinking",
      isReasoning: true,
      isMax: true,
      icon: "openai",
    },
    {
      label: "Claude Sonnet 5",
      shortLabel: "Sonnet 5",
      code: "claude50sonnet",
      isReasoning: false,
      icon: "claude",
    },
    {
      label: "Claude Sonnet 5 Thinking",
      shortLabel: "Sonnet 5 Thinking",
      code: "claude50sonnetthinking",
      isReasoning: true,
      icon: "claude",
    },
    {
      label: "Claude Opus 5",
      shortLabel: "Opus 5",
      code: "claude50opus",
      isReasoning: false,
      isMax: true,
      icon: "claude",
    },
    {
      label: "Claude Opus 5 Thinking",
      shortLabel: "Opus 5 Thinking",
      code: "claude50opusthinking",
      isReasoning: true,
      isMax: true,
      icon: "claude",
    },
    {
      label: "Gemini 3.7 Flash",
      shortLabel: "Gemini 3.7",
      code: "gemini37flash",
      isReasoning: false,
      icon: "gemini",
    },
    {
      label: "Gemini 3.7 Flash Thinking",
      shortLabel: "Gemini 3.7 Thinking",
      code: "gemini37flashthinking",
      isReasoning: true,
      icon: "gemini",
    },
    {
      label: "Grok 4.6",
      shortLabel: "Grok 4.6",
      code: "grok46low",
      isReasoning: false,
      icon: "xai",
    },
    {
      label: "Grok 4.6 Medium",
      shortLabel: "Grok 4.6 Medium",
      code: "grok46medium",
      isReasoning: true,
      icon: "xai",
    },
    {
      label: "Kimi K3 Thinking",
      shortLabel: "Kimi K3",
      code: "kimik3thinking",
      isReasoning: true,
      icon: "kimi",
    },
    {
      label: "GLM 5.2",
      shortLabel: "GLM 5.2",
      code: "glm_5_2",
      isReasoning: true,
      icon: "auto",
    },
    {
      label: "Nemotron 3 Ultra",
      shortLabel: "Nemotron 3",
      code: "nv_nemotron_3_ultra",
      isReasoning: true,
      icon: "auto",
    },
    {
      label: "Best",
      shortLabel: "Best",
      code: "pplx_pro",
      isReasoning: false,
      icon: "perplexity",
    },
  ],
  research: [
    {
      label: "Claude 4 Sonnet Thinking",
      shortLabel: "Sonnet Thinking",
      code: "claude40sonnetthinking_research",
      isReasoning: true,
      isMax: true,
      icon: "claude",
      limitKeyPath: ["remaining_research"],
    },
    {
      label: "Claude 4 Opus Thinking",
      shortLabel: "Opus Thinking",
      code: "claude40opusthinking_research",
      isReasoning: true,
      isMax: true,
      icon: "claude",
    },
    {
      label: "o3 Pro",
      shortLabel: "o3 Pro",
      code: "o3pro_research",
      isReasoning: true,
      isMax: true,
      icon: "openai",
    },
    {
      label: "Auto",
      shortLabel: "Auto",
      code: "pplx_alpha",
      isReasoning: true,
      icon: "auto",
      limitKeyPath: ["remaining_research"],
    },
  ],
  studio: [
    {
      label: "Claude 4 Sonnet Thinking",
      shortLabel: "Sonnet Thinking",
      code: "claude40sonnetthinking_labs",
      isReasoning: true,
      isMax: true,
      icon: "claude",
      limitKeyPath: ["remaining_labs"],
    },
    {
      label: "Claude 4 Opus Thinking",
      shortLabel: "Opus Thinking",
      code: "claude40opusthinking_labs",
      isReasoning: true,
      isMax: true,
      icon: "claude",
    },
    {
      label: "o3 Pro",
      shortLabel: "o3 Pro",
      code: "o3pro_labs",
      isReasoning: true,
      isMax: true,
      icon: "openai",
    },
    {
      label: "Auto",
      shortLabel: "Auto",
      code: "pplx_beta",
      isReasoning: true,
      icon: "auto",
      limitKeyPath: ["remaining_labs"],
    },
  ],
  study: [
    {
      label: "Auto",
      shortLabel: "Auto",
      code: "pplx_study",
      isReasoning: true,
      icon: "auto",
    },
  ],
} as const satisfies LanguageModelsListBase;
