import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import ContactPage from "@/features/contact/pages/ContactPage";
import { LanguageProvider } from "@/i18n/LanguageContext";

const mutateMock = vi.fn();
const toastMock = vi.fn();

vi.mock("@/features/contact/api/useContactForm", () => {
  return {
    useContactForm: () => ({
      mutate: (...args: unknown[]) => mutateMock(...args),
      isPending: false,
    }),
  };
});

vi.mock("@/shared/hooks/use-toast", () => ({
  useToast: () => ({ toast: toastMock }),
}));

describe("ContactPage", () => {
  beforeEach(() => {
    mutateMock.mockReset();
    toastMock.mockReset();
  });

  it("submits successfully and resets the form", async () => {
    mutateMock.mockImplementation((_payload, options) => {
      options?.onSuccess?.();
    });

    const user = userEvent.setup();

    render(
      <LanguageProvider>
        <ContactPage />
      </LanguageProvider>,
    );

    await user.type(screen.getByLabelText("Full Name"), "John Doe");
    await user.type(screen.getByLabelText("Email Address"), "john@example.com");
    await user.type(screen.getByLabelText("Phone Number"), "+20 123 456 7890");
    await user.type(screen.getByLabelText("Your Message"), "Need a consultation for a new security installation.");
    await user.click(screen.getByRole("button", { name: "Send Message" }));

    await waitFor(() => {
      expect(mutateMock).toHaveBeenCalledWith(
        {
          data: {
            name: "John Doe",
            email: "john@example.com",
            phone: "+20 123 456 7890",
            message: "Need a consultation for a new security installation.",
          },
        },
        expect.objectContaining({
          onSuccess: expect.any(Function),
          onError: expect.any(Function),
        }),
      );
    });

    expect(toastMock).toHaveBeenCalledWith({ title: "Message sent successfully!" });

    await waitFor(() => {
      expect(screen.getByLabelText("Full Name")).toHaveValue("");
      expect(screen.getByLabelText("Email Address")).toHaveValue("");
      expect(screen.getByLabelText("Phone Number")).toHaveValue("");
      expect(screen.getByLabelText("Your Message")).toHaveValue("");
    });
  });

  it("shows an error toast and keeps the form values on submit failure", async () => {
    mutateMock.mockImplementation((_payload, options) => {
      options?.onError?.(new Error("request failed"));
    });

    const user = userEvent.setup();

    render(
      <LanguageProvider>
        <ContactPage />
      </LanguageProvider>,
    );

    await user.type(screen.getByLabelText("Full Name"), "Jane Doe");
    await user.type(screen.getByLabelText("Email Address"), "jane@example.com");
    await user.type(screen.getByLabelText("Your Message"), "Please call me back about a service contract renewal.");
    await user.click(screen.getByRole("button", { name: "Send Message" }));

    await waitFor(() => {
      expect(mutateMock).toHaveBeenCalled();
    });

    expect(toastMock).toHaveBeenCalledWith({
      title: "Failed to send message. Please try again.",
      variant: "destructive",
    });
    expect(screen.getByLabelText("Full Name")).toHaveValue("Jane Doe");
    expect(screen.getByLabelText("Email Address")).toHaveValue("jane@example.com");
    expect(screen.getByLabelText("Your Message")).toHaveValue("Please call me back about a service contract renewal.");
  });
});