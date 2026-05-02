import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import ServiceDetailPage from "@/features/services/pages/ServiceDetailPage";
import { translations } from "@/i18n/translations";

const useServiceMock = vi.fn();

vi.mock("@/i18n/LanguageContext", () => ({
  useLanguage: () => ({
    language: "en",
    dir: "ltr",
    t: translations.en,
  }),
}));

vi.mock("@/features/services/api/useServices", () => ({
  useService: (...args: unknown[]) => useServiceMock(...args),
}));

vi.mock("wouter", () => ({
  Link: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
  useRoute: () => [true, { id: "999" }],
}));

describe("ServiceDetailPage", () => {
  beforeEach(() => {
    useServiceMock.mockReset();
  });

  it("renders the service not-found state for an invalid service route", () => {
    useServiceMock.mockReturnValue({ data: undefined, isLoading: false });

    render(<ServiceDetailPage />);

    expect(screen.getByRole("heading", { name: "Service not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Return to Services" })).toHaveAttribute("href", "/services");
  });
});