import { test, expect } from "@playwright/test";

test("reference-inspired fonts apply below the hero while the hero and other pages retain their typography", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("#welcome-heading")).toHaveCSS("font-family", /Proza Libre/);
  await expect(page.locator("#welcome-heading em")).toHaveCSS("font-family", /Kaushan Script/);
  await expect(page.locator('[data-home-style="playful"]')).toHaveCSS("font-family", /Montserrat/);
  await expect(page.getByTestId("home-hero").locator("h1")).toHaveCSS("font-family", /Fraunces/);
  await expect(page.locator(".site-footer .footer-top h2")).toHaveCSS("font-family", /Proza Libre/);
  await page.goto("/about");
  await expect(page.locator("h1")).toHaveCSS("font-family", /Fraunces/);
});

test("one consolidated menu supports cutouts, category filtering and product details", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const favourites = page.locator("#favourites");
  await expect(page.locator(".menu-explorer")).toHaveCount(1);
  await expect(favourites.locator(".product-card")).toHaveCount(4);
  await expect(favourites.getByRole("link", { name: "Discover the full menu" })).toHaveAttribute(
    "href",
    "/menu",
  );
  const trigger = favourites.getByRole("button", {
    name: "View details of Strawberry Cheesecake",
    exact: true,
  });
  await expect(trigger.locator("img")).toHaveAttribute("src", /cutouts/);
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await expect(
    dialog.getByRole("heading", { name: "Strawberry Cheesecake", exact: true }),
  ).toHaveCSS("font-size", "32px");
  await expect(dialog).toContainText("LKR 1,450");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await favourites.getByRole("button", { name: "Beverages", exact: true }).click();
  await expect(favourites.locator(".product-card")).toHaveCount(4);
  await expect(favourites.locator(".product-meta > span:first-child")).toHaveText([
    "Beverages",
    "Beverages",
    "Beverages",
    "Beverages",
  ]);
  await expect(
    favourites.locator(".product-card:not(.product-card-cutout)").first().locator("img"),
  ).not.toHaveAttribute("src", /cutouts/);
  await favourites.getByRole("button", { name: "All", exact: true }).click();
  await expect(favourites.locator(".product-card-cutout")).toHaveCount(4);
});
