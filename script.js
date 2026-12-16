const menuToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isExpanded));
        menuToggle.querySelector(".sr-only").textContent = isExpanded
            ? "Abrir menú de navegación"
            : "Cerrar menú de navegación";
        siteNav.classList.toggle("is-open", !isExpanded);
    });

    siteNav.addEventListener("click", (event) => {
        if (event.target instanceof Element && event.target.closest("a")) {
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.querySelector(".sr-only").textContent = "Abrir menú de navegación";
            siteNav.classList.remove("is-open");
        }
    });
}

const backToTop = document.querySelector(".back-to-top");

if (backToTop) {
    backToTop.addEventListener("click", (event) => {
        event.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth"
        });
    });

    const updateBackToTop = () => {
        backToTop.classList.toggle("visible", window.scrollY > 500);
    };

    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();
}

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox?.querySelector("img");
const lightboxCaption = lightbox?.querySelector("p");
const lightboxClose = lightbox?.querySelector(".lightbox-close");

if (lightbox instanceof HTMLDialogElement && lightboxImage && lightboxCaption && lightboxClose) {
    document.querySelectorAll("[data-lightbox]").forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            lightboxImage.src = link.href;
            lightboxImage.alt = link.dataset.caption ?? "";
            lightboxCaption.textContent = link.dataset.caption ?? "";
            lightbox.showModal();
        });
    });

    lightboxClose.addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            lightbox.close();
        }
    });
    lightbox.addEventListener("cancel", (event) => {
        event.preventDefault();
        lightbox.close();
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && lightbox.open) {
            lightbox.close();
        }
    });
    lightbox.addEventListener("close", () => {
        lightboxImage.removeAttribute("src");
    });
}

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => revealObserver.observe(element));
} else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
}
