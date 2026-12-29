import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("home gallery uses two edge-to-edge moving photo rows and pauses on hover", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  const section = page.getByTestId("home-gallery");
  await section.scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  await expect(section).toHaveAttribute("data-playing", "true");
  const bounds = await section.boundingBox();
  expect(bounds?.x).toBe(0);
  expect(bounds?.width).toBe(1440);
  await expect(section.locator('[data-testid^="gallery-row-"]')).toHaveCount(2);
  const firstTrack = page.getByTestId("gallery-row-1").locator(":scope > div");
  const secondTrack = page.getByTestId("gallery-row-2").locator(":scope > div");
  await expect(firstTrack).toHaveCSS("animation-direction", "normal");
  await expect(secondTrack).toHaveCSS("animation-direction", "reverse");
  const transform = await firstTrack.evaluate((el) => getComputedStyle(el).transform);
  await expect
    .poll(() => firstTrack.evaluate((el) => getComputedStyle(el).transform))
    .not.toBe(transform);
  await section.hover();
  await expect(section).toHaveAttribute("data-playing", "false");
  await expect(firstTrack).toHaveCSS("animation-play-state", "paused");
  await section.getByRole("button", { name: "Pause gallery" }).click();
  await expect(section.getByRole("button", { name: "Play gallery" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(section.getByRole("link", { name: "Explore the gallery" })).toHaveAttribute(
    "href",
    "/gallery",
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(1440);
});

test("ribbon photographs open the shared lightbox and return focus", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const section = page.getByTestId("home-gallery");
  const photo = section.getByRole("button", { name: "Enlarge One more little bite" });
  await photo.focus();
  await expect(photo).toBeInViewport();
  await photo.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("One more little bite");
  await expect(dialog).toContainText("4 / 7");
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toContainText("The sweet little details");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(photo).toBeFocused();
  const clone = section.locator('[data-gallery-copy="1"] button').first();
  await clone.click({ force: true });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
});

test("mobile ribbon respects reduced motion, keeps duplicates out of keyboard order and stays accessible", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  const section = page.getByTestId("home-gallery");
  await section.scrollIntoViewIfNeeded();
  await expect(section).toHaveAttribute("data-playing", "false");
  await expect(section.getByRole("button", { name: "Pause gallery" })).toHaveCount(0);
  await expect(section.locator('[data-gallery-copy="0"] button')).toHaveCount(7);
  for (const clone of await section
    .locator('[data-gallery-copy="1"] button,[data-gallery-copy="2"] button')
    .all()) {
    await expect(clone).toHaveAttribute("tabindex", "-1");
  }
  await expect(page.getByTestId("gallery-row-1").locator(":scope > div")).toHaveCSS(
    "animation-name",
    "none",
  );
  const first = section.getByRole("button", { name: "Enlarge A little berry indulgence" });
  await first.focus();
  await expect(first).toBeInViewport();
  const audit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(audit.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual(
    [],
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  expect(errors).toEqual([]);
});
