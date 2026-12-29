import { test, expect, type Locator, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const routes = ["/", "/menu", "/about", "/gallery", "/contact"];

async function inspectImage(image: Locator) {
  // Focus brings a ribbon's original photo into view without targeting decorative loop copies.
  await image.evaluate((element) => element.closest("button")?.focus());
  await image.scrollIntoViewIfNeeded();
  await expect(image).toHaveJSProperty("complete", true);
  expect(await image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(
    0,
  );
}

async function resetScreenshotPosition(page: Page) {
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    document.querySelectorAll('[data-testid^="gallery-row-"]').forEach((row) => {
      row.scrollLeft = 0;
    });
    window.scrollTo(0, 0);
  });
  await page.evaluate(async () => {
    const heroImage = document.querySelector<HTMLImageElement>(
      '[data-testid="home-hero"] [data-active="true"] img',
    );
    if (heroImage) await heroImage.decode();
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
    );
  });
}

for (const route of routes) {
  test(`${route} loads with accessible structure, local images and private SEO`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.emulateMedia({ reducedMotion: "reduce" });
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    expect(response?.headers()["x-robots-tag"]).toContain("noindex");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      /waffle.webp/,
    );
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    for (const image of await page.locator('main img:not([alt=""])').all()) {
      await inspectImage(image);
    }
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      audit.violations.map((v) => ({
        id: v.id,
        description: v.description,
        nodes: v.nodes.map((n) => n.target),
      })),
    ).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("menu filters, search, reset and product dialogs work", async ({ page }) => {
  await page.goto("/menu");
  await expect(page.locator(".product-card")).toHaveCount(9);
  const photos = await page
    .locator(".product-card img")
    .evaluateAll((images) => images.map((image) => image.getAttribute("src")));
  expect(new Set(photos).size).toBe(9);
  await page.getByRole("button", { name: "Drinks", exact: true }).click();
  await expect(page.locator(".product-card")).toHaveCount(2);
  await expect(page.getByRole("button", { name: "Drinks", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.getByRole("button", { name: "All", exact: true }).click();
  await page.getByRole("searchbox").fill("milkshake");
  await expect(page.locator(".product-card")).toHaveCount(1);
  const trigger = page.getByRole("button", {
    name: "View details of Strawberry Milkshake",
    exact: true,
  });
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("heading", { name: "Strawberry Milkshake", exact: true }),
  ).toBeVisible();
  await expect(dialog).toContainText("LKR 1,150");
  await expect(dialog).toContainText("ask the café about ingredients and allergens");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await page.getByRole("searchbox").fill("no-such-berry-123");
  await expect(page.getByText("No bites found. Yet.")).toBeVisible();
  await page.getByRole("button", { name: "Explore everything" }).click();
  await expect(page.locator(".product-card")).toHaveCount(9);
  await page.getByRole("button", { name: "Savouries", exact: true }).click();
  await expect(page.locator(".product-card")).toHaveCount(2);
  await page.getByRole("button", { name: "View details of Savoury Cheese Waffle" }).click();
  await expect(page.getByRole("dialog")).toContainText("LKR 1,450");
  await page.getByRole("button", { name: "Close dialog" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("product dialog traps keyboard focus and passes accessibility", async ({ page }) => {
  await page.goto("/menu");
  await page
    .getByRole("button", { name: "View details of Strawberry Cheesecake", exact: true })
    .click();
  for (let i = 0; i < 6; i++) {
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => !!document.activeElement?.closest("dialog"))).toBe(true);
  }
  const audit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(audit.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual(
    [],
  );
});

test("gallery filters, lightbox arrows, keyboard wrap and closing work", async ({ page }) => {
  await page.goto("/gallery");
  await expect(page.locator(".gallery-image")).toHaveCount(7);
  await page.getByRole("button", { name: "Drinks", exact: true }).click();
  await expect(page.locator(".gallery-image")).toHaveCount(1);
  await page.getByRole("button", { name: "Café", exact: true }).click();
  await expect(page.locator(".gallery-image")).toHaveCount(2);
  await page.getByRole("button", { name: "All", exact: true }).click();
  await page.getByRole("button", { name: "Enlarge A little berry indulgence" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("1 / 7");
  await page.getByRole("button", { name: "Next image" }).click();
  await expect(dialog).toContainText("2 / 7");
  await page.keyboard.press("ArrowLeft");
  await expect(dialog).toContainText("1 / 7");
  await page.keyboard.press("ArrowLeft");
  await expect(dialog).toContainText("7 / 7");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Enlarge A little berry indulgence" }),
  ).toBeFocused();
});

test("mobile navigation supports keyboard, page navigation and focus return", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open navigation" })).toBeFocused();
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "02 Menu" })
    .click();
  await expect(page).toHaveURL(/\/menu$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByRole("searchbox")).toBeVisible();
});

test("contact uses supplied details and keeps unverified integrations hidden", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByRole("main")).toContainText("No. 152C4, Stanley Thilakarathna Mawatha");
  await expect(
    page.getByRole("main").getByRole("link", { name: "+94 11 280 9678", exact: true }),
  ).toHaveAttribute("href", "tel:+94112809678");
  await expect(page.getByRole("link", { name: "Get directions" })).toHaveAttribute(
    "href",
    /query_place_id=ChIJXY6jSe9b4joRExupuK8ZN4U/,
  );
  await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0);
  await expect(page.locator("form")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Order Online", exact: true })).toHaveCount(0);
  expect(await page.locator('script[type="application/ld+json"]').count()).toBe(0);
});

test("all pages fit the eight requested viewport widths", async ({ page }) => {
  test.setTimeout(180_000);
  for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of routes) {
      await page.goto(route);
      await page.evaluate(async () => {
        await document.fonts.ready;
      });
      const dimensions = await page.evaluate(() => ({
        width: document.documentElement.clientWidth,
        scroll: document.documentElement.scrollWidth,
      }));
      expect(dimensions.scroll, `${route} overflows at ${width}px`).toBeLessThanOrEqual(
        dimensions.width,
      );
    }
  }
});

