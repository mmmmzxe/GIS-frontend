import type { AnchorHTMLAttributes } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import Navbar from "@/components/layout/Navbar";
import { LanguageProvider } from "@/i18n/LanguageContext";

vi.mock("@/features/branding/providers/ThemeProvider", () => ({
  useTheme: () => ({ branding: { logoUrl: null } }),
}));

vi.mock("wouter", () => {
  return {
    Link: ({ href, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
      <a href={href} {...props}>
        {children}
      </a>
    ),
    useLocation: () => ["/", vi.fn()],
  };
});

describe("Navbar", () => {
  it("opens the mobile menu and closes it on Escape", async () => {
    const user = userEvent.setup();

    render(
      <LanguageProvider>
        <Navbar />
      </LanguageProvider>,
    );

    const toggle = screen.getByRole("button", { name: "Open navigation menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await user.click(toggle);

    expect(screen.getByRole("dialog", { name: "Mobile navigation" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Close navigation menu" })).toHaveAttribute("aria-expanded", "true");

    await user.keyboard("{Escape}");

    expect(screen.queryByRole("dialog", { name: "Mobile navigation" })).not.toBeInTheDocument();
  });
});