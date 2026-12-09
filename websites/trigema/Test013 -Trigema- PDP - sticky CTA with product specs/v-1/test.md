# Trigema Test013 – PDP Sticky CTA with specs (Mobile)

Client-side A/B test for **trigema.de**, built for **Varify**, in plain JavaScript, HTML and CSS. Scope is **mobile only** for now; a desktop variant may follow later.

- Figma: https://www.figma.com/design/4IjO1zkBANJBghZetgTfmW/Testdesigns-Trigema?node-id=666-408 (page "Test013 - PDP - sticky CTA with specs", frame "Variant mobile" → layer "Sticky CTA – Mobile")
- Shop system: **OXID eShop** (form fields `cl=details`, `fnc=tobasket`, `stoken`)
- Estimate: 9–10 h for mobile (tracking event +0.5 h)

---

## 1. Code structure (mandatory)

Follow the developer's standard test template exactly:

- One IIFE.
- `CONFIG` object: `TEST_ID`, `TEST_NAME`, `BUCKET`, `STYLES`, `SELECTORS`, `TIMEOUT`, `INTERVAL`, `OBSERVER`.
- Styled console log helper.
- `utils` object: `wait`/`waitForElement`, `debounce`, `injectStyle`, etc.
- `test` object with `init()`, `injectCSS()`, `main()`, `observeMutations()`, `destroy()`.
- **All CSS lives inside `injectCSS()`.** Do not create a separate CSS file.
- Guard against double injection with an `id` on the style tag and the bar, and a flag on `window`.
- Use the namespaced class prefix `t013-` for every injected element.

---

## 2. Client decisions (confirmed)

| Topic | Decision |
|---|---|
| Set products (pyjamas, jogging suits: no size selector, button "Größen wählen") | **Show the bar.** The size shows "Bitte wählen". The CTA click opens the same native side panel. |
| Sold-out size state ("Größe ausverkauft") | **Not built.** A sold-out size can't be selected, and its URL returns 404. |
| Sold-out product (no usable native add-to-cart button) | **Don't show the bar at all.** |
| Price | **Current price only.** No strikethrough or original price. |
| Scroll-up button | **Move it up** by the bar height, like the chat and accessibility buttons. |

---

## 3. Behaviour (from the client brief)

### Position and visibility
- Fixed to the bottom of the viewport. Height **94px + `env(safe-area-inset-bottom)`**.
- **Visible** only while the main native add-to-cart button is **not** in the viewport.
- **Hidden** as soon as the native button is in the viewport, **and** as soon as the footer (`footer.footer-main`) enters the viewport.
- Use **IntersectionObserver** on both elements.
- Show/hide is a **slide animation, 200ms** (`transform: translateY(100%)` ↔ `translateY(0)`).
- Also hide the bar while the set side panel (`.offcanvas`) is open. Verify which class marks it as open.

