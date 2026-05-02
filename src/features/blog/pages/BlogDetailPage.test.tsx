import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import BlogDetailPage from "@/features/blog/pages/BlogDetailPage";
import { translations } from "@/i18n/translations";

const useBlogPostMock = vi.fn();

vi.mock("@/i18n/LanguageContext", () => ({
  useLanguage: () => ({
    language: "en",
    dir: "ltr",
    t: translations.en,
  }),
}));

vi.mock("@/features/blog/api/useBlogPosts", () => ({
  useBlogPost: (...args: unknown[]) => useBlogPostMock(...args),
}));

vi.mock("wouter", () => ({
  Link: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
  useRoute: () => [true, { id: "999" }],
}));

describe("BlogDetailPage", () => {
  beforeEach(() => {
    useBlogPostMock.mockReset();
  });

  it("renders the blog not-found state for an invalid article route", () => {
    useBlogPostMock.mockReturnValue({ data: undefined, isLoading: false });

    render(<BlogDetailPage />);

    expect(screen.getByRole("heading", { name: "Article not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Return to Blog" })).toHaveAttribute("href", "/blog");
  });
});