
// =================================
// 1. NAVIGATION
// =================================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        console.log("Navigation clicked:", link.textContent);
    });
});


// =================================
// 2. DYNAMIC COPYRIGHT YEAR
// =================================

const currentYear = new Date().getFullYear();

console.log("Portfolio copyright year:", currentYear);


// =================================
// 3. WELCOME MESSAGE
// =================================

console.log("Welcome to Evidence Rivoningo Chauke's QA Portfolio!");


// =================================
// 4. SCROLL REVEAL
// =================================

const revealElements = document.querySelectorAll(
    ".about-section, .stat-card"
);

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});
