(() => {
    const TEST_ID = "Test008";
    const VARIANT_ID = "V2";

    if (window.__abT008Loaded) return;
    window.__abT008Loaded = true;
    window.__ab_variant = `${TEST_ID}_${VARIANT_ID}`;

    const SELECTORS = {
        buyForm: "form.buy-widget[data-add-to-cart]",
        buyBtn: "button.btn-buy",
        productName: "h1.product-detail-name",
        productSeries: ".product-detail-product-series",
        boxSeries: ".product-series",
        ratingWidget: "etrusted-widget[data-sku]",
        totalPrice: [".cms-element-buy-box #totalOfMainAndAllBundles", ".swp-productoptions--result-totalrow-acessories .price", ".js-total-price-without-accessories"],
        productPrice: [".k2p-basic-configuration-content .product-detail-price", "p.product-detail-price"],
        quantity: '[name$="[quantity]"], .product-detail-quantity-select',
        productImage: [".gallery-slider-item img", "img.gallery-slider-image", ".product-detail-media img", ".cms-element-image-gallery img"],
        crossSellWrapper: ".k2p-cross-selling-slider-wrapper",
        crossSellName: ".k2p-cross-selling-name",
        productBox: ".product-box",
        clonedSlide: ".tns-slide-cloned, .slick-cloned, .swiper-slide-duplicate",
        offcanvas: ".offcanvas",
        cartOffcanvas: ".offcanvas.cart-offcanvas",
    };

    const CROSS_SELL_TITLE = "passende led-streifen";
    const MAX_STRIPS = 4;
    const STRIP_NAME = [/\d+\s?V\b(?:(?!für\s)[^–-])*LED[\s-]?Streifen/i, /LED[\s-]?Streifen[\s-]+Set\b/i];
    const CART_URL = `${window.location.origin}/checkout/register`;
    const RESPONSE_TIMEOUT = 15000;
    const RATING_FEED = "https://integrations.etrusted.com/feeds/grades/v1/channels/chl-7f97f6cc-2b78-46c0-9904-e3529e72b887/products/sku/";
    const RATING_WAIT = 1500;

    const CLS = {
        root: "ab-t008",
        open: "ab-t008--open",
        suppress: "ab-t008-suppress",
        lock: "ab-t008-lock",
        loading: "ab-t008-btn-loading",
    };

    const ICONS = {
        check: `<svg width="12" height="9" viewBox="0 0 12 9" fill="none" aria-hidden="true"><path d="M1 4.5L4.2 7.5L11 1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
        uspCheck: `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 7L5.7 9.5L11 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
        close: `<svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M1 1L11 11M11 1L1 11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
        arrow: `<svg width="16" height="14" viewBox="0 0 16 14" fill="none" aria-hidden="true"><path d="M1.5 7.5H14M14 7.5L9 2.5M14 7.5L9 12.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
        star: `<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5 1.4-7.1-5.3-5 7.2-.9z"/></svg>`,
    };

    const state = {
        pending: null,
        pendingTimer: null,
        pollTimer: null,
        releaseTimer: null,
        guardTimer: null,
        lastTrigger: null,
        ratings: new Map(),
        stripInCart: null,
        cartTimer: null,
    };

    function waitForElem(waitFor, callback, minElements = 1, isVariable = false, timer = 10000, frequency = 25) {
        let elements = isVariable ? window[waitFor] : document.querySelectorAll(waitFor);
        if (timer <= 0) return;
        (!isVariable && elements.length >= minElements) || (isVariable && typeof window[waitFor] !== "undefined") ? callback(elements) : setTimeout(() => waitForElem(waitFor, callback, minElements, isVariable, timer - frequency), frequency);
    }

    function cleanText(text) {
        return (text || "").replace(/\s+/g, " ").trim();
    }

    function escapeHTML(text) {
        return String(text || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
    }

    function queryFirst(root, selectors) {
        for (const selector of selectors) {
            const el = root.querySelector(selector);
            if (el) return el;
        }
        return null;
    }

    function getMainProductImage() {
        for (const selector of SELECTORS.productImage) {
            const img = [...document.querySelectorAll(selector)].find((el) => !el.closest(SELECTORS.clonedSlide));
            const src = pickImageSrc(img);
            if (src) return src;
        }
        return document.querySelector('meta[property="og:image"]')?.getAttribute("content") || "";
    }

    function extractPrice(text) {
        const match = cleanText(text).match(/\d{1,3}(?:\.\d{3})*,\d{2}/);
        return match ? `${match[0]} €` : "";
    }

    function parsePrice(price) {
        return parseFloat(price.replace(/[^\d,]/g, "").replace(",", "."));
    }

    function formatPrice(value) {
        return `${value.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
    }

    function getQuantity(form) {
        const field = form?.querySelector(SELECTORS.quantity);
        const qty = parseInt(field?.value, 10);
        return qty > 0 ? qty : 1;
    }

    function getTotalPrice(form) {
        const total = extractPrice(queryFirst(document, SELECTORS.totalPrice)?.textContent);
        if (total) return total;
        const unit = extractPrice(queryFirst(document, SELECTORS.productPrice)?.textContent);
        const qty = getQuantity(form);
        const value = unit ? parsePrice(unit) : NaN;
        return qty > 1 && !isNaN(value) ? formatPrice(value * qty) : unit;
    }

    function pickImageSrc(img) {
        if (!img) return "";
        const isUsable = (src) => src && !src.startsWith("data:");
        const srcset = img.getAttribute("srcset") || img.getAttribute("data-srcset") || "";
        if (srcset) {
            const candidates = srcset
                .split(",")
                .map((entry) => entry.trim().split(/\s+/))
                .map(([url, width]) => ({ url, width: parseInt(width, 10) || 0 }))
                .filter((c) => isUsable(c.url));
            const best = candidates.filter((c) => c.width >= 400).sort((a, b) => a.width - b.width)[0] || candidates.sort((a, b) => b.width - a.width)[0];
            if (best) return best.url;
        }
        const options = [img.getAttribute("data-src"), img.currentSrc, img.getAttribute("src")];
        return options.find(isUsable) || "";
    }

    function normalizeUrl(href) {
        try {
            const url = new URL(href, window.location.origin);
            return { href: url.href, key: url.origin + url.pathname.replace(/\/$/, "") };
        } catch (e) {
            return null;
        }
    }

    function cleanOptionValue(value) {
        return cleanText(value).replace(/\s*\([^)]*€[^)]*\)/g, "").trim();
    }

    function getSelectedOptions(form) {
        const options = [];
        const push = (label, value) => {
            value = cleanOptionValue(value);
            if (!value || /bitte\s+w(ä|ae)hlen/i.test(value)) return;
            if (options.some((o) => o.value === value)) return;
            options.push({ label: cleanText(label), value });
        };

        const scope = form.closest(".product-detail-buy, .cms-block-buy-box, .product-detail-content, .cms-section") || document;

        scope.querySelectorAll(".product-detail-configurator-group").forEach((group) => {
            const label = group.querySelector(".product-detail-configurator-group-title")?.textContent || "";
            const select = group.querySelector("select");
            if (select) {
                push(label, select.selectedOptions[0]?.textContent);
                return;
            }
            const input = group.querySelector("input:checked");
            if (!input) return;
            const inputLabel = input.id ? group.querySelector(`label[for="${CSS.escape(input.id)}"]`) : null;
            push(label, inputLabel?.getAttribute("title") || cleanText(inputLabel?.textContent) || inputLabel?.querySelector("img")?.getAttribute("alt") || input.getAttribute("title"));
        });

        scope.querySelectorAll("select").forEach((select) => {
            if (select.closest(".product-detail-configurator-group")) return;
            if (/quantity/i.test(select.name || "") || select.classList.contains("product-detail-quantity-select")) return;
            const label = (select.id && scope.querySelector(`label[for="${CSS.escape(select.id)}"]`)?.textContent) || select.getAttribute("aria-label") || "";
            push(label, select.selectedOptions[0]?.textContent);
        });

        return options;
    }

    function getAddedProduct(form) {
        const name = cleanText(document.querySelector(SELECTORS.productSeries)?.textContent) || cleanText(document.querySelector(SELECTORS.productName)?.textContent);
        const price = getTotalPrice(form);
        const image = getMainProductImage();
        const options = getSelectedOptions(form);
        const length = options.find((o) => /l(ä|ae)nge/i.test(o.label)) || options.find((o) => /\d\s*(mm|cm|m)\b/i.test(o.value));

        return {
            name,
            price,
            image,
            subDesktop: options.map((o) => o.value).join(" · "),
            subMobile: [length?.value, price].filter(Boolean).join(" · "),
        };
    }

    function getStripsWrapper() {
        return [...document.querySelectorAll(SELECTORS.crossSellWrapper)].find((wrapper) => cleanText(wrapper.querySelector(SELECTORS.crossSellName)?.textContent).toLowerCase().includes(CROSS_SELL_TITLE));
    }

    function parseRating(box) {
        const wrapper = box.querySelector(".k2p-trustedshop-reviews-box-wrapper, .product-review-rating");
        if (!wrapper) return null;
        const text = cleanText(wrapper.textContent);
        let avg = null;
        let count = null;

        const avgMatch = text.match(/(\d)[.,](\d{1,2})/);
        if (avgMatch) avg = parseFloat(`${avgMatch[1]}.${avgMatch[2]}`);

        if (avg === null) {
            const full = wrapper.querySelectorAll(".point-full").length;
            const partial = wrapper.querySelectorAll(".point-partial, .point-half").length;
            if (full || partial) avg = full + partial * 0.5;
        }

        const countMatch = text.match(/\((\d+)\)/) || text.match(/(\d+)\s*(?:Bewertung|Review)/i);
        if (countMatch) count = countMatch[1];

        if (avg === null || avg <= 0 || avg > 5) return null;
        return { avg, count };
    }

    function toHex(text) {
        return [...new TextEncoder().encode(text)].map((b) => b.toString(16).padStart(2, "0")).join("");
    }

    function fetchRating(sku) {
        if (!sku) return Promise.resolve(null);
        if (!state.ratings.has(sku)) {
            const request = fetch(`${RATING_FEED}${toHex(sku)}/feed.json`)
                .then((res) => (res.ok ? res.json() : null))
                .then((json) => {
                    const grade = json?.grades?.overall;
                    if (!grade || !(grade.count > 0) || !(grade.rating > 0) || grade.rating > 5) return null;
                    return { avg: grade.rating, count: String(grade.count) };
                })
                .catch(() => null);
            state.ratings.set(sku, request);
        }
        return state.ratings.get(sku);
    }

    function loadRatings(strips) {
        const requests = strips.filter((strip) => !strip.rating && strip.sku).map((strip) => fetchRating(strip.sku).then((rating) => (strip.rating = rating)));
        return Promise.race([Promise.all(requests), new Promise((resolve) => setTimeout(resolve, RATING_WAIT))]);
    }

    function parseStock(box) {
        const stockEl = box.querySelector(".product-stock-info") || box.querySelector(".delivery-information");
        const text = cleanText(stockEl?.textContent);
        if (!text) return null;

        const indicator = box.querySelector(".delivery-status-indicator");
        let color = "";
        if (indicator && !indicator.classList.contains("bg-success")) {
            const bg = window.getComputedStyle(indicator).backgroundColor;
            if (bg && bg !== "transparent" && bg !== "rgba(0, 0, 0, 0)") color = bg;
        }
        return { text, color };
    }

    function parseProductBox(box) {
        const link = queryFirst(box, ["a.product-name[href]", "a.product-image-link[href]", 'a[href]:not([href^="#"]):not([href^="javascript"])']);
        const url = link && normalizeUrl(link.getAttribute("href"));
        if (!url) return null;

        const nameEl = box.querySelector(".product-name");
        const series = cleanText(nameEl?.querySelector(SELECTORS.boxSeries)?.textContent);
        let name = cleanText(nameEl?.getAttribute("title") || nameEl?.textContent);
        let description = cleanText(box.querySelector(".product-description")?.textContent);
        if (series && nameEl) {
            const rest = nameEl.cloneNode(true);
            rest.querySelector(SELECTORS.boxSeries)?.remove();
            name = series;
            description = description || cleanText(rest.textContent);
        }

        const imageEl = box.querySelector(".product-image:not(.cover-switch)");
        const img = imageEl?.tagName === "IMG" ? imageEl : imageEl?.querySelector("img") || box.querySelector("img:not(.cover-switch)");
        const hoverImage = pickImageSrc(box.querySelector("img.cover-switch"));

        const priceEl = box.querySelector(".product-price");
        let priceText = "";
        let hasFrom = false;
        if (priceEl) {
            const clone = priceEl.cloneNode(true);
            clone.querySelectorAll(".list-price, .list-price-percentage, .product-price-unit").forEach((el) => el.remove());
            priceText = extractPrice(clone.textContent);
            hasFrom = /(^|\s)ab(\s|$)/i.test(cleanText(box.querySelector(".product-price-info")?.textContent || priceEl.textContent));
        }

        return {
            key: url.key,
            url: url.href,
            name,
            image: pickImageSrc(img),
            hoverImage,
            imageAlt: img?.getAttribute("alt") || "",
            description,
            sku: box.querySelector(SELECTORS.ratingWidget)?.getAttribute("data-sku") || "",
            rating: parseRating(box),
            price: priceText ? `${hasFrom ? "ab " : ""}${priceText}` : "",
            stock: parseStock(box),
        };
    }

    function getStrips() {
        const wrapper = getStripsWrapper();
        if (!wrapper) return [];

        const boxes = [...wrapper.querySelectorAll(SELECTORS.productBox)];
        const originals = boxes.filter((box) => !box.closest(SELECTORS.clonedSlide));
        const source = originals.length ? originals : boxes;

        const seen = new Set();
        const strips = [];
        source.forEach((box) => {
            if (strips.length >= MAX_STRIPS) return;
            const product = parseProductBox(box);
            if (!product || !product.name || seen.has(product.key)) return;
            seen.add(product.key);
            strips.push(product);
        });
        return strips;
    }

    function getCartOffcanvas() {
        return document.querySelector(SELECTORS.cartOffcanvas) || [...document.querySelectorAll(SELECTORS.offcanvas)].find((el) => el.querySelector(".offcanvas-cart, .offcanvas-cart-items, .line-item"));
    }

    function isOffcanvasVisible(el) {
        return !!el && (el.classList.contains("show") || el.classList.contains("is-open") || el.classList.contains("showing"));
    }

    function isOffcanvasLoaded(el) {
        if (!el || el.querySelector(".loader, .loading-indicator")) return false;
        return !!el.querySelector(".offcanvas-cart, .offcanvas-body .alert, .offcanvas-cart-items, .line-item, .offcanvas-cart-actions");
    }

    function hasStripInCart(root) {
        return [...root.querySelectorAll(".js-cart-item .line-item-label")].some((label) => {
            const name = cleanText(label.getAttribute("title") || label.textContent);
            return STRIP_NAME.some((re) => re.test(name));
        });
    }

    function refreshCartState() {
        if (state.pending) return;
        fetch("/checkout/offcanvas", { credentials: "same-origin", headers: { "X-Requested-With": "XMLHttpRequest" } })
            .then((res) => (res.ok ? res.text() : ""))
            .then((html) => {
                if (!html || state.pending) return;
                state.stripInCart = hasStripInCart(new DOMParser().parseFromString(html, "text/html"));
            })
            .catch(() => {});
    }

    function onCartEdit(e) {
        if (!(e.target instanceof HTMLFormElement) || !e.target.closest(SELECTORS.offcanvas)) return;
        state.stripInCart = null;
        clearTimeout(state.cartTimer);
        state.cartTimer = setTimeout(refreshCartState, 2500);
    }

    function closeCartOffcanvas() {
        const el = getCartOffcanvas();
        if (!el || !isOffcanvasVisible(el)) return;
        const closeBtn = el.querySelector('.offcanvas-close, .js-offcanvas-close, [data-bs-dismiss="offcanvas"]');
        if (closeBtn) {
            closeBtn.click();
            return;
        }
        const bsInstance = window.bootstrap?.Offcanvas?.getInstance?.(el);
        if (bsInstance) {
            bsInstance.hide();
            return;
        }
        document.querySelector(".offcanvas-backdrop, .modal-backdrop")?.click();
    }

    function startSuppression() {
        clearTimeout(state.releaseTimer);
        document.documentElement.classList.add(CLS.suppress);
    }

    function releaseSuppression(delay = 0) {
        clearTimeout(state.releaseTimer);
        state.releaseTimer = setTimeout(() => {
            if (state.pending || document.querySelector(`.${CLS.root}`)) return;
            document.documentElement.classList.remove(CLS.suppress);
        }, delay);
    }

    function subscribeOffcanvasEvents() {
        let instances = [];
        try {
            instances = window.PluginManager?.getPluginInstances?.("OffCanvasCart") || [];
        } catch (e) {
            instances = [];
        }
        instances.forEach((instance) => {
            if (!instance?.$emitter || instance.__abT008Subscribed) return;
            instance.__abT008Subscribed = true;
            instance.$emitter.subscribe("offCanvasOpened", () => setTimeout(resolvePending, 50));
        });
    }

    function clearPending() {
        clearTimeout(state.pendingTimer);
        clearInterval(state.pollTimer);
        state.pending?.button?.classList.remove(CLS.loading);
        state.pending = null;
    }

    function resolvePending() {
        if (!state.pending) return;
        const offcanvas = getCartOffcanvas();
        if (!isOffcanvasLoaded(offcanvas)) return;

        const pending = state.pending;
        clearPending();

        state.stripInCart = hasStripInCart(offcanvas);
        if (offcanvas.querySelector(".alert-danger") || state.stripInCart) {
            document.documentElement.classList.remove(CLS.suppress);
            return;
        }

        closeCartOffcanvas();
        pending.ratingsReady.then(() => {
            if (state.pending) return;
            openPopup(pending);
        });
    }

    function onBuySubmit(e) {
        const form = e.target;
        if (!(form instanceof HTMLFormElement) || !form.matches(SELECTORS.buyForm)) return;
        if (form.closest(`${SELECTORS.productBox}, ${SELECTORS.crossSellWrapper}, ${SELECTORS.offcanvas}, .${CLS.root}`)) return;
        if (e.submitter && !e.submitter.matches(SELECTORS.buyBtn)) return;

        const button = e.submitter || form.querySelector(SELECTORS.buyBtn);
        if (!button) return;

        const strips = getStrips();
        if (!strips.length || state.stripInCart === true) return;

        clearPending();
        if (document.querySelector(`.${CLS.root}`)) removePopup();

        state.pending = { product: getAddedProduct(form), strips, button, ratingsReady: loadRatings(strips) };
        button.classList.add(CLS.loading);
        startSuppression();
        subscribeOffcanvasEvents();

        let stableChecks = 0;
        state.pollTimer = setInterval(() => {
            stableChecks = isOffcanvasLoaded(getCartOffcanvas()) ? stableChecks + 1 : 0;
            if (stableChecks >= 2) resolvePending();
        }, 100);

        state.pendingTimer = setTimeout(() => {
            clearPending();
            document.documentElement.classList.remove(CLS.suppress);
        }, RESPONSE_TIMEOUT);
    }

    function renderRating(rating) {
        if (!rating) return "";
        const percent = Math.min(100, Math.max(0, (rating.avg / 5) * 100));
        const stars = ICONS.star.repeat(5);
        return `
            <div class="ab-t008-card__rating">
                <span class="ab-t008-card__stars" aria-label="${rating.avg.toFixed(2).replace(".", ",")} von 5 Sternen">
                    <span class="ab-t008-card__stars-base">${stars}</span>
                    <span class="ab-t008-card__stars-fill" style="width:${percent}%">${stars}</span>
                </span>
                <span class="ab-t008-card__rating-value">${rating.avg.toFixed(2).replace(".", ",")}</span>
                ${rating.count ? `<span class="ab-t008-card__rating-count">(${escapeHTML(rating.count)})</span>` : ""}
            </div>`;
    }

    function renderCard(strip) {
        const url = escapeHTML(strip.url);
        return `
            <div class="ab-t008-card">
                <a class="ab-t008-card__image" href="${url}" tabindex="-1">
                    ${strip.image ? `<img class="ab-t008-card__img" src="${escapeHTML(strip.image)}" alt="${escapeHTML(strip.imageAlt || strip.name)}" loading="lazy">` : ""}
                    ${strip.image && strip.hoverImage && strip.hoverImage !== strip.image ? `<img class="ab-t008-card__img ab-t008-card__img--hover" src="${escapeHTML(strip.hoverImage)}" alt="" aria-hidden="true" loading="lazy">` : ""}
                </a>
                <div class="ab-t008-card__info">
                    <a class="ab-t008-card__title" href="${url}">
                        <span class="ab-t008-card__name">${escapeHTML(strip.name)}</span>
                        ${strip.description ? `<span class="ab-t008-card__desc">${escapeHTML(strip.description)}</span>` : ""}
                    </a>
                    ${renderRating(strip.rating)}
                    <div class="ab-t008-card__meta">
                        ${strip.price ? `<span class="ab-t008-card__price">${escapeHTML(strip.price)}</span>` : ""}
                        ${
                            strip.stock
                                ? `<span class="ab-t008-card__stock" title="${escapeHTML(strip.stock.text)}">
                                    <span class="ab-t008-card__stock-dot"${strip.stock.color ? ` style="background:${escapeHTML(strip.stock.color)}"` : ""}></span>
                                    <span class="ab-t008-card__stock-text">${escapeHTML(strip.stock.text)}</span>
                                </span>`
                                : ""
                        }
                    </div>
                </div>
                <a class="ab-t008-card__btn" href="${url}">
                    <span>Länge wählen</span>${ICONS.arrow}
                </a>
            </div>`;
    }

    function renderPopup({ product, strips }) {
        return `
            <div class="${CLS.root}" role="dialog" aria-modal="true" aria-labelledby="ab-t008-title">
                <div class="ab-t008__overlay" data-ab-t008-close></div>
                <div class="ab-t008__dialog">
                    <div class="ab-t008__handle-wrap"><span class="ab-t008__handle"></span></div>
                    <div class="ab-t008__scroll">
                        <div class="ab-t008__header">
                            <div class="ab-t008__alert">
                                <span class="ab-t008__alert-check">${ICONS.check}</span>
                                ${product.image ? `<span class="ab-t008__alert-thumb"><img src="${escapeHTML(product.image)}" alt=""></span>` : ""}
                                <div class="ab-t008__alert-text">
                                    <p class="ab-t008__alert-title">${escapeHTML(product.name)} wurde in den Warenkorb gelegt</p>
                                    ${product.subDesktop ? `<p class="ab-t008__alert-sub ab-t008__alert-sub--desktop">${escapeHTML(product.subDesktop)}</p>` : ""}
                                    ${product.subMobile ? `<p class="ab-t008__alert-sub ab-t008__alert-sub--mobile">${escapeHTML(product.subMobile)}</p>` : ""}
                                </div>
                                ${product.price ? `<span class="ab-t008__alert-price">${escapeHTML(product.price)}</span>` : ""}
                            </div>
                            <button type="button" class="ab-t008__close" aria-label="Schließen" data-ab-t008-close>${ICONS.close}</button>
                        </div>

                        <div class="ab-t008__intro">
                            <p class="ab-t008__eyebrow">Passend zu Ihrem Profil</p>
                            <h2 class="ab-t008__headline" id="ab-t008-title">Jetzt fehlt nur noch das richtige Licht</h2>
                            <p class="ab-t008__text ab-t008__text--desktop">Diese LED-Streifen haben wir für Ihr Produkt ausgewählt – sie passen optimal in das Profil. Wählen Sie Ihre Lichtfarbe und legen Sie die Länge direkt am Produkt fest. Ihr Profil bleibt dabei im Warenkorb.</p>
                            <p class="ab-t008__text ab-t008__text--mobile">Für Ihr Produkt ausgewählt – passt optimal ins Profil. Lichtfarbe wählen, Länge am Produkt festlegen. Ihr Profil bleibt im Warenkorb.</p>
                        </div>

                        <div class="ab-t008__cards">
                            ${strips.map(renderCard).join("")}
                        </div>
                    </div>

                    <div class="ab-t008__footer">
                        <ul class="ab-t008__usps">
                            <li>${ICONS.uspCheck}<span>Maßgefertigt in Deutschland</span></li>
                            <li>${ICONS.uspCheck}<span>Anschlussbereit geliefert</span></li>
                            <li>${ICONS.uspCheck}<span>Persönliche Fachberatung</span></li>
                        </ul>
                        <div class="ab-t008__actions">
                            <button type="button" class="ab-t008__continue" data-ab-t008-close>Ohne LED-Streifen weiter einkaufen</button>
                            <a class="ab-t008__cart-btn" href="${escapeHTML(CART_URL)}">Zum Warenkorb</a>
                        </div>
                    </div>
                </div>
            </div>`;
    }

    function lockScroll(lock) {
        document.documentElement.classList.toggle(CLS.lock, lock);
    }

    function startGuard() {
        clearInterval(state.guardTimer);
        state.guardTimer = setInterval(() => {
            if (isOffcanvasVisible(getCartOffcanvas())) closeCartOffcanvas();
        }, 300);
    }

    function removePopup() {
        document.querySelectorAll(`.${CLS.root}`).forEach((el) => el.remove());
        clearInterval(state.guardTimer);
    }

    function getOpenRoot() {
        return document.querySelector(`.${CLS.root}.${CLS.open}`);
    }

    function getFocusables(root) {
        return [...root.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter((el) => el.getAttribute("tabindex") !== "-1" && el.getClientRects().length > 0);
    }

    function focusFirst(root) {
        const target = root.querySelector(".ab-t008__close") || getFocusables(root)[0];
        target?.focus({ preventScroll: true });
    }

    function trapTab(e) {
        const root = getOpenRoot();
        if (!root || e.key !== "Tab") return;
        const items = getFocusables(root);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        if (!root.contains(active)) {
            e.preventDefault();
            (e.shiftKey ? last : first).focus({ preventScroll: true });
        } else if (e.shiftKey && active === first) {
            e.preventDefault();
            last.focus({ preventScroll: true });
        } else if (!e.shiftKey && active === last) {
            e.preventDefault();
            first.focus({ preventScroll: true });
        }
    }

    function keepFocusInside(e) {
        const root = getOpenRoot();
        if (root && !root.contains(e.target)) focusFirst(root);
    }

    function openPopup(data) {
        removePopup();
        document.body.insertAdjacentHTML("beforeend", renderPopup(data));
        const root = document.querySelector(`.${CLS.root}`);
        state.lastTrigger = data.button || null;
        document.activeElement?.blur?.();

        lockScroll(true);
        startGuard();
        bindSwipe(root);
        bindCardTouch(root);

        root.offsetHeight;
        root.classList.add(CLS.open);
        focusFirst(root);
        setTimeout(() => {
            if (getOpenRoot() === root && !root.contains(document.activeElement)) focusFirst(root);
        }, 400);
    }

    function closePopup() {
        const root = document.querySelector(`.${CLS.root}`);
        if (!root) return;

        root.classList.remove(CLS.open);
        clearInterval(state.guardTimer);
        closeCartOffcanvas();
        lockScroll(false);

        setTimeout(() => {
            root.remove();
            releaseSuppression(400);
        }, 250);

        state.lastTrigger?.focus?.({ preventScroll: true });
    }

    function bindSwipe(root) {
        const handle = root.querySelector(".ab-t008__handle-wrap");
        const dialog = root.querySelector(".ab-t008__dialog");
        if (!handle || !dialog) return;

        let startY = null;
        let lastY = 0;
        let delta = 0;
        let movingDown = false;

        const reset = () => {
            dialog.style.transition = "";
            dialog.style.transform = "";
            startY = null;
            delta = 0;
            movingDown = false;
        };

        handle.addEventListener(
            "touchstart",
            (e) => {
                startY = lastY = e.touches[0].clientY;
                delta = 0;
                movingDown = false;
                dialog.style.transition = "none";
            },
            { passive: true }
        );

        handle.addEventListener(
            "touchmove",
            (e) => {
                if (startY === null) return;
                const y = e.touches[0].clientY;
                if (Math.abs(y - lastY) >= 2) {
                    movingDown = y > lastY;
                    lastY = y;
                }
                delta = Math.max(0, y - startY);
                dialog.style.transform = `translateY(${delta}px)`;
            },
            { passive: true }
        );

        handle.addEventListener("touchend", () => {
            const shouldClose = delta > 100 && movingDown;
            reset();
            if (shouldClose) closePopup();
        });

        handle.addEventListener("touchcancel", reset);
    }

    function bindCardTouch(root) {
        const ACTIVE = "ab-t008-card--active";

        root.querySelectorAll(".ab-t008-card").forEach((card) => {
            let startY = 0;
            let active = false;

            card.addEventListener(
                "touchstart",
                (e) => {
                    startY = e.touches[0].clientY;
                    active = false;
                },
                { passive: true }
            );

            card.addEventListener(
                "touchmove",
                (e) => {
                    if (active || Math.abs(e.touches[0].clientY - startY) <= 10) return;
                    active = true;
                    card.classList.add(ACTIVE);
                },
                { passive: true }
            );

            card.addEventListener(
                "touchend",
                () => {
                    if (active) card.classList.remove(ACTIVE);
                },
                { passive: true }
            );
        });
    }

    function bindEvents() {
        document.addEventListener("submit", onBuySubmit, true);
        document.addEventListener("submit", onCartEdit, true);
        document.addEventListener("visibilitychange", () => {
            if (document.visibilityState === "visible") refreshCartState();
        });
        window.addEventListener("focus", refreshCartState);
        window.addEventListener("pageshow", (e) => {
            if (e.persisted) refreshCartState();
        });

        document.addEventListener("click", (e) => {
            if (e.target.closest("[data-ab-t008-close]")) {
                e.preventDefault();
                closePopup();
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && getOpenRoot()) closePopup();
        });

        document.addEventListener("keydown", trapTab, true);
        document.addEventListener("focusin", keepFocusInside, true);
    }

    function loadFont() {
        if (document.querySelector('link[href*="family=Figtree"]')) return;
        document.head.insertAdjacentHTML("beforeend", `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@600;800&display=swap">`);
    }

    function mainJs() {
        document.body.classList.add("ab-t008-v2");
        loadFont();
        bindEvents();
        refreshCartState();
    }

    waitForElem(SELECTORS.buyForm, mainJs);
})();
