
/*==================================================
                    LOADER
==================================================*/

const loaderElement = document.getElementById("loader");
const loaderRemovalDelayMs = 700;  // CSS fade-out: 600 ms + 100 ms buffer
const loaderFallbackTimeoutMs = 3000;
let loaderRemovalTimeoutId = null;
let loaderFallbackTimeoutId;

function removeLoader() {
    if (loaderRemovalTimeoutId !== null) {
        clearTimeout(loaderRemovalTimeoutId);
        loaderRemovalTimeoutId = null;
    }

    loaderElement.style.display = "none";
}

function hideLoader() {
    if (!loaderElement || loaderElement.classList.contains("loader-hidden")) {
        return;
    }

    clearTimeout(loaderFallbackTimeoutId);
    loaderElement.classList.add("loader-hidden");
    loaderElement.setAttribute("aria-hidden", "true");

    if (prefersReducedMotion()) {
        removeLoader();
        return;
    }

    loaderRemovalTimeoutId = window.setTimeout(
        removeLoader,
        loaderRemovalDelayMs
    );
}

addReducedMotionListener((event) => {
    if (
        event.matches &&
        loaderElement?.classList.contains("loader-hidden")
    ) {
        removeLoader();
    }
});

document.addEventListener("DOMContentLoaded", hideLoader, { once: true });
window.addEventListener("pageshow", hideLoader);
loaderFallbackTimeoutId = window.setTimeout(hideLoader, loaderFallbackTimeoutMs);
