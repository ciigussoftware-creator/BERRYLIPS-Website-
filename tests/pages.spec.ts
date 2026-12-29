import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const prefix = "/BERRYLIPS-Website-";

test("all exported pages load directly with prefixed assets and public metadata", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.url().startsWith("http://127.0.0.1:4173") && response.status() >= 400) {
      errors.push(`${response.status()} ${response.url()}`);
    }
  });
  for (const route of ["/", "/menu/", "/about/", "/gallery/", "/contact/"]) {
    const response = await page.goto(`${prefix}${route}`);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      "https://ciigussoftware-creator.github.io/BERRYLIPS-Website-/images/hero/waffle.webp",
    );
    for (const image of await page.locator('main img:not([alt=""])').all()) {
      await image.evaluate((element: HTMLImageElement) => {
        element.loading = "eager";
      });
      await expect(image).toHaveJSProperty("complete", true);
      expect(
        await image.evaluate((element: HTMLImageElement) => element.naturalWidth),
      ).toBeGreaterThan(0);
      expect(await image.getAttribute("src")).toMatch(/^\/BERRYLIPS-Website-\/images\//);
    }
    await page.reload();
    await expect(page.locator("h1")).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test("exported client navigation, filters, dialogs and gallery work below the repository path", async ({
  page,
}) => {
  await page.goto(`${prefix}/`);
  await expect(page.locator(".site-header")).toHaveClass(/site-header-home/);
  await page
    .getByRole("navigation", { name: "Main navigation", exact: true })
    .getByRole("link", { name: "Menu", exact: true })
    .click();
  await expect(page).toHaveURL(new RegExp(`${prefix}/menu/$`));
  await page.getByRole("button", { name: "Desserts", exact: true }).click();
  await expect(page.locator(".product-card")).toHaveCount(5);
  await page
    .getByRole("button", { name: "View details of Strawberry Waffle", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toContainText("LKR 1,650");
  await page.keyboard.press("Escape");
  await page
    .getByRole("navigation", { name: "Main navigation", exact: true })
    .getByRole("link", { name: "Gallery", exact: true })
    .click();
  await expect(page).toHaveURL(new RegExp(`${prefix}/gallery/$`));
  await page.getByRole("button", { name: "Enlarge A little berry indulgence" }).click();
  await expect(page.getByRole("dialog")).toContainText("1 / 7");
  await page.getByRole("button", { name: "Next image" }).click();
  await expect(page.getByRole("dialog")).toContainText("2 / 7");
});

test("static homepage fits mobile widths and keeps accessible navigation", async ({ page }) => {
  await page.goto(`${prefix}/`);
  for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "05 Contact" })
    .click();
  await expect(page).toHaveURL(new RegExp(`${prefix}/contact/$`));
  const audit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(audit.violations.map((violation) => violation.id)).toEqual([]);
});
