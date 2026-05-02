import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import AdminPage from "@/features/admin/pages/AdminPage";
import { ApiError } from "@/lib/custom-fetch";

const useAdminSessionMock = vi.fn();
const mutateLoginMock = vi.fn();
const mutateLogoutMock = vi.fn();

vi.mock("@/features/admin/api/useAdminSession", () => ({
  useAdminSession: (...args: unknown[]) => useAdminSessionMock(...args),
  useAdminLogin: () => ({
    mutateAsync: (...args: unknown[]) => mutateLoginMock(...args),
    isPending: false,
  }),
  useAdminLogout: () => ({
    mutateAsync: (...args: unknown[]) => mutateLogoutMock(...args),
    isPending: false,
  }),
}));

vi.mock("@/features/admin/components/AdminDashboard", () => ({
  default: () => <div>admin dashboard</div>,
}));

describe("AdminPage", () => {
  it("shows the invalid password state when login returns a 401", async () => {
    useAdminSessionMock.mockReturnValue({
      data: { isAuthenticated: false, expiresAt: null },
      isLoading: false,
    });
    mutateLoginMock.mockRejectedValueOnce(
      new ApiError(new Response(null, { status: 401, statusText: "Unauthorized" }), null, {
        method: "POST",
        url: "/api/admin/login",
      }),
    );

    const user = userEvent.setup();
    render(<AdminPage />);

    await waitFor(() => {
      expect(screen.queryByText("Checking admin session…")).not.toBeInTheDocument();
    });

    await user.type(screen.getByPlaceholderText("Enter admin password"), "wrong-password");
    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(await screen.findByText("Invalid password")).toBeInTheDocument();
  });

  it("returns to the login card when the admin session expires", async () => {
    useAdminSessionMock
      .mockReturnValueOnce({
        data: { isAuthenticated: true, expiresAt: null },
        isLoading: false,
      })
      .mockReturnValueOnce({
        data: { isAuthenticated: false, expiresAt: null },
        isLoading: false,
      });

    const { rerender } = render(<AdminPage />);

    expect(screen.getByText("admin dashboard")).toBeInTheDocument();

    rerender(<AdminPage />);

    expect(await screen.findByPlaceholderText("Enter admin password")).toBeInTheDocument();
    expect(screen.queryByText("admin dashboard")).not.toBeInTheDocument();
  });
});