### No overlap
While the bar is visible, move these elements up by the bar height (94px + safe area), using a body class such as `t013-bar-visible` with a transition:
- the **chat button** (the client's chatbot button; layer "Button – Chatbot öffnen" in Figma). **TODO:** confirm its selector on mobile.
- the **accessibility button** (eye-able, `eyeAble_*`). **TODO:** confirm the visible opener selector on mobile; `a.eyeAble_hiddenOpener` is only the hidden skip link.
- the **scroll-up button**: `.scroll-up-button.js-scroll-up-button`, currently `bottom: 32px`.

### Content
- First product image, current price, selected colour (swatch and name), selected size.
- Values come from the PDP. A colour or size change on a standard PDP is a **full page reload** (each variant is its own URL, e.g. `…-navy-L.html`), so reading the values in `main()` on every page load is enough. Still use a debounced `observeMutations()` as a safety net.
- No quantity selector: a click adds **1** item.

### States
| State | Bar shows | CTA click |
|---|---|---|
| Standard PDP, size selected | price, colour, size, "In den Warenkorb" | triggers the main native add-to-cart button |
| Set PDP (no size selector) | price, colour, size = **"Bitte wählen"** | clicks the native "Größen wählen" button (`data-offcanvas-anchor="set"`) to open the side panel |
| No size selected on a standard PDP (fallback) | size = "Bitte wählen" | smooth-scroll to the size selector and highlight it briefly; no error message |
| After CTA click | spinner/loading state inside the button | then the native mini-cart or confirmation exactly as with the native button |
| Product sold out / no main add-to-cart button | **bar not rendered** | – |

- Clicking the **colour** in the bar smooth-scrolls to `.product-variant__selector--color`. Clicking the **size** smooth-scrolls to `.product-variant__selector--size` (or, on set pages, to the "Größen wählen" button).
- Scroll offset: account for the sticky header height.
- Highlight: a temporary outline or pulse class (for example `t013-highlight`, 1.5s).

### Tracking
Brief (Figma note): a custom event `sticky_atc_click` with device, size and colour, so clicks on the sticky button and the native button can be told apart. Not in the test doc. **TODO:** confirm the format with the client (dataLayer push for GA4 and/or a Varify goal). Suggested:
```js
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({ event: 'sticky_atc_click', device: 'mobile', size: size, color: color });
```

---

## 4. Live-site findings and selectors (OXID)

**Always scope to the main product.** Every PDP also contains a hidden "Get the full outfit" / "Hol dir das komplette Outfit" side panel (`.offcanvas.right`). It has its **own** `.btn-add-to-cart` buttons and `.product-size` spans, marked `product-size--unavailable` when sold out. Exclude anything inside `.offcanvas`.

| Purpose | Selector / source | Notes |
|---|---|---|
| Main add-to-cart button | `.btn-add-to-cart` **not** inside `.offcanvas` (the first match) | Standard: `type="submit"`, text "In den Warenkorb" (EN "Add to bag"). Set: `data-offcanvas-anchor="set"`, text "Größen wählen" (EN "Select sizes"/"Choose sizes"). |
| Set-product detection | main button has `[data-offcanvas-anchor="set"]` | Set PDPs have **no** main size selector. |
| Add-to-cart form | `mainButton.closest('form')` | Hidden inputs: `aid`, `anid`, `tracking[price]` (e.g. `104.4`), `tracking[variant]` (e.g. `navy-blue \| XXXL`), `am=1` |
| Colour selector block | `.product-variant__selector--color` | Swatches `a.product-color`, active `.product-color--active`, `data-color` / `data-color-label` |
| Colour label (name and code) | `.product-variant__info` that contains "Farbe" / "Color" | Text like `navy-blue - 046` → show as in Figma (`sand-melange - 112`) |
| Swatch colour | computed background of `.product-color--active` | Use it for the 10px swatch in the bar |
| Size selector block | `.product-variant__selector--size` (not in `.offcanvas`) | Sizes are `a.product-size` (links), active `.product-size--active`; sold out = `span.product-size.product-size--disabled` (not clickable) |
| First product image | first `.swiper-zoom-container img` outside `.offcanvas` | Pattern: `images.trigema.de/product_3_4/600_800/...`; a smaller size can be built (e.g. `126_168`) |
| Price | `input[name="tracking[price]"]` in the main form, formatted as `36,70 €` | For set pages (no form or different markup), fall back to the visible main price element. **TODO:** verify the class on mobile (`.price-in-discount` / `.price-compare`). Never show the strikethrough price. |
| Footer | `footer.footer-main` | IntersectionObserver hide trigger |
| Set side panel | `.offcanvas.right` | Opened by the native "Größen wählen" button. Hide the bar while it's open. |
| Scroll-up button | `.scroll-up-button.js-scroll-up-button` | `position: fixed; bottom: 32px` |
| Mini basket | `.mini-basket-container` | Use it to detect when add-to-cart has finished (for removing the loading state). **TODO:** verify whether add-to-cart is AJAX or a page reload. |

Sample URLs:
- Standard PDP: https://www.trigema.de/en/mens-clothing/Clothing/trigema-x-JOSEF-P-Heavy-Oversized-T-Shirt-white-L.html
- PDP with sold-out sizes (S and XXL disabled): https://www.trigema.de/en/men-trigema/Clothing/Heavy-Oversized-T-Shirt-glacier-L.html
- Set PDP (DE): https://www.trigema.de/herren/neu-beliebt/Pyjama-mit-Entenmuster-navy-L.html
- Set PDP (EN): https://www.trigema.de/en/men/nightwear/Pyjama-with-duck-pattern-navy-blue-M.html
- Another set PDP: https://www.trigema.de/herren/sport-und-freizeitjacken/Jogginganzug-im-sportlichen-Look-navy-XL.html
- PDP with a single colour/size: https://www.trigema.de/en/mens-clothing/Clothing/Hooded-Sweatshirt-navy-blue-XXXL.html

Pages are in German (`/herren/...`) and English (`/en/...`). Labels in the bar stay **German** as in Figma ("Größe", "Bitte wählen", "In den Warenkorb"), unless the client asks for localisation.

---

## 5. Figma specs – "Sticky CTA – Mobile"

Frame width in the mockup: **390px** (use `width: 100%` in code).

### Bar container
| Property | Value |
|---|---|
| Layout | horizontal flex, items centred |
| Width | fixed 390px in Figma → `100%` |
| Height | hug, **94px** (+ safe area) |
| Padding | top **12px**, right **16px**, bottom **16px**, left **16px** (add `env(safe-area-inset-bottom)` to the bottom) |
| Gap | **10px** |
| Background | **#FFFFFF** |
| Border | top only, **1px #E8E5E6** |
| Shadow | drop shadow x **0**, y **-4**, blur **16**, spread **0**, **#262228 at 8%** → `box-shadow: 0 -4px 16px rgba(38,34,40,.08)` |
| Position | fixed, bottom 0 |

### Product image ("Produktbild (erstes Bild)")
| Property | Value |
|---|---|
| Size | **45 × 60px** (3:4) |
| Background | **#F0EFF0** |
| Fit | `object-fit: cover` |

### Info column ("Info")
| Property | Value |
|---|---|
| Layout | vertical |
| Width | fill (139.63px in the mockup) → `flex: 1; min-width: 0` |
| Height | hug (65px) |
| Gap | **2px** |

**Price ("Preis")**: e.g. `36,70 €`
- Font **Söhne Breit** (site font-family `soehne-secondary`), weight **400**, **16px**, line-height **20.8px**, letter-spacing 0, colour **#262228**

**Colour row ("Farbe")**: horizontal, hug, height 20px, gap **6px**
- Swatch ("Farbswatch"): **10 × 10px** circle, fill = the variant colour (mockup #DEC7B2), border **1px #BEBDBF**
- Colour name ("Farbwert"): e.g. `sand-melange - 112`, font **Söhne** (`soehne`) **400**, **14px**, line-height **19.6px**, colour **#262228**

**Size row ("Größe")**: horizontal, hug, height 20px, gap **6px**
- Label "Größe": Söhne **400**, **14px**, line-height **19.6px**, colour **#7D7A7E**
- Value ("Größenwert"): e.g. `XXXL` / `Bitte wählen`, Söhne **400**, **14px**, line-height **19.6px**, **uppercase**, colour **#262228**. Don't uppercase "Bitte wählen".

Truncate long colour names with an ellipsis (`white-space: nowrap; overflow: hidden; text-overflow: ellipsis`).

### Button ("Button – In den Warenkorb")
| Property | Value |
|---|---|
| Layout | horizontal, centred |
| Width | hug (153.37px in the mockup) |
| Height | fixed **56px** |
| Padding | left/right **14px** |
| Radius | **4px** |
| Background | **#262228** |
| Label | "In den Warenkorb", Söhne **400**, **16px**, line-height **16px**, centred, **#FFFFFF** |

Loading state: keep the button size, replace or overlay the label with a small white spinner, and set `pointer-events: none`.

### Fonts
The site already loads `soehne` (400, 500) and `soehne-secondary` (400; this is Söhne Breit). Use the same `font-family` stacks; don't load fonts.

---

## 6. Edge cases
- Bar must not render twice (Varify re-runs, SPA-like re-injection).
- Single-variant products (one colour, one size) still show the bar normally.
- Long colour names: ellipsis.
- iOS safe area: `padding-bottom: calc(16px + env(safe-area-inset-bottom))`; needs `viewport-fit=cover`, so check whether the site sets it.
- The bar must not overlap open modals or overlays (size guide dialog `.product-size-chart-modal`, mini-cart, the offcanvas). Hide it, or keep its z-index below theirs. Site z-indices: offcanvas 3000, offcanvas overlay 900, scroll-up button 900.
- Don't touch elements inside `.offcanvas` except for opening it.
- `destroy()` removes the bar, the styles, the observers, the body class and any moved offsets.

---

## 7. QA checklist
- [ ] iOS Safari and Android Chrome, portrait; with and without the notch/home indicator
- [ ] Standard PDP: bar appears after scrolling past the native button, hides at the native button and at the footer, 200ms slide
- [ ] Image, price, colour, swatch and size match the PDP after a colour change and a size change
- [ ] Add to cart from the bar: loading state, then the same mini-cart/confirmation as the native button; the cart has 1 item
- [ ] Set PDP: "Bitte wählen" is shown; the click opens the native side panel; the bar is hidden while the panel is open
- [ ] Colour/size click scrolls to the right selector, with the highlight
- [ ] Chat, accessibility and scroll-up buttons move up while the bar is visible and move back when it hides
- [ ] Sold-out product: no bar
- [ ] DE and EN PDPs
- [ ] `sticky_atc_click` fires once per click with the correct values (if confirmed)
- [ ] No console errors; the test runs only on PDPs and only on mobile

---

## 8. Open TODOs
1. Selectors for the chat button and the accessibility button on mobile (check in device emulation or on a real device).
2. Whether add-to-cart is an AJAX update or a page reload (it decides how the loading state ends).
3. Main price element on set pages and on mobile.
4. The class the side panel gets when it's open.
5. Tracking format for `sticky_atc_click` (client confirmation).