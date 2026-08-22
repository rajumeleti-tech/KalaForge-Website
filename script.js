document.querySelectorAll('nav a, .btn, .scroll-down').forEach(link => {

    link.addEventListener('click', function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if (!target) return;

        const navbarHeight = document.querySelector(".navbar").offsetHeight;

        // Perfect alignment under navbar
        const targetPosition = target.offsetTop - navbarHeight;

        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;

        const duration = 1200;

        let start = null;

        function animation(currentTime){

            if(start === null) start = currentTime;

            const timeElapsed = currentTime - start;

            const progress = Math.min(timeElapsed / duration, 1);

            const ease = progress < 0.5
                ? 2 * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 2) / 2;

            window.scrollTo(
                0,
                startPosition + distance * ease
            );

            if(timeElapsed < duration){
                requestAnimationFrame(animation);
            }
        }

        requestAnimationFrame(animation);

    });

});


const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if(window.pageYOffset >= sectionTop){
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }

    });

});


const reveals = document.querySelectorAll(".reveal");

function revealSections(){

    reveals.forEach(section => {

        const windowHeight = window.innerHeight;
        const revealTop = section.getBoundingClientRect().top;

        if(revealTop < windowHeight - 120){
            section.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();


const cards = document.querySelectorAll(".reveal-card");

function revealCards(){

    cards.forEach((card, index) => {

        const top = card.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            setTimeout(() => {

                card.classList.add("show");

            }, index * 150);

        }

    });

}

window.addEventListener("scroll", revealCards);

revealCards();


// ============================
// Mobile Hamburger Menu
// ============================

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".navbar nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll(".navbar nav a").forEach(link => {

    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });

});

// Close menu when clicking outside
document.addEventListener("click", (e) => {

    if (
        !nav.contains(e.target) &&
        !menuToggle.contains(e.target)
    ) {
        nav.classList.remove("active");
    }

});


/* ==========================
   Scroll To Top Button
========================== */

const scrollBtn = document.querySelector(".scroll-top");

// Show / Hide button while scrolling
window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        scrollBtn.classList.add("show");
    } else {
        scrollBtn.classList.remove("show");
    }

});

// Smooth scroll to top
scrollBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


const whatsappBtn = document.querySelector(".whatsapp-btn");
const tooltip = document.querySelector(".wa-tooltip");

// Show for 5 seconds on page load
window.addEventListener("load", () => {

    tooltip.classList.add("show");

    setTimeout(() => {
        tooltip.classList.remove("show");
    }, 5000);

});


// ============================
// Fix Portfolio position when returning from another page
// ============================

window.addEventListener("load", () => {

    if (window.location.hash === "#portfolio") {

        const portfolioSection = document.getElementById("portfolio");
        const navbar = document.querySelector(".navbar");

        if (!portfolioSection || !navbar) return;

        setTimeout(() => {

            const targetPosition =
                portfolioSection.offsetTop -
                navbar.offsetHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: "auto"
            });

        }, 50);
    }

});