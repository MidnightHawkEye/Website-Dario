const motionSections = document.querySelectorAll(".section");

function revealAllMotionElements() {
    motionSections.forEach((section) => {
        section.classList.add("motion-visible");
    });
}

if (
    prefersReducedMotion() ||
    !("IntersectionObserver" in window)
) {
    revealAllMotionElements();
} else {
    const sectionObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("motion-visible");
                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.12
        }
    );

    motionSections.forEach((section) => {
        sectionObserver.observe(section);
    });
}

addReducedMotionListener((event) => {
    if (event.matches) {
        revealAllMotionElements();
    }
});
