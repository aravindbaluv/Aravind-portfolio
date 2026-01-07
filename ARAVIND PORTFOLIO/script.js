/* ===== Typing Effect ===== */
const roles = ["Web Developer", "Creative Thinker", "Problem Solver"];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;
const typing = document.querySelector(".typing");

setInterval(() => {
    const current = roles[roleIndex];

    if (!deleting) {
        typing.textContent = current.substring(0, charIndex++);
        if (charIndex > current.length + 5) deleting = true;
    } else {
        typing.textContent = current.substring(0, charIndex--);
        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }
}, 120);

/* ===== Theme Toggle ===== */
document.querySelector(".toggle").addEventListener("click", () => {
    document.body.classList.toggle("light");
});

/* ===== Skill Bar Animation ===== */
const bars = document.querySelectorAll(".bar span");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.width = entry.target.dataset.width;
        }
    });
}, { threshold: 0.5 });

bars.forEach(bar => observer.observe(bar));