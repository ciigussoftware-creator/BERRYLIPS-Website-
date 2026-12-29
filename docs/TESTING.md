# Validation record

Initially validated on 28 December 2026 and revalidated on **29 December 2026** after the hero, gallery and illustrated below-hero redesigns. The project uses Node.js 26.7.0, Next.js 16.5.3, React 19.3.1, TypeScript 6.0.3, Playwright 1.66.1 and local Google Chrome on macOS. The latest browser suite ran against the local development server; the production build is verified separately.

## Final results

| Check                         | Result                                                                      |
| ----------------------------- | --------------------------------------------------------------------------- |
| `npm run typecheck`           | Passed, strict TypeScript; no errors                                        |
| `npm run lint`                | Passed; no errors or warnings                                               |
| `npm run format:check`        | Passed                                                                      |
| `npm run build`               | Passed; all five pages statically prerendered, plus metadata routes and 404 |
| `npm test`                    | **25 passed in 54.1 seconds**                                               |
| Dependency installation audit | 0 reported vulnerabilities at installation                                  |

## Browser coverage

- All five routes return HTTP 200, expose one primary heading and private robots metadata, and load their local images without client-side exceptions.
- Automated axe checks for WCAG 2 A, AA and WCAG 2.1 AA: no detected violations on all five pages, the product dialog, mobile navigation and mobile gallery lightbox.
- All five pages checked for horizontal overflow at **320, 375, 390, 430, 768, 1024, 1440 and 1920 px**: 40 viewport/route combinations pass.
- Menu: nine products with nine different photographs, category filtering, active states, search, price display, empty results, reset, product details and close controls.
- Product dialog: repeated Tab focus containment, Escape, focus restoration and dietary/allergen sample notices.
- Gallery: category filters, previous/next buttons, keyboard arrows, wrapping, Escape, focus return and synthetic touch swipes in both directions.
- Home gallery: two edge-to-edge photo rows moving in opposite directions, hover and explicit pause, clickable original and duplicate photos, shared lightbox navigation, focus return, reduced motion, and no horizontal page overflow at desktop and 320px widths. Decorative loop copies remain outside keyboard order and the accessibility tree. Image audits freeze motion and inspect the original photographs.
- Mobile navigation: open/close, Escape, focus return and successful navigation to the menu.
- Contact: supplied address and landline, `tel:` link and the place-specific Maps destination.
- Hidden integrations: no unconfigured ordering or WhatsApp links, no contact form and no unverified JSON-LD.
- Maps: no iframe before request; the load control inserts the configured iframe and preserves the precise external directions link. The embed response is mocked in the automated integration test so external Google availability does not affect the suite.
- Private SEO: `X-Robots-Tag`, noindex page metadata, `Disallow: /` and sitemap with no page URLs.
- Reduced-motion preference: content remains available and the menu remains interactive.
- Hero: fills the first viewport below the concept disclosure; transparent navigation switches to cream when scrolled beyond the photo; both CTA destinations and the scroll link work.
- Hero slideshow: direct selection, previous/next wrapping, keyboard arrows, seven-second autoplay, hover pause, explicit pause, horizontal swipes and reduced-motion autoplay suppression.
- Vertical-pagination follow-up: ten narrow vertical ticks replace the numeric counter, horizontal tracks and visible arrow/play icons. The four hero tests passed after the update (7.5 seconds), covering direct selection, keyboard wrapping, focus-accessible pause, autoplay and mobile swipe/reduced-motion behaviour. TypeScript and ESLint also pass.
- Hero touch controls: the first tap on photos 2 and 3 works while the slideshow is playing. The Google rating links to the café’s Maps listing.
- Hero mobile controls remain inside the viewport at 320px with normal and reduced motion. Switching the motion preference at runtime is supported. The scrolled home header does not introduce horizontal overflow.
- A shared server-compatible motion-preference hook prevents hydration differences. The final production browser inspection recorded no page errors or console warnings across desktop, mobile and 320px views.
- Illustrated homepage: Proza Libre headings, Montserrat body type and Kaushan Script accents load on every page, with the same burgundy footer throughout. No visible text outside the logo is smaller than 12px at 390px and 1440px widths. One consolidated menu showcase replaces the duplicated favourites and preview sections. Its default four cutouts open product dialogs with readable heading sizes, sample prices and correct focus restoration; category filters display the matching sample products, with photograph fallbacks for items without cutouts. A single full-menu link completes the section.
- Below-hero accessibility: the collage and gallery heading have explicit stacking contexts so decorative elements do not compromise text contrast. The complete desktop and mobile axe checks pass after this adjustment.

