// =======================================
// Smooth Scrolling
// =======================================

document.querySelectorAll(".Navbar a").forEach(link => {

    link.addEventListener("click", function (e) {

        if (this.hash !== "") {

            e.preventDefault();

            document.querySelector(this.hash).scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// =======================================
// Active Navigation Highlight
// =======================================

const sections = document.querySelectorAll("div[id]");
const navLinks = document.querySelectorAll(".Navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 160;

        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// =======================================
// Fade In Animation
// =======================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.20

});

document.querySelectorAll(".Row").forEach(section => {

    observer.observe(section);

});

// =======================================
// Contact Form Validation
// =======================================

const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", function (e) {

        const name = document.querySelector("input[name='name']").value.trim();

        const email = document.querySelector("input[name='email']").value.trim();

        const message = document.querySelector("textarea[name='message']").value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name.length < 2) {

            alert("Please enter your full name.");

            e.preventDefault();

            return;

        }

        if (!emailPattern.test(email)) {

            alert("Please enter a valid email address.");

            e.preventDefault();

            return;

        }

        if (message.length < 10) {

            alert("Please enter a longer message.");

            e.preventDefault();

        }

    });

}

// =======================================
// Typing Effect
// =======================================

const quote = document.querySelector(".Video_Text q");

if (quote) {

    const originalText = quote.textContent;

    quote.textContent = "";

    let index = 0;

    function typeWriter() {

        if (index < originalText.length) {

            quote.textContent += originalText.charAt(index);

            index++;

            setTimeout(typeWriter, 40);

        }

    }

    window.addEventListener("load", () => {

        setTimeout(typeWriter, 500);

    });

}

// =======================================
// Hero Parallax Effect
// =======================================

window.addEventListener("scroll", () => {

    const hero = document.querySelector(".Video_Text");

    if (hero) {

        hero.style.transform =
            `translateY(${window.scrollY * 0.15}px)`;

    }

});

// =======================================
// Footer Year
// =======================================

const footer = document.querySelector("footer p");

if (footer) {

    footer.innerHTML =
        `&copy; ${new Date().getFullYear()} Chukwuemeka Chinemelu<br>
        Software Developer Portfolio<br>
        Built with HTML, CSS & JavaScript`;

}