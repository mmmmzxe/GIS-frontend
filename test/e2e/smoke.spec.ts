import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/branding", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        primaryColor: "#0f172a",
        secondaryColor: "#22c55e",
        accentColor: "#f59e0b",
        logoUrl: null,
        companyName: "GIS",
        tagline: "Integrated security systems",
      }),
    });
  });
});

test("supports basic routing and language toggle on the public app", async ({ page }) => {
  await page.route("**/api/projects?*", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([]),
    });
  });

  await page.route("**/api/clients", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([]),
    });
  });

  await page.goto("/");

  const navigation = page.getByRole("navigation").first();

  await expect(navigation.getByRole("link", { name: "Services" })).toBeVisible();

  await page.getByRole("button", { name: /switch language to arabic/i }).first().click();

  await expect(navigation.getByRole("link", { name: "خدماتنا" })).toBeVisible();

  await page.goto("/does-not-exist");
  await expect(page.getByRole("heading", { name: "404 Page Not Found" })).toBeVisible();
});

test("shows the invalid password state for admin login failures", async ({ page }) => {
  await page.route("**/api/admin/session", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ authenticated: false }),
    });
  });

  await page.route("**/api/admin/login", async (route) => {
    await route.fulfill({
      status: 401,
      contentType: "application/json",
      body: JSON.stringify({ message: "Unauthorized" }),
    });
  });

  await page.goto("/admin");

  await page.getByPlaceholder("Enter admin password").fill("wrong-password");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page.getByText("Invalid password")).toBeVisible();
});

test("keeps contact validation client-side before submission", async ({ page }) => {
  await page.goto("/contact");

  await page.getByRole("button", { name: "Send Message" }).click();

  await expect(page.getByText("Name must be at least 2 characters")).toBeVisible();
  await expect(page.getByText("Invalid email address")).toBeVisible();
  await expect(page.getByText("Message must be at least 10 characters")).toBeVisible();
});