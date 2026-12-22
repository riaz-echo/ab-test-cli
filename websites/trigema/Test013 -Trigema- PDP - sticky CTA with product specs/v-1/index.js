(() => {
    window.__ab_variant = "v1_T013";

    const COPY = {
        sizeLabel: "Größe",
        cta: "In den Warenkorb",
    };

    const SELECTORS = {
        buyBox: ".product-detail-buy-box",
        mainButton: ".product-detail-buy-box .btn-add-to-cart",
        setButton: '[data-offcanvas-anchor="set"]',
        setCard: ".product-detail-buy-box .setcard-wrapper",
        colorLabel: ".product-detail-buy-box .product-variant__info--color",
        sizeLabel: ".product-detail-buy-box .product-variant__info--size",
        colorSelector: ".product-detail-buy-box .product-variant__selector--color",
        colorName: ".product-detail-buy-box .product-variant__color-name",
        activeColor: ".product-detail-buy-box .product-color--active",
        sizeSelector: ".product-detail-buy-box .product-variant__selector--size",
        activeSize: ".product-detail-buy-box .product-size--active",
        salePrice: ".product-detail-buy-box [data-product-price] .sale-off-price",
        originalPrice: ".product-detail-buy-box [data-product-price] .original-price",
        visiblePrice: ".product-detail-buy-box [data-product-price] span",
        image: ".swiper-zoom-container img",
        footer: "footer.footer-main",
        offcanvas: ".offcanvas",
        miniBasket: ".mini-basket",
        header: "header",
    };

    const SHADOW_WIDGETS = {
        "#homie-shadow-host": `
            #homie-launcher-button { translate: 0 calc(-1 * var(--t013-shift, 0px)) !important; transition: width .3s, height .3s, transform .3s, translate .2s ease !important; }
            #homie-welcome-message { translate: 0 calc(-1 * var(--t013-shift, 0px)) !important; transition: opacity .2s ease-in-out, transform .2s ease-in-out, translate .2s ease !important; }
        `,
        "#eyeAble_container_ID": `
            :host([data-t013-ea]) #eyeAble_columID,
            :host([data-t013-ea]) .eyeAble_mainicon_container,
            :host([data-t013-ea]) #showAll_arrow { bottom: var(--t013-ea-bottom) !important; }
            :host([data-t013-ea]) #eyeAbleIntroNotification { translate: 0 calc(-1 * var(--t013-ea-shift, 0px)) !important; }
        `,
    };

    const SHOW_BEFORE_BUTTON = true;
    const SCROLL_OFFSET = 24;
    const WIDGET_GAP = 12;
    const SCROLL_UP_BOTTOM = 32;
    const LOADING_TIMEOUT = 8000;

    const state = {
        mainButton: null,
        buttonInView: true,
        buttonPassed: false,
        footerInView: false,
        observers: [],
        shadowObservers: [],
        loadingTimer: null,
    };

    function waitForElem(waitFor, callback, minElements = 1, isVariable = false, timer = 10000, frequency = 25) {
        let elements = isVariable ? window[waitFor] : document.querySelectorAll(waitFor);
        if (timer <= 0) return;
        (!isVariable && elements.length >= minElements) || (isVariable && typeof window[waitFor] !== "undefined") ? callback(elements) : setTimeout(() => waitForElem(waitFor, callback, minElements, isVariable, timer - frequency), frequency);
    }

    function debounce(fn, delay = 150) {
        let timer;
        return (...args) => {
            clearTimeout(timer);
            timer = setTimeout(() => fn(...args), delay);
        };
    }

    function getText(selector) {
        return document.querySelector(selector)?.textContent?.replace(/\s+/g, " ").trim() || "";
    }

    function formatPrice(value) {
        return new Intl.NumberFormat("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value) + " €";
    }

    function getPrices() {
        const salePrice = getText(SELECTORS.salePrice);
        const originalPrice = getText(SELECTORS.originalPrice);
        if (salePrice && originalPrice) return { current: salePrice, original: originalPrice };

        const trackedPrice = parseFloat(state.mainButton.closest("form")?.querySelector('input[name="tracking[price]"]')?.value);
        if (!isNaN(trackedPrice)) return { current: formatPrice(trackedPrice), original: "" };

        const visiblePrices = [...document.querySelectorAll(SELECTORS.visiblePrice)];
        return { current: visiblePrices.length ? visiblePrices[0].textContent.replace(/\s+/g, " ").trim() : "", original: "" };
    }

    function getImage() {
        const img = [...document.querySelectorAll(SELECTORS.image)].find((el) => !el.closest(SELECTORS.offcanvas));
        if (!img) return "";
        const src = img.currentSrc || img.getAttribute("src") || (img.getAttribute("srcset") || "").trim().split(/\s+/)[0] || "";
        return src.replace(/\/product_3_4\/\d+_\d+\//, "/product_3_4/126_168/");
    }

    function getActiveSize() {
        const activeSize = document.querySelector(SELECTORS.activeSize);
        return activeSize ? (activeSize.dataset.size || activeSize.textContent).trim() : "";
    }

    function getProductData() {
        return {
            image: getImage(),
            prices: getPrices(),
            colorName: getText(SELECTORS.colorName),
            swatch: document.querySelector(SELECTORS.activeColor)?.style.backgroundColor || "",
            size: getActiveSize(),
        };
    }

    function barTemplate() {
        return `
            <div class="t013-bar" id="t013-bar" aria-hidden="true">
                <div class="t013-bar__image"><img alt="" /></div>
                <div class="t013-bar__info">
                    <p class="t013-bar__price">
                        <span class="t013-bar__price-current"></span>
                        <span class="t013-bar__price-original"></span>
                    </p>
                    <button type="button" class="t013-bar__row t013-bar__color">
                        <span class="t013-bar__swatch"></span>
                        <span class="t013-bar__color-name"></span>
                    </button>
                    <button type="button" class="t013-bar__row t013-bar__size">
                        <span class="t013-bar__size-label">${COPY.sizeLabel}</span>
                        <span class="t013-bar__size-value"></span>
                    </button>
                </div>
                <button type="button" class="t013-bar__cta">
                    <span class="t013-bar__cta-label">${COPY.cta}</span>
                    <span class="t013-bar__spinner"></span>
                </button>
            </div>
        `;
    }

    function renderBar() {
        const bar = document.getElementById("t013-bar");
        if (!bar) return;
        const data = getProductData();

        const img = bar.querySelector(".t013-bar__image img");
        if (data.image && img.getAttribute("src") !== data.image) img.setAttribute("src", data.image);

        const price = bar.querySelector(".t013-bar__price");
        const originalPrice = bar.querySelector(".t013-bar__price-original");
        bar.querySelector(".t013-bar__price-current").textContent = data.prices.current;
        originalPrice.textContent = data.prices.original;
        originalPrice.hidden = !data.prices.original;
        price.classList.toggle("t013-bar__price--sale", !!data.prices.original);
        bar.classList.toggle("t013-bar--sale", !!data.prices.original);
        price.hidden = !data.prices.current;

        const swatch = bar.querySelector(".t013-bar__swatch");
        swatch.style.backgroundColor = data.swatch;
        swatch.hidden = !data.swatch;

        bar.querySelector(".t013-bar__color-name").textContent = data.colorName;
        bar.querySelector(".t013-bar__color").hidden = !data.colorName;

        bar.querySelector(".t013-bar__size-value").textContent = data.size;

        updateVisibility();
    }

    function isOverlayOpen() {
        return document.body.classList.contains("show-modal") || !!document.querySelector(`${SELECTORS.offcanvas}.active`);
    }

    function updateVisibility() {
        const bar = document.getElementById("t013-bar");
        if (!bar) return;

        const buttonOut = SHOW_BEFORE_BUTTON ? !state.buttonInView : state.buttonPassed;
        const visible = buttonOut && !state.footerInView && !isOverlayOpen();

        ensureShadowStyles();
        if (visible) {
            document.body.style.setProperty("--t013-shift", `${bar.offsetHeight + WIDGET_GAP - SCROLL_UP_BOTTOM}px`);
        } else {
            document.body.style.removeProperty("--t013-shift");
        }
        setEyeAbleShift(visible ? bar.offsetHeight : 0);

        bar.classList.toggle("t013-bar--visible", visible);
        bar.setAttribute("aria-hidden", String(!visible));
        document.body.classList.toggle("t013-bar-visible", visible);
    }

    // Right stack (scroll-up, chat, Calendly) keeps its control spacing and moves up as one,
    // so the scroll-up button sits WIDGET_GAP above the bar (--t013-shift).
    // Eye-Able icon + drawer (--t013-ea-shift): WIDGET_GAP above the bar while it shows,
    // otherwise level with the chat button.
    function setEyeAbleShift(barHeight) {
        const host = document.querySelector("#eyeAble_container_ID");
        const column = host?.shadowRoot?.querySelector("#eyeAble_columID");
        const chatButton = document.querySelector("#homie-shadow-host")?.shadowRoot?.querySelector("#homie-launcher-button");
        if (!column) return;

        if (state.eyeAbleBottom === undefined) state.eyeAbleBottom = toPx(getComputedStyle(column).bottom);
        const controlBottom = state.eyeAbleBottom;
        const target = barHeight ? barHeight + WIDGET_GAP : chatButton ? toPx(getComputedStyle(chatButton).bottom) : controlBottom;
        if (Number.isNaN(controlBottom) || Number.isNaN(target)) return;

        document.body.style.setProperty("--t013-ea-bottom", `${target}px`);
        document.body.style.setProperty("--t013-ea-shift", `${target - controlBottom}px`);
        host.setAttribute("data-t013-ea", "");
    }

    function toPx(value) {
        const number = parseFloat(value);
        return value.endsWith("%") ? (window.innerHeight * number) / 100 : number;
    }

    function syncWidgets() {
        ensureShadowStyles();
        updateVisibility();
    }

    function clearWidgetShifts() {
        document.body.style.removeProperty("--t013-shift");
        document.body.style.removeProperty("--t013-ea-shift");
        document.body.style.removeProperty("--t013-ea-bottom");
        document.querySelector("#eyeAble_container_ID")?.removeAttribute("data-t013-ea");
    }

    function ensureShadowStyles() {
        Object.keys(SHADOW_WIDGETS).forEach((hostSelector) => {
            const root = document.querySelector(hostSelector)?.shadowRoot;
            if (!root) return;

            if (!root.querySelector("#t013-shadow-style")) {
                const style = document.createElement("style");
                style.id = "t013-shadow-style";
                style.textContent = SHADOW_WIDGETS[hostSelector];
                root.appendChild(style);
            }

            if (!root.__t013Observed) {
                root.__t013Observed = true;
                const observer = new MutationObserver(debounce(ensureShadowStyles, 50));
                observer.observe(root, { childList: true });
                state.shadowObservers.push(observer);
            }
        });
    }

    function getHeaderOffset() {
        return [...document.querySelectorAll(SELECTORS.header)].reduce((offset, header) => {
            const position = getComputedStyle(header).position;
            const rect = header.getBoundingClientRect();
            return (position === "fixed" || position === "sticky") && rect.top <= 0 ? Math.max(offset, rect.bottom) : offset;
        }, 0);
    }

    function scrollToSelector(labelSelector, selector) {
        const target = document.querySelector(labelSelector) || document.querySelector(selector);
        if (!target) return;
        const top = target.getBoundingClientRect().top + window.scrollY - getHeaderOffset() - SCROLL_OFFSET;
        window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
    }

    function setLoading(cta, isLoading) {
        clearTimeout(state.loadingTimer);
        cta.classList.toggle("t013-bar__cta--loading", isLoading);
        if (isLoading) state.loadingTimer = setTimeout(() => setLoading(cta, false), LOADING_TIMEOUT);
    }

    function clickFunction() {
        document.getElementById("t013-bar").addEventListener("click", (e) => {
            const cta = e.target.closest(".t013-bar__cta");
            if (cta) {
                if (cta.classList.contains("t013-bar__cta--loading")) return;
                setLoading(cta, true);
                state.mainButton.click();
                return;
            }

            if (e.target.closest(".t013-bar__color")) {
                scrollToSelector(SELECTORS.colorLabel, SELECTORS.colorSelector);
                return;
            }

            if (e.target.closest(".t013-bar__size")) {
                scrollToSelector(SELECTORS.sizeLabel, SELECTORS.sizeSelector);
            }
        });
    }

    function observeElements() {
        const buttonObserver = new IntersectionObserver(([entry]) => {
            state.buttonInView = entry.isIntersecting;
            state.buttonPassed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
            updateVisibility();
        });
        buttonObserver.observe(state.mainButton);
        state.observers.push(buttonObserver);

        waitForElem(SELECTORS.footer, ([footer]) => {
            const footerObserver = new IntersectionObserver(([entry]) => {
                state.footerInView = entry.isIntersecting;
                updateVisibility();
            });
            footerObserver.observe(footer);
            state.observers.push(footerObserver);
        });

        const overlayObserver = new MutationObserver(() => {
            updateVisibility();
            const cta = document.querySelector(".t013-bar__cta--loading");
            if (cta && document.querySelector(SELECTORS.miniBasket)?.classList.contains("active")) setLoading(cta, false);
        });
        overlayObserver.observe(document.body, { attributes: true, attributeFilter: ["class"] });
        document.querySelectorAll(`${SELECTORS.offcanvas}, ${SELECTORS.miniBasket}`).forEach((el) => overlayObserver.observe(el, { attributes: true, attributeFilter: ["class"] }));
        state.observers.push(overlayObserver);

        const buyBoxObserver = new MutationObserver(debounce(renderBar));
        buyBoxObserver.observe(document.querySelector(SELECTORS.buyBox), { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "value"] });
        state.observers.push(buyBoxObserver);

        state.onResize = debounce(updateVisibility);
        window.addEventListener("resize", state.onResize);
    }

    function destroy() {
        state.observers.concat(state.shadowObservers).forEach((observer) => observer.disconnect());
        window.removeEventListener("resize", state.onResize);
        clearTimeout(state.loadingTimer);
        document.getElementById("t013-bar")?.remove();
        Object.keys(SHADOW_WIDGETS).forEach((hostSelector) => {
            const root = document.querySelector(hostSelector)?.shadowRoot;
            root?.querySelector("#t013-shadow-style")?.remove();
            if (root) delete root.__t013Observed;
        });
        document.body.classList.remove("t013", "t013-bar-visible");
        clearWidgetShifts();
        delete window.__t013Loaded;
        delete window.t013Destroy;
    }

    function init([mainButton]) {
        if (window.__t013Loaded || document.getElementById("t013-bar")) return;
        if (!mainButton || mainButton.disabled || mainButton.closest(SELECTORS.offcanvas)) return;
        if (mainButton.matches(SELECTORS.setButton) || document.querySelector(SELECTORS.setCard) || !getActiveSize()) return;

        window.__t013Loaded = true;
        window.t013Destroy = destroy;

        state.mainButton = mainButton;

        document.body.classList.add("t013");
        document.body.insertAdjacentHTML("beforeend", barTemplate());

        renderBar();
        clickFunction();
        observeElements();
        ensureShadowStyles();
        waitForElem("#homie-shadow-host", syncWidgets, 1, false, 20000, 250);
        waitForElem("#eyeAble_container_ID", syncWidgets, 1, false, 20000, 250);
    }

    function mainJs() {
        if (window.__t013Loaded) return;
        waitForElem(SELECTORS.mainButton, init);
    }

    waitForElem("body", mainJs);
})();
