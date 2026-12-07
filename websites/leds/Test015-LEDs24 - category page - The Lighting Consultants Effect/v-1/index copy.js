(async () => {
    const TEST_CONFIG = {
        client: "LEDs24",
        project: "leds24",
        site_url: "https://www.leds24.com",
        test_name: "Test015 - Category page - Effect of the Lighting Advisor",
        page_initials: "AB-T015",
        test_variation: 1,
        test_version: 0.0001,
    };

    const { page_initials, test_variation, test_version } = TEST_CONFIG;

    const DATA = {
        pages: {
            "/led-leisten": {
                title: "LED-Leisten",
                subtitle: ["Ihr Beleuchtungsprojekt", "im besten Licht"],
                facts: ["anschlussbereit", "brillante Lichtqualität", "in Wunschlänge bis 2 m"],
                hero: {
                    desktop: "https://www.leds24.com/thumbnail/c4/d3/fd/1763723237/Header-LED-Leisten-DESK_1920x1920.webp?ts=1769013976",
                    mobile: "https://www.leds24.com/media/fc/a3/5d/1763723238/Header-LED-Leisten-MOB.webp?ts=1763723238",
                },
                tiles: [
                    { label: "Aufbau", img: "https://www.leds24.com/thumbnail/0a/c2/ac/1763983266/Kachel-Leiste-Aufbau_800x800.webp?ts=1765784654", href: "https://www.leds24.com/led-leisten/aufbau-led-leisten" },
                    { label: "Eck", img: "https://www.leds24.com/thumbnail/50/c6/0c/1763983266/Kachel-Leiste-Ecke_800x800.webp?ts=1765784654", href: "https://www.leds24.com/led-leisten/eck-led-leisten" },
                    { label: "Einbau", img: "https://www.leds24.com/thumbnail/15/c9/cb/1763983266/Kachel-Leiste-Einbau_800x800.webp?ts=1765784653", href: "https://www.leds24.com/led-leisten/einbau-led-leisten" },
                    { label: "Trockenbau", img: "https://www.leds24.com/thumbnail/cf/4b/cb/1763983266/Kachel-Leiste-Trockenbau_800x800.webp?ts=1765784654", href: "https://www.leds24.com/led-leisten/trockenbau-led-leisten" },
                    { label: "Fliese", img: "https://www.leds24.com/thumbnail/c2/4f/48/1763983266/Kachel-Leiste-Fliese_800x800.webp?ts=1765784654", href: "https://www.leds24.com/fliesen-led-leisten" },
                    { label: "Treppe", img: "https://www.leds24.com/thumbnail/1b/d2/bf/1763983266/Kachel-Leiste-Treppe_800x800.webp?ts=1765784654", href: "https://www.leds24.com/led-leisten/treppenstufen-led-leisten" },
                ],
            },
            "/flexible-led-streifen": {
                title: "LED-Streifen",
                subtitle: ["Flexible LED-Beleuchtung", "für kreative Lichtprojekte"],
                facts: ["in Wunschlänge", "anschlussbereit", "hohe Lichtqualität"],
                hero: {
                    desktop: "https://www.leds24.com/thumbnail/5d/e8/55/1763723164/Header-LED-Streifen-DESK_1920x1920.webp?ts=1763723165",
                    mobile: "https://www.leds24.com/thumbnail/7e/f9/5c/1763723167/Header-LED-Streifen-MOB_1920x1920.webp?ts=1763723168",
                },
                tiles: [
                    { label: "12 V", img: "https://www.leds24.com/thumbnail/1b/b9/fb/1763985615/Kachel-Streifen-12V_800x800.webp?ts=1763992725", href: "https://www.leds24.com/led-streifen-12v" },
                    { label: "24 V", img: "https://www.leds24.com/thumbnail/b5/6c/f5/1763985615/Kachel-Streifen-24V_800x800.webp?ts=1763992725", href: "https://www.leds24.com/led-streifen-24v" },
                    { label: "COB", img: "https://www.leds24.com/thumbnail/d6/1c/ce/1763985615/Kachel-Streifen-COB_800x800.webp?ts=1763992725", href: "https://www.leds24.com/cob-led-streifen" },
                    { label: "RGBW", img: "https://www.leds24.com/thumbnail/38/e8/0e/1763985615/Kachel-Streifen-RGBW_800x800.webp?ts=1788417140", href: "https://www.leds24.com/RGBW-RGBWW-LED" },
                    { label: "Wasserfest", img: "https://www.leds24.com/thumbnail/7e/3a/ed/1763985615/Kachel-Streifen-wasserfest_800x800.webp?ts=1763992725", href: "https://www.leds24.com/LED-Strips-wasserdicht" },
                    { label: "Lichtschlauch", img: "https://www.leds24.com/thumbnail/15/25/ed/1763985615/Kachel-Streifen-Lichtschlauch_800x800.webp?ts=1763992725", href: "https://www.leds24.com/led-lichtschlaeuche" },
                ],
            },
        },
        seal: {
            desktop: "https://www.leds24.com/media/65/63/13/1777464659/Trust-KAT-Header-DESK.webp",
            mobile: "https://www.leds24.com/media/85/cf/3e/1779368791/Siegel%20LEDs24%202026%20ID46571.webp?ts=1779368791",
        },
    };

    const ASSETS = {
        arrow_svg: `
            <svg class="ab-t015-tile__arrow" width="15" height="24" viewBox="0 0 15 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M14.15 12L2.15 24L-9.39795e-08 21.85L9.85 12L-9.55094e-07 2.15L2.15 -9.39795e-08L14.15 12Z" fill="currentColor"></path>
            </svg>
        `,
    };

    const SECTIONS = ".cms-sections";
    const NATIVE_HERO = ".cms-block-zen-text-banner .header-banner__content";
    const NATIVE_TILES = ".cms-block-zen-grid-2-2-2-2-2-2";
    const BREADCRUMB_BLOCK = ".cms-block-zen-breadcrumb";
    const LISTING_BLOCK = ".cms-block-product-listing";
    // TODO: Lighting Advisor selector - fill in once the client switches the advisor back on (most likely inside/near .cms-block-sidebar-filter).
    const ADVISOR = "";

    const HERO = "ab-t015-hero";
    const TILES = "ab-t015-tiles";
    const HERO_SECTION = "ab-t015-hero-section";
    const TILES_SECTION = "ab-t015-tiles-section";
    const NATIVE_MOD = "--native";
    const HIDDEN = "ab-t015-hidden";

    const PAGE = DATA.pages[location.pathname.toLowerCase().replace(/\/+$/, "")];
    if (!PAGE) return;

    const state = { h1: null, h1Parent: null, h1Next: null, h1Wrapper: null, observer: null };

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

    function debounce(fn, wait = 150) {
        let timer;
        return (...args) => {
            clearTimeout(timer);
            timer = setTimeout(() => fn(...args), wait);
        };
    }

    function heroTemplate(device) {
        const isDesktop = device === "desktop";
        const { title, subtitle, facts, hero } = PAGE;

        return `
            <div class="${HERO} ${HERO}--${device}">
                <div class="${HERO}__inner">
                    <img class="${HERO}__media" src="${hero[device]}" alt="" ${isDesktop ? "" : 'width="390" height="390"'} />
                    <div class="${HERO}__content-container">
                        <div class="${HERO}__content">
                            <div class="${HERO}__left">
                                ${isDesktop ? `<p class="${HERO}__title">${title}</p>` : `<div class="${HERO}__title-slot"></div>`}
                                <p class="${HERO}__subtitle">${subtitle.join("<br>")}</p>
                                ${isDesktop ? `<img class="${HERO}__seal" src="${DATA.seal.desktop}" alt="" height="70" />` : ""}
                            </div>
                            ${isDesktop ? "" : `<div class="${HERO}__img"><img class="${HERO}__seal" src="${DATA.seal.mobile}" alt="" height="50" /></div>`}
                            <div class="${HERO}__right">
                                <ul class="${HERO}__facts">${facts.map((fact) => `<li>${fact}</li>`).join("")}</ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    function tilesTemplate() {
        return `
            <section class="${TILES_SECTION}" data-t015="tiles">
                <div class="${TILES}">
                <div class="${TILES}__row">
                    ${PAGE.tiles
                        .map(
                            ({ label, img, href }) => `
                                <a class="ab-t015-tile" href="${href}">
                                    <span class="ab-t015-tile__media"><img src="${img}" alt="${label}" loading="lazy" width="800" height="800" /></span>
                                    <span class="ab-t015-tile__label">
                                        <span class="ab-t015-tile__text">${label}</span>
                                        ${ASSETS.arrow_svg}
                                    </span>
                                </a>
                            `,
                        )
                        .join("")}
                    </div>
                </div>
            </section>
        `;
    }

    function heroSectionTemplate() {
        return `
            <section class="${HERO_SECTION}" data-t015="hero">
                ${heroTemplate("desktop")}
                ${heroTemplate("mobile")}
            </section>
        `;
    }

    function markNative(elements, sectionClass) {
        elements.filter(Boolean).forEach((el) => el.classList.add(sectionClass, `${sectionClass}${NATIVE_MOD}`));
    }

    function placeH1(heroMobile) {
        const slot = q(heroMobile, `.${HERO}__title-slot`);
        const h1 = qq("main h1").find((el) => !el.closest(`.${HERO}`));

        if (!h1) {
            slot.outerHTML = `<h1 class="${HERO}__title" data-t015="h1">${PAGE.title}</h1>`;
            return;
        }

        state.h1 = h1;
        state.h1Parent = h1.parentNode;
        state.h1Next = h1.nextSibling;

        const wrapper = h1.closest(".cms-block") || h1.parentElement;
        slot.replaceWith(h1);
        h1.classList.add(`${HERO}__title`);

        if (wrapper && !wrapper.closest(`.${HERO}`) && !wrapper.textContent.trim() && !q(wrapper, "img")) {
            wrapper.classList.add(HIDDEN);
            state.h1Wrapper = wrapper;
        }
    }

    function renderHero() {
        if (q(`.${HERO_SECTION}`) && !q(`.${HERO_SECTION}${NATIVE_MOD}`)) return;

        if (q(NATIVE_HERO)) {
            markNative(qq(NATIVE_HERO).map((el) => el.closest(".cms-section")), HERO_SECTION);
            return;
        }

        const sections = q(SECTIONS);
        const anchor = q(BREADCRUMB_BLOCK)?.closest(".cms-section") || q(LISTING_BLOCK)?.closest(".cms-section");
        const markup = heroSectionTemplate();

        if (anchor && anchor.parentNode === sections) anchor.insertAdjacentHTML("beforebegin", markup);
        else sections.insertAdjacentHTML("afterbegin", markup);

        placeH1(q(`.${HERO}--mobile`));
    }

    function renderTiles() {
        if (q(`.${TILES_SECTION}`) && !q(`.${TILES_SECTION}${NATIVE_MOD}`)) return;

        if (q(NATIVE_TILES)) {
            markNative(qq(NATIVE_TILES), TILES_SECTION);
            return;
        }

        const breadcrumb = q(BREADCRUMB_BLOCK);
        if (breadcrumb) {
            breadcrumb.insertAdjacentHTML("afterend", tilesTemplate());
            return;
        }

        const listingSection = q(LISTING_BLOCK)?.closest(".cms-section-default");
        listingSection?.insertAdjacentHTML("afterbegin", tilesTemplate());
    }

    function hideAdvisor() {
        if (!ADVISOR || q("#ab-t015-advisor-style")) return;
        document.head.insertAdjacentHTML("beforeend", `<style id="ab-t015-advisor-style">${ADVISOR} { display: none !important; }</style>`);
    }

    function apply() {
        renderHero();
        renderTiles();
        hideAdvisor();
    }

    function observeMutations() {
        const target = q("main") || q(SECTIONS);
        const check = debounce(apply, 150);

        state.observer = new MutationObserver((mutations) => {
            if (mutations.every(({ target: node }) => node.closest?.("[data-t015]"))) return;
            check();
        });
        state.observer.observe(target, { childList: true, subtree: true });
    }

    function destroy() {
        state.observer?.disconnect();

        if (state.h1 && state.h1Parent) {
            state.h1.classList.remove(`${HERO}__title`);
            state.h1Parent.insertBefore(state.h1, state.h1Next && state.h1Next.parentNode === state.h1Parent ? state.h1Next : null);
        }
        state.h1Wrapper?.classList.remove(HIDDEN);

        qq("[data-t015]").forEach((el) => el.remove());
        [HERO_SECTION, TILES_SECTION].forEach((cls) => qq(`.${cls}${NATIVE_MOD}`).forEach((el) => el.classList.remove(cls, `${cls}${NATIVE_MOD}`)));
        q("#ab-t015-advisor-style")?.remove();

        q("body").classList.remove(page_initials, `${page_initials}--v${test_variation}`, `${page_initials}--version:${test_version}`);
        window[page_initials] = false;
    }

    function init() {
        if (window[page_initials] === true) return;
        q("body").classList.add(page_initials, `${page_initials}--v${test_variation}`, `${page_initials}--version:${test_version}`);
        window[page_initials] = true;
        window[`${page_initials}_destroy`] = destroy;

        apply();
        observeMutations();
    }

    function checkForItems() {
        return !!(q(`body:not(.${page_initials}):not(.${page_initials}--v${test_variation})`) && q(SECTIONS) && (q(BREADCRUMB_BLOCK) || q(LISTING_BLOCK)));
    }

    try {
        await waitForElementAsync(checkForItems, 20000, 25);
        init();
    } catch (error) {
        return false;
    }
})();
