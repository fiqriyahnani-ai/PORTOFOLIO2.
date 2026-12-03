
/* =====================================
   1. PRELOADER
===================================== */

window.addEventListener("load", function () {
    const preloader = document.getElementById("preloader");

    setTimeout(function () {
        preloader.classList.add("hide");
    }, 700);
});


/* =====================================
   2. AOS ANIMATION
===================================== */

AOS.init({
    duration: 1100,
    once: true,
    offset: 80,
    easing: "ease-out-cubic"
});


/* =====================================
   3. TYPING ANIMATION
===================================== */

if (typeof Typed !== "undefined") {
    new Typed("#typing", {
        strings: [
            "Student.",
            "Web Developer.",
            "Creative Learner.",
            "Information Systems Student."
        ],
        typeSpeed: 65,
        backSpeed: 35,
        backDelay: 1500,
        loop: true,
        smartBackspace: true
    });
}


/* =====================================
   4. DARK & LIGHT MODE
===================================== */

const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");
const html = document.documentElement;

// Ambil tema yang tersimpan
let savedTheme = localStorage.getItem("portfolio-theme") || "light";

// Terapkan tema awal
html.setAttribute("data-theme", savedTheme);
updateThemeIcon(savedTheme);


// Fungsi mengganti icon
function updateThemeIcon(theme) {

    if (theme === "dark") {
        themeIcon.className = "bi bi-sun-fill";
    } else {
        themeIcon.className = "bi bi-moon-stars-fill";
    }

}


// Tombol pergantian tema
themeToggle.addEventListener("click", function () {

    const currentTheme = html.getAttribute("data-theme");

    const newTheme = currentTheme === "light"
        ? "dark"
        : "light";

    html.setAttribute("data-theme", newTheme);

    localStorage.setItem("portfolio-theme", newTheme);

    updateThemeIcon(newTheme);

});


/* =====================================
   5. NAVBAR SCROLL
===================================== */

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


/* =====================================
   6. CUSTOM CURSOR
===================================== */

const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

const desktopPointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
);

if (desktopPointer.matches) {

    let mouseX = 0;
    let mouseY = 0;

    let outlineX = 0;
    let outlineY = 0;

    document.addEventListener("mousemove", function (e) {

        mouseX = e.clientX;
        mouseY = e.clientY;

        cursorDot.style.left = mouseX + "px";
        cursorDot.style.top = mouseY + "px";

    });

    function animateCursor() {

        outlineX += (mouseX - outlineX) * 0.15;
        outlineY += (mouseY - outlineY) * 0.15;

        cursorOutline.style.left = outlineX + "px";
        cursorOutline.style.top = outlineY + "px";

        requestAnimationFrame(animateCursor);

    }

    animateCursor();

    document.querySelectorAll("a, button").forEach(function (element) {

        element.addEventListener("mouseenter", function () {
            document.body.classList.add("cursor-hover");
        });

        element.addEventListener("mouseleave", function () {
            document.body.classList.remove("cursor-hover");
        });

    });

}


/* =====================================
   7. SKILL PROGRESS ANIMATION
===================================== */

const skillBars = document.querySelectorAll(".skill-bar");

const skillObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            const bar = entry.target;
            const progress = bar.getAttribute("data-progress");

            bar.style.width = progress + "%";

            skillObserver.unobserve(bar);

        }

    });

}, {
    threshold: 0.5
});


skillBars.forEach(function (bar) {
    skillObserver.observe(bar);
});


/* =====================================
   8. COUNTER ANIMATION
===================================== */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            const counter = entry.target;
            const target = Number(counter.dataset.target);

            const duration = 1800;
            const startTime = performance.now();

            function updateCounter(currentTime) {

                const progress = Math.min(
                    (currentTime - startTime) / duration,
                    1
                );

                const ease = 1 - Math.pow(1 - progress, 3);

                const currentValue = Math.floor(target * ease);

                counter.textContent = currentValue;

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }

            }

            requestAnimationFrame(updateCounter);

            counterObserver.unobserve(counter);

        }

    });

}, {
    threshold: 0.5
});


counters.forEach(function (counter) {
    counterObserver.observe(counter);
});


/* =====================================
   9. PROJECT 3D HOVER
===================================== */

const projectCards = document.querySelectorAll(".project-card");

if (desktopPointer.matches) {

    projectCards.forEach(function (card) {

        card.addEventListener("mousemove", function (e) {

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (centerY - y) / 20;
            const rotateY = (x - centerX) / 20;

            card.style.transform =
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

        });

        card.addEventListener("mouseleave", function () {

            card.style.transform =
                "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";

        });

    });

}


/* =====================================
   10. BACK TO TOP
===================================== */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =====================================
   11. CONTACT FORM
===================================== */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        alert("Mohon lengkapi semua data!");
        return;
    }

    alert(
        "Terima kasih, " + name +
        "! Formulir berhasil divalidasi."
    );

    contactForm.reset();

});


/* =====================================
   12. FOOTER YEAR
===================================== */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =====================================
   13. MOBILE NAVBAR AUTO CLOSE
===================================== */

const navLinks = document.querySelectorAll(".nav-link");

const navbarMenu = document.getElementById("navbarMenu");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navbarMenu.classList.contains("show")) {

            const collapse = bootstrap.Collapse.getOrCreateInstance(
                navbarMenu
            );

            collapse.hide();

        }

    });

});
