import {
  getGetBrandingQueryKey,
  useExtractBrandingColors,
  useGetBranding,
  useUpdateBranding,
} from "@/lib/api-client";
import { normalizeBrandingQuery } from "@/features/branding/model/brandingQuery";

export const brandingQueryKey = getGetBrandingQueryKey();

export function useBrandingSettings() {
  const query = useGetBranding({
    query: {
      queryKey: brandingQueryKey,
      retry: false,
      staleTime: 60_000,
    },
  });

  const normalized = normalizeBrandingQuery(query.data);

  return {
    ...query,
    data: normalized.hasRemoteBranding ? normalized.branding : undefined,
  };
}

export function useBrandingUpdate() {
  return useUpdateBranding();
}

export function useBrandingColorExtraction() {
  return useExtractBrandingColors();
}