(() => {
    let holidayStatusTimerId = null;

    function createHolidayStatus() {
        if (!document.querySelector(".site-header nav")) {
            return null;
        }

        const status = document.createElement("aside");
        status.className = "holiday-system-init";
        status.setAttribute("role", "status");
        status.setAttribute("aria-live", "polite");
        status.setAttribute("aria-label", "Seasonal system status");
        status.setAttribute("aria-hidden", "true");
        status.innerHTML = `
            <p>SEASONAL MODULE DETECTED</p>
            <p>DECEMBER MODE ........ OK</p>
            <p>SNOW SYSTEM .......... ONLINE</p>
            <p>FROST LAYER .......... ONLINE</p>
        `;

        document.body.append(status);

        return status;
    }

    const status = createHolidayStatus();

    function updateHolidayStatus(winterModeEnabled) {
        if (!status) {
            return;
        }

        window.clearTimeout(holidayStatusTimerId);
        status.classList.remove("is-visible");
        status.setAttribute("aria-hidden", "true");

        if (!winterModeEnabled) {
            return;
        }

        if (
            document.documentElement.classList.contains(
                "motion-reduced"
            )
        ) {
            return;
        }

        // Restart the status animation when the winter state changes.
        void status.offsetWidth;
        status.classList.add("is-visible");
        status.setAttribute("aria-hidden", "false");

        holidayStatusTimerId = window.setTimeout(() => {
            status.classList.remove("is-visible");
            status.setAttribute("aria-hidden", "true");
            holidayStatusTimerId = null;
        }, 2350);
    }

    window.addEventListener("dario:winter-mode-change", (event) => {
        updateHolidayStatus(event.detail.enabled);
    });

    window.addEventListener(
        "dario:motion-preference-change",
        () => {
            updateHolidayStatus(
                document.documentElement.classList.contains(
                    "winter-mode"
                )
            );
        }
    );

    function initializeHolidayStatus() {
        window.setTimeout(() => {
            updateHolidayStatus(
                document.documentElement.classList.contains(
                    "winter-mode"
                )
            );
        }, 680);
    }

    if (document.readyState === "complete") {
        initializeHolidayStatus();
    } else {
        window.addEventListener(
            "load",
            initializeHolidayStatus,
            { once: true }
        );
    }

})();
