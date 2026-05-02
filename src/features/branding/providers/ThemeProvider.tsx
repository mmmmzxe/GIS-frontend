import { createContext, useContext, type ReactNode } from "react";
import { useResolvedBranding } from "@/features/branding/hooks/useResolvedBranding";
import { DEFAULT_BRANDING, type BrandingSettings } from "@/features/branding/model/branding";

interface ThemeContextValue {
  branding: BrandingSettings;
  theme: "light" | "dark";
  isLoading: boolean;
  refetch: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  branding: DEFAULT_BRANDING,
  theme: "dark",
  isLoading: true,
  refetch: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { branding, isLoading, refetch } = useResolvedBranding();

  return (
    <ThemeContext.Provider
      value={{
        branding,
        theme: branding.defaultTheme,
        isLoading,
        refetch,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}