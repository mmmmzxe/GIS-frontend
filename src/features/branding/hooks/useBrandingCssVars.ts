import { useEffect } from "react";
import { writeBrandingCache } from "@/features/branding/lib/branding-cache";
import type { BrandingSettings } from "@/features/branding/model/branding";

function applyBrandingToDocument(branding: BrandingSettings) {
  const root = document.documentElement;

  root.setAttribute("data-theme", branding.defaultTheme);
  root.style.setProperty("--brand-primary", branding.primaryColor);
  root.style.setProperty("--brand-secondary", branding.secondaryColor);
  root.style.setProperty("--brand-accent", branding.accentColor);
  root.style.setProperty("--brand-bg-light", branding.backgroundLight);
  root.style.setProperty("--brand-bg-dark", branding.backgroundDark);
  root.style.setProperty("--brand-text-light", branding.textLight);
  root.style.setProperty("--brand-text-dark", branding.textDark);
}

export function useBrandingCssVars(branding: BrandingSettings) {
  useEffect(() => {
    applyBrandingToDocument(branding);
    writeBrandingCache(branding);
  }, [branding]);
}