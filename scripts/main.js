// Prevent FOUT: reveal icons only after Material Symbols font is fully loaded
document.fonts.ready.then(() => {
    document.documentElement.classList.add('fonts-loaded');
});

document.addEventListener("DOMContentLoaded", () => {
    // 1. Theme Toggling (Dark/Light mode)
    const themeToggleBtn = document.getElementById("theme-toggle");
    const htmlElement = document.documentElement;

    // Check for saved theme or system preference
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
        htmlElement.classList.add("dark");
    } else {
        htmlElement.classList.remove("dark");
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            if (htmlElement.classList.contains("dark")) {
                htmlElement.classList.remove("dark");
                localStorage.setItem("theme", "light");
            } else {
                htmlElement.classList.add("dark");
                localStorage.setItem("theme", "dark");
            }
        });
    }

    // 2. Scroll Reveal Animations (Intersection Observer)
    const revealElements = document.querySelectorAll(".reveal-on-scroll");
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, {
        root: null,
        rootMargin: "0px",
        threshold: 0.15
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 3. Smooth Page Transitions (SPA-like feel)
    const links = document.querySelectorAll('a[href$=".html"]');
    links.forEach(link => {
        link.addEventListener("click", function(e) {
            const destination = this.href;
            const targetAttr = this.getAttribute("target");
            
            // Skip doing transition if opening in new tab or if it's external link
            if (targetAttr === "_blank" || !destination.includes(window.location.host)) return;
            
            // Prevent instant navigation
            e.preventDefault();
            
            // Apply fade-out specifically to main content and footer, protecting the fixed navbar
            const mainContent = document.querySelector('main');
            const footerContent = document.querySelector('footer');
            const heroSection = document.querySelector('section.relative.min-h-screen'); // for index.html
            
            if (mainContent) {
                mainContent.style.opacity = '0';
                mainContent.style.transform = 'translateY(-12px) scale(0.98)';
                mainContent.style.filter = 'blur(6px)';
                mainContent.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
            }
            if (footerContent) {
                footerContent.style.opacity = '0';
                footerContent.style.filter = 'blur(6px)';
                footerContent.style.transition = 'all 0.4s ease';
            }
            if (heroSection) {
                heroSection.style.opacity = '0';
                heroSection.style.transform = 'translateY(-12px) scale(0.98)';
                heroSection.style.filter = 'blur(6px)';
                heroSection.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
            }
            
            document.body.style.pointerEvents = 'none'; // Prevent further clicks
            
            // Wait for transition to complete before loading new page
            setTimeout(() => {
                window.location.href = destination;
            }, 400); 
        });
    });
});
