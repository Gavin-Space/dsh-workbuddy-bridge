/**
 * WorkBuddy model catalog: a static fallback list captured from the live
 * endpoint, replaced by the upstream's dynamic answer once it loads.
 *
 * @module dsh-workbuddy-bridge/catalog
 */

import { modelWithCurrentPromotion } from '../protocol/client.ts'
import type { WorkBuddyUpstreamModel } from '../protocol/client.ts'

/** One model entry the adapter exposes. */
export type WorkBuddyModelInfo = WorkBuddyUpstreamModel

/**
 * Static CLI models observed on the CN endpoint (re-verified against the live
 * `/v3/config` document 2026-12-02, including the thinking-effort and billing
 * metadata). The upstream refresh replaces this list at startup; it exists so
 * the provider registers with a usable catalog even while the first fetch is
 * in flight or offline.
 *
 * The list tracks the `cli` agent's model roster exactly — the 17 models it
 * offered that day. The roster churns quickly (`auto`, `kimi-k3-1`,
 * `minimax-m3` each appeared or vanished within days, and a competing patch's
 * 2026-09-22 snapshot named three ids that were gone a day later), so this
 * table is a boot-time placeholder, never a promise: the live fetch
 * intersects the day's roster with the document's usable rows, and
 * `tests/upstream.spec.ts` pins this table to the same parse so the two
 * cannot drift apart silently. Reasoning metadata is verbatim from the live
 * document, and the `free` flag follows the normalized `x0.00` credits
 * marker.
 *
 * Deliberately NOT baked in: promotional badges. `限时免费` and friends are
 * dynamic console-side promotions with no reliable validity window, so a
 * static table would keep them alive long after the offers end. The live
 * refresh merges the day's badges best-effort from the console document (see
 * `fetchPromoBadges` in upstream.ts); until then the rows simply ship
 * without them.
 */
export const FALLBACK_WORKBUDDY_MODELS: readonly WorkBuddyModelInfo[] = [
  {
    id: 'hy4std',
    name: 'Hy4',
    contextWindow: 960000,
    maxTokens: 64000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['high'],
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.29 credits', free: false },
  },
  {
    id: 'hy4flash-free',
    name: 'Hy4 flash',
    contextWindow: 960000,
    maxTokens: 64000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['high'],
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.00 credits', free: true },
  },
  {
    id: 'hy4flash',
    name: 'Hy4 flash',
    contextWindow: 960000,
    maxTokens: 64000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['high'],
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.03 credits', free: false },
  },
  {
    id: 'deepseek-v4.1-flash',
    name: 'DeepSeek-V4.1-Flash',
    contextWindow: 1000000,
    maxTokens: 128000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'high', 'max'],
      defaultEffort: 'high',
      canDisableThinking: true,
    },
    billing: { credits: 'x0.11 credits', free: false },
  },
  {
    id: 'glm-5.4',
    name: 'GLM-5.4',
    contextWindow: 1000000,
    maxTokens: 32768,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'high', 'max'],
      defaultEffort: 'high',
      canDisableThinking: true,
    },
    billing: { credits: 'x0.69 credits', free: false },
  },
  {
    id: 'glm-5.3',
    name: 'GLM-5.3',
    contextWindow: 1000000,
    maxTokens: 64000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'high', 'max'],
      defaultEffort: 'max',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.69 credits', free: false },
  },
  {
    id: 'glm-5.3-flash',
    name: 'GLM-5.3-Flash',
    contextWindow: 1000000,
    maxTokens: 131072,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'high', 'max'],
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.08 credits', free: false },
  },
  {
    id: 'glm-5.2',
    name: 'GLM-5.2',
    contextWindow: 1000000,
    maxTokens: 64000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      defaultEffort: 'medium',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.79 credits', free: false },
  },
  {
    id: 'space-bunny',
    name: 'Space-Bunny',
    contextWindow: 1000000,
    maxTokens: 128000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'medium', 'high', 'xhigh', 'max'],
      defaultEffort: 'max',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.08 credits', free: false },
  },
  {
    id: 'minimax-m3.1-flash',
    name: 'MiniMax-M3.1-Flash',
    contextWindow: 1000000,
    maxTokens: 128000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'medium', 'high', 'xhigh', 'max'],
      defaultEffort: 'max',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.08 credits', free: false },
  },
  {
    id: 'minimax-m2.7',
    name: 'MiniMax-M2.7',
    contextWindow: 200000,
    maxTokens: 48000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      defaultEffort: 'medium',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.19 credits', free: false },
  },
  {
    id: 'kimi-k3.1-pro',
    name: 'Kimi-K3.1-Pro',
    contextWindow: 1000000,
    maxTokens: 32000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'high', 'max'],
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.97 credits', free: false },
  },
  {
    id: 'kimi-k3-1',
    name: 'Kimi-K3',
    contextWindow: 1000000,
    maxTokens: 32000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      defaultEffort: 'medium',
      canDisableThinking: false,
    },
    billing: { credits: 'x1.62 credits', free: false },
  },
  {
    id: 'kimi-k2.8-preview',
    name: 'Kimi-K2.8-Preview',
    contextWindow: 1000000,
    maxTokens: 64000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'high', 'max'],
      defaultEffort: 'high',
      canDisableThinking: true,
    },
    billing: { credits: 'x0.77 credits', free: false },
  },
  {
    id: 'deepseek-v4-pro',
    name: 'DeepSeek-V4-Pro',
    contextWindow: 1000000,
    maxTokens: 128000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.51 credits', free: false },
  },
  {
    id: 'step-5',
    name: 'Step-5',
    contextWindow: 1000000,
    maxTokens: 64000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'medium', 'high'],
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.33 credits', free: false },
  },
  {
    id: 'mimo-v2.6-pro',
    name: 'Xiaomi MiMo-V2.6-Pro',
    contextWindow: 1000000,
    maxTokens: 128000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.13 credits', free: false },
  },
]

