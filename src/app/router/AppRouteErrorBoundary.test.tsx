import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AppRouteErrorBoundary } from "@/app/router/AppRouteErrorBoundary";

function CrashingRoute() {
  throw new Error("boom");
}

describe("AppRouteErrorBoundary", () => {
  it("shows a stable fallback when a route crashes", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    render(
      <AppRouteErrorBoundary resetKey="/broken">
        <CrashingRoute />
      </AppRouteErrorBoundary>,
    );

    expect(screen.getByRole("heading", { name: "Page failed to load" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go home" })).toHaveAttribute("href", "/");
  });

  it("recovers after the reset key changes", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    const { rerender } = render(
      <AppRouteErrorBoundary resetKey="/broken">
        <CrashingRoute />
      </AppRouteErrorBoundary>,
    );

    expect(screen.getByRole("heading", { name: "Page failed to load" })).toBeInTheDocument();

    rerender(
      <AppRouteErrorBoundary resetKey="/healthy">
        <div>Healthy route</div>
      </AppRouteErrorBoundary>,
    );

    expect(await screen.findByText("Healthy route")).toBeInTheDocument();
  });

  it("retries the current route when the user requests another render", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    const user = userEvent.setup();
    const { rerender } = render(
      <AppRouteErrorBoundary resetKey="/broken">
        <CrashingRoute />
      </AppRouteErrorBoundary>,
    );

    expect(screen.getByRole("heading", { name: "Page failed to load" })).toBeInTheDocument();

    rerender(
      <AppRouteErrorBoundary resetKey="/broken">
        <div>Retry route</div>
      </AppRouteErrorBoundary>,
    );

    await user.click(screen.getByRole("button", { name: "Try again" }));

    expect(await screen.findByText("Retry route")).toBeInTheDocument();
  });
});