document.addEventListener("DOMContentLoaded", function() {
    // Video Intro Logic
    const videoIntro = document.getElementById('video-intro');
    const introVideo = document.getElementById('intro-video');
    const skipButton = document.getElementById('skip-intro');
    
    // Hide video intro when video ends
    introVideo.addEventListener('ended', function() {
        hideVideoIntro();
    });
    
    // Skip button functionality
    skipButton.addEventListener('click', function() {
        hideVideoIntro();
    });
    
    function hideVideoIntro() {
        videoIntro.classList.add('hidden');
        setTimeout(() => {
            videoIntro.style.display = 'none';
        }, 800);
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll("nav ul li a").forEach(anchor => {
        anchor.addEventListener("click", function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // Observe About and Location sections for animations
    const aboutSection = document.querySelector("#about");
    const locationSection = document.querySelector("#location");

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.id === 'about') {
                    entry.target.querySelectorAll('p').forEach((p, index) => {
                        setTimeout(() => {
                            p.classList.add('animated');
                        }, index * 200);
                    });
                } else if (entry.target.id === 'location') {
                    entry.target.querySelectorAll('p').forEach((p, index) => {
                        setTimeout(() => {
                            p.classList.add('animated');
                        }, index * 200);
                    });
                    setTimeout(() => {
                        entry.target.querySelector('.map-container').classList.add('animated');
                    }, 400);
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    if (aboutSection) sectionObserver.observe(aboutSection);
    if (locationSection) sectionObserver.observe(locationSection);

    // Dynamic menu loading with enhanced animations
    const menuItems = [
        { name: "كبده", price: "180", image: "liver.png" },
        { name: "كلاوي", price: "160", image: "kidneys.jpg" },
        { name: "سجق", price: "180", image: "sausage.png" },
        { name: "مفروم", price: "180", image: "minced_meat.png" },
        { name: "برجر", price: "160", image: "burger.png" },
        { name: "كفته", price: "160", image: "kofta.jpg" },
        { name: "بفتيك", price: "260", image: "beefsteak.jpg" },
        { name: "مكعبات", price: "250", image: "meat_cubes.jpg" },
        { name: "موزه", price: "320", image: "shank_meat.jpg" },
        { name: "عروق تربيانكو", price: "300", image: "topside_silverside.png" }
    ];

    const menuContainer = document.querySelector(".menu-items");
    menuItems.forEach((item, index) => {
        const menuItemDiv = document.createElement("div");
        menuItemDiv.classList.add("menu-item", "animate-on-scroll");
        menuItemDiv.style.animationDelay = `${index * 0.1}s`;
        menuItemDiv.innerHTML = `
            <div class="menu-item-image" style="background-image: url('${item.image}')"></div>
            <h3>${item.name}</h3>
            <p>${item.price} جنيه</p>
        `;
        menuContainer.appendChild(menuItemDiv);
    });

    // Enhanced scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("animated");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with animate-on-scroll class
    document.querySelectorAll(".animate-on-scroll").forEach(el => {
        observer.observe(el);
    });

    // Hero section enhanced animations
    const heroSection = document.querySelector(".hero");
    const heroTitle = heroSection.querySelector("h1");
    const heroText = heroSection.querySelector("p");
    const heroButton = heroSection.querySelector("button");

    // Set initial states
    heroTitle.style.opacity = "0";
    heroTitle.style.transform = "translateY(50px)";
    heroText.style.opacity = "0";
    heroText.style.transform = "translateY(50px)";
    heroButton.style.opacity = "0";
    heroButton.style.transform = "translateY(50px)";

    // Animate hero elements on load
    setTimeout(() => {
        heroTitle.style.transition = "all 1s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
        heroTitle.style.opacity = "1";
        heroTitle.style.transform = "translateY(0)";
    }, 300);

    setTimeout(() => {
        heroText.style.transition = "all 1s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
        heroText.style.opacity = "1";
        heroText.style.transform = "translateY(0)";
    }, 600);

    setTimeout(() => {
        heroButton.style.transition = "all 1s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
        heroButton.style.opacity = "1";
        heroButton.style.transform = "translateY(0)";
    }, 900);

    // Hero button scroll to menu functionality
    heroButton.addEventListener("click", function() {
        document.querySelector("#menu").scrollIntoView({
            behavior: "smooth"
        });
    });

    // Header background change on scroll
    const header = document.querySelector("header");
    let lastScrollTop = 0;

    window.addEventListener("scroll", function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.background = "linear-gradient(135deg, rgba(139, 0, 0, 0.95) 0%, rgba(220, 20, 60, 0.95) 100%)";
            header.style.backdropFilter = "blur(15px)";
        } else {
            header.style.background = "linear-gradient(135deg, #8B0000 0%, #DC143C 100%)";
            header.style.backdropFilter = "blur(10px)";
        }

        // Hide/show header on scroll
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            header.style.transform = "translateY(-100%)";
        } else {
            header.style.transform = "translateY(0)";
        }
        lastScrollTop = scrollTop;
    });

    // Add parallax effect to hero section
    window.addEventListener("scroll", function() {
        const scrolled = window.pageYOffset;
        const parallax = heroSection.querySelector("h1");
        const speed = scrolled * 0.5;
        
        if (parallax) {
            parallax.style.transform = `translateY(${speed}px)`;
        }
    });

    // Add floating animation to menu items
    const menuItemsElements = document.querySelectorAll(".menu-item");
    menuItemsElements.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.2}s`;
        item.addEventListener("mouseenter", function() {
            this.style.transform = "translateY(-15px) scale(1.02) rotateY(5deg)";
        });
        item.addEventListener("mouseleave", function() {
            this.style.transform = "translateY(0) scale(1) rotateY(0deg)";
        });
    });

    // Add click to call functionality for phone numbers
    const phoneNumbers = document.querySelectorAll(".contact-section p:not(:first-of-type)");
    phoneNumbers.forEach(phone => {
        phone.addEventListener("click", function() {
            const phoneNumber = this.textContent.trim();
            window.location.href = `tel:${phoneNumber}`;
        });
    });

    // Video intro is now handled at the top of the script
});