test("private robots and sitemap prevent accidental indexing", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Disallow: /");
  const sitemap = await request.get("/sitemap.xml");
  expect(await sitemap.text()).not.toContain("<loc>");
});

test("map loads only on request and keeps precise external directions available", async ({
  page,
}) => {
  await page.goto("/contact");
  await expect(page.locator("iframe")).toHaveCount(0);
  await expect(
    page.getByText("Location illustration · Load Google Maps for precise directions."),
  ).toBeVisible();
  await page.route("https://maps.google.com/**", (route) =>
    route.fulfill({
      status: 200,
      contentType: "text/html",
      body: "<html lang='en'><title>Map integration test</title><body>Map embed requested</body></html>",
    }),
  );
  await page.getByRole("button", { name: "Load Google Maps" }).click();
  await expect(
    page.locator('iframe[title="BERRYLIPS location in Nugegoda on Google Maps"]'),
  ).toHaveAttribute("src", /q=BERRYLIPS%20Nugegoda/);
  await expect(page.getByRole("link", { name: "open in Google Maps ↗" })).toHaveAttribute(
    "href",
    /query_place_id=/,
  );
});

test("mobile menu and lightbox remain accessible and support swipe navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/gallery");
  await page.getByRole("button", { name: "Open navigation" }).click();
  let audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(audit.violations.map((v) => v.id)).toEqual([]);
  await page.keyboard.press("Escape");
  await page.locator(".gallery-image").first().click();
  const surface = page.locator(".lightbox-image");
  await surface.evaluate((el) => {
    el.dispatchEvent(
      new TouchEvent("touchstart", {
        bubbles: true,
        touches: [new Touch({ identifier: 1, target: el, clientX: 260 })],
      }),
    );
    el.dispatchEvent(
      new TouchEvent("touchend", {
        bubbles: true,
        changedTouches: [new Touch({ identifier: 1, target: el, clientX: 60 })],
      }),
    );
  });
  await expect(page.getByRole("dialog")).toContainText("2 / 7");
  await surface.evaluate((el) => {
    el.dispatchEvent(
      new TouchEvent("touchstart", {
        bubbles: true,
        touches: [new Touch({ identifier: 2, target: el, clientX: 60 })],
      }),
    );
    el.dispatchEvent(
      new TouchEvent("touchend", {
        bubbles: true,
        changedTouches: [new Touch({ identifier: 2, target: el, clientX: 260 })],
      }),
    );
  });
  await expect(page.getByRole("dialog")).toContainText("1 / 7");
  audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(audit.violations.map((v) => v.id)).toEqual([]);
});

test("home preview filters work and reduced motion preserves content", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Savouries", exact: true }).click();
  await expect(page.locator(".menu-preview .product-card")).toHaveCount(2);
  await expect(page.locator("h1")).toBeVisible();
  await page.locator(".menu-preview .product-image").first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
});

test("save desktop and mobile demonstration screenshots", async ({ page }) => {
  test.setTimeout(90_000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [name, width, height] of [
    ["desktop", 1440, 1000],
    ["mobile", 390, 844],
  ] as const) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    for (const image of await page.locator('main img:not([alt=""])').all()) {
      await inspectImage(image);
    }
    await resetScreenshotPosition(page);
    await page.screenshot({ path: `docs/screenshots/home-${name}.png`, fullPage: true });
  }
  for (const [name, width, height] of [
    ["desktop", 1440, 1000],
    ["mobile", 390, 844],
  ] as const) {
    await page.setViewportSize({ width, height });
    for (const route of ["menu", "about", "gallery", "contact"]) {
      await page.goto(`/${route}`);
      await page.evaluate(async () => {
        await document.fonts.ready;
      });
      for (const image of await page.locator('main img:not([alt=""])').all()) {
        await inspectImage(image);
      }
      await resetScreenshotPosition(page);
      await page.screenshot({ path: `docs/screenshots/${route}-${name}.png`, fullPage: true });
    }
  }
});
