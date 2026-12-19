
/* =========================================
   SAahityik - THE LITERARY CLUB
   COMMON JAVASCRIPT FILE
========================================= */


/* ========== MOBILE NAVIGATION ========== */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");


/* Open and close mobile menu */

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.innerHTML = isOpen
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    /* Close menu after clicking a navigation link */

    const navigationItems = navLinks.querySelectorAll("a");

    navigationItems.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open navigation menu");

        });

    });


    /* Close menu when clicking outside */

    document.addEventListener("click", function (event) {

        const clickedInsideMenu = navLinks.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navLinks.classList.remove("active");

            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open navigation menu");

        }

    });


    /* Close menu when switching to desktop screen */

    window.addEventListener("resize", function () {

        if (window.innerWidth > 850) {

            navLinks.classList.remove("active");

            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open navigation menu");

        }

    });

}


/* =========================================
   END OF SAahityik JAVASCRIPT
========================================= */

// =========================================
// SAahityik JOIN FORM
// =========================================

const membershipForm = document.getElementById("membership-form-element");

if (membershipForm) {

    membershipForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const status = document.getElementById("join-form-status");

        status.textContent =
            "Thank you for your interest in SAahityik! This is a demo form; your response has not been sent.";

        membershipForm.reset();

    });

}

// =========================================
// SAahityik CONTACT FORM
// =========================================

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const status = document.getElementById("contact-form-status");

        status.textContent =
            "Thank you for contacting SAahityik! This is a demo form; your message has not been sent.";

        contactForm.reset();

    });

}

/* ==========================================
   SAAHITYIK CINEMATIC INTRO
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const navbarLogo = document.querySelector(".club-logo");
    const navbarBrand = document.querySelector(".logo-container");

    // Check if the required logo exists
    if (!navbarLogo || !navbarBrand) return;

    // Respect reduced-motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    // Play only once per browser tab session
    if (sessionStorage.getItem("saahityikIntroPlayed")) {
        return;
    }

    sessionStorage.setItem("saahityikIntroPlayed", "true");

    // Create intro overlay
    const overlay = document.createElement("div");
    overlay.className = "intro-overlay";

    overlay.innerHTML = `
    
        <div class="intro-content">

            <img
                src="Images/saahityik-logo.png"
                alt="SAahityik Literary Club Logo"
                class="intro-logo"
            >

            <h1 class="intro-title">SAahityik</h1>

            <p class="intro-subtitle">
                The Literary Club of ITM Gwalior
            </p>

            <div class="intro-line"></div>

        </div>
    `;

    document.body.classList.add("intro-running");
    document.body.appendChild(overlay);

    const introLogo = overlay.querySelector(".intro-logo");

    // Wait until logo is loaded
    function startIntro() {

        // Wait for the logo reveal
        setTimeout(function () {

            const start = introLogo.getBoundingClientRect();
            const target = navbarLogo.getBoundingClientRect();

            const moveX = target.left - start.left;
            const moveY = target.top - start.top;

            const scaleX = target.width / start.width;
            const scaleY = target.height / start.height;

            // Move the original logo artwork towards navbar
            const logoAnimation = introLogo.animate(
                [
                    {
                        transform: "translate(0, 0) scale(1)"
                    },
                    {
                        transform:
                            `translate(${moveX}px, ${moveY}px)
                             scale(${scaleX}, ${scaleY})`
                    }
                ],
                {
                    duration: 1100,
                    easing: "cubic-bezier(0.76, 0, 0.24, 1)",
                    fill: "forwards"
                }
            );

            // Fade title and subtitle
            const introText = overlay.querySelectorAll(
                ".intro-title, .intro-subtitle, .intro-line"
            );

            introText.forEach(function (element) {
                element.animate(
                    [
                        { opacity: 1, transform: "translateY(0)" },
                        { opacity: 0, transform: "translateY(-15px)" }
                    ],
                    {
                        duration: 450,
                        easing: "ease-in",
                        fill: "forwards"
                    }
                );
            });

            // Reveal website after logo movement
            logoAnimation.finished.then(function () {

                overlay.classList.add("intro-exit");

                setTimeout(function () {
                    overlay.remove();
                    document.body.classList.remove("intro-running");
                }, 650);

            });

        }, 3400);
    }

    if (introLogo.complete && introLogo.naturalWidth > 0) {
        startIntro();
    } else {
        introLogo.addEventListener("load", startIntro, { once: true });

        introLogo.addEventListener("error", function () {
            overlay.remove();
            document.body.classList.remove("intro-running");
        }, { once: true });
    }

});
