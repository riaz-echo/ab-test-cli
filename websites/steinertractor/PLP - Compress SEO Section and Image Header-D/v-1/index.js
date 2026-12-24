(async () => {
    const TEST_CONFIG = {
        client: "Steiner Tractor",
        project: "Steiner Tractor",
        site_url: "https://www.steinertractor.com",
        test_name: "PLP - Compress SEO Section and Image Header [D]",
        page_initials: "AB-STPLPH",
        test_variation: 1,
        test_version: 0.001,
    };

    const { page_initials, test_variation, test_version } = TEST_CONFIG;

    const DATA = {
        readMore: "Read more",
        brandPrefix: "brand-",
        hideText: ["same day shipping", "steinertractor.com/specials", "welcome"],
        brands: [
            { brand: "allis-chalmers", image: "https://cdn-3.convertexperiments.com/uf/100412165/10043124/allis-chalmers_6b2b795b741e4.jpg" },
            { brand: "case", image: "https://cdn-3.convertexperiments.com/uf/100412165/10043124/case_6b2b79cfc3506.jpg" },
            { brand: "cockshutt", image: "https://cdn-3.convertexperiments.com/uf/100412165/10043124/cockshutt_6b2b79eba9877.jpg" },
            { brand: "ford", image: "https://cdn-3.convertexperiments.com/uf/100412165/10043124/ford_6b2b7a1974edd.jpg" },
            { brand: "international", image: "https://cdn-3.convertexperiments.com/uf/100412165/10043124/international_6b2b7a37981c0.jpg" },
            { brand: "john-deere", image: "https://cdn-3.convertexperiments.com/uf/100412165/10043124/john-deere_6b2b7a714f536.jpg" },
            { brand: "massey-ferguson", image: "https://cdn-3.convertexperiments.com/uf/100412165/10043124/massey-ferguson_6b2b7a8f82905.jpg" },
            { brand: "massey-harris", image: "https://cdn-3.convertexperiments.com/uf/100412165/10043124/massey-harris_6b2b7aa66f9ec.jpg" },
            { brand: "minneapolis-moline", image: "https://cdn-3.convertexperiments.com/uf/100412165/10043124/minneapolis-moline_6b2b7ace9e400.jpg" },
            { brand: "oliver", image: "https://cdn-3.convertexperiments.com/uf/100412165/10043124/oliver_6b2b7ae8e124c.jpg" },
        ],
    };

    const CONTENT_AREA = ".row.content-area";
    const BANNER = ".banner-container";
    const BRAND_TEXT = `${BANNER} .brand-text`;
    const READ_MORE = `${BANNER} .readMoreText`;
    const BRAND_PHOTO = `${BANNER} img.brand-photo`;
    const NOTICE_BLOCK = ".container-fluid.pl-0.pr-0 > .container, .DnnModule";
    const KEEP_BLOCK = "header, nav, .navbar, form, input, .banner-container";

    let expandedSlug = "";

    const COPY_TIMEOUT = 1500;
    const copyState = { slug: "", since: 0, ready: false, staleNode: null, staleText: "", lastNode: null, lastText: "", timer: 0 };
    const loadedImages = {};

    const CARD_CLASS = "ab-stplph-card";
    const HIDDEN_CLASS = "ab-stplph-hidden";
    const EXPANDED_CLASS = `${CARD_CLASS}--expanded`;
    const CLAMPED_CLASS = `${CARD_CLASS}--clamped`;
    const LOADING_CLASS = `${CARD_CLASS}--loading`;
    const IMG_READY_CLASS = `${CARD_CLASS}--img-ready`;

    async function waitForElementAsync(predicate, timeout = 20000, frequency = 150) {
        const startTime = Date.now();

        return new Promise((resolve, reject) => {
            if (typeof predicate === "function" && predicate()) {
                return resolve(true);
            }

            const interval = setInterval(() => {
                const elapsed = Date.now() - startTime;

                if (elapsed >= timeout) {
                    clearInterval(interval);
                    return reject(new Error(`Timeout of ${timeout}ms reached while waiting for condition: ${predicate.toString()}`));
                }

                if (typeof predicate === "function" && predicate()) {
                    clearInterval(interval);
                    return resolve(true);
                }
            }, frequency);
        });
    }

    function q(s, o) {
        return o ? s.querySelector(o) : document.querySelector(s);
    }

    function qq(s, o) {
        return o ? [...s.querySelectorAll(o)] : [...document.querySelectorAll(s)];
    }

    function escapeHtml(str) {
        return str.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
    }

    function toKey(str) {
        return (str || "")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");
    }

    function getPageInfo() {
        const segments = location.pathname.toLowerCase().split("/").filter(Boolean);
        const slug = segments[segments.length - 1] || "";
        const name = slug.indexOf(DATA.brandPrefix) === 0 ? slug.slice(DATA.brandPrefix.length) : slug;

        const title = name
            .split("-")
            .filter(Boolean)
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");

        const has = (haystack, key) => ` ${haystack.replace(/-/g, " ")} `.indexOf(` ${key.replace(/-/g, " ")} `) > -1;

        const urlKey = toKey(decodeURIComponent(location.pathname));
        let brand = DATA.brands.find(({ brand: key }) => has(urlKey, key));
        let source = brand ? "url" : "";

        const controlPhoto = q(BRAND_PHOTO);
        const photoKey = controlPhoto ? toKey(`${controlPhoto.getAttribute("src") || ""} ${controlPhoto.getAttribute("alt") || ""}`) : "";
        if (!brand && photoKey) {
            brand = DATA.brands.find(({ brand: key }) => has(photoKey, key));
            source = brand ? "control photo" : "";
        }

        return { slug, title, image: brand ? brand.image : "", debug: { source: source || "none", urlKey, photoKey } };
    }

    function getSeoCopy() {
        const brandText = q(BRAND_TEXT);
        if (!brandText) return { html: "", text: "" };
        const text = brandText.textContent.replace(/\s+/g, " ").trim();
        return { html: text ? brandText.innerHTML.trim() : "", text };
    }

    function getReadMoreLabel() {
        const button = q(READ_MORE);
        const label = button ? button.textContent.replace(/\s+/g, " ").trim() : "";
        return label || DATA.readMore;
    }

    function seoTemplate(copy) {
        if (!copy.text) return "";
        return `<div class="${CARD_CLASS}__seo">
                <div class="${CARD_CLASS}__copy"><button type="button" class="${CARD_CLASS}__more">${escapeHtml(getReadMoreLabel())}</button><span class="${CARD_CLASS}__text">${copy.html}</span></div>
            </div>`;
    }

    function skeletonTemplate() {
        return `<div class="${CARD_CLASS}__skeleton" aria-hidden="true"><span></span><span></span></div>`;
    }

    function cardTemplate({ title, image }, copy, loading) {
        return `
            <div class="${CARD_CLASS}${image ? ` ${CARD_CLASS}--photo` : ""}${loading ? ` ${LOADING_CLASS}` : ""}" aria-busy="${loading}">
                ${image ? `<div class="${CARD_CLASS}__media"><img class="${CARD_CLASS}__img" src="${image}" alt="${escapeHtml(title)}" width="228" height="114" decoding="async" fetchpriority="high"></div>` : ""}
                <div class="${CARD_CLASS}__body">
                    <h1 class="${CARD_CLASS}__title">${escapeHtml(title)}</h1>
                    ${loading ? skeletonTemplate() : seoTemplate(copy)}
                </div>
            </div>
        `;
    }

    function preloadImage(src) {
        if (!src || loadedImages[src]) return;
        const img = new Image();
        img.decoding = "async";
        img.src = src;
        loadedImages[src] = img;
    }

    function preloadOnIntent() {
        const handler = (e) => {
            const link = e.target.closest && e.target.closest("a[href]");
            if (!link || link.hostname !== location.hostname) return;
            const key = toKey(decodeURIComponent(link.pathname));
            const brand = DATA.brands.find(({ brand: b }) => ` ${key.replace(/-/g, " ")} `.indexOf(` ${b.replace(/-/g, " ")} `) > -1);
            if (brand) preloadImage(brand.image);
        };
        document.addEventListener("mouseover", handler, { passive: true });
        document.addEventListener("touchstart", handler, { passive: true });
    }

    function updateClampState(card) {
        const copy = q(card, `.${CARD_CLASS}__copy`);
        if (!copy || card.classList.contains(EXPANDED_CLASS)) return;

        card.classList.remove(CLAMPED_CLASS);
        const fullHeight = copy.getBoundingClientRect().height;
        const lineHeight = parseFloat(getComputedStyle(copy).lineHeight) || 22;

        card.classList.toggle(CLAMPED_CLASS, fullHeight > lineHeight * 2 + 2);
    }

    function expandCard(card) {
        card.classList.remove(CLAMPED_CLASS);
        card.classList.add(EXPANDED_CLASS);
        expandedSlug = card.dataset.slug;
    }

    function bindCard(card) {
        const more = q(card, `.${CARD_CLASS}__more`);
        if (more) {
            more.addEventListener("click", (e) => {
                e.preventDefault();
                expandCard(card);

                const controlButton = q(READ_MORE);
                if (controlButton) controlButton.click();
            });
        }

        const img = q(card, `.${CARD_CLASS}__img`);
        if (img) {
            const showImage = () => card.classList.add(IMG_READY_CLASS);
            if (img.complete && img.naturalWidth) showImage();
            else img.addEventListener("load", showImage);

            img.addEventListener("error", () => {
                console.warn(`[${page_initials}] brand image failed to load`, img.src);
                img.closest(`.${CARD_CLASS}__media`).remove();
                card.classList.remove(`${CARD_CLASS}--photo`);
                updateClampState(card);
            });
        }

        if (card.classList.contains(LOADING_CLASS)) return;

        if (card.dataset.slug === expandedSlug) {
            expandCard(card);
        } else {
            requestAnimationFrame(() => updateClampState(card));
        }
    }

    function hideNotice() {
        const contentArea = q(CONTENT_AREA);
        if (!contentArea) return;

        qq(NOTICE_BLOCK).forEach((block) => {
            if (block.classList.contains(HIDDEN_CLASS)) return;
            if (block.contains(contentArea) || q(block, KEEP_BLOCK)) return;
            if (!(block.compareDocumentPosition(contentArea) & Node.DOCUMENT_POSITION_FOLLOWING)) return;

            const text = block.textContent.toLowerCase();
            if (DATA.hideText.some((needle) => text.indexOf(needle) > -1)) {
                block.classList.add(HIDDEN_CLASS);
            }
        });
    }

    function hideBanner() {
        qq(BANNER).forEach((banner) => {
            const wrapper = banner.closest(".d-lg-block") || banner;
            if (!wrapper.classList.contains(HIDDEN_CLASS)) wrapper.classList.add(HIDDEN_CLASS);
        });
    }

    function isCopyReady(slug) {
        const node = q(BRAND_TEXT);
        const text = node ? node.textContent.replace(/\s+/g, " ").trim() : "";

        if (slug !== copyState.slug) {
            copyState.slug = slug;
            copyState.since = Date.now();
            copyState.ready = false;
            copyState.staleNode = copyState.lastNode;
            copyState.staleText = copyState.lastText;
            clearTimeout(copyState.timer);
            copyState.timer = setTimeout(apply, COPY_TIMEOUT + 50);
        }

        if (!copyState.ready) {
            const isFresh = node && (node !== copyState.staleNode || text !== copyState.staleText);
            copyState.ready = isFresh || Date.now() - copyState.since >= COPY_TIMEOUT;
        }

        if (copyState.ready) {
            copyState.lastNode = node;
            copyState.lastText = text;
        }

        return copyState.ready;
    }

    function renderCard() {
        const contentArea = q(CONTENT_AREA);
        if (!contentArea) return;

        const page = getPageInfo();
        if (!page.title) return;

        preloadImage(page.image);

        const loading = !isCopyReady(page.slug);
        const copy = loading ? { html: "", text: "" } : getSeoCopy();
        const key = `${page.slug}|${page.image}|${loading ? "loading" : copy.text}`;
        const existing = q(`.${CARD_CLASS}`);

        if (existing && existing.dataset.key === key && existing.nextElementSibling === contentArea) return;

        if (existing) existing.remove();
        if (page.slug !== expandedSlug) expandedSlug = "";

        contentArea.insertAdjacentHTML("beforebegin", cardTemplate(page, copy, loading));
        const card = contentArea.previousElementSibling;
        card.dataset.key = key;
        card.dataset.slug = page.slug;
        bindCard(card);

        if (!loading) console.info(`[${page_initials}] card`, { slug: page.slug, image: page.image || "none", ...page.debug });
    }

    function apply() {
        hideNotice();
        hideBanner();
        renderCard();
    }

    function observe() {
        let scheduled = false;
        const observer = new MutationObserver(() => {
            if (scheduled) return;
            scheduled = true;
            requestAnimationFrame(() => {
                scheduled = false;
                apply();
            });
        });
        observer.observe(document.body, { childList: true, subtree: true, characterData: true });

        let resizeTimer;
        window.addEventListener("resize", () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                const card = q(`.${CARD_CLASS}`);
                if (card) updateClampState(card);
            }, 150);
        });
    }

    function init() {
        if (window[page_initials]) return;
        window[page_initials] = true;

        document.body.classList.add(page_initials, `${page_initials}--v${test_variation}`, `${page_initials}--version:${test_version}`);

        apply();
        observe();
        preloadOnIntent();
    }

    function checkForItems() {
        return !!document.body && !!q(CONTENT_AREA);
    }

    try {
        await waitForElementAsync(checkForItems);
        init();
    } catch (error) {
        return false;
    }
})();
