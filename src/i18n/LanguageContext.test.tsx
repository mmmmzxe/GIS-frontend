import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { LanguageProvider, useLanguage } from "@/i18n/LanguageContext";

function LanguageConsumer() {
  const { language, dir, setLanguage } = useLanguage();

  return (
    <div>
      <span>{language}</span>
      <span>{dir}</span>
      <button type="button" onClick={() => setLanguage(language === "en" ? "ar" : "en")}>
        toggle
      </button>
    </div>
  );
}

describe("LanguageContext", () => {
  it("initializes from localStorage and syncs document attributes when language changes", async () => {
    localStorage.setItem("gis_lang", "en");
    const user = userEvent.setup();

    render(
      <LanguageProvider>
        <LanguageConsumer />
      </LanguageProvider>,
    );

    expect(screen.getByText("en")).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("en");
    expect(document.documentElement.dir).toBe("ltr");

    await user.click(screen.getByRole("button", { name: "toggle" }));

    expect(screen.getByText("ar")).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("ar");
    expect(document.documentElement.dir).toBe("rtl");
    expect(localStorage.getItem("gis_lang")).toBe("ar");
  });
});