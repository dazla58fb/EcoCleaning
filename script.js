// MOBILE MENU
const burger = document.getElementById("burger");
const menu = document.querySelector(".menu");

burger.addEventListener("click", () => {
    menu.classList.toggle("show");
});

// FAQ TOGGLE
document.querySelectorAll(".faq-item").forEach(item => {
    item.addEventListener("click", () => {
        const p = item.querySelector("p");
        p.style.display = p.style.display === "block" ? "none" : "block";
    });
});

// REVIEWS AUTO SLIDER
let slide = 0;
const reviews = document.querySelectorAll(".review");

function nextSlide() {
    reviews.forEach(r => r.classList.remove("active"));
    reviews[slide].classList.add("active");
    slide = (slide + 1) % reviews.length;
}

nextSlide();
setInterval(nextSlide, 4000);

// CONTACT FORM

document.getElementById("contactForm").addEventListener("submit", e => {
    e.preventDefault();
    document.getElementById("formStatus").textContent = "Dziękujemy! Skontaktujemy się z Tobą.";
});
