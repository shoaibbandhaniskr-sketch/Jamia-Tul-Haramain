// script.js
document.addEventListener("DOMContentLoaded", () => {
    
    // --- Sticky Navbar ---
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // --- Mobile Menu Toggle ---
    const menuToggle = document.getElementById("mobile-menu");
    const navLinks = document.querySelector(".nav-links");
    
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        
        // Toggle icon from bars to times
        const icon = menuToggle.querySelector("i");
        if(navLinks.classList.contains("active")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-times");
        } else {
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
        }
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            const icon = menuToggle.querySelector("i");
            if(icon) {
                icon.classList.remove("fa-times");
                icon.classList.add("fa-bars");
            }
        });
    });

    // --- Scroll Animations (Intersection Observer) ---
    const animationElements = document.querySelectorAll(".animate-on-scroll");
    
    const observerOptions = {
        root: null,
        rootMargin: "0px 0px -100px 0px", // Trigger slightly before it comes into view
        threshold: 0.1
    };
    
    const handleIntersect = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target); // Optional: only animate once
            }
        });
    };
    
    let observer = new IntersectionObserver(handleIntersect, observerOptions);
    
    animationElements.forEach(el => {
        observer.observe(el);
    });

    // --- Counter Animation ---
    const counters = document.querySelectorAll(".stat-number");
    const speed = 200; // The lower the slower
    
    const startCounters = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const updateCount = (counter) => {
                    const target = +counter.getAttribute("data-target");
                    const count = +counter.innerText;
                    
                    // Lower inc to slow and higher to fast
                    const inc = target / speed;
                    
                    if (count < target) {
                        // Add inc to count and output in counter
                        counter.innerText = Math.ceil(count + inc);
                        // Call function every ms
                        setTimeout(() => updateCount(counter), 10);
                    } else {
                        counter.innerText = target + "+";
                    }
                };
                
                updateCount(entry.target);
                observer.unobserve(entry.target);
            }
        });
    };
    
    const counterObserver = new IntersectionObserver(startCounters, observerOptions);
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
});
