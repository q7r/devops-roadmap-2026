document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal Animation
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, observerOptions);

    const stages = document.querySelectorAll('.stage');
    stages.forEach(stage => {
        observer.observe(stage);
    });

    // Easter Egg
    console.log("%cDevOps Roadmap 2026", "color: #38bdf8; font-size: 20px; font-weight: bold;");
    console.log("If you are reading this, AI hasn't taken over your job... yet.");
    console.log("Keep learning to fix toilets, just in case.");
});
