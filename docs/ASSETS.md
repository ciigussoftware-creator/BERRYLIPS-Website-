# Original concept asset record

All eighteen raster assets were generated for this project with the built-in `image_gen` tool, then saved into `public/images/` as optimised WebP. They are illustrative generated imagery and do not represent the actual BERRYLIPS café, its staff, interior, products or ingredient practices. No third-party photographs were downloaded or used in the website.

## Prompt set

The following subjects were submitted as separate image-generation requests. Shared art direction: one photorealistic editorial food photograph, warm natural window light, pale blush or cream tabletop, refined cream ceramic props, realistic appetising textures, warm highlights and soft shadows; no text, logos, watermark, graphics or collage.

| Local asset                                | Subject prompt                                                                                                                                                                                                                                                                                                         |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `public/images/hero/waffle.webp`           | Landscape 3:2 editorial hero. A tall stack of golden Belgian waffles on a rustic ivory ceramic plate with cascading glossy red strawberry compote, fresh halved strawberries, a generous swirl of whipped vanilla cream, tiny mint sprig, pale blush tabletop and cream napkin; slightly elevated three-quarter angle. |
| `public/images/products/cheesecake.webp`   | Square image of one slice of creamy ivory strawberry cheesecake, golden crumb base, bright strawberry glaze and fresh strawberry halves on an ivory ceramic plate.                                                                                                                                                     |
| `public/images/products/milkshake.webp`    | Square image of a tall clear vintage ribbed glass filled with a pale pink strawberry milkshake, whipped cream and a fresh strawberry on its rim; strawberry halves at the base.                                                                                                                                        |
| `public/images/products/icecream.webp`     | Square image of three scoops of pink strawberry ice cream in a low cream ceramic bowl, fresh strawberry halves, a tiny mint sprig and a silver spoon beside it.                                                                                                                                                        |
| `public/images/products/strawberries.webp` | Square close-up of vivid ripe red strawberries with green leaves spilling from a cream ceramic bowl, some halved fruit.                                                                                                                                                                                                |
| `public/images/about/cafe.webp`            | Square boutique café interior concept with blush pink banquette, warm travertine round tables, dark wood chairs, cream walls, red accents, a plant and afternoon sunlight; no people, signs or words.                                                                                                                  |
| `public/images/about/preparation.webp`     | Square close-up of hands spooning glossy strawberry compote onto a cream-topped golden waffle on an ivory plate, in a warm café kitchen with strawberries and cream linen nearby.                                                                                                                                      |
| `public/images/products/dipped.webp`       | Square image of six ripe strawberries dipped in glossy dark chocolate on an ivory plate; one strawberry cut in half.                                                                                                                                                                                                   |
| `public/images/products/cooler.webp`       | Square image of an elegant tall glass of red strawberry-lime cooler with sparkling ice, strawberry pieces, a lime slice and mint; no whipped cream.                                                                                                                                                                    |
| `public/images/products/savoury.webp`      | Square image of a golden Belgian savoury waffle with melted cheese and herbs on a cream plate, small green salad and cherry tomatoes; no strawberries or sweet toppings.                                                                                                                                               |
| `public/images/products/toastie.webp`      | Square image of two halves of a golden cheese-and-tomato toastie, visibly melted cheese, an ivory plate and small green side salad; no waffles or strawberries.                                                                                                                                                        |

Built-in generation was used for every raster asset; no CLI/API fallback was used. The final production assets are in the paths above and require no image-generation account to run the site. The source generations were preserved in the tool’s local generated-image directory.

## Full-screen hero refresh — 29 December 2026

