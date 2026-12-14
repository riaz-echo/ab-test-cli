(() => {
    window.__ab_variant = "v1_AEDCHK01";
    const testInfo = {
        id: "AEDCHK01",
        name: "Checkout - Match the Checkout Header to the Site [D]",
        variation: 1,
    };

    const TEST_ID = "AEDCHK01";

    const PHONE_NUMBER = "800-544-0048";

    const MODAL_ID = `ab--${TEST_ID}-shipping-modal`;

    function waitForElem(waitFor, callback, minElements = 1, isVariable = false, timer = 10000, frequency = 25) {
        let elements = isVariable ? window[waitFor] : document.querySelectorAll(waitFor);
        if (timer <= 0) return;
        (!isVariable && elements.length >= minElements) || (isVariable && typeof window[waitFor] !== "undefined") ? callback(elements) : setTimeout(() => waitForElem(waitFor, callback, minElements, isVariable, timer - frequency), frequency);
    }

    function getLogoHTML() {
        const logoLink = document.querySelector("#checkout-logo .logo a");
        if (logoLink) return logoLink.outerHTML;
        return `<a href="/"><img src="" alt="AED Superstore"></a>`;
    }

    function getLogoSrc() {
        return document.querySelector("#checkout-logo .logo img")?.getAttribute("src") || "";
    }

    function addShippingModal() {
        if (document.querySelector(`#${MODAL_ID}`)) return;

        const modalHTML = `
            <div class="modal fade" id="${MODAL_ID}" tabindex="-1" role="dialog" aria-labelledby="${MODAL_ID}-label">
                <div class="modal-dialog" role="document">
                    <div class="modal-content ab--modal-content">
                        <div class="ab--modal-inner">
                            <div class="ab--modal-logo-container">
                                <img class="ab--modal-logo" src="${getLogoSrc()}" alt="AED Superstore">
                            </div>
                            <div id="${MODAL_ID}-label" class="ab--modal-header">Free Shipping Policies</div>
                            <div class="ab--modal-body">
                                <h4>Free Shipping on All Online Orders Over $199!</h4>
                                <p>AEDSuperstore offers <strong>FREE shipping</strong> on any online order <strong>$199 and over</strong> within the contiguous United States!</p>
                            </div>
                            <div class="ab--modal-close-container">
                                <button type="button" class="ab--modal-close-btn" data-dismiss="modal">CLOSE WINDOW</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML("beforeend", modalHTML);
    }

    function addHeader() {
        waitForElem("#checkoutSinglePage", ([section]) => {
            if (document.querySelector(".ab--checkout-header")) return;

            waitForElem("#checkout-logo .logo img", () => {
                if (document.querySelector(".ab--checkout-header")) return;

                const phoneIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>`;
                const lockIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8h-1V6c0-2.8-2.2-5-5-5S7 3.2 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.7 1.4-3.1 3.1-3.1s3.1 1.4 3.1 3.1v2z"/></svg>`;

                const html = `
                    <div class="ab--checkout-topbar">
                        <div class="container ab--topbar-inner">
                            <a class="ab--topbar-shipping" href="javascript:void(0)" role="button" data-toggle="modal" data-target="#${MODAL_ID}">FREE SHIPPING on online orders of $199+*</a>
                            <a class="ab--topbar-phone" href="tel:${PHONE_NUMBER}">${phoneIcon}<span>${PHONE_NUMBER}</span></a>
                        </div>
                    </div>
                    <div class="ab--checkout-header">
                        <div class="container ab--header-inner">
                            <div class="ab--header-logo">${getLogoHTML()}</div>
                            <div class="ab--header-secure">${lockIcon}<span>Secure Checkout</span></div>
                        </div>
                    </div>
                `;

                section.insertAdjacentHTML("beforebegin", html);
                addShippingModal();
            });
        });
    }

    function clickFunction() {
        document.body.addEventListener("click", (e) => {
            const trigger = e.target.closest(".ab--topbar-shipping");
            if (!trigger) return;
            e.preventDefault();

            const hasBootstrapModal = window.jQuery && window.jQuery.fn && window.jQuery.fn.modal;
            if (!hasBootstrapModal) {
                return;
            }

            const $modal = window.jQuery(`#${MODAL_ID}`);
            if (!$modal.hasClass("in")) {
                setTimeout(() => {
                    if (!$modal.hasClass("in")) $modal.modal("show");
                }, 50);
            }
        });
    }

    function mainJs([body]) {
        if (body.classList.contains(`ab--${TEST_ID}`)) return;
        body.classList.add(`ab--${TEST_ID}`);

        if (testInfo.variation >= 1) {
            addHeader();
            clickFunction();
        }
    }

    waitForElem("body", mainJs);
})();