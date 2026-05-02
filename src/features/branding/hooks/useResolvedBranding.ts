import { useState } from "react";
import { useBrandingSettings } from "@/features/branding/api/useBrandingSettings";
import { readBrandingCache } from "@/features/branding/lib/branding-cache";
import { useBrandingCssVars } from "@/features/branding/hooks/useBrandingCssVars";
import {
  DEFAULT_BRANDING,
  type BrandingSettings,
} from "@/features/branding/model/branding";

interface ResolvedBrandingState {
  branding: BrandingSettings;
  isLoading: boolean;
  refetch: () => void;
}

export function useResolvedBranding(): ResolvedBrandingState {
  const {
    data: branding,
    isLoading,
    refetch: refetchBranding,
  } = useBrandingSettings();
  const [cachedBranding] = useState<BrandingSettings | null>(() => readBrandingCache());

  const resolvedBranding = branding ?? cachedBranding ?? DEFAULT_BRANDING;

  useBrandingCssVars(resolvedBranding);

  return {
    branding: resolvedBranding,
    isLoading,
    refetch: () => {
      void refetchBranding();
    },
  };
}