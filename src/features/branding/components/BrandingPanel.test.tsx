import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import BrandingPanel from "@/features/branding/components/BrandingPanel";
import type { BrandingSettings } from "@/features/branding/model/branding";

const refetchMock = vi.fn();
const updateBrandingMutateMock = vi.fn();
const extractBrandingMutateMock = vi.fn();
const requestUploadUrlMock = vi.fn();
const createObjectUrlMock = vi.fn();
const revokeObjectUrlMock = vi.fn();

const brandingFixture: BrandingSettings = {
  id: 7,
  primaryColor: "#C8A000",
  secondaryColor: "#CC2200",
  accentColor: "#C8A000",
  backgroundLight: "#F8F6F1",
  backgroundDark: "#080808",
  textLight: "#0A0A0B",
  textDark: "#FAFAFA",
  logoUrl: null,
  defaultTheme: "dark",
  autoBranding: false,
  updatedAt: "2026-04-21T00:00:00.000Z",
};

vi.mock("@/features/branding/providers/ThemeProvider", () => ({
  useTheme: () => ({
    branding: brandingFixture,
    refetch: refetchMock,
  }),
}));

vi.mock("@/features/branding/api/useBrandingSettings", () => ({
  useBrandingUpdate: () => ({
    mutateAsync: (...args: unknown[]) => updateBrandingMutateMock(...args),
  }),
  useBrandingColorExtraction: () => ({
    mutateAsync: (...args: unknown[]) => extractBrandingMutateMock(...args),
  }),
}));

vi.mock("@/lib/admin-client", () => ({
  requestUploadUrl: (...args: unknown[]) => requestUploadUrlMock(...args),
}));

Object.defineProperty(URL, "createObjectURL", {
  writable: true,
  value: (...args: unknown[]) => createObjectUrlMock(...args),
});

Object.defineProperty(URL, "revokeObjectURL", {
  writable: true,
  value: (...args: unknown[]) => revokeObjectUrlMock(...args),
});

describe("BrandingPanel", () => {
  it("saves branding changes and refreshes the active theme", async () => {
    updateBrandingMutateMock.mockResolvedValueOnce({});

    const user = userEvent.setup();
    render(<BrandingPanel />);

    const colorInputs = screen.getAllByPlaceholderText("#rrggbb");

    await user.clear(colorInputs[0]);
    await user.type(colorInputs[0], "#112233");
    await user.click(screen.getByRole("button", { name: "Save Branding Settings" }));

    await waitFor(() => {
      expect(updateBrandingMutateMock).toHaveBeenCalledWith({
        data: expect.objectContaining({
          primaryColor: "#112233",
        }),
      });
    });

    expect(await screen.findByText("Settings saved and applied to all visitors")).toBeInTheDocument();
    expect(refetchMock).toHaveBeenCalledTimes(1);
  });

  it("shows an error state when branding save fails", async () => {
    updateBrandingMutateMock.mockRejectedValueOnce(new Error("save failed"));

    const user = userEvent.setup();
    render(<BrandingPanel />);

    await user.click(screen.getByRole("button", { name: "Save Branding Settings" }));

    expect(await screen.findByText("Failed to save settings")).toBeInTheDocument();
    expect(refetchMock).not.toHaveBeenCalled();
  });

  it("shows an upload error and skips palette extraction when storage upload fails", async () => {
    createObjectUrlMock.mockReturnValueOnce("blob:logo-preview");
    requestUploadUrlMock.mockResolvedValueOnce({
      uploadURL: "https://storage.example/upload",
      objectPath: "/uploads/logo.png",
    });

    const fetchMock = vi.fn().mockResolvedValueOnce({ ok: false });
    vi.stubGlobal("fetch", fetchMock);

    const user = userEvent.setup();
    const { container } = render(<BrandingPanel />);
    const fileInput = container.querySelector('input[type="file"]');

    if (!(fileInput instanceof HTMLInputElement)) {
      throw new Error("Expected branding file input to be rendered");
    }

    const file = new File(["logo"], "logo.png", { type: "image/png" });
    await user.upload(fileInput, file);

    expect(await screen.findByText("Upload to storage failed. Please try again.")).toBeInTheDocument();
    expect(requestUploadUrlMock).toHaveBeenCalledWith({
      name: "logo.png",
      size: file.size,
      contentType: "image/png",
    });
    expect(fetchMock).toHaveBeenCalledWith("https://storage.example/upload", {
      method: "PUT",
      headers: { "Content-Type": "image/png" },
      body: file,
    });
    expect(extractBrandingMutateMock).not.toHaveBeenCalled();
  });
});