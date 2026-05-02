import type { BrandingSettings as ApiBrandingSettings } from "@/lib/api-client";

export interface BrandingSettings {
  id: number;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundLight: string;
  backgroundDark: string;
  textLight: string;
  textDark: string;
  logoUrl: string | null;
  defaultTheme: "light" | "dark";
  autoBranding: boolean;
  updatedAt: string;
}

export const DEFAULT_BRANDING: BrandingSettings = {
  id: 0,
  primaryColor: "#C8A000",
  secondaryColor: "#CC2200",
  accentColor: "#C8A000",
  backgroundLight: "#F8F6F1",
  backgroundDark: "#080808",
  textLight: "#0A0A0B",
  textDark: "#FAFAFA",
  logoUrl: null,
  defaultTheme: "dark",
  autoBranding: false,
  updatedAt: new Date().toISOString(),
};

export function normalizeBranding(branding?: Partial<ApiBrandingSettings> | null): BrandingSettings {
  return {
    ...DEFAULT_BRANDING,
    ...branding,
    logoUrl: branding?.logoUrl ?? DEFAULT_BRANDING.logoUrl,
    defaultTheme: branding?.defaultTheme ?? DEFAULT_BRANDING.defaultTheme,
  };
}

export function getBrandingFormState(branding: BrandingSettings | null): Partial<BrandingSettings> {
  if (!branding) {
    return {};
  }

  return {
    primaryColor: branding.primaryColor,
    secondaryColor: branding.secondaryColor,
    accentColor: branding.accentColor,
    backgroundLight: branding.backgroundLight,
    backgroundDark: branding.backgroundDark,
    textLight: branding.textLight,
    textDark: branding.textDark,
    logoUrl: branding.logoUrl,
    defaultTheme: branding.defaultTheme,
    autoBranding: branding.autoBranding,
  };
}