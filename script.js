
// =====================================
// PORTFOLIO JAVASCRIPT
// MADHU VANIMINI
// =====================================


// =====================================
// DARK / LIGHT THEME
// =====================================

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");


// Get previously saved theme
const savedTheme = localStorage.getItem("portfolio-theme");


// Apply saved theme
if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeIcon.textContent = "☀";
} else {
    document.documentElement.setAttribute("data-theme", "light");
    themeIcon.textContent = "☾";
}


// Change theme when button is clicked
themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {

        document.documentElement.setAttribute("data-theme", "light");

        themeIcon.textContent = "☾";

        localStorage.setItem("portfolio-theme", "light");

    } else {

        document.documentElement.setAttribute("data-theme", "dark");

        themeIcon.textContent = "☀";

        localStorage.setItem("portfolio-theme", "dark");

    }

});


// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


// Open and close mobile menu
menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});


// Close menu when a navigation link is clicked
const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// Close menu when Escape is pressed
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.focus();

    }

});


// =====================================
// SMOOTH SCROLLING
// =====================================

const allLinks = document.querySelectorAll('a[href^="#"]');

allLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

        if (targetId === "#") {
            event.preventDefault();
            return;
        }

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "auto" : "smooth"
            });

        }

    });

});


// =====================================
// FADE-IN SCROLL ANIMATION
// =====================================

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const revealElements = document.querySelectorAll(".reveal");


if (!prefersReducedMotion && "IntersectionObserver" in window) {

    document.documentElement.classList.add("js-reveal");

    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });

}


// =====================================
// UPDATE CURRENT YEAR
// =====================================

const footerText = document.querySelector(".footer p");

if (footerText) {

    footerText.textContent =
        `© ${new Date().getFullYear()} MADHU VANIMINI. ALL RIGHTS RESERVED.`;

}