The hero composition takes inspiration from the [Baan Tepa homepage](https://baantepabkk.com/): full-bleed food photography, an overlay navigation, a low editorial headline and discreet slideshow controls. Its branding, copy, code, photographs and award graphics were not reused. The BERRYLIPS hero contains no audio or video.

Three additional original landscape images were created with the built-in image generation tool, inspected and encoded as WebP. The earlier hero image is retained because the menu and social previews still use it.

Shared prompt for each generation:

> Photorealistic-natural; full-bleed luxury strawberry dessert café website hero background. One wide 1536 × 1024 editorial food photograph, dark chocolate wooden tabletop, dusky burgundy linen, soft warm afternoon window light from upper left, deep gentle shadows, appetising highlights and realistic food texture. Generous dark quiet space in the upper and lower-left quarters for navigation and text; a large dessert at centre-right, entirely within frame. Strawberry-red fruit, cream ceramics, restrained green accents. No words, logos, watermark, graphics, collage, candles or actual existing brand.

| Final saved path                                | Subject added to the shared prompt                                                                                                                                                                                                                                 |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `public/images/hero/cinematic-waffle.webp`      | A stack of two golden Belgian waffles on a handmade ivory plate, vanilla cream, sliced ripe strawberries and glossy strawberry compote; a small silver dessert fork at right and a few strawberries scattered nearby. Elevated three-quarter view. No hands.       |
| `public/images/hero/cinematic-cheesecake.webp`  | One creamy vanilla strawberry cheesecake slice with golden biscuit base, glossy compote and two strawberry halves, on an ivory plate; vintage silver dessert spoon at right. A shaft of soft light and shadowed background; elevated three-quarter view. No hands. |
| `public/images/hero/cinematic-preparation.webp` | An intimate close-up of hands finishing a strawberry-and-cream waffle with a silver spoon of berry compote. White cotton apron and burgundy linen softly out of focus; ivory plate at centre-right. Only hands visible; elevated three-quarter view.               |

All three final images are 1536 × 1024; the combined WebP size is approximately 500 KB. Change slide order, alternative text and desktop/mobile crop positions in `src/data/hero.ts`. The presentation is in `src/components/home/hero.module.css`; the seven-second interval is in `hero-slideshow.tsx`. Compact pagination uses ten slim vertical ticks, grouped into three selectable photo controls, with white and muted progress states. The counter, horizontal tracks and visible arrow/play icons have been removed to match the supplied reference. Autoplay pauses on hover, focus, page hiding and a pause control that appears on keyboard focus. Reduced-motion preferences disable autoplay and image motion. Direct selection, keyboard arrow keys and horizontal swipes work independently of autoplay.

## Illustrated homepage refresh

The sections below the hero take design inspiration from [Mr.Spring & Mrs.Fresh](https://mrspringmrsfresh.com/): warm paper colours, bold sans-serif headings mixed with script, overlapping photo frames, botanical line art and isolated food photography. The BERRYLIPS copy, strawberry palette and illustrations are original; the reference's restaurant history, staff, menu, imagery and custom font files are not reused.

Four more original food photographs were generated with the built-in image generation tool with a genuinely transparent background. Alpha transparency is preserved in the optimised WebP files.

Shared prompt:

> Photorealistic isolated food cutout for a premium strawberry dessert café website. One subject on a genuinely transparent background, no backdrop, tabletop, rectangular background, words, branding or collage. Warm soft natural light from upper left, appetising realistic texture, strawberry-red fruit, cream ceramics and a minimal contact shadow. Entire subject and dish within frame, with transparent margins. Elevated three-quarter view; square composition.

| Final saved path                        | Subject prompt                                                                                                                                                   |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `public/images/cutouts/waffle.webp`     | An ivory ceramic plate holding two golden Belgian waffles, glossy strawberry compote, ripe strawberry halves and vanilla whipped cream; whole plate visible.     |
| `public/images/cutouts/cheesecake.webp` | One creamy vanilla strawberry cheesecake slice with a golden biscuit crust, strawberry glaze and two strawberry halves, on an ivory dessert plate; no cutlery.   |
| `public/images/cutouts/milkshake.webp`  | A tall vintage ribbed glass of pale pink strawberry milkshake, whipped cream, one strawberry on the rim and a strawberry half at the base; entire glass visible. |
| `public/images/cutouts/icecream.webp`   | A low ivory bowl holding three strawberry ice cream scoops, ripe strawberry halves and a tiny mint sprig; no cutlery.                                            |

Each saved image is 1000 × 1000 with alpha transparency. The four WebP files total approximately 735 KB. The source generations were retained, and the earlier menu photographs were not overwritten. Home favourites use the cutouts while product-detail dialogs continue to use the earlier representative menu photography.

## Original vector artwork

- `src/components/shared/berry.tsx`: original minimal strawberry drawing; used in the wordmark, decorative stamp and site illustrations.
- `src/components/shared/location-map.tsx`: original decorative location illustration, explicitly labelled and not a precise map.
- `src/app/icon.svg`: original strawberry favicon.
- `src/components/home/botanical.tsx`: original strawberry-plant line art, flowers, leaves and fruit. This is decorative illustration, not a statement about the café's sourcing or premises.
- `src/components/home/cafe-sketch.tsx`: six original café line drawings: cheesecake, waffle, milkshake, coffee cup, sundae and a decorative café storefront. Eight placements decorate the homepage story, menu, gathering, gallery, reviews and visit sections. Drawings use rose outlines and berry-red details, with blush strokes on the dark gallery background; all are hidden from assistive technology and cannot intercept pointer input. The storefront is decorative, not a drawing of the actual premises.
- Lucide icons: supplied by `lucide-react`, ISC licence.

## Developer credit

- `public/images/brand/ciigus.webp`: Ciigus Software logo mark, supplied by the site's developer from [ciigus.com](https://www.ciigus.com/). Used in the footer credit; its name, link and logo path are set in `src/config/site.ts`.

## Fonts

- Fraunces: SIL Open Font License 1.1, [project and licence](https://github.com/undercasetype/Fraunces).
- DM Sans: SIL Open Font License 1.1, [Google Fonts source and licence](https://github.com/google/fonts/tree/main/ofl/dmsans).
- Proza Libre: SIL Open Font License 1.1, [Google Fonts source and licence](https://github.com/google/fonts/tree/main/ofl/prozalibre). Used for the new bold headings; this family is also used by the supplied reference.
- Montserrat: SIL Open Font License 1.1, [Google Fonts source and licence](https://github.com/google/fonts/tree/main/ofl/montserrat). A geometric body-text alternative to the reference's Metropolis.
- Kaushan Script: SIL Open Font License 1.1, [Google Fonts source and licence](https://github.com/google/fonts/tree/main/ofl/kaushanscript). A brush-script alternative to the reference's Savannah Script.

Fonts are downloaded and self-hosted by Next.js. The app does not require runtime browser requests to the Google Fonts service.

The original licence texts are included under `public/fonts/licenses/`. The new display, body and script families are defined in `src/lib/home-fonts.ts` and applied to the below-hero home content and home footer. Existing hero and inner-page typography is preserved.
