import { test, expect } from "@playwright/test";

test("every page shares the same fonts and footer colour", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("#welcome-heading")).toHaveCSS("font-family", /Proza Libre/);
  await expect(page.locator("#welcome-heading em")).toHaveCSS("font-family", /Kaushan Script/);
  for (const route of ["/", "/menu", "/about", "/gallery", "/contact"]) {
    await page.goto(route);
    await expect(page.locator("h1")).toHaveCSS("font-family", /Proza Libre/);
    await expect(page.locator("h1 em")).toHaveCSS("font-family", /Kaushan Script/);
    await expect(page.locator("body")).toHaveCSS("font-family", /Montserrat/);
    await expect(page.locator(".site-footer h2")).toHaveCSS("font-family", /Proza Libre/);
    await expect(page.locator(".site-footer")).toHaveCSS("background-color", "rgb(87, 32, 49)");
  }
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
  await favourites.getByRole("button", { name: "Drinks", exact: true }).click();
  await expect(favourites.locator(".product-card")).toHaveCount(2);
  await expect(favourites.locator(".product-meta > span:first-child")).toHaveText([
    "Drinks",
    "Drinks",
  ]);
  await expect(
    favourites.locator(".product-card:not(.product-card-cutout)").first().locator("img"),
  ).not.toHaveAttribute("src", /cutouts/);
  await favourites.getByRole("button", { name: "All", exact: true }).click();
  await expect(favourites.locator(".product-card-cutout")).toHaveCount(4);
});

test("no visible text is smaller than 12px outside the logo", async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/", "/menu", "/about", "/gallery", "/contact"]) {
      await page.goto(route);
      const small = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>("body *")]
          .filter(
            (el) =>
              el.offsetParent &&
              !el.closest(".logo, nextjs-portal") &&
              [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent?.trim()) &&
              parseFloat(getComputedStyle(el).fontSize) < 12,
          )
          .map((el) => el.textContent?.trim().slice(0, 40)),
      );
      expect(small, `${route} at ${width}px`).toEqual([]);
    }
  }
});
