(async () => {
    const TEST_CONFIG = {
        client: "Trigema",
        project: "trigema",
        site_url: "https://www.trigema.de",
        test_name: "Test009 - PDP - Pinch-to-zoom & Zoom per Mousover",
        page_initials: "AB-T009",
        test_variation: 1,
        test_version: 0.0001,
    };

    const { page_initials, test_variation, test_version } = TEST_CONFIG;

    const DATA = {
        desktop_zoom: 2,
        mobile_max_zoom: 4,
        double_tap_zoom: 2,
        double_tap_delay: 400,
        double_tap_distance: 40,
        tap_move_tolerance: 10,
        reset_threshold: 1.05,
        snap_speed: 200,
    };

    const SELECTORS = {
        PDP_BODY: "body.cl-details",
        GALLERY_ITEM: ".product-image-gallery .image-group__item",
        SLIDER: ".product-image-slider .productGalleryMainSwiper",
        SLIDE: ".product-image-slider .productGalleryMainSwiper .swiper-slide",
        ZOOM_TARGET: ".swiper-zoom-container",
        NAV_BUTTON: ".product-image-slider .swiper-navigation-button-prev, .product-image-slider .swiper-navigation-button-next",
        VIDEO: "video, .media-element-video, .plyr",
    };

    const CLASSES = {
        ITEM: "ab-t009-zoom-item",
        ITEM_ACTIVE: "ab-t009-zoom-item--active",
        SLIDE: "ab-t009-pinch-slide",
        SLIDE_ZOOMED: "ab-t009-pinch-slide--zoomed",
        SLIDE_GESTURE: "ab-t009-pinch-slide--gesture",
    };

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

    function clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    }

    function hasVideo(el) {
        return !!(el.matches(SELECTORS.VIDEO) || q(el, SELECTORS.VIDEO));
    }

    function getLargestSource(img) {
        const srcset = img.getAttribute("srcset") || "";

        return srcset
            .split(",")
            .map((entry) => entry.trim().split(/\s+/))
            .filter(([url, descriptor]) => url && /^\d+w$/.test(descriptor || ""))
            .map(([url, descriptor]) => ({ url, width: parseInt(descriptor, 10) }))
            .sort((a, b) => b.width - a.width)[0];
    }

    function upgradeImage(img) {
        if (!img || img.dataset.abT009Hires) return;

        const best = getLargestSource(img);
        if (!best) return;

        img.dataset.abT009Hires = "loading";

        const preload = new Image();
        preload.onload = () => {
            img.srcset = `${best.url} ${best.width}w`;
            img.src = best.url;
            img.dataset.abT009Hires = "done";
        };
        preload.src = best.url;
    }

    /* Desktop – zoom on mouse-over */

    let activeItem = null;

    function isZoomableItem(item) {
        return !!(item && q(item, "img") && !hasVideo(item));
    }

    function markGalleryItems() {
        qq(SELECTORS.GALLERY_ITEM).forEach((item) => {
            if (isZoomableItem(item)) item.classList.add(CLASSES.ITEM);
        });
    }

    function setZoomOrigin(item, event) {
        const rect = item.getBoundingClientRect();
        const x = clamp((event.clientX - rect.left) / rect.width, 0, 1) * 100;
        const y = clamp((event.clientY - rect.top) / rect.height, 0, 1) * 100;

        item.style.setProperty("--ab-t009-x", `${x}%`);
        item.style.setProperty("--ab-t009-y", `${y}%`);
    }

    function activateItem(item) {
        activeItem = item;
        item.classList.add(CLASSES.ITEM, CLASSES.ITEM_ACTIVE);
        upgradeImage(q(item, "img"));
    }

    function deactivateItem() {
        if (!activeItem) return;

        activeItem.classList.remove(CLASSES.ITEM_ACTIVE);
        activeItem = null;
    }

    function onDesktopPointerMove(event) {
        if (event.pointerType !== "mouse") return;

        const item = event.target.closest(SELECTORS.GALLERY_ITEM);

        if (!isZoomableItem(item)) {
            deactivateItem();
            return;
        }

        if (item !== activeItem) {
            deactivateItem();
            activateItem(item);
        }

        setZoomOrigin(item, event);
    }

    function onDesktopPointerOut(event) {
        if (!activeItem || event.pointerType !== "mouse") return;
        if (event.relatedTarget && activeItem.contains(event.relatedTarget)) return;

        deactivateItem();
    }

    function initDesktopZoom() {
        markGalleryItems();

        document.addEventListener("pointermove", onDesktopPointerMove, { passive: true });
        document.addEventListener("pointerout", onDesktopPointerOut, { passive: true });
        window.addEventListener("blur", deactivateItem);
    }

    /* Mobile – pinch-to-zoom */

    const DEBUG = /[?&]ab_t009_debug/.test(location.search);

    function debug(message) {
        if (!DEBUG) return;

        let box = q(".ab-t009-debug");

        if (!box) {
            box = document.createElement("div");
            box.className = "ab-t009-debug";
            box.style.cssText =
                "position:fixed;left:8px;bottom:8px;z-index:2147483647;max-width:80vw;padding:6px 8px;background:rgba(0,0,0,.8);color:#fff;font:12px/1.4 monospace;border-radius:4px;pointer-events:none;white-space:pre";
            document.body.appendChild(box);
        }

        box.textContent = [message, ...box.textContent.split("\n")].slice(0, 8).join("\n");
    }

    const pinch = {
        active: false,
        slide: null,
        target: null,
        swiper: null,
        rect: null,
        scale: 1,
        x: 0,
        y: 0,
        startScale: 1,
        startDistance: 0,
        anchor: null,
        panStart: null,
        tapStart: null,
        moved: false,
        multiTouch: false,
        lastTap: { time: 0, x: 0, y: 0 },
    };

    function getSwiper(slide) {
        const slider = slide.closest(SELECTORS.SLIDER);
        return slider ? slider.swiper : null;
    }

    function lockSwiper(swiper) {
        if (!swiper) return;

        swiper.allowTouchMove = false;
        swiper.allowSlideNext = false;
        swiper.allowSlidePrev = false;
    }

    function unlockSwiper(swiper) {
        if (!swiper) return;

        swiper.allowTouchMove = true;
        swiper.allowSlideNext = true;
        swiper.allowSlidePrev = true;
    }

    function bindSwiper(swiper) {
        if (!swiper || swiper.__abT009Bound) return;

        swiper.__abT009Bound = true;
        swiper.on("slideChange", () => resetPinch(false));
    }

    function getDistance(a, b) {
        return Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
    }

    function getLocalPoint(clientX, clientY) {
        return {
            x: clientX - pinch.rect.left,
            y: clientY - pinch.rect.top,
        };
    }

    function getMidpoint(a, b) {
        return getLocalPoint((a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2);
    }

    function clampPosition() {
        const minX = pinch.rect.width * (1 - pinch.scale);
        const minY = pinch.rect.height * (1 - pinch.scale);

        pinch.x = clamp(pinch.x, minX, 0);
        pinch.y = clamp(pinch.y, minY, 0);
    }

    function applyTransform() {
        if (!pinch.target) return;

        pinch.target.style.transform = pinch.scale > 1 ? `translate3d(${pinch.x}px, ${pinch.y}px, 0) scale(${pinch.scale})` : "";
    }

    function resetPinch(snapSlider = true) {
        const { slide, swiper } = pinch;

        pinch.scale = 1;
        pinch.x = 0;
        pinch.y = 0;
        applyTransform();

        if (slide) slide.classList.remove(CLASSES.SLIDE_ZOOMED, CLASSES.SLIDE_GESTURE);

        if (swiper && !swiper.destroyed) {
            unlockSwiper(swiper);
            if (snapSlider) swiper.slideTo(swiper.activeIndex, DATA.snap_speed);
        }
    }

    function startPinch(touches) {
        const [a, b] = touches;

        if (pinch.scale === 1 && pinch.swiper && !pinch.swiper.destroyed) {
            pinch.swiper.slideTo(pinch.swiper.activeIndex, 0, false);
            lockSwiper(pinch.swiper);
            pinch.rect = pinch.slide.getBoundingClientRect();
        }

        const mid = getMidpoint(a, b);

        pinch.multiTouch = true;
        pinch.panStart = null;
        pinch.startScale = pinch.scale;
        pinch.startDistance = getDistance(a, b);
        pinch.anchor = {
            x: (mid.x - pinch.x) / pinch.scale,
            y: (mid.y - pinch.y) / pinch.scale,
        };

        lockSwiper(pinch.swiper);
        upgradeImage(q(pinch.slide, "img"));
    }

    function startPan(touch) {
        pinch.startDistance = 0;
        pinch.panStart = {
            clientX: touch.clientX,
            clientY: touch.clientY,
            x: pinch.x,
            y: pinch.y,
        };
    }

    function zoomToPoint(touch) {
        const point = getLocalPoint(touch.clientX, touch.clientY);

        pinch.scale = DATA.double_tap_zoom;
        pinch.x = point.x - point.x * pinch.scale;
        pinch.y = point.y - point.y * pinch.scale;
        clampPosition();

        lockSwiper(pinch.swiper);
        upgradeImage(q(pinch.slide, "img"));
        pinch.slide.classList.add(CLASSES.SLIDE_ZOOMED);
        applyTransform();
    }

    function handleDoubleTap(touch) {
        const now = Date.now();
        const { lastTap } = pinch;
        const isDoubleTap =
            now - lastTap.time < DATA.double_tap_delay && Math.hypot(touch.clientX - lastTap.x, touch.clientY - lastTap.y) < DATA.double_tap_distance;

        if (!isDoubleTap) {
            pinch.lastTap = { time: now, x: touch.clientX, y: touch.clientY };
            return false;
        }

        pinch.lastTap = { time: 0, x: 0, y: 0 };

        if (pinch.scale > 1) {
            resetPinch();
        } else {
            zoomToPoint(touch);
        }

        return true;
    }

    function getGestureSlide(event) {
        if (pinch.active && pinch.slide) return pinch.slide;

        const slider = event.target.closest(SELECTORS.SLIDER);
        if (!slider) return null;

        const swiper = slider.swiper;
        if (event.touches.length > 1 && swiper) return swiper.slides[swiper.activeIndex];

        return event.target.closest(".swiper-slide");
    }

    function onTouchStart(event) {
        const slide = getGestureSlide(event);
        if (!slide || hasVideo(slide)) return;

        const target = q(slide, SELECTORS.ZOOM_TARGET);
        if (!target) return;

        if (!pinch.active) {
            if (pinch.slide && pinch.slide !== slide) resetPinch(false);

            pinch.slide = slide;
            pinch.target = target;
            pinch.swiper = getSwiper(slide);
            pinch.rect = slide.getBoundingClientRect();
            bindSwiper(pinch.swiper);
        }

        pinch.active = true;
        slide.classList.add(CLASSES.SLIDE, CLASSES.SLIDE_GESTURE);
        debug(`touchstart fingers=${event.touches.length} scale=${pinch.scale.toFixed(2)}`);

        if (event.touches.length === 1) {
            pinch.moved = false;
            pinch.multiTouch = false;
            pinch.tapStart = { clientX: event.touches[0].clientX, clientY: event.touches[0].clientY };
        }

        if (event.touches.length >= 2) {
            startPinch(event.touches);
        } else if (pinch.scale > 1) {
            startPan(event.touches[0]);
        }
    }

    function onTouchMove(event) {
        if (!pinch.active || !pinch.slide) return;

        const { touches } = event;

        if (touches.length >= 2 && pinch.startDistance) {
            event.preventDefault();

            const mid = getMidpoint(touches[0], touches[1]);
            const ratio = getDistance(touches[0], touches[1]) / pinch.startDistance;

            pinch.scale = clamp(pinch.startScale * ratio, 1, DATA.mobile_max_zoom);
            pinch.x = mid.x - pinch.anchor.x * pinch.scale;
            pinch.y = mid.y - pinch.anchor.y * pinch.scale;
            pinch.moved = true;

            clampPosition();
            applyTransform();
            return;
        }

        if (touches.length === 1 && pinch.tapStart) {
            const moved = Math.hypot(touches[0].clientX - pinch.tapStart.clientX, touches[0].clientY - pinch.tapStart.clientY);
            if (moved > DATA.tap_move_tolerance) pinch.moved = true;
        }

        if (touches.length === 1 && pinch.scale > 1 && pinch.panStart) {
            event.preventDefault();

            pinch.x = pinch.panStart.x + (touches[0].clientX - pinch.panStart.clientX);
            pinch.y = pinch.panStart.y + (touches[0].clientY - pinch.panStart.clientY);

            clampPosition();
            applyTransform();
        }
    }

    function onTouchEnd(event) {
        if (!pinch.active || !pinch.slide) return;

        if (event.touches.length === 1) {
            if (pinch.scale > 1) startPan(event.touches[0]);
            else pinch.startDistance = 0;
            return;
        }

        if (event.touches.length > 1) {
            startPinch(event.touches);
            return;
        }

        pinch.active = false;
        pinch.slide.classList.remove(CLASSES.SLIDE_GESTURE);
        pinch.startDistance = 0;
        pinch.panStart = null;

        if (!pinch.multiTouch && !pinch.moved && event.changedTouches.length === 1) {
            if (handleDoubleTap(event.changedTouches[0])) {
                if (event.cancelable) event.preventDefault();
                debug(`double tap -> scale=${pinch.scale.toFixed(2)}`);
                return;
            }
        }

        if (pinch.scale <= DATA.reset_threshold) {
            if (pinch.multiTouch || pinch.slide.classList.contains(CLASSES.SLIDE_ZOOMED)) resetPinch();
        } else {
            pinch.slide.classList.add(CLASSES.SLIDE_ZOOMED);
        }

        if (pinch.multiTouch) debug(`pinch end -> scale=${pinch.scale.toFixed(2)}`);
    }

    function onGesture(event) {
        if (event.target.closest && event.target.closest(SELECTORS.SLIDE)) event.preventDefault();
    }

    function onNavClick(event) {
        if (pinch.scale > 1 && event.target.closest(SELECTORS.NAV_BUTTON)) resetPinch(false);
    }

    function initMobilePinch() {
        document.addEventListener("touchstart", onTouchStart, { passive: true, capture: true });
        document.addEventListener("touchmove", onTouchMove, { passive: false, capture: true });
        document.addEventListener("touchend", onTouchEnd, { passive: false, capture: true });
        document.addEventListener("touchcancel", onTouchEnd, { passive: false, capture: true });
        document.addEventListener("gesturestart", onGesture, { passive: false });
        document.addEventListener("gesturechange", onGesture, { passive: false });
        document.addEventListener("click", onNavClick, true);
        window.addEventListener("orientationchange", () => resetPinch(false));
    }

    async function init_T009() {
        if (window[page_initials] === true) return;

        try {
            await waitForElementAsync(checkForItems);

            window[page_initials] = true;
            q("body").classList.add(page_initials, `${page_initials}--v${test_variation}`, `${page_initials}--version:${test_version}`);
            q("body").style.setProperty("--ab-t009-zoom", DATA.desktop_zoom);

            initDesktopZoom();
            initMobilePinch();
            debug(`T009 v1 active, viewport ${window.innerWidth}px`);
        } catch (error) {
            return false;
        }
    }

    function checkForItems() {
        return !!(
            q(`${SELECTORS.PDP_BODY}:not(.${page_initials}):not(.${page_initials}--v${test_variation})`) &&
            (q(SELECTORS.GALLERY_ITEM) || q(SELECTORS.SLIDE))
        );
    }

    init_T009();
})();