## Visual review

Ten full-page screenshots were captured: all five routes at **1440 × 1000** desktop and **390 × 844** mobile viewport sizes. Files are in `docs/screenshots/`.

The hero refresh also includes clean viewport screenshots of all three photos on desktop and mobile, plus a 320px check: `hero-desktop.png`, `hero-desktop-2.png`, `hero-desktop-3.png`, `hero-mobile.png`, `hero-mobile-2.png`, `hero-mobile-3.png` and `hero-small-mobile.png`. The original reference was inspected privately; its assets are not part of the website.

The full-width gallery refresh was visually checked at desktop, mobile and 320px widths. Section previews are saved as `gallery-ribbon-desktop.png`, `gallery-ribbon-mobile.png` and `gallery-ribbon-small-mobile.png`. Browser inspection reported no client-side errors. The reference photographs were not reused.

The illustrated below-hero design has full-page previews in `home-redesign-desktop.png`, `home-redesign-mobile.png` and `home-redesign-small-mobile.png`, plus desktop section details in `home-redesign-detail-*.png`. Font-family measurements confirm the intended scope, and separate mobile hero screenshots confirm its preservation. All four generated food cutouts have verified alpha transparency in their local WebP assets. The five font licence texts are stored in `public/fonts/licenses/`.

Desktop and mobile screenshots were visually inspected to check the typography, product crops, navigation, editorial spacing, menu density, gallery and location treatment. The review led to fixes for a hidden fifth gallery-preview image, transient low-contrast text during reveal animations, and explicit keyboard focus containment. The final browser suite passes after these corrections.

The consolidated menu has updated previews in `combined-menu-desktop.png`, `combined-menu-mobile.png` and `combined-menu-beverages-mobile.png`. The regression suite verifies there is exactly one homepage menu explorer and checks category filtering, cutout/photo fallbacks and focus restoration.

The café-sketch follow-up adds six original drawing variants in eight homepage placements. Desktop and mobile section previews are saved as `cafe-sketches-{story,menu,gather,gallery,visit}-{desktop,mobile}.png`. Drawings adapt to separate mobile rows, use decorative SVG semantics and cannot intercept taps. The full 25-test suite, strict TypeScript, ESLint, formatting and production build pass after the illustration additions.

## Scope and limits

These are browser emulation and automated checks, not physical-device certification. Automated accessibility audits complement manual keyboard and visual review; they do not establish complete WCAG conformance. The mobile swipe check uses synthetic browser Touch events, not a physical touchscreen.

No Lighthouse score is claimed. Indexing is intentionally disabled for the private concept; production SEO must be assessed after client approval and domain configuration. The site uses static rendering, optimised local images, preloaded/self-hosted fonts and an on-request external map to support good performance.

Google Maps tile availability and the café's actual menu, address, landline, hours, dietary information and ordering options are external facts and require final client verification. The supplied Maps destination and phone link were inspected but the café was not contacted.

The benign `NO_COLOR` / `FORCE_COLOR` notice from the test runner environment has no effect on the application or test results. Next.js compilation, TypeScript and ESLint complete without application warnings.

## GitHub Pages export

`npm run build:pages` exports all five routes under `/BERRYLIPS-Website-/`. Three additional browser tests passed in 5.9 seconds against the exported files served by `npm run preview:pages` on port 4173. They cover direct route loads and reloads, repository-prefixed images and navigation, published Open Graph image URLs, menu filtering and dialogs, gallery navigation, mobile navigation, eight viewport widths and an axe audit. The normal 25-test suite passed separately after the asset-path changes.

GitHub Pages has no Next.js server and cannot use the application response-header configuration; noindex HTML metadata remains in the export. The CI type-check command runs `next typegen` first to create the generated declarations in a fresh checkout. Generated declarations, build output, environment files and local browser screenshots are excluded from Git.
