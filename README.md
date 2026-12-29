# BERRYLIPS — a little berry happiness

A complete demonstration website for a strawberry-themed dessert café in Nugegoda, Sri Lanka. This is an independent design concept, not the business’s official website.

Five editorial pages combine cream backgrounds, berry accents, original food imagery and an illustrated strawberry wordmark. Every page uses bold Proza Libre headings, Montserrat body type and Kaushan Script accents. The homepage adds botanical illustrations, overlapping photo frames and transparent dessert cutouts, inspired by the supplied Mr.Spring & Mrs.Fresh reference. Fraunces is used only in the wordmark. Apart from the wordmark’s tagline, no text is smaller than 12px. The digital menu and gallery work without a backend, database or external image service.

## Run locally

Use Node.js 20.9 or newer and npm. The implementation was built and tested on Node.js 26.7.0.

```sh
npm ci
npm run dev
```

Open **http://127.0.0.1:3000**. The development and production scripts deliberately bind to the loopback address, for a private presentation on this computer. Stop with Ctrl+C. Google Fonts are downloaded by `next/font` at build time and self-hosted by Next.js; the initial build needs access to Google Fonts.

## Production preview and checks

```sh
npm run typecheck
npm run lint
npm run build
npm start
```

With the server running, open a second terminal:

```sh
npm test
```

Playwright uses installed Google Chrome (`channel: "chrome"`). Install Chrome if needed, or change the channel in `playwright.config.ts` and install Playwright Chromium. Tests run against port 3000, capture screenshots, and produce a local HTML report in `playwright-report/`. `npx playwright show-report` opens the report.

```sh
npm run format
npm run format:check
```

## Included

- `/`: full-screen photo slideshow with transparent navigation, illustrated welcome, overlapping story postcards, a single filterable sample-menu showcase with dessert cutouts, sharing-table composition, real-review destination, two full-width moving photo rows with a lightbox, and location section.
- `/menu`: nine typed sample items, one per photograph, four category filters, live search, result counts, empty state and product dialogs with prices and dairy notes.
- `/about`: concept storytelling, imagined café interior and dessert imagery.
- `/gallery`: three categories plus All, an asymmetric grid, previous/next controls, arrow keys, Escape and swipe gestures.
- `/contact`: supplied address, click-to-call number, precise Google Maps destination, optional map embed, ordering explanation and configurable contact options.
- Native dialog semantics, explicit keyboard focus containment, focus return, body scroll locking, skip link, active navigation states and reduced-motion support.
- Static rendering, optimised Next.js images, local WebP assets, self-hosted fonts, page metadata, favicon, 404 and error states.

## Content and configuration

| File                                       | Purpose                                                                                  |
| ------------------------------------------ | ---------------------------------------------------------------------------------------- |
| `src/config/site.ts`                       | Business information, contact options, navigation, review data, privacy and SEO settings |
| `src/data/menu.ts`                         | The sample menu; replace with approved recipes, prices, availability and images          |
| `src/types/menu.ts`                        | Strong menu contract and category definitions                                            |
| `src/data/gallery.ts`                      | Gallery sources, descriptions, titles and categories                                     |
| `src/data/hero.ts`                         | Hero slideshow order, descriptions and responsive photo crops                            |
| `src/data/home.ts`                         | New homepage copy and cutout image mappings                                              |
| `src/lib/home-fonts.ts`                    | Display, body and handwritten font definitions                                           |
| `src/components/home/post-hero.module.css` | Scoped below-hero design, colour and spacing tokens                                      |
| `src/data/content.ts`                      | Hero, brand story and experience copy                                                    |
| `src/app/globals.css`                      | Central colour, font and spacing tokens and responsive styles                            |
| `src/lib/metadata.ts`                      | Consistent page metadata and production canonical URLs                                   |
| `public/images/`                           | Eighteen locally stored, original generated concept images                               |

Keep menu IDs stable when replacing data. A future CMS adapter can return the same `MenuItem[]` shape; presentation components need no database-specific changes.

To replace the wordmark, set `site.logo` to the path of an authorised local logo. Add approved social links to `site.socials`. Ordering stays hidden until `site.orderUrl` is configured. WhatsApp stays hidden until a separately verified number is added to `site.whatsappNumber`; the supplied landline is never assumed to support WhatsApp. Opening hours remain an invitation to call until `site.openingHours` is confirmed. Add testimonials only with authorisation and a verified source.

The map starts as an original decorative **location illustration**, explicitly labelled as such. “Load Google Maps” loads the third-party iframe on request. The supplied place-specific directions link remains available regardless of embed support or network access.

