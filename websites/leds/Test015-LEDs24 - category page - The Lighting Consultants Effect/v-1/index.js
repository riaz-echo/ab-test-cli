(() => {
    const CONFIG = {
        TEST_ID: "TEST015",
        TEST_NAME: "leds24 – Lighting Advisor effect",
        BUCKET: "variant",
        STYLES: {
            BODY_CLASS: "TEST015-VARIANT",
            HIDDEN_CLASS: "TEST015-HIDDEN",
        },
        SELECTORS: {
            main: "main#content-main",
            sections: "main#content-main .cms-sections, .cms-sections",
            listingReady: ".cms-sections .cms-block-sidebar-filter, .cms-sections .cms-block-product-listing",
            heroBlock: ".cms-block-zen-text-banner",
            tilesBlock: ".cms-block-zen-grid-2-2-2-2-2-2",
            breadcrumbBlock: ".cms-block-zen-breadcrumb",
            introBlock: ".cms-block-text",
            filterBlock: ".cms-block-sidebar-filter",
            listingBlock: ".cms-block-product-listing",
            advisor: "",
        },
        MARKERS: {
            sections: "TEST015-SECTIONS",
            contentSection: "TEST015-CONTENT-SECTION",
            nativeHero: "TEST015-NATIVE-HERO",
            nativeTiles: "TEST015-NATIVE-TILES",
            breadcrumb: "TEST015-BREADCRUMB",
            intro: "TEST015-INTRO",
            advisor: "TEST015-ADVISOR",
            filter: "TEST015-FILTER",
            listing: "TEST015-LISTING",
        },
        TIMEOUT: 10000,
        INTERVAL: 25,
        OBSERVER: {
            DEBOUNCE: 150,
        },
        SEALS: {
            desktop: "/media/65/63/13/1777464659/Trust-KAT-Header-DESK.webp",
            mobile: "/media/85/cf/3e/1779368791/Siegel%20LEDs24%202026%20ID46571.webp",
        },
        PAGES: {
            "/led-leisten": {
                key: "led-leisten",
                title: "LED-Leisten",
                subline: "Ihr Beleuchtungsprojekt<br>im besten Licht",
                intro: "Die Beleuchtung in den eigenen vier Wänden oder auch am Arbeitsplatz ist besonders wichtig für das Gesamtbild. Sie verbringen dort viel Zeit und sollten daher auf hochwertige Leuchtmittel setzen. Mit einer LED-Leiste werden Ihre Räumlichkeiten nicht nur hell beleuchtet, es wird auch eine völlig neue Atmosphäre geschaffen, die positiv auf Ihre Stimmung wirkt und langfristig das Wohlbefinden steigern kann.",
                facts: ["anschlussbereit", "brillante Lichtqualität", "in Wunschlänge bis 2 m"],
                heroDesktop: "https://www.leds24.com/thumbnail/c4/d3/fd/1763723237/Header-LED-Leisten-DESK_1920x1920.webp?ts=1769013976",
                heroMobile: "https://www.leds24.com/media/fc/a3/5d/1763723238/Header-LED-Leisten-MOB.webp?ts=1763723238",
                tiles: [
                    {label: "Aufbau", img: "https://www.leds24.com/thumbnail/0a/c2/ac/1763983266/Kachel-Leiste-Aufbau_800x800.webp?ts=1765784654", url: "https://www.leds24.com/led-leisten/aufbau-led-leisten"},
                    {label: "Eck", img: "https://www.leds24.com/thumbnail/50/c6/0c/1763983266/Kachel-Leiste-Ecke_800x800.webp?ts=1765784654", url: "https://www.leds24.com/led-leisten/eck-led-leisten"},
                    {label: "Einbau", img: "https://www.leds24.com/thumbnail/15/c9/cb/1763983266/Kachel-Leiste-Einbau_800x800.webp?ts=1765784653", url: "https://www.leds24.com/led-leisten/einbau-led-leisten"},
                    {label: "Trockenbau", img: "https://www.leds24.com/thumbnail/cf/4b/cb/1763983266/Kachel-Leiste-Trockenbau_800x800.webp?ts=1765784654", url: "https://www.leds24.com/led-leisten/trockenbau-led-leisten"},
                    {label: "Fliese", img: "https://www.leds24.com/thumbnail/c2/4f/48/1763983266/Kachel-Leiste-Fliese_800x800.webp?ts=1765784654", url: "https://www.leds24.com/fliesen-led-leisten"},
                    {label: "Treppe", img: "https://www.leds24.com/thumbnail/1b/d2/bf/1763983266/Kachel-Leiste-Treppe_800x800.webp?ts=1765784654", url: "https://www.leds24.com/led-leisten/treppenstufen-led-leisten"},
                ],
            },
            "/flexible-led-streifen": {
                key: "flexible-led-streifen",
                title: "LED-Streifen",
                subline: "Flexible LED-Beleuchtung<br>für kreative Lichtprojekte",
                intro: "LED-Streifen sind eine hervorragende Möglichkeit, um für jedes Zimmer die richtige Lichtstimmung zu erzeugen. Denn die Beleuchtung eines Raumes hat einen maßgeblichen Anteil daran, wie er auf den Menschen wirkt. Die Wahl der Lampen und Leuchtmittel ist dementsprechend wichtig bei der Innenausstattung der eigenen vier Wände. Die vielfältigen Ausführungen von LED-Streifen ermöglichen unterschiedlichste Lichtkonzeptionen.",
                facts: ["in Wunschlänge", "anschlussbereit", "hohe Lichtqualität"],
                heroDesktop: "https://www.leds24.com/thumbnail/5d/e8/55/1763723164/Header-LED-Streifen-DESK_1920x1920.webp?ts=1763723165",
                heroMobile: "https://www.leds24.com/thumbnail/7e/f9/5c/1763723167/Header-LED-Streifen-MOB_1920x1920.webp?ts=1763723168",
                tiles: [
                    {label: "12 V", img: "https://www.leds24.com/thumbnail/1b/b9/fb/1763985615/Kachel-Streifen-12V_800x800.webp?ts=1763992725", url: "https://www.leds24.com/led-streifen-12v"},
                    {label: "24 V", img: "https://www.leds24.com/thumbnail/b5/6c/f5/1763985615/Kachel-Streifen-24V_800x800.webp?ts=1763992725", url: "https://www.leds24.com/led-streifen-24v"},
                    {label: "COB", img: "https://www.leds24.com/thumbnail/d6/1c/ce/1763985615/Kachel-Streifen-COB_800x800.webp?ts=1763992725", url: "https://www.leds24.com/cob-led-streifen"},
                    {label: "RGBW", img: "https://www.leds24.com/thumbnail/38/e8/0e/1763985615/Kachel-Streifen-RGBW_800x800.webp?ts=1788417140", url: "https://www.leds24.com/RGBW-RGBWW-LED"},
                    {label: "Wasserfest", img: "https://www.leds24.com/thumbnail/7e/3a/ed/1763985615/Kachel-Streifen-wasserfest_800x800.webp?ts=1763992725", url: "https://www.leds24.com/LED-Strips-wasserdicht"},
                    {label: "Lichtschlauch", img: "https://www.leds24.com/thumbnail/15/25/ed/1763985615/Kachel-Streifen-Lichtschlauch_800x800.webp?ts=1763992725", url: "https://www.leds24.com/led-lichtschlaeuche"},
                ],
            },
        },
    };

    const utils = {
        wait(waitFor, callback, minElements = 1, isVariable = false, timer = CONFIG.TIMEOUT, frequency = CONFIG.INTERVAL) {
            const elements = isVariable ? window[waitFor] : document.querySelectorAll(waitFor);
            if (timer <= 0) return;
            (!isVariable && elements.length >= minElements) || (isVariable && typeof window[waitFor] !== "undefined") ? callback(elements) : setTimeout(() => utils.wait(waitFor, callback, minElements, isVariable, timer - frequency, frequency), frequency);
        },
        debounce(fn, delay) {
            let t;
            return (...args) => {
                clearTimeout(t);
                t = setTimeout(() => fn(...args), delay);
            };
        },
        addClass(el, cls) {
            if (el && !el.classList.contains(cls)) el.classList.add(cls);
        },
        toNode(html) {
            const tpl = document.createElement("template");
            tpl.innerHTML = html.trim();
            return tpl.content.firstElementChild;
        },
        notOurs(el) {
            return !el.closest("[data-test015]");
        },
        isEmpty(el) {
            return el.textContent.trim() === "" && !el.querySelector("img, picture, video, iframe, a, button, input, select, form");
        },
        getPage() {
            const path = location.pathname.toLowerCase().replace(/\/+$/, "");
            return CONFIG.PAGES[path] || null;
        },
    };

    const ARROW_ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="16" viewBox="0 0 8 16" aria-hidden="true" focusable="false"><path d="M1 2.5 6.5 8 1 13.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    const test = {
        page: null,
        observer: null,
        started: false,
        h1State: null,

        init() {
            this.page = utils.getPage();
            if (!this.page) return;
            window.__TEST015 = this;

            utils.wait("body", ([body]) => body.classList.add(CONFIG.STYLES.BODY_CLASS));

            const run = () => {
                if (this.started) return;
                this.started = true;
                this.main();
                this.observeMutations();
            };

            utils.wait(CONFIG.SELECTORS.listingReady, run);
            const onReady = () => utils.wait(CONFIG.SELECTORS.sections, run);
            document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", onReady) : onReady();
        },

        buildHero(type, titleHTML) {
            const p = this.page;
            const isDesktop = type === "desktop";
            const img = isDesktop ? p.heroDesktop : p.heroMobile;
            const seal = isDesktop ? CONFIG.SEALS.desktop : CONFIG.SEALS.mobile;
            const facts = p.facts.map((f) => `<li>${f}</li>`).join("");

            const left = `
                <div class="header-banner__left">
                    ${titleHTML}
                    <p class="header-banner__subtitle">${p.subline}</p>
                    ${isDesktop ? `<img class="header-banner__seal" src="${seal}" alt="LEDs24 Siegel" width="191" height="70" loading="eager">` : ""}
                </div>`;
            const sealCol = isDesktop ? "" : `<div class="header-banner__img"><img src="${seal}" alt="LEDs24 Siegel" loading="eager"></div>`;
            const right = `<div class="header-banner__right"><ul class="header-banner__facts">${facts}</ul></div>`;

            return utils.toNode(`
                <div class="cms-section TEST015-HERO TEST015-HERO--${type.toUpperCase()}" data-test015="hero-${type}">
                    <div class="cms-section-default ${isDesktop ? "full-width" : "boxed"}">
                        <div class="cms-block cms-block-zen-text-banner">
                            <div class="cms-block-container">
                                <div class="cms-block-container-row row cms-row">
                                    <div class="col-12">
                                        <div class="cms-element-zen-text-banner">
                                            <div class="cms-text-banner-inner TEST015-HERO__INNER">
                                                <div class="cms-text-banner-media-container TEST015-HERO__MEDIA ${isDesktop ? "is-cover" : "is-standard"}">
                                                    <img class="cms-text-banner-media" src="${img}" alt="${p.title}" loading="eager" fetchpriority="high">
                                                </div>
                                                <div class="cms-text-banner-content-container TEST015-HERO__CONTENT-WRAP">
                                                    <div class="cms-text-banner-content">
                                                        <div class="cms-text-banner-text">
                                                            <div class="header-banner__content">
                                                                ${left}${sealCol}${right}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`);
        },

        buildTiles() {
            const cols = this.page.tiles
                .map(
                    (t) => `
                <div class="col-4 col-lg-2 TEST015-TILES__COL">
                    <div class="cms-element-zen-teaser">
                        <div class="cms-teaser-inner is-stretch TEST015-TILE">
                            <img class="cms-teaser-media TEST015-TILE__MEDIA" src="${t.img}" alt="${t.label}" width="800" height="800" loading="lazy">
                            <span class="cms-teaser-text zen-font-family-headline TEST015-TILE__TEXT"><span class="TEST015-TILE__LABEL">${t.label}</span><span class="TEST015-TILE__ICON">${ARROW_ICON}</span></span>
                            <a class="cms-teaser-media-link TEST015-TILE__LINK" href="${t.url}" title="${t.label}"><span class="visually-hidden">${t.label}</span></a>
                        </div>
                    </div>
                </div>`
                )
                .join("");

            return utils.toNode(`
                <div class="cms-block cms-block-zen-grid-2-2-2-2-2-2 TEST015-TILES" data-test015="tiles">
                    <div class="cms-block-container">
                        <div class="cms-block-container-row row cms-row TEST015-TILES__ROW">${cols}</div>
                    </div>
                </div>`);
        },

        buildIntro() {
            return utils.toNode(`
                <div class="cms-block cms-block-text TEST015-INTRO-BLOCK" data-test015="intro">
                    <div class="cms-block-container">
                        <div class="cms-block-container-row row cms-row">
                            <div class="col-12">
                                <div class="cms-element-text"><p>${this.page.intro}</p></div>
                            </div>
                        </div>
                    </div>
                </div>`);
        },

        findH1() {
            const scope = document.querySelector(CONFIG.SELECTORS.main) || document.body;
            return [...scope.querySelectorAll("h1")].find(utils.notOurs) || null;
        },

        placeH1(target) {
            const h1 = this.findH1();
            const created = target.querySelector("h1[data-test015-created]");

            if (!h1) {
                if (!target.querySelector("h1")) {
                    target.prepend(utils.toNode(`<h1 class="header-banner__title" data-test015-created="true">${this.page.title}</h1>`));
                }
                return;
            }

            created?.remove();
            const placeholder = document.createComment("TEST015-H1");
            h1.parentNode.insertBefore(placeholder, h1);
            const state = {h1, placeholder, className: h1.className, hiddenWrapper: null};
            h1.classList.add("header-banner__title", "TEST015-H1");
            target.prepend(h1);

            const wrapper = placeholder.parentElement?.closest(".cms-block") || placeholder.parentElement;
            if (wrapper && !wrapper.matches(`${CONFIG.SELECTORS.sections}, main, body`) && utils.notOurs(wrapper) && utils.isEmpty(wrapper)) {
                wrapper.classList.add(CONFIG.STYLES.HIDDEN_CLASS);
                state.hiddenWrapper = wrapper;
            }
            this.h1State = state;
        },

        restoreH1() {
            const s = this.h1State;
            if (!s) return;
            if (s.placeholder.parentNode) {
                s.h1.className = s.className;
                s.placeholder.parentNode.insertBefore(s.h1, s.placeholder);
                s.placeholder.remove();
            }
            s.hiddenWrapper?.classList.remove(CONFIG.STYLES.HIDDEN_CLASS);
            this.h1State = null;
        },

        markSections(sections) {
            const S = CONFIG.SELECTORS;
            const M = CONFIG.MARKERS;
            const mark = (selector, cls, closest) =>
                sections.querySelectorAll(selector).forEach((el) => {
                    if (!utils.notOurs(el)) return;
                    utils.addClass(closest ? el.closest(closest) || el : el, cls);
                });

            utils.addClass(sections, M.sections);
            sections.querySelectorAll(S.heroBlock).forEach((el) => {
                if (!utils.notOurs(el)) return;
                const section = el.closest(".cms-section");
                const isContentSection = section?.querySelector(`${S.breadcrumbBlock}, ${S.filterBlock}, ${S.listingBlock}`);
                if (isContentSection) {
                    if (el.querySelector(".header-banner__content")) utils.addClass(el, M.nativeHero);
                } else {
                    utils.addClass(section || el, M.nativeHero);
                }
            });
            mark(S.tilesBlock, M.nativeTiles);
            mark(S.breadcrumbBlock, M.breadcrumb);
            mark(S.introBlock, M.intro);
            mark(S.filterBlock, M.filter);
            mark(S.listingBlock, M.listing);
            if (S.advisor) mark(S.advisor, M.advisor);

            const contentBlock = sections.querySelector(`${S.breadcrumbBlock}, ${S.filterBlock}, ${S.listingBlock}`);
            utils.addClass(contentBlock?.closest(".cms-section"), M.contentSection);
        },

        handleHero(sections) {
            const desktop = sections.querySelector('[data-test015="hero-desktop"]');
            const mobile = sections.querySelector('[data-test015="hero-mobile"]');

            if (desktop && mobile) {
                if (mobile.querySelector("h1[data-test015-created]") && this.findH1()) {
                    this.placeH1(mobile.querySelector(".header-banner__left"));
                }
                return;
            }

            this.restoreH1();
            document.querySelectorAll('[data-test015^="hero-"]').forEach((el) => el.remove());

            const newDesktop = this.buildHero("desktop", `<p class="header-banner__title h1">${this.page.title}</p>`);
            const newMobile = this.buildHero("mobile", "");
            this.placeH1(newMobile.querySelector(".header-banner__left"));

            sections.prepend(newMobile);
            sections.prepend(newDesktop);
        },

        handleTiles(sections) {
            const S = CONFIG.SELECTORS;
            const ours = document.querySelector('[data-test015="tiles"]');
            if (ours && sections.contains(ours)) return;
            ours?.remove();

            const tiles = this.buildTiles();
            const breadcrumb = [...sections.querySelectorAll(S.breadcrumbBlock)].find(utils.notOurs);
            const nativeTiles = [...sections.querySelectorAll(S.tilesBlock)].find(utils.notOurs);

            if (breadcrumb) {
                breadcrumb.after(tiles);
            } else if (nativeTiles) {
                nativeTiles.before(tiles);
            } else {
                const advisor = S.advisor ? sections.querySelector(S.advisor) : null;
                const before = (advisor && (advisor.closest(".cms-block") || advisor)) || sections.querySelector(S.filterBlock) || [...sections.querySelectorAll(".cms-block")].find(utils.notOurs);
                if (!before) {
                    return;
                }
                before.before(tiles);
            }
        },

        findNativeIntro(sections) {
            const S = CONFIG.SELECTORS;
            const stop = [...sections.querySelectorAll(`${S.filterBlock}, ${S.listingBlock}`)].find(utils.notOurs);
            return [...sections.querySelectorAll(S.introBlock)].find((el) => utils.notOurs(el) && (!stop || el.compareDocumentPosition(stop) & Node.DOCUMENT_POSITION_FOLLOWING)) || null;
        },

        handleIntro(sections) {
            const S = CONFIG.SELECTORS;
            const ours = document.querySelector('[data-test015="intro"]');

            if (this.findNativeIntro(sections)) {
                ours?.remove();
                return;
            }
            if (ours && sections.contains(ours)) return;
            ours?.remove();

            const intro = this.buildIntro();
            const tiles = document.querySelector('[data-test015="tiles"]');
            const breadcrumb = [...sections.querySelectorAll(S.breadcrumbBlock)].find(utils.notOurs);
            const before = [...sections.querySelectorAll(`${S.filterBlock}, ${S.listingBlock}`)].find(utils.notOurs);

            if (tiles && sections.contains(tiles)) tiles.after(intro);
            else if (breadcrumb) breadcrumb.after(intro);
            else if (before) before.before(intro);
            else {
                return;
            }
        },

        main() {
            const sections = document.querySelector(CONFIG.SELECTORS.sections);
            if (!sections) return;
            try {
                this.markSections(sections);
                this.handleHero(sections);
                this.handleTiles(sections);
                this.handleIntro(sections);
            } catch (e) {}
        },

        observeMutations() {
            const target = document.querySelector(CONFIG.SELECTORS.main) || document.body;
            const recheck = utils.debounce(() => this.main(), CONFIG.OBSERVER.DEBOUNCE);
            this.observer = new MutationObserver((mutations) => {
                const relevant = mutations.some((m) => [...m.addedNodes, ...m.removedNodes].some((n) => n.nodeType === 1 && !n.matches("[data-test015], .TEST015-H1") && !n.closest?.("[data-test015]")));
                if (relevant) recheck();
            });
            this.observer.observe(target, {childList: true, subtree: true});
        },

        destroy() {
            this.observer?.disconnect();
            this.observer = null;
            this.restoreH1();
            document.querySelectorAll("[data-test015]").forEach((el) => el.remove());
            [CONFIG.STYLES.HIDDEN_CLASS, ...Object.values(CONFIG.MARKERS)].forEach((cls) => document.querySelectorAll(`.${cls}`).forEach((el) => el.classList.remove(cls)));
            document.body?.classList.remove(CONFIG.STYLES.BODY_CLASS);
            this.started = false;
        },
    };

    window.__TEST015?.destroy?.();
    test.init();
})();
