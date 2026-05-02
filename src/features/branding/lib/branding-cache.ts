import {
  normalizeBranding,
  type BrandingSettings,
} from "@/features/branding/model/branding";

export const BRANDING_CACHE_KEY = "gis_theme_cache";
export const BRANDING_CACHE_MAX_AGE_MS = 24 * 60 * 60 * 1000;

interface BrandingCacheEntry {
  data?: unknown;
  cachedAt?: number;
}

const HEX_COLOR_PATTERN = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;

function isHexColor(value: unknown): value is string {
  return typeof value === "string" && HEX_COLOR_PATTERN.test(value);
}

function isThemeMode(value: unknown): value is BrandingSettings["defaultTheme"] {
  return value === "light" || value === "dark";
}

function isValidBrandingPayload(data: unknown): data is BrandingSettings {
  if (!data || typeof data !== "object") {
    return false;
  }

  const candidate = data as Partial<BrandingSettings>;

  return typeof candidate.id === "number"
    && Number.isFinite(candidate.id)
    && isHexColor(candidate.primaryColor)
    && isHexColor(candidate.secondaryColor)
    && isHexColor(candidate.accentColor)
    && isHexColor(candidate.backgroundLight)
    && isHexColor(candidate.backgroundDark)
    && isHexColor(candidate.textLight)
    && isHexColor(candidate.textDark)
    && (candidate.logoUrl === null || typeof candidate.logoUrl === "string")
    && isThemeMode(candidate.defaultTheme)
    && typeof candidate.autoBranding === "boolean"
    && typeof candidate.updatedAt === "string";
}

function isFreshBrandingCacheEntry(entry: BrandingCacheEntry | null): entry is Required<BrandingCacheEntry> {
  return Boolean(
    entry
      && typeof entry.cachedAt === "number"
      && Number.isFinite(entry.cachedAt)
      && Date.now() - entry.cachedAt <= BRANDING_CACHE_MAX_AGE_MS,
  );
}

export function clearBrandingCache() {
  try {
    localStorage.removeItem(BRANDING_CACHE_KEY);
  } catch {
    // Ignore storage failures and keep runtime branding applied in memory.
  }
}

export function readBrandingCache(): BrandingSettings | null {
  try {
    const raw = localStorage.getItem(BRANDING_CACHE_KEY);
    const entry = raw ? (JSON.parse(raw) as BrandingCacheEntry) : null;

    if (!isFreshBrandingCacheEntry(entry) || !isValidBrandingPayload(entry.data)) {
      clearBrandingCache();
      return null;
    }

    return normalizeBranding(entry.data);
  } catch {
    clearBrandingCache();
    return null;
  }
}

export function writeBrandingCache(branding: BrandingSettings) {
  try {
    localStorage.setItem(
      BRANDING_CACHE_KEY,
      JSON.stringify({ data: branding, cachedAt: Date.now() }),
    );
  } catch {
    // Ignore storage failures and keep runtime branding applied in memory.
  }
}