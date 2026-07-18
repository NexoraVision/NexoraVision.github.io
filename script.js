// ===============================
// MJ AI Academy
// script.js
// ===============================

// Fade-in animation on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".card, .hero, .prompt-box").forEach((el) => {
    observer.observe(el);
});

// Smooth button click effect
document.querySelectorAll(".btn").forEach((button) => {
    button.addEventListener("click", () => {
        button.style.transform = "scale(.96)";

        setTimeout(() => {
            button.style.transform = "";
        }, 150);
    });
});

// Copy Prompt Button
function copyPrompt(id){

    const text =
    document.getElementById(id).innerText;

    navigator.clipboard.writeText(text);

    alert("Prompt copied!");
}

// Current Year (optional)
const footer = document.querySelector("footer");

if(footer){
    footer.innerHTML =
    `© ${new Date().getFullYear()} MJ AI Academy`;
}