
// 1. Typing Animation

const roles = [
    "ASP.NET Developer",
    "C# Developer"
];

let roleIndex = 0;
let charIndex = 0;

function typeText() {

    let currentRole = roles[roleIndex];

    document.getElementById("typing").textContent =
        currentRole.substring(0, charIndex + 1);

    charIndex++;

    if (charIndex === currentRole.length) {

        roleIndex++;

        if (roleIndex === roles.length) {
            roleIndex = 0;
        }

        charIndex = 0;

        setTimeout(typeText, 1500);

    } else {
        setTimeout(typeText, 100);
    }
}

typeText();


// 2. Dark / Light Mode

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeBtn.textContent = "🌙";
    }
    else {
        themeBtn.textContent = "☀️";
    }

});


// 3. Mobile Navigation

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("show-menu");

});


// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("show-menu");

    });

});


// 4. Back To Top Button

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    }
    else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