The home gallery uses the existing concept photographs in two continuous rows moving in opposite directions, inspired by the supplied reference. It pauses on hover, keyboard focus, touch interaction, explicit pause, or while the lightbox is open, and stops when outside the viewport. Reduced-motion preferences show static rows that can be scrolled horizontally. The home ribbon and `/gallery` share `src/components/gallery/gallery-lightbox.tsx`; row dimensions and timing live in `gallery-ribbon.module.css`.

## Sample content requiring client approval

1. All nine dishes, descriptions, prices, availability, recipes, dietary tags and allergen information. None is a verified café menu.
2. All eighteen generated images, including four transparent dessert cutouts, the imagined interior and preparation scenes. These do not document the actual café, products, staff or processes.
3. The original wordmark, colour system, tone, promotional copy and brand positioning.
4. Address, phone and Maps destination: supplied in the brief, to be reconfirmed by the client before publication.
5. Actual hours, ordering destination, verified WhatsApp number and authorised social profiles, if wanted.
6. Any future testimonials and their reuse permissions. No fabricated reviews or ratings are included. The Google score in `site.googleRating` was read from the café’s Google Maps listing on 29 December 2026 (5.0 from 411 reviews, shown as “400+”); re-check it before launch.
7. Production domain, SEO descriptions, structured business data and final legal/copyright text.

No orders or payments are accepted. No fake contact form is included. The café has not been contacted. This repository includes a GitHub Pages deployment workflow for the public concept site.

## GitHub Pages deployment

Repository: [ciigussoftware-creator/BERRYLIPS-Website-](https://github.com/ciigussoftware-creator/BERRYLIPS-Website-).

Website URL after the first successful deployment: **https://ciigussoftware-creator.github.io/BERRYLIPS-Website-/**.

In **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source. The workflow in `.github/workflows/deploy-pages.yml` installs dependencies, checks TypeScript and ESLint, exports the static site and deploys it on each push to `main`. It can also be run manually from the repository's Actions tab. No personal access token belongs in the repository or workflow; deployment uses GitHub's built-in token.

To verify the same static export locally:

```sh
npm run build:pages
npm run preview:pages
```

Open **http://127.0.0.1:4173/BERRYLIPS-Website-/**. With the preview running, `npm run test:pages` checks all five routes, direct reloads, prefixed images, metadata, client navigation, menu dialogs, gallery controls, mobile navigation and accessibility.

The export lives in `out/`. The Pages build uses directory-style routes, local WebP images without a server image optimiser, and repository-prefixed asset paths. `next/link` applies the base path to internal navigation. The workflow obtains the site URL and base path from GitHub Pages, so changing to a custom domain is supported after rebuilding. `npm run dev` and the normal Node.js production build retain their existing behaviour.

Build output, dependencies, environment files, browser reports and local review screenshots are excluded from Git. Only the exported website artifact is published to Pages; source, documentation and tests remain in the repository.

## Indexing and business content

Indexing remains disabled by page robots metadata; the demo sitemap has no page URLs and no local-business structured data is emitted. The normal Next.js server also sends `X-Robots-Tag` headers. GitHub Pages cannot serve Next.js custom response headers, so the export relies on the HTML robots metadata. A project-level `robots.txt` is included, although robots rules at a subpath do not control the account-wide domain. Noindex does not make the public Pages site private.

After client approval, replace demonstration content and verify the café details before presenting this as an official business site. Set `NEXT_PUBLIC_ALLOW_INDEXING=true` in the deployment workflow when appropriate; set `site.verifiedBusiness=true` only after verifying the schema fields. Rebuild after changing settings. `NEXT_PUBLIC_SITE_URL` should be the full deployment URL without a trailing slash.

## Visual assets

All raster imagery was created using the built-in image generation tool and then encoded locally as WebP. No café photos, third-party stock photography or external image URLs are used. Original SVG artwork supplies the strawberry mark and illustrative map. The prompt set and asset record are in [docs/ASSETS.md](docs/ASSETS.md).

Google Fonts are used through `next/font/google`; their redistribution licences are recorded in the asset document. Google Maps is an external service and requires network access when requested.

The homepage font and footer styling is scoped to the redesigned home content. The hero, shared navigation and other pages retain their earlier typography. Font licence texts are saved under `public/fonts/licenses/`. No font files, illustrations or photographs were copied from the reference website.

## Validation

The final checks and their scope are recorded in [docs/TESTING.md](docs/TESTING.md). Local browser screenshots for all five pages at desktop and mobile sizes are retained in `docs/screenshots/` and excluded from Git.

Dependencies follow the stable Next.js installation approach in the [official installation guide](https://nextjs.org/docs/app/getting-started/installation). `package-lock.json` records the tested versions; use `npm ci` for reproducible installation.
