// Scroll-in animation: elements slide in the first time they enter the screen.
// If the visitor prefers reduced motion, or the browser is old, nothing is hidden.
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("js");

    // What should animate
    const targets = [];
    document.querySelectorAll(".hero > div, .hero > img, section > h2, #about p, #skills h3, .chips, .school, #contact p, .contact-links")
        .forEach(el => targets.push(el));

    // Projects: video and text slide in from opposite sides, alternating per project
    document.querySelectorAll(".project").forEach((project, i) => {
        const [media, text] = project.children;
        const mediaFirst = i % 2 === 0; // even rows have the video on the right
        media.classList.add(mediaFirst ? "from-left" : "from-right");
        text.classList.add(mediaFirst ? "from-right" : "from-left");
        targets.push(media, text);
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target); // only animate once
            }
        });
    }, { threshold: 0.15 });

    targets.forEach(el => {
        el.classList.add("reveal");
        observer.observe(el);
    });
}
