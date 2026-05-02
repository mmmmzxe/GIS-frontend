import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import HomePage from "@/features/home/pages/HomePage";

const useHomeContentMock = vi.fn();

vi.mock("@/features/home/api/useHomeContent", () => ({
  useHomeContent: (...args: unknown[]) => useHomeContentMock(...args),
}));

vi.mock("@/features/home/components/HeroSection", () => ({
  default: () => <div>Hero Section</div>,
}));

vi.mock("@/features/home/components/TickerStrip", () => ({
  default: () => <div>Ticker Strip</div>,
}));

vi.mock("@/features/home/components/ServicesSection", () => ({
  default: () => <div>Services Section</div>,
}));

vi.mock("@/features/home/components/NumbersBand", () => ({
  default: () => <div>Numbers Band</div>,
}));

vi.mock("@/features/home/components/AboutTeaserSection", () => ({
  default: () => <div>About Teaser</div>,
}));

vi.mock("@/features/home/components/ProjectsShowcaseSection", () => ({
  default: ({ projects }: { projects: Array<{ id: number }> }) => <div>Projects Section: {projects.length}</div>,
}));

vi.mock("@/features/home/components/ClientsMarqueeSection", () => ({
  default: ({ clients }: { clients: Array<{ id: number }> }) => <div>Clients Section: {clients.length}</div>,
}));

vi.mock("@/features/home/components/CallToActionSection", () => ({
  default: () => <div>Call To Action</div>,
}));

describe("HomePage", () => {
  beforeEach(() => {
    useHomeContentMock.mockReset();
  });

  it("renders the core home sections and hides optional sections when data is absent", async () => {
    useHomeContentMock.mockReturnValue({
      featuredProjects: [],
      clients: [],
      isLoadingProjects: false,
      isLoadingClients: false,
    });

    render(<HomePage />);

    expect(screen.getByText("Hero Section")).toBeInTheDocument();
    expect(screen.getByText("Ticker Strip")).toBeInTheDocument();
    expect(await screen.findByText("Services Section")).toBeInTheDocument();
    expect(await screen.findByText("Numbers Band")).toBeInTheDocument();
    expect(await screen.findByText("About Teaser")).toBeInTheDocument();
    expect(await screen.findByText("Call To Action")).toBeInTheDocument();
    expect(screen.queryByText(/Projects Section:/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Clients Section:/)).not.toBeInTheDocument();
  });

  it("renders optional project and client sections when content exists or is still loading", async () => {
    useHomeContentMock.mockReturnValue({
      featuredProjects: [{ id: 1 }],
      clients: [],
      isLoadingProjects: false,
      isLoadingClients: true,
    });

    render(<HomePage />);

    expect(await screen.findByText("Projects Section: 1")).toBeInTheDocument();
    expect(await screen.findByText("Clients Section: 0")).toBeInTheDocument();
  });
});