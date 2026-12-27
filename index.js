
// ======================================
// IBRAHIM KHALID - PORTFOLIO JAVASCRIPT
// ======================================


// 1. MOBILE HAMBURGER MENU

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("show-menu");

        const isOpen = navMenu.classList.contains("show-menu");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });


    // Close menu when a link is clicked

    navMenu.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("show-menu");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        });

    });

}


// 2. SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// 3. VIEW PROJECTS BUTTON

const projectsButton = document.querySelector(".btn-2");

if (projectsButton) {

    projectsButton.addEventListener("click", function () {

        document.getElementById("projects")?.scrollIntoView({
            behavior: "smooth"
        });

    });

}


// 4. CONTACT ME BUTTON

const contactButton = document.querySelector(".btn-3");

if (contactButton) {

    contactButton.addEventListener("click", function () {

        document.getElementById("contact")?.scrollIntoView({
            behavior: "smooth"
        });

    });

}


// 5. BACK TO TOP BUTTON

const backToTop = document.querySelector(".back-to-top");

if (backToTop) {

    backToTop.addEventListener("click", function (event) {

        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// 6. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".main_section2, .skills, .Projects, .contact-section"
);

revealElements.forEach(function (element) {

    element.classList.add("reveal");

});

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(function (element) {

        observer.observe(element);

    });

} else {

    revealElements.forEach(function (element) {

        element.classList.add("active");

    });

}


// 7. ACTIVE NAVBAR LINK

const sections = document.querySelectorAll(
    "#home, #about, #skills, #projects, #contact"
);

const navLinks = document.querySelectorAll(".nav_items a");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                navLinks.forEach(function (link) {

                    link.classList.remove("active-link");

                    if (
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    ) {

                        link.classList.add("active-link");

                    }

                });

            }

        });

    }, {
        rootMargin: "-20% 0px -65% 0px"
    });

    sections.forEach(function (section) {

        sectionObserver.observe(section);

    });

}


// 8. PROJECT CARD HOVER EFFECT

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(function (card) {

    card.addEventListener("mouseenter", function () {

        card.style.transition = "0.3s ease";

    });

});


// 9. CURRENT YEAR IN FOOTER

const footerText = document.querySelector(".footer p");

if (footerText) {

    footerText.textContent =
        `© ${new Date().getFullYear()} Ibrahim Khalid. All rights reserved.`;

}
const letsTalkBtn = document.querySelector(".btn-1");

if (letsTalkBtn) {
    letsTalkBtn.addEventListener("click", function (event) {
        event.preventDefault();

        document.querySelector("#contact").scrollIntoView({
            behavior: "smooth"
        });
    });
}