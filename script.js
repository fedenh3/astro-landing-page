/* ============================================
   AstroVida — JavaScript Module
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---- Star field generation ----
    const starsContainer = document.querySelector('.stars-container');
    if (starsContainer) {
        for (let i = 0; i < 80; i++) {
            const star = document.createElement('div');
            star.classList.add('star');
            const size = Math.random() * 3 + 1;
            star.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                --duration: ${Math.random() * 4 + 2}s;
                --delay: ${Math.random() * 5}s;
            `;
            starsContainer.appendChild(star);
        }
    }

    // ---- Navbar scroll effect ----
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    const handleNavScroll = () => {
        const scrollY = window.scrollY;
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = scrollY;
    };
    
    window.addEventListener('scroll', handleNavScroll, { passive: true });

    // ---- Hamburger Menu ----
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const navOverlay = document.getElementById('navOverlay');

    const toggleMenu = () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        navOverlay.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    };

    const closeMenu = () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    hamburger.addEventListener('click', toggleMenu);
    navOverlay.addEventListener('click', closeMenu);

    // Close menu when clicking a nav link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
    });

    // ---- Smooth scroll for anchor links ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ---- Scroll Reveal Animations ----
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ---- Testimonials Carousel ----
    const track = document.querySelector('.testimonials-track');
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.carousel-dot');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    let currentSlide = 0;
    let autoplayInterval;

    const updateCarousel = (index) => {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        currentSlide = index;
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
    };

    const startAutoplay = () => {
        autoplayInterval = setInterval(() => updateCarousel(currentSlide + 1), 6000);
    };

    const stopAutoplay = () => {
        clearInterval(autoplayInterval);
    };

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            stopAutoplay();
            updateCarousel(currentSlide - 1);
            startAutoplay();
        });

        nextBtn.addEventListener('click', () => {
            stopAutoplay();
            updateCarousel(currentSlide + 1);
            startAutoplay();
        });
    }

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            stopAutoplay();
            updateCarousel(i);
            startAutoplay();
        });
    });

    // Touch support for carousel
    let touchStartX = 0;
    let touchEndX = 0;

    if (track) {
        track.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
            stopAutoplay();
        }, { passive: true });

        track.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) updateCarousel(currentSlide + 1);
                else updateCarousel(currentSlide - 1);
            }
            startAutoplay();
        }, { passive: true });
    }

    startAutoplay();

    // ---- FAQ Accordion ----
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            // Close all others
            faqItems.forEach(other => other.classList.remove('active'));
            // Toggle current
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ---- Contact Form ----
    const contactForm = document.getElementById('contactForm');
    const formFields = document.getElementById('formFields');
    const formSuccess = document.getElementById('formSuccess');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic validation
            const name = document.getElementById('formName').value.trim();
            const email = document.getElementById('formEmail').value.trim();
            const message = document.getElementById('formMessage').value.trim();

            if (!name || !email || !message) {
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                return;
            }

            // Simulate form submission
            formFields.style.display = 'none';
            formSuccess.classList.add('show');

            // Reset after 5 seconds
            setTimeout(() => {
                formFields.style.display = 'block';
                formSuccess.classList.remove('show');
                contactForm.reset();
            }, 5000);
        });
    }

    // ---- Cookie Banner ----
    const cookieBanner = document.getElementById('cookieBanner');
    const cookieAccept = document.getElementById('cookieAccept');
    const cookieReject = document.getElementById('cookieReject');

    if (!localStorage.getItem('cookieConsent')) {
        setTimeout(() => {
            cookieBanner.classList.add('show');
        }, 2000);
    }

    const closeCookieBanner = (accepted) => {
        cookieBanner.classList.remove('show');
        localStorage.setItem('cookieConsent', accepted ? 'accepted' : 'rejected');
    };

    if (cookieAccept) cookieAccept.addEventListener('click', () => closeCookieBanner(true));
    if (cookieReject) cookieReject.addEventListener('click', () => closeCookieBanner(false));

    // ---- Dynamic Copyright Year ----
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // ---- Parallax effect on hero (optimized with rAF) ----
    const hero = document.querySelector('.hero-bg');
    let ticking = false;

    const updateParallax = () => {
        if (hero) {
            const scrollY = window.scrollY;
            hero.style.transform = `translateY(${scrollY * 0.3}px)`;
        }
        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }, { passive: true });

    // ---- Active nav link on scroll ----
    const sections = document.querySelectorAll('section[id]');
    
    const updateActiveLink = () => {
        const scrollY = window.scrollY + 100;
        
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav-links a[href="#${id}"]`);
            
            if (link) {
                if (scrollY >= top && scrollY < top + height) {
                    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active-link'));
                    link.classList.add('active-link');
                }
            }
        });
    };

    window.addEventListener('scroll', updateActiveLink, { passive: true });

});