/**
 * Static CLI models for the international endpoint, captured 2026-11-19 from
 * the App-form `/v3/config` document (the 26 ids of its `cli` agent, in order).
 *
 * Same purpose and same discipline as {@link FALLBACK_WORKBUDDY_MODELS}: it
 * covers the window before the first successful fetch and an offline start,
 * and it is deliberately *not* a promise about the upstream's current state.
 * Reasoning metadata is verbatim from that snapshot. No promo badge is baked
 * in: promotions are time-boxed (`modelPromotions` carries `validFrom`/
 * `validUntil`), so hard-coding a "Free now" label would keep claiming a
 * discount the upstream may have already ended.
 */
export const FALLBACK_WORKBUDDY_AI_MODELS: readonly WorkBuddyModelInfo[] = [
  {
    id: 'auto',
    name: 'Auto',
    contextWindow: 176000,
    maxInputTokens: 176000,
    supportedContextWindows: [],
    maxTokens: 24000,
    supportsImages: true,
    reasoning: { supports: false, onlyReasoning: false, canDisableThinking: true },
    billing: { credits: 'x0.15', free: false },
  },
  {
    id: 'max-model',
    name: 'Max',
    contextWindow: 272000,
    maxInputTokens: 272000,
    supportedContextWindows: [],
    maxTokens: 72000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x1.33 credits', free: false },
  },
  {
    id: 'hy4std',
    name: 'Hy4',
    contextWindow: 300000,
    defaultContextWindow: 300000,
    maxInputTokens: 960000,
    supportedContextWindows: [300000, 600000, 960000],
    maxTokens: 64000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['high'],
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.29', free: false },
  },
  {
    id: 'hy4flash',
    name: 'Hy4 flash',
    contextWindow: 300000,
    defaultContextWindow: 300000,
    maxInputTokens: 960000,
    supportedContextWindows: [300000, 600000, 960000],
    maxTokens: 64000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['high'],
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.03', free: false },
  },
  {
    id: 'hy4flash-free',
    name: 'Hy4 flash',
    contextWindow: 300000,
    defaultContextWindow: 300000,
    maxInputTokens: 960000,
    supportedContextWindows: [300000, 600000, 960000],
    maxTokens: 64000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['high'],
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.00', free: true },
  },
  {
    id: 'deepseek-v4.1-flash-sg',
    name: 'Deepseek-V4.1-Flash',
    contextWindow: 300000,
    defaultContextWindow: 300000,
    maxInputTokens: 1000000,
    supportedContextWindows: [300000, 1000000],
    maxTokens: 128000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'high', 'max'],
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.11', free: false },
  },
  {
    id: 'deepseek-v4.1-flash',
    name: 'Deepseek-V4.1-Flash',
    contextWindow: 300000,
    defaultContextWindow: 300000,
    maxInputTokens: 1000000,
    supportedContextWindows: [300000, 600000, 1000000],
    maxTokens: 393216,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'high', 'max'],
      defaultEffort: 'high',
      canDisableThinking: true,
    },
    billing: { credits: 'x0.00', free: true },
  },
  {
    id: 'step-5',
    name: 'Step-5',
    contextWindow: 1000000,
    maxInputTokens: 1000000,
    supportedContextWindows: [],
    maxTokens: 64000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'medium', 'high', 'xhigh', 'max'],
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.33', free: false },
  },
  {
    id: 'gpt-6.2-astra',
    name: 'GPT-6.2-Astra',
    contextWindow: 1000000,
    maxInputTokens: 1000000,
    supportedContextWindows: [],
    maxTokens: 128000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x4.34', free: false },
  },
  {
    id: 'gpt-6-astra',
    name: 'GPT-6-Astra',
    contextWindow: 272000,
    defaultContextWindow: 272000,
    maxInputTokens: 1000000,
    supportedContextWindows: [272000, 600000, 1000000],
    maxTokens: 128000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'medium', 'high', 'xhigh', 'max'],
      defaultEffort: 'high',
      canDisableThinking: true,
    },
    billing: { credits: 'x6.67', free: false },
  },
  {
    id: 'gpt-6.2-sol',
    name: 'GPT-6.2-Sol',
    contextWindow: 1000000,
    maxInputTokens: 1000000,
    supportedContextWindows: [],
    maxTokens: 128000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x1.09', free: false },
  },
  {
    id: 'gpt-6.1-sol',
    name: 'GPT-6.1-Sol',
    contextWindow: 272000,
    defaultContextWindow: 272000,
    maxInputTokens: 1000000,
    supportedContextWindows: [272000, 1000000],
    maxTokens: 128000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'medium', 'high', 'xhigh', 'max'],
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x1.33', free: false },
  },
  {
    id: 'gpt-6-sol',
    name: 'GPT-6-Sol',
    contextWindow: 272000,
    defaultContextWindow: 272000,
    maxInputTokens: 1000000,
    supportedContextWindows: [272000, 600000, 1000000],
    maxTokens: 128000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'medium', 'high', 'xhigh', 'max'],
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x1.33', free: false },
  },
  {
    id: 'gpt-6.1-terra',
    name: 'GPT-6.1-Terra',
    contextWindow: 1000000,
    maxInputTokens: 1000000,
    supportedContextWindows: [],
    maxTokens: 128000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.54', free: false },
  },
  {
    id: 'gpt-6-luna',
    name: 'GPT-6-Luna',
    contextWindow: 272000,
    defaultContextWindow: 272000,
    maxInputTokens: 1000000,
    supportedContextWindows: [272000, 600000, 1000000],
    maxTokens: 128000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'medium', 'high', 'xhigh', 'max'],
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.07', free: false },
  },
  {
    id: 'gpt-5.6-sol',
    name: 'GPT-5.6-Sol',
    contextWindow: 272000,
    defaultContextWindow: 272000,
    maxInputTokens: 1000000,
    supportedContextWindows: [272000, 600000, 1000000],
    maxTokens: 128000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: false,
      supportedEfforts: ['low', 'medium', 'high', 'xhigh', 'max'],
      defaultEffort: 'high',
      canDisableThinking: true,
    },
    billing: { credits: 'x3.47', free: false },
  },
  {
    id: 'gpt-5.6-terra',
    name: 'GPT-5.6-Terra',
    contextWindow: 272000,
    defaultContextWindow: 272000,
    maxInputTokens: 1000000,
    supportedContextWindows: [272000, 600000, 1000000],
    maxTokens: 128000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: false,
      supportedEfforts: ['low', 'medium', 'high', 'xhigh', 'max'],
      defaultEffort: 'high',
      canDisableThinking: true,
    },
    billing: { credits: 'x1.39', free: false },
  },
  {
    id: 'gpt-5.6-luna',
    name: 'GPT-5.6-Luna',
    contextWindow: 272000,
    defaultContextWindow: 272000,
    maxInputTokens: 1000000,
    supportedContextWindows: [272000, 600000, 1000000],
    maxTokens: 128000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: false,
      supportedEfforts: ['low', 'medium', 'high', 'xhigh', 'max'],
      defaultEffort: 'high',
      canDisableThinking: true,
    },
    billing: { credits: 'x0.14', free: false },
  },
  {
    id: 'grok-4.7',
    name: 'Grok-4.7',
    contextWindow: 200000,
    defaultContextWindow: 200000,
    maxInputTokens: 500000,
    supportedContextWindows: [200000, 500000],
    maxTokens: 128000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'medium', 'high', 'xhigh'],
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x1.90', free: false },
  },
  {
    id: 'gemini-3.8-flash',
    name: 'Gemini-3.8-Flash',
    contextWindow: 300000,
    defaultContextWindow: 300000,
    maxInputTokens: 1000000,
    supportedContextWindows: [300000, 1000000],
    maxTokens: 65536,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'medium', 'high'],
      defaultEffort: 'medium',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.95', free: false },
  },
  {
    id: 'gemini-4-hydrogen',
    name: 'Gemini-4-Hydrogen',
    contextWindow: 1000000,
    maxInputTokens: 1000000,
    supportedContextWindows: [],
    maxTokens: 65536,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x1.38', free: false },
  },
  {
    id: 'glm-5.4',
    name: 'GLM-5.4',
    contextWindow: 300000,
    defaultContextWindow: 300000,
    maxInputTokens: 1000000,
    supportedContextWindows: [300000, 600000, 1000000],
    maxTokens: 32768,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'high', 'max'],
      defaultEffort: 'high',
      canDisableThinking: true,
    },
    billing: { credits: 'x0.69', free: false },
  },
  {
    id: 'glm-5.3',
    name: 'GLM-5.3',
    contextWindow: 300000,
    defaultContextWindow: 300000,
    maxInputTokens: 1000000,
    supportedContextWindows: [300000, 600000, 1000000],
    maxTokens: 64000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'high', 'max'],
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.69', free: false },
  },
  {
    id: 'glm-5.3-flash',
    name: 'GLM-5.3-Flash',
    contextWindow: 300000,
    defaultContextWindow: 300000,
    maxInputTokens: 1000000,
    supportedContextWindows: [300000, 600000, 1000000],
    maxTokens: 131072,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'high', 'max'],
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.08', free: false },
  },
  {
    id: 'kimi-k3.1-pro',
    name: 'Kimi-K3.1-Pro',
    contextWindow: 300000,
    defaultContextWindow: 300000,
    maxInputTokens: 1000000,
    supportedContextWindows: [300000, 600000, 1000000],
    maxTokens: 32000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'high', 'max'],
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.97', free: false },
  },
  {
    id: 'kimi-k3.1-pro-highspeed',
    name: 'Kimi-K3.1-Pro-Highspeed',
    contextWindow: 300000,
    defaultContextWindow: 300000,
    maxInputTokens: 1000000,
    supportedContextWindows: [300000, 600000, 1000000],
    maxTokens: 32000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'high', 'max'],
      defaultEffort: 'high',
      canDisableThinking: false,
    },
    billing: { credits: 'x1.56', free: false },
  },
  {
    id: 'kimi-k3',
    name: 'Kimi-K3',
    contextWindow: 300000,
    defaultContextWindow: 300000,
    maxInputTokens: 1000000,
    supportedContextWindows: [300000, 600000, 1000000],
    maxTokens: 32000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      defaultEffort: 'medium',
      canDisableThinking: false,
    },
    billing: { credits: 'x1.62', free: false },
  },
  {
    id: 'minimax-m3.1-flash',
    name: 'MiniMax-M3.1-Flash',
    contextWindow: 300000,
    defaultContextWindow: 300000,
    maxInputTokens: 1000000,
    supportedContextWindows: [300000, 600000, 1000000],
    maxTokens: 128000,
    supportsImages: true,
    reasoning: {
      supports: true,
      onlyReasoning: true,
      supportedEfforts: ['low', 'medium', 'high', 'xhigh', 'max'],
      defaultEffort: 'max',
      canDisableThinking: false,
    },
    billing: { credits: 'x0.08', free: false },
  },
]

