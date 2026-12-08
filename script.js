// SCROLLING
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});

// SKILLS BAR 
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bars = entry.target.querySelectorAll(".progress-bar");

            bars.forEach(bar => {
                bar.style.width = bar.dataset.width;
            });

            skillObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.3
});

document.querySelectorAll(".skills-container").forEach(section => {
    skillObserver.observe(section);
});


// CONTACT FORM

const myEmail = "theresapreza900@gmail.com";

document.getElementById("contactForm").addEventListener("submit",
function(event) {

    event.preventDefault();

    const name = document.getElementById("visitorName").value;
    const email = document.getElementById("visitorEmail").value;
    const message = document.getElementById("visitorMessage").value;

    const subject = encodeURIComponent("Message from " + name);

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    window.location.href =
        "mailto:" + myEmail +
        "?subject=" + subject +
        "&body=" + body;
});

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("show");
});