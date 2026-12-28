
document.addEventListener("DOMContentLoaded", () => {

    // Run animations only on the homepage
    const isHomePage =
        document.querySelector(".hero") &&
        document.querySelector(".academic-section");

    if (!isHomePage) return;

    // Respect reduced-motion accessibility settings
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {\n        document.querySelectorAll(".home-reveal, .home-card-reveal").forEach(el => el.classList.add("is-visible"));\n        return;\n    }

    // Elements that should reveal while scrolling
    const revealElements = [
        ".academic-section",
        ".resources-section",
        ".about",
        ".statistics-section",
        ".footer"
    ];

    // Add reveal class to homepage sections
    revealElements.forEach((selector) => {
        document.querySelectorAll(selector).forEach((element) => {
            element.classList.add("home-reveal");
        });
    });

    // Reveal cards with a staggered delay
    const cardSelectors = [
        ".year-tab",
        ".resource-card",
        ".stat-card"
    ];

    cardSelectors.forEach((selector) => {
        document.querySelectorAll(selector).forEach((element, index) => {
            element.classList.add("home-card-reveal");
            element.style.setProperty(
                "--reveal-delay",
                `${index * 100}ms`
            );
        });
    });

    // Intersection Observer for smooth scroll reveals
    const observer = new IntersectionObserver(
        (entries, observerInstance) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observerInstance.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    document.querySelectorAll(
        ".home-reveal, .home-card-reveal"
    ).forEach((element) => {
        observer.observe(element);
    });

});
