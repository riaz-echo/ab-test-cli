# Steiner Tractor – PLP: Compress SEO Section & Image Header [D]

Source: summary of the Claude in Chrome discussion (2026-12-22). This file is the source of truth for the test.

## Context
- Site: https://www.steinertractor.com (Angular app on DNN CMS; elements carry `_ngcontent-*` attributes). Incapsula/hCaptcha blocks automated requests.
- Platform: Convert (URL targeting for all PLPs is already set up)
- Desktop only (the live banner only shows at ≥992px: `.d-none.d-lg-block`)
- QA: Edge (Windows), Safari and Chrome (Mac), at 1280 / 1440 / 1920px
- Figma: https://www.figma.com/design/8qOYEM40DrLkcFtP6ZFY3N/Steiner-Tractor?node-id=7717-197 (also 7717-33 = brand page with photo).
  Copy used via the bridge: local file "Untitled", frames `1:88` (brand, with photo) and `1:408` (part type, no photo).

## Live DOM (control)
- Main row: `.row.content-area` → sidebar `.col-lg-3.col-md-4` + main `.col-md-8.col-lg-9.col-sm-12`
- Banner (in main column): `div.d-none.d-lg-block.mb-3 > .banner-container` (flex)
  - `.left-column > img.brand-photo`; `h1.tractor-title` (empty, display:none)
  - `.right-column > span.brand-text` (SEO copy) + `button.readMoreText` ("Read more")
- Filter badge: `.selected-filter-name` + `.selected-filter-value`
- Notice block (DNN, outside Angular): `.container` in `.container-fluid.pl-0.pr-0` with "Same day shipping…", specials and Christmas lines

## Variant
1. Remove the whole notice block above the listings.
2. Hide the original banner wrapper (incl. old `img.brand-photo`).
3. Inject ONE full-width header card ABOVE `.row.content-area` (spans sidebar + grid): white, 114px tall, aligned to the page container; filters and results bar start directly below.
4. H1 = category name from the URL (`/brand-allis-chalmers` → "Allis Chalmers", `/cooling-parts` → "Cooling Parts").
5. SEO intro: reuse `.brand-text` copy (original kept in the HTML). 15px, #555, 22px LH, clamped to 2 lines with inline "Read more" at the end of line 2; click expands.
6. Copy width: no photo 1076px, with photo 848px (same right edge).
7. Photo: brand pages only, 228×114 (2:1), flush top/bottom/left, `object-fit: cover`. Source = brand image array in v-1. No match → text-only card.
8. Filters, sort, pagination, tiles unchanged.

## Figma values (card)
- Wrapper padding 14px top; card 1376×114 at 1440 (x=32), white, no radius/shadow; body row below starts 10px after the card
- Card: flex row, gap 28, padding-right 28 (padding-left 28 without photo, 0 with photo)
- Text column: vertical, gap 6, padding 18px 0, centred
- H1: Roboto Bold 24px, #212529
- SEO: Roboto Regular 15px / 22px, #555555; "Read more" #1a0dab underlined, after "…"

## Page states
| Page | Card |
|---|---|
| Brand page | Photo + H1 + 2-line SEO + Read more |
| Part type with copy | H1 + 2-line SEO + Read more |
| Empty SEO copy (e.g. /cooling-parts) | H1 only (photo only if brand) |
| No banner (e.g. /new-arrival-parts) | H1 only |

## Technical notes
- Angular re-renders on filter/sort/pagination: MutationObserver re-applies, no duplicate cards, original banner stays hidden.
- Don't move the Angular banner node; build a new card and hide the original.
- Live "Read more" shows even with empty copy; variant hides it (only shown when the copy overflows 2 lines).

## QA URLs
- https://www.steinertractor.com/brand-allis-chalmers?top=24&skip=0&orderBy=Newest+to+Oldest
- https://www.steinertractor.com/cooling-parts?top=24&skip=0&orderBy=Newest+to+Oldest
- https://www.steinertractor.com/new-arrival-parts?top=24&skip=0&orderBy=Newest+to+Oldest
- All brand pages, a part type with copy (Gaskets), very short copy, long names, filter / pagination changes.

## Open points
- (resolved) 11th brand = Compact, no image in control either.

## Decisions (2026-12-22)
- Compact has no image in the control either: no photo for Compact, ignore.
- Layout follows Figma exactly.
- Copy is the control's own `.brand-text` copy, unchanged (markup kept); "Read more" label comes from the control button. No copy → no "Read more"; copy that fits in 2 lines → no "Read more".
- SHOP BY BRAND pages show the photo (brand = `/brand-*` slug or filter badge "Brands List"); SHOP BY PART TYPE pages are text only (Apparel has no copy → H1 only).
