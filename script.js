
const navLinks = document.querySelectorAll(".nav li");
const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (!prefersReducedMotion) {
    let scrollFrame;

    document.addEventListener("click", (event) => {
        const link = event.target instanceof Element
            ? event.target.closest('a[href^="#"]')
            : null;

        if (!link) {
            return;
        }

        const target = document.getElementById(link.hash.slice(1));

        if (!target) {
            return;
        }

        event.preventDefault();
        history.pushState(null, "", link.hash);
        cancelAnimationFrame(scrollFrame);

        const startY = window.scrollY;
        const distance = target.getBoundingClientRect().top;
        const duration = 1000;
        const startTime = performance.now();

        const scroll = (currentTime) => {
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const easedProgress = progress < 0.5
                ? 4 * progress ** 3
                : 1 - ((-2 * progress + 2) ** 3) / 2;

            window.scrollTo(0, startY + distance * easedProgress);

            if (progress < 1) {
                scrollFrame = requestAnimationFrame(scroll);
            }
        };

        scrollFrame = requestAnimationFrame(scroll);
    });
}

if (!prefersReducedMotion) {
    navLinks.forEach((link, index) => {
        link.animate(
            [
                { transform: `translateX(${window.innerWidth}px)`, opacity: 0 },
                { transform: "translateX(0)", opacity: 1 },
            ],
            {
                duration: 700,
                delay: index * 150,
                easing: "ease-out",
                fill: "backwards",
            }
        );
    });

    const aboutItems = document.querySelectorAll(".about > .left, .about > .center, .about > .right");
    const aboutSection = document.querySelector(".about");

    if (aboutSection && aboutItems.length > 0) {
        const aboutObserver = new IntersectionObserver(([entry], observer) => {
            if (!entry.isIntersecting) {
                return;
            }

            aboutItems.forEach((item, index) => {
                item.animate(
                    [
                        { transform: `translateX(${window.innerWidth}px)`, opacity: 0 },
                        { transform: "translateX(0)", opacity: 1 },
                    ],
                    {
                        duration: 800,
                        delay: index * 180,
                        easing: "ease-out",
                        fill: "both",
                    }
                );
            });

            observer.unobserve(aboutSection);
        }, { threshold: 0.15 });

        aboutObserver.observe(aboutSection);
    }
}
const elements = document.querySelectorAll(
    ".stay-heading, .stay-card"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        } else {
            entry.target.classList.remove("show");
        }
    });
}, {
    threshold: 0.2
});

elements.forEach((element) => {
    observer.observe(element);
});