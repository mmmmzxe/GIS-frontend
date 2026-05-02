import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ThemeProvider, useTheme } from "@/features/branding/providers/ThemeProvider";

const useBrandingSettingsMock = vi.fn();

vi.mock("@/features/branding/api/useBrandingSettings", () => ({
  useBrandingSettings: (...args: unknown[]) => useBrandingSettingsMock(...args),
}));

function ThemeConsumer() {
  const { branding, theme } = useTheme();
  return (
    <div>
      <span>{theme}</span>
      <span>{branding.primaryColor}</span>
    </div>
  );
}

describe("ThemeProvider", () => {
  it("uses cached branding when the API has not resolved yet", () => {
    localStorage.setItem(
      "gis_theme_cache",
      JSON.stringify({
        cachedAt: Date.now(),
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

    useBrandingSettingsMock.mockReturnValue({
      data: undefined,
      isLoading: false,
      refetch: vi.fn(),
    });

    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );

    expect(screen.getByText("light")).toBeInTheDocument();
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(document.documentElement.style.getPropertyValue("--brand-primary")).toBe("#112233");
  });
});