/**
 * Mutable catalog shared by the shim's `/v1/models` and the adapter.
 *
 * Visibility is separate from content. A variant whose app has no credentials
 * must expose *no* models rather than a fallback roster: the DSH model picker
 * drops an empty group, so an empty catalog is exactly how a provider hides
 * without touching registration. Serving the fallback to a signed-out user
 * instead offers models that can only fail (`store.resolve()` throws on the
 * first message), which is worse than showing nothing.
 *
 * The flag defaults to visible so a directly-constructed catalog behaves as it
 * always has; the plugin runtime applies the credential gate.
 */
export class WorkBuddyCatalog {
  private models: readonly WorkBuddyModelInfo[]
  private visible = true
  private useMaximumContextWindow = false

  constructor(initial: readonly WorkBuddyModelInfo[] = FALLBACK_WORKBUDDY_MODELS) {
    this.models = initial
  }

  /** Current entries; empty while the variant has no usable credential. */
  current(): readonly WorkBuddyModelInfo[] {
    if (!this.visible) return []
    return this.models.map((model) => {
      const current = modelWithCurrentPromotion(model)
      const maximum =
        current.supportedContextWindows === undefined
          ? undefined
          : Math.max(...current.supportedContextWindows)
      return this.useMaximumContextWindow &&
        maximum !== undefined &&
        maximum > current.contextWindow
        ? {
            ...current,
            defaultContextWindow: current.defaultContextWindow ?? current.contextWindow,
            contextWindow: maximum,
          }
        : current
    })
  }

  /** Replace the list; callers invalidate their adapter snapshot after this. */
  set(models: readonly WorkBuddyModelInfo[]): void {
    this.models = [...models]
  }

  /** Whether this variant's models are exposed at all. */
  isVisible(): boolean {
    return this.visible
  }

  /**
   * Show or hide the whole catalog. Returns whether the value changed, so the
   * caller can skip an invalidation that would re-render an identical list.
   */
  setVisible(visible: boolean): boolean {
    if (this.visible === visible) return false
    this.visible = visible
    return true
  }

  /** Select the largest declared international window where the upstream offers one. */
  setUseMaximumContextWindow(useMaximum: boolean): boolean {
    if (this.useMaximumContextWindow === useMaximum) return false
    this.useMaximumContextWindow = useMaximum
    return true
  }

  /** Models to fall back to when the upstream fetch fails; ignores visibility. */
  fallback(): readonly WorkBuddyModelInfo[] {
    return this.models
  }
}
