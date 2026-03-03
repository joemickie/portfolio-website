// Smooth Scroll for Navbar Links

document.querySelectorAll('.Navbar a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.hash !== "") {
            e.preventDefault();
            const target = document.querySelector(this.hash);
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


// Highlight Active Navbar Link on Scroll

window.addEventListener("scroll", function () {
    let sections = document.querySelectorAll("div[id]");
    let navLinks = document.querySelectorAll(".Navbar a");

    sections.forEach(section => {
        let top = window.scrollY;
        let offset = section.offsetTop - 150;
        let height = section.offsetHeight;
        let id = section.getAttribute("id");

        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href") === "#" + id) {
                    link.classList.add("active");
                }
            });
        }
    });
});


// Fade In Sections When Scrolling

const faders = document.querySelectorAll(".Row");

const appearOptions = {
    threshold: 0.3
};

const appearOnScroll = new IntersectionObserver(function (
    entries,
    appearOnScroll
) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0px)";
            appearOnScroll.unobserve(entry.target);
        }
    });
},
appearOptions);

faders.forEach(fader => {
    fader.style.opacity = 0;
    fader.style.transform = "translateY(40px)";
    fader.style.transition = "all 1s ease-out";
    appearOnScroll.observe(fader);
});


// Form Validation Enhancement

const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
    const email = document.querySelector("input[name='email']").value;
    const name = document.querySelector("input[name='name']").value;

    if (name.length < 2) {
        alert("Please enter a valid name.");
        e.preventDefault();
    }

    if (!email.includes("@")) {
        alert("Please enter a valid email address.");
        e.preventDefault();
    }
});


// Typing Effect for Hero Text

const textElement = document.querySelector(".Video_Text q");
const text = textElement.textContent;
textElement.textContent = "";

let i = 0;

function typeWriter() {
    if (i < text.length) {
        textElement.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 40);
    }
}

window.addEventListener("load", typeWriter);