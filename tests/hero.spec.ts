import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("hero fills the first screen with transparent navigation and usable links", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const hero = page.getByTestId("home-hero");
  await expect(hero).toBeVisible();
  const bounds = await hero.boundingBox();
  expect(bounds?.width).toBe(1440);
  expect((bounds?.y || 0) + (bounds?.height || 0)).toBe(1000);
  await expect(page.locator("header")).toHaveClass(/site-header-home/);
  await expect(page.locator("header")).not.toHaveClass(/is-scrolled/);
  await expect(page.locator("header .logo")).toHaveCSS("color", "rgb(255, 248, 240)");
  await expect(hero.getByRole("link", { name: "Explore Our Menu" })).toHaveAttribute(
    "href",
    "/menu",
  );
  await expect(hero.getByRole("link", { name: "Find Us" })).toHaveAttribute("href", "/contact");
  await hero.getByRole("link", { name: "A little more to love" }).click();
  await expect(page.locator("#favourites")).toBeInViewport();
  await expect(page.locator("header")).toHaveClass(/is-scrolled/);
  await expect(page.locator("header .logo")).toHaveCSS("color", "rgb(185, 28, 53)");
  expect(errors).toEqual([]);
});

test("hero photo selection, wrapping, arrow keys and pause controls work", async ({ page }) => {
  await page.goto("/");
  const hero = page.getByTestId("home-hero");
  const first = hero.getByRole("button", { name: "Show photo 1: Golden waffles, berry dreams" });
  const second = hero.getByRole("button", { name: "Show photo 2: A little slice of happiness" });
  const third = hero.getByRole("button", { name: "Show photo 3: The sweetest little details" });
  await expect(first).toHaveAttribute("aria-pressed", "true");
  await expect(hero.locator("[data-hero-tick]")).toHaveCount(10);
  await expect(hero.getByRole("button", { name: "Next hero photo" })).toHaveCount(0);
  await expect(hero.getByRole("button", { name: "Previous hero photo" })).toHaveCount(0);
  await first.focus();
  await page.keyboard.press("ArrowRight");
  await expect(second).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("ArrowLeft");
  await expect(first).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("ArrowLeft");
  await expect(third).toHaveAttribute("aria-pressed", "true");
  await second.click();
  await expect(second).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("ArrowRight");
  await expect(third).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(hero.getByRole("button", { name: "Pause photo slideshow" })).toBeFocused();
  await hero.getByRole("button", { name: "Pause photo slideshow" }).click();
  await expect(hero.getByRole("button", { name: "Play photo slideshow" })).toBeVisible();
  await expect(hero.getByRole("region", { name: "Strawberry photo slideshow" })).toHaveAttribute(
    "data-playing",
    "false",
  );
  const audit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(audit.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual(
    [],
  );
});

test("hero advances automatically and pauses on hover or explicit pause", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const hero = page.getByTestId("home-hero");
  const scene = hero.getByRole("region", { name: "Strawberry photo slideshow" });
  await page.mouse.move(0, 0);
  await expect(scene).toHaveAttribute("data-playing", "true");
  await page.clock.fastForward(7_100);
  await expect(
    hero.getByRole("button", { name: "Show photo 2: A little slice of happiness" }),
  ).toHaveAttribute("aria-pressed", "true");
  await hero.hover();
  await expect(scene).toHaveAttribute("data-playing", "false");
  await page.clock.fastForward(15_000);
  await expect(
    hero.getByRole("button", { name: "Show photo 2: A little slice of happiness" }),
  ).toHaveAttribute("aria-pressed", "true");
  await hero.getByRole("button", { name: "Pause photo slideshow" }).focus();
  await hero.getByRole("button", { name: "Pause photo slideshow" }).click();
  await page.mouse.move(0, 0);
  await page.locator(".concept-bar").click();
  await page.clock.fastForward(15_000);
  await expect(
    hero.getByRole("button", { name: "Show photo 2: A little slice of happiness" }),
  ).toHaveAttribute("aria-pressed", "true");
});

test("mobile hero fits, supports swipe and respects reduced motion without hydration errors", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  const hero = page.getByTestId("home-hero");
  const scene = hero.getByRole("region", { name: "Strawberry photo slideshow" });
  await expect(scene).toHaveAttribute("data-playing", "false");
  await expect(hero.getByRole("button", { name: "Pause photo slideshow" })).toHaveCount(0);
  await page.clock.fastForward(15_000);
  await expect(
    hero.getByRole("button", { name: "Show photo 1: Golden waffles, berry dreams" }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(hero.locator('[data-active="true"] img')).toHaveCSS("animation-name", "none");
  await scene.evaluate((el) => {
    el.dispatchEvent(
      new TouchEvent("touchstart", {
        bubbles: true,
        touches: [new Touch({ identifier: 1, target: el, clientX: 270, clientY: 300 })],
      }),
    );
    el.dispatchEvent(
      new TouchEvent("touchend", {
        bubbles: true,
        changedTouches: [new Touch({ identifier: 1, target: el, clientX: 50, clientY: 305 })],
      }),
    );
  });
  await expect(
    hero.getByRole("button", { name: "Show photo 2: A little slice of happiness" }),
  ).toHaveAttribute("aria-pressed", "true");
  const bounds = await hero.boundingBox();
  expect((bounds?.y || 0) + (bounds?.height || 0)).toBe(700);
  const controls = hero.getByRole("group", { name: "Photo slideshow controls" });
  for (const button of await controls.getByRole("button").all()) {
    const rect = await button.boundingBox();
    expect(rect?.x).toBeGreaterThanOrEqual(0);
    expect((rect?.x || 0) + (rect?.width || 0)).toBeLessThanOrEqual(320);
  }
  const audit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(audit.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual(
    [],
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(hero.getByRole("button", { name: "Pause photo slideshow" })).toHaveCSS(
    "opacity",
    "0",
  );
  for (const button of await controls.getByRole("button").all()) {
    const rect = await button.boundingBox();
    expect(rect?.x).toBeGreaterThanOrEqual(0);
    expect((rect?.x || 0) + (rect?.width || 0)).toBeLessThanOrEqual(320);
  }
  await page.locator("#favourites").scrollIntoViewIfNeeded();
  await expect(page.locator("header")).toHaveClass(/is-scrolled/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  expect(errors).toEqual([]);
});

test("hero links to the café's Google rating", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByTestId("home-hero").getByRole("link", { name: /5\.0 from 400\+ Google reviews/ }),
  ).toHaveAttribute("href", /query_place_id=/);
});

test.describe("touch", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });
  for (const number of [2, 3]) {
    test(`first tap on hero photo ${number} works while the slideshow is playing`, async ({
      page,
    }) => {
      await page.goto("/");
      const hero = page.getByTestId("home-hero");
      await expect(
        hero.getByRole("region", { name: "Strawberry photo slideshow" }),
      ).toHaveAttribute("data-playing", "true");
      const button = hero.getByRole("button", { name: `Show photo ${number}` });
      await button.tap();
      await expect(button).toHaveAttribute("aria-pressed", "true", { timeout: 2_000 });
    });
  }
});
