(async () => {
    const TEST_CONFIG = {
        client: "PFH",
        project: "PFH",
        site_url: "https://www.pfh.de",
        test_name: "Test008 PFH - Landingpages - Infomaterial-only",
        page_initials: "AB-PFH008",
        test_variation: 1,
        test_version: 0.002,
    };

    const {page_initials, test_variation, test_version} = TEST_CONFIG;

    const P = "ab-t008";

    const DATA = {
        hero: {
            overline: "Ausgezeichnet, akkreditiert und staatlich anerkannt",
            rating: "4,6/5 · 1.582 Bewertungen bei Fernstudium Direkt",
            subline: "Flexibel, staatlich anerkannt und mit persönlicher Betreuung",
            usps: [
                {icon: "flex", title: "Flexibilität", text: "In deinem Tempo"},
                {icon: "chart", title: "100% Erfolg", text: "Praxisnah & betreut"},
                {icon: "shield", title: "0% Risiko", text: "4 Wochen gratis"},
            ],
        },
        intro: {
            overline: "Inhalte · Kosten · Karriere",
            headline: "Schluss mit Suchen – mit deinem Infomaterial weißt du schnell, ob das Studium zu dir passt.",
            badge: ["Infomaterial", "100&nbsp;%", "gratis"],
            benefits: ["Alle Infos zu Studieninhalten, Ablauf und Professor:innen", "Klarheit zu Berufs- und Entwicklungschancen", "Überblick über Finanzierungs- und Förderungsmöglichkeiten"],
        },
        form: {
            cta: "Jetzt Infomaterial sichern",
            required: "* Pflichtfeld",
            secure: "Deine Daten werden sicher übertragen",
            fields: [
                {key: "course-session", label: "Wann möchtest du voraussichtlich starten?*", placeholder: "Studienstart unverbindlich wählen"},
                {key: "salutation", label: "Anrede*", placeholder: "Anrede"},
                {key: "first-name", label: "Vorname*", placeholder: "Vorname"},
                {key: "last-name", label: "Nachname*", placeholder: "Nachname"},
                {key: "email-address", label: "E-Mail*", placeholder: "E-Mail-Adresse*"},
                {key: "telephone-number", label: "Telefonnummer*", placeholder: "Für eventuelle Rückfragen"},
            ],
        },
        degrees: {
            "Bachelor of Science": "B.Sc.",
            "Bachelor of Arts": "B.A.",
            "Bachelor of Laws": "LL.B.",
            "Bachelor of Engineering": "B.Eng.",
            "Master of Science": "M.Sc.",
            "Master of Arts": "M.A.",
            "Master of Laws": "LL.M.",
            "Master of Engineering": "M.Eng.",
            "Master of Business Administration": "MBA",
        },
        badges: [
            {name: "check", match: /fernstudium[-_ ]?check/i},
            {name: "direkt", match: /(fernstudium|fs)[-_ ]?direkt/i},
            {name: "zfu", match: /zfu/i},
            {name: "zeva", match: /zeva/i},
            {name: "fibaa", match: /fibaa/i},
            {name: "akkreditierungsrat", match: /akkreditierungsrat/i},
        ],
    };

    const ASSETS = {
        star: `<svg class="${P}-rating__star" width="18" height="18" viewBox="0 0 13.5 13.5" aria-hidden="true"><path transform="translate(1.125 1.125)" d="M5.625 0L7.313 3.656L11.25 4.106L8.325 6.806L9.169 10.744L5.625 8.775L2.081 10.688L2.925 6.75L0 4.106L3.938 3.656L5.625 0Z" fill="#f5f53a" stroke="#d9c21c" stroke-width=".5625"/></svg>`,
        flex: `<svg class="${P}-usp__icon" width="24" height="24" viewBox="0 0 18 18" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path transform="translate(2.25 5.25)" d="M0 0H2.625C4.275 0 5.1.975 6.075 2.7L6.75 3.9C7.725 5.625 8.55 6.75 10.2 6.75H13.5"/><path transform="translate(2.25 5.25)" d="M0 7.5H2.625C3.6 7.5 4.275 7.125 4.875 6.45M8.25 1.05C8.85.375 9.525 0 10.5 0H13.5"/><path transform="translate(13.5 3)" d="M0 0L2.25 2.25L0 4.5M0 7.5L2.25 9.75L0 12"/></g></svg>`,
        chart: `<svg class="${P}-usp__icon" width="24" height="24" viewBox="0 0 18 18" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3V15H15"/><path transform="translate(5.625 6)" d="M0 4.875L3 1.875L5.25 4.125L9 0"/></g></svg>`,
        shield: `<svg class="${P}-usp__icon" width="24" height="24" viewBox="0 0 18 18" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path transform="translate(3.375 2.25)" d="M5.625 0L11.25 2.1V6.375C11.25 9.825 8.85 12.3 5.625 13.5C2.4 12.3 0 9.825 0 6.375V2.1L5.625 0Z"/><path transform="translate(6.6 7.425)" d="M0 1.725L1.725 3.45L4.95 0"/></g></svg>`,
        check: `<svg class="${P}-benefits__icon" width="26" height="20" viewBox="0 0 19.5 15" fill="none" aria-hidden="true"><path transform="translate(1.463 1.65)" d="M0 5.85L5.363 11.213L16.575 0" stroke="currentColor" stroke-width="2.4375" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
        lock: `<svg class="${P}-secure__icon" width="18" height="20" viewBox="0 0 13.5 15" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"><path transform="translate(1.23 6.27)" d="M1.227 0H9.818C10.496 0 11.045.549 11.045 1.227V6.136C11.045 6.814 10.496 7.364 9.818 7.364H1.227C.549 7.364 0 6.814 0 6.136V1.227C0 .549.549 0 1.227 0Z"/><path transform="translate(3.68 1.36)" d="M0 4.909V3.068C0 2.254.323 1.474.899.899C1.474.323 2.254 0 3.068 0C3.882 0 4.662.323 5.238.899C5.813 1.474 6.136 2.254 6.136 3.068V4.909"/></g></svg>`,
        roofDesktop: `<svg class="${P}-roof ${P}-roof--desktop" width="900" height="700" viewBox="0 0 900 700" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="25"><path d="M-100 860L330 300L760 860"/><path d="M-100 1060L330 500L760 1060"/><path d="M-100 1260L330 700L760 1260"/></g></svg>`,
        roofMobile: `<svg class="${P}-roof ${P}-roof--mobile" width="390" height="420" viewBox="0 0 390 420" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="17"><path d="M60 520L295 160L530 520"/><path d="M60 660L295 300L530 660"/><path d="M60 800L295 440L530 800"/></g></svg>`,
    };

    const HERO = ".node__paragraph__fields > .paragraph--type--hero-banner";
    const H1 = `${HERO} .hero-banner-headline`;
    const FORM_SECTION = ".node__paragraph__fields > .paragraph--type--request-information";
    const FORM = `${FORM_SECTION} .request-info-inner form`;
    const PAGE_BADGES = ".node__paragraph__fields > .paragraph--type--logo-teaser .field--name-field-logo-image img";
    const INFO_CTA = "#header .cta-information-material";

    async function waitForElementAsync(predicate, timeout = 20000, frequency = 150) {
        const startTime = Date.now();

        return new Promise((resolve, reject) => {
            if (typeof predicate === "function" && predicate()) {
                return resolve(true);
            }

            const interval = setInterval(() => {
                if (predicate()) {
                    clearInterval(interval);
                    resolve(true);
                } else if (Date.now() - startTime >= timeout) {
                    clearInterval(interval);
                    reject(new Error("Element not found"));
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

    function getCourse() {
        const text = q(H1).textContent.replace(/\s+/g, " ").trim();
        const swap = text.match(/^(.+?)\s+Fernstudium,\s*(Bachelor|Master)$/i);
        const headline = swap ? `${swap[1]} ${swap[2]} Fernstudium` : text;
        const match = text.match(/^(.+?)(?:\s+Fernstudium)?\s*,?\s+(Bachelor|Master)(?:\s+Fernstudium)?$/i);
        if (!match) return {headline, name: text.replace(/\s+Fernstudium$/i, ""), level: ""};
        const [, name, level] = match;
        return {headline, name, level};
    }

    function getDegree(level) {
        const sources = [q('meta[name="description"]')?.getAttribute("content") || "", ...qq(".paragraph--type--fact-item .fact-text").map((el) => el.textContent)];
        const names = Object.keys(DATA.degrees);
        for (const text of sources) {
            const found = names.find((name) => new RegExp(`\\b${name}`, "i").test(text));
            if (found) return DATA.degrees[found];
        }
        return level;
    }

    function getPageBadges() {
        const pageBadges = qq(PAGE_BADGES).map((img) => {
            const src = img.getAttribute("src") || "";
            const file = src.split("?")[0].split("/").pop();
            return {src, alt: img.alt, key: `${file} ${img.alt}`};
        });
        const known = DATA.badges.flatMap(({name, match}) => {
            const found = pageBadges.find(({key}) => match.test(key));
            return found ? [{...found, name}] : [];
        });
        const unknown = pageBadges
            .filter(({key, src}, i) => !DATA.badges.some(({match}) => match.test(key)) && pageBadges.findIndex((badge) => badge.src === src) === i)
            .map((badge) => ({...badge, name: "other"}));
        return [...known, ...unknown];
    }

    function badgeTemplate({name, src, alt}) {
        return `<span class="${P}-seal ${P}-seal--${name}"><img class="${P}-seal__img" src="${src}" alt="${alt}" width="480" height="480"></span>`;
    }

    function getLabel(course) {
        const degree = getDegree(course.level);
        const hasDegree = new RegExp(`(^|\\s)${degree.replace(/\./g, "\\.")}(\\s|$)`, "i").test(course.name);
        return hasDegree ? course.name : [course.name, degree].filter(Boolean).join(" ");
    }

    function getBrochureSrc() {
        const img = q(`${FORM_SECTION} .brochure-image`);
        return (img && (img.currentSrc || img.getAttribute("src"))) || "";
    }

    function heroTemplate(badges) {
        const {overline, rating, subline, usps} = DATA.hero;
        return `
            <div class="${P}-hero">
                ${ASSETS.roofDesktop}${ASSETS.roofMobile}
                <div class="${P}-hero__visual"></div>
                <div class="container ${P}-hero__container">
                    <div class="${P}-hero__content">
                        <p class="${P}-hero__overline">${overline}</p>
                        ${badges.length ? `<div class="${P}-seals">${badges.map(badgeTemplate).join("")}</div>` : ""}
                        <div class="${P}-rating">
                            <span class="${P}-rating__stars" aria-hidden="true">${ASSETS.star.repeat(5)}</span>
                            <span class="${P}-rating__text">${rating}</span>
                        </div>
                        <p class="${P}-hero__subline">${subline}</p>
                        <ul class="${P}-usps">
                            ${usps
                                .map(
                                    ({icon, title, text}) => `
                                <li class="${P}-usp">
                                    <span class="${P}-usp__title">${ASSETS[icon]}${title}</span>
                                    <span class="${P}-usp__text">${text}</span>
                                </li>`
                                )
                                .join("")}
                        </ul>
                    </div>
                </div>
            </div>
        `;
    }

    function asideTemplate(brochureSrc, label) {
        const {overline, headline, badge, benefits} = DATA.intro;
        return `
            <div class="${P}-aside">
                <div class="${P}-intro">
                    <p class="${P}-intro__overline">${overline}</p>
                    <h2 class="${P}-intro__headline">${headline}</h2>
                </div>
                <div class="${P}-brochure">
                    <span class="${P}-brochure__glow" aria-hidden="true"></span>
                    ${brochureSrc ? `<img class="${P}-brochure__img" src="${brochureSrc}" alt="${label} Infomaterial der PFH" width="313" height="420">` : ""}
                    <p class="${P}-brochure__badge">${badge.map((line) => `<span>${line}</span>`).join("")}</p>
                    <p class="${P}-brochure__label"><span class="${P}-brochure__label-text">${label}</span></p>
                </div>
                <ul class="${P}-benefits">
                    ${benefits.map((text) => `<li class="${P}-benefits__item">${ASSETS.check}<span>${text}</span></li>`).join("")}
                </ul>
            </div>
        `;
    }

    function buildHero(course) {
        const heroSection = q(HERO);
        const formSection = q(FORM_SECTION);
        formSection.insertAdjacentHTML("beforebegin", heroTemplate(getPageBadges()));

        const hero = q(`.${P}-hero`);
        const visual = q(hero, `.${P}-hero__visual`);
        const bg = q(heroSection, ".hero-banner-bg-image picture");
        const avatar = q(heroSection, ".hero-banner--overlay--avatar");
        if (bg) {
            const picture = bg.cloneNode(true);
            picture.classList.add(`${P}-hero__bg`);
            q(picture, "img")?.setAttribute("loading", "eager");
            visual.appendChild(picture);
        }
        if (avatar) {
            const img = avatar.cloneNode(true);
            img.className = `${P}-hero__avatar`;
            img.removeAttribute("loading");
            visual.appendChild(img);
        }

        const h1 = q(H1);
        h1.textContent = course.headline;
        h1.className = `${P}-hero__headline`;
        q(hero, `.${P}-hero__content`).prepend(h1);
    }

    function hideSections() {
        qq(".node__paragraph__fields > .paragraph").forEach((section) => {
            if (!section.matches(".paragraph--type--request-information")) section.classList.add(`${P}-hidden`);
        });
    }

    function applyFormSection(brochureSrc, label) {
        const section = q(FORM_SECTION);
        if (!section) return;
        section.classList.add(`${P}-form-section`);
        if (!q(section, `:scope > .${P}-roof`)) section.insertAdjacentHTML("afterbegin", ASSETS.roofDesktop + ASSETS.roofMobile);

        const inner = q(section, ".request-info-inner");
        if (inner && !q(inner, `.${P}-aside`)) inner.insertAdjacentHTML("afterbegin", asideTemplate(brochureSrc, label));

        const form = q(section, ".request-info-inner form");
        if (form) applyForm(form);
    }

    function addConsentBreak(label) {
        if (!label || q(label, `.${P}-consent-break`)) return;
        const walker = document.createTreeWalker(label, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            const index = node.nodeValue.indexOf("Der Widerruf");
            if (index === -1) continue;
            const rest = node.splitText(index);
            const lineBreak = document.createElement("span");
            lineBreak.className = `${P}-consent-break`;
            rest.parentNode.insertBefore(lineBreak, rest);
            return;
        }
    }

    function applyForm(form) {
        const inner = q(form, ".webform-request-info-inner");
        if (!inner) return;

        const courseWrapper = q(inner, ".webform-course-list-and-session-wrapper");
        if (courseWrapper && inner.firstElementChild !== courseWrapper) inner.prepend(courseWrapper);

        DATA.form.fields.forEach(({key, label, placeholder}) => {
            const fieldset = q(inner, `.form-item-${key}`);
            const control = fieldset && q(fieldset, "select, input");
            if (!control) return;

            fieldset.classList.add(`${P}-field`, `${P}-field--${key}`);
            if (!q(fieldset, `.${P}-label`)) fieldset.insertAdjacentHTML("afterbegin", `<label class="${P}-label" for="${control.id}">${label}</label>`);

            if (control.tagName === "SELECT") {
                const option = q(control, 'option[value=""]');
                if (option && option.textContent !== placeholder) option.textContent = placeholder;
            } else if (control.getAttribute("placeholder") !== placeholder) {
                control.setAttribute("placeholder", placeholder);
            }
        });

        q(inner, ".form-item-datenschutz")?.classList.remove("form-switch");
        addConsentBreak(q(inner, ".form-item-datenschutz label"));

        const button = q(form, ".webform-button--submit");
        if (button && button.textContent.trim() !== DATA.form.cta) button.textContent = DATA.form.cta;

        const actions = q(inner, ".actions-wrapper");
        if (actions && !q(actions, `.${P}-required`)) {
            actions.insertAdjacentHTML(
                "beforeend",
                `<p class="${P}-required">${DATA.form.required}</p>
                <p class="${P}-secure">${ASSETS.lock}<span>${DATA.form.secure}</span></p>`
            );
        }
    }

    function getFormTop() {
        const target = q(`${FORM_SECTION} .request-info-content`);
        const header = q("#header");
        const offset = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
        return target.getBoundingClientRect().top + window.scrollY - offset - 16;
    }

    function scrollToForm(event) {
        if (!event.target.closest || !event.target.closest(INFO_CTA) || !q(`${FORM_SECTION} .request-info-content`)) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        window.scrollTo({top: getFormTop(), behavior: "smooth"});
        let timer;
        const settle = () => {
            clearTimeout(timer);
            timer = setTimeout(() => {
                window.removeEventListener("scroll", settle);
                const top = getFormTop();
                if (Math.abs(top - window.scrollY) > 2) window.scrollTo({top, behavior: "smooth"});
            }, 150);
        };
        window.addEventListener("scroll", settle, {passive: true});
        settle();
    }

    function syncHeaderOffset() {
        const header = q("#header");
        const main = q("#main-wrapper");
        if (!header || !main) return;
        const hero = q(`.${P}-hero`);
        const update = () => {
            if (window.matchMedia("(max-width: 47.9375rem)").matches) {
                main.style.setProperty("padding-top", `${header.offsetHeight}px`, "important");
                hero.style.removeProperty("margin-top");
            } else {
                main.style.removeProperty("padding-top");
                const overlap = header.offsetHeight - parseFloat(getComputedStyle(main).paddingTop || 0);
                if (overlap > 0) hero.style.setProperty("margin-top", `${overlap}px`);
                else hero.style.removeProperty("margin-top");
            }
        };
        if (window.ResizeObserver) new ResizeObserver(update).observe(header);
        window.addEventListener("resize", update);
        update();
    }

    function watchForm(brochureSrc, label) {
        let scheduled = false;
        const section = q(FORM_SECTION);
        new MutationObserver(() => {
            if (scheduled) return;
            scheduled = true;
            requestAnimationFrame(() => {
                scheduled = false;
                applyFormSection(brochureSrc, label);
            });
        }).observe(section, {childList: true, subtree: true});
    }

    function init() {
        if (window[page_initials] === true) return;
        q("body").classList.add(page_initials, `${page_initials}--v${test_variation}`, `${page_initials}--version:${test_version}`);
        window[page_initials] = true;

        const course = getCourse();
        const label = getLabel(course);
        const brochureSrc = getBrochureSrc();

        buildHero(course);
        hideSections();
        applyFormSection(brochureSrc, label);
        watchForm(brochureSrc, label);

        document.addEventListener("click", scrollToForm, true);
        syncHeaderOffset();
    }

    function checkForItems() {
        return !!(document.readyState !== "loading" && q(`body:not(.${page_initials})`) && q(H1) && q(FORM) && q("#header"));
    }

    try {
        await waitForElementAsync(checkForItems, 20000, 25);
        init();
    } catch (error) {
        return false;
    }
})();
