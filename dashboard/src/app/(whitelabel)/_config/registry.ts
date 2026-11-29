import type { WhiteLabelConfig } from './types';
import { WL_ENTRIES } from '../../../content/generated/whitelabel';

/**
 * All white-label demo configs: one file per institution in ./banks/<slug>.ts
 * (default export), collected by scripts/gen-content.mjs. Add a bank by adding
 * its file; never edit a shared list.
 */
export const WL_CONFIGS: WhiteLabelConfig[] = WL_ENTRIES;

export function getWlConfig(slug: string): WhiteLabelConfig | undefined {
  return WL_CONFIGS.find((c) => c.slug === slug);
}
