import type { BrandingSettings as BrandingTransport } from "@/lib/api-client";
import { DEFAULT_BRANDING, normalizeBranding, type BrandingSettings } from "@/features/branding/model/branding";

export interface BrandingQueryState {
  branding: BrandingSettings;
  hasRemoteBranding: boolean;
}

export function normalizeBrandingQuery(branding?: Partial<BrandingTransport> | null): BrandingQueryState {
  if (!branding) {
    return {
      branding: DEFAULT_BRANDING,
      hasRemoteBranding: false,
    };
  }

  return {
    branding: normalizeBranding(branding),
    hasRemoteBranding: true,
  };
}