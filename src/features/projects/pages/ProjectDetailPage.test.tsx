import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import ProjectDetailPage from "@/features/projects/pages/ProjectDetailPage";
import { translations } from "@/i18n/translations";

const useProjectMock = vi.fn();

vi.mock("@/i18n/LanguageContext", () => ({
  useLanguage: () => ({
    language: "en",
    dir: "ltr",
    t: translations.en,
  }),
}));

vi.mock("@/features/projects/api/useProjects", () => ({
  useProject: (...args: unknown[]) => useProjectMock(...args),
}));

vi.mock("wouter", () => ({
  Link: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
  useRoute: () => [true, { id: "999" }],
}));

describe("ProjectDetailPage", () => {
  beforeEach(() => {
    useProjectMock.mockReset();
  });

  it("renders the project not-found state for an invalid project route", () => {
    useProjectMock.mockReturnValue({ data: undefined, isLoading: false });

    render(<ProjectDetailPage />);

    expect(screen.getByRole("heading", { name: "Project not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Return to Projects" })).toHaveAttribute("href", "/projects");
  });
});