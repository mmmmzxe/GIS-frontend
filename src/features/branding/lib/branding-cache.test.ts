import { describe, expect, it } from "vitest";
import {
  BRANDING_CACHE_KEY,
  BRANDING_CACHE_MAX_AGE_MS,
  readBrandingCache,
} from "@/features/branding/lib/branding-cache";

describe("branding cache", () => {
  it("ignores and clears stale cached branding", () => {
    localStorage.setItem(
      BRANDING_CACHE_KEY,
      JSON.stringify({
        cachedAt: Date.now() - BRANDING_CACHE_MAX_AGE_MS - 1,
        data: {
          id: 7,
          primaryColor: "#112233",
          secondaryColor: "#445566",
          accentColor: "#778899",
          backgroundLight: "#fafafa",
          backgroundDark: "#111111",
          textLight: "#222222",
          textDark: "#f5f5f5",
          logoUrl: null,
          defaultTheme: "light",
          autoBranding: false,
          updatedAt: "2026-04-21T00:00:00.000Z",
        },
      }),
    );

    expect(readBrandingCache()).toBeNull();
    expect(localStorage.getItem(BRANDING_CACHE_KEY)).toBeNull();
  });

  it("ignores and clears malformed cached branding", () => {
    localStorage.setItem(
      BRANDING_CACHE_KEY,
      JSON.stringify({
        cachedAt: Date.now(),
        data: {
          id: 7,
          primaryColor: "rgb(1,2,3)",
          secondaryColor: "#445566",
          accentColor: "#778899",
          backgroundLight: "#fafafa",
          backgroundDark: "#111111",
          textLight: "#222222",
          textDark: "#f5f5f5",
          logoUrl: null,
          defaultTheme: "light",
          autoBranding: false,
          updatedAt: "2026-04-21T00:00:00.000Z",
        },
      }),
    );

    expect(readBrandingCache()).toBeNull();
    expect(localStorage.getItem(BRANDING_CACHE_KEY)).toBeNull();
  });
});