
/* ========================================
   KYROX — PORTFOLIO JAVASCRIPT
======================================== */

// AÑO AUTOMÁTICO

const footerText = document.querySelector(".footer p");

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} Kyrox. Todos los derechos reservados.`;
}


// ANIMACIONES AL DESPLAZARSE

const animatedElements = document.querySelectorAll(
    ".section, .project-card, .skills-list span"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

animatedElements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
});


// NAVEGACIÓN ACTIVA

const navLinks = document.querySelectorAll(".nav-links a");

const sections = document.querySelectorAll("main section[id]");

const navObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            navLinks.forEach((link) => {

                link.classList.remove("active");

                if (
                    link.getAttribute("href") ===
                    `#${entry.target.id}`
                ) {
                    link.classList.add("active");
                }

            });

        }

    });

}, {
    threshold: 0.45
});

sections.forEach((section) => {
    navObserver.observe(section);
});


// AÑO Y CARGA COMPLETA

document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("loaded");
});
