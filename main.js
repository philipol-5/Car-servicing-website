const menuBar = document.getElementById("menu-btn");
const navLink = document.getElementById("nav-link");
const menuIcon = menuBar.querySelector("i");

menuBar.addEventListener("click", (e) => {
    navLink.classList.toggle("open");

    const isOpen = navLink.classList.contains("open");
    menuIcon.setAttribute("class",
        isOpen ? "ri-close-line" : "ri-menu-3-line"
    );
});

navLink.addEventListener("click", (e) => {
    navLink.classList.remove("open");
    menuIcon.setAttribute("class", "ri-menu-3-line");
});


// scroll reveal

const scrollRevealOptions = {
    distance: "50px",
    origin: "bottom",
    duration: 1000,
};

// header section

ScrollReveal().reveal(".header__content h1", {
    ...scrollRevealOptions,
});

ScrollReveal().reveal(".header__btn", {
    ...scrollRevealOptions,
    delay: 550,
});

// service section

ScrollReveal().reveal(".service__card", {
    ...scrollRevealOptions,
    interval: 550,
});

// price section

ScrollReveal().reveal(".price__card", {
    ...scrollRevealOptions,
    interval: 550,
});

// TESTIMONIAL SECTION

const swiper = new Swiper(".swiper", {
    loop: true,
    pagination: {
        el: ".swiper-pagination",
    },
});
