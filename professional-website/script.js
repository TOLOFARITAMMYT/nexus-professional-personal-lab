// Remove Loader
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
    }, 500); // Small delay to show loader animation
});

// Mobile Nav Toggle
const navToggle = document.getElementById('nav-toggle'),
      navMenu = document.getElementById('nav-menu'),
      navLinks = document.querySelectorAll('.nav-link');

if(navToggle){
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show-menu');
        const icon = navToggle.querySelector('i');
        if(navMenu.classList.contains('show-menu')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });
}

// Close menu on link click
navLinks.forEach(n => n.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
    navToggle.querySelector('i').classList.remove('fa-xmark');
    navToggle.querySelector('i').classList.add('fa-bars');
}));

// Sticky Header & Active Link
const header = document.getElementById('header');
const sections = document.querySelectorAll('section[id]');
const backTopBtn = document.getElementById('back-top');

window.addEventListener('scroll', () => {
    // Sticky header
    if(window.scrollY >= 50) header.classList.add('scroll-header');
    else header.classList.remove('scroll-header');

    // Back to top
    if(window.scrollY >= 500) backTopBtn.classList.add('show-back-top');
    else backTopBtn.classList.remove('show-back-top');

    // Active Link
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if(pageYOffset >= (sectionTop - sectionHeight / 3)){
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active-link');
        if(link.getAttribute('href').includes(current)){
            link.classList.add('active-link');
        }
    });
});

// Theme Toggle
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;
const themeIcon = themeToggleBtn.querySelector('i');

// Set default to dark mode unless user prefers light explicitly
let isDarkMode = true;

themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    isDarkMode = body.classList.contains('dark-theme');
    
    if(isDarkMode) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
});

// Typist Effect
const typistWords = ["Innovation", "Experiences", "Design", "Technology"];
const typistElement = document.getElementById('typist-element');
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typist() {
    if(!typistElement) return;
    const currentWord = typistWords[wordIndex];
    if (isDeleting) {
        typistElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typistElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000; // pause at end of word
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % typistWords.length;
        typeSpeed = 500; // pause before typing next word
    }

    setTimeout(typist, typeSpeed);
}
document.addEventListener('DOMContentLoaded', typist);

// Scroll Reveal using IntersectionObserver
const revealElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right');

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, { rootMargin: '0px 0px -100px 0px', threshold: 0.1 });

revealElements.forEach(el => revealObserver.observe(el));

// Counter Animation
const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            const counter = entry.target;
            const target = +counter.getAttribute('data-target');
            const duration = 2000;
            const increment = target / (duration / 16); // 60fps

            let current = 0;
            const updateCounter = () => {
                current += increment;
                if(current < target) {
                    counter.innerText = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                }
            };
            updateCounter();
            observer.unobserve(counter);
        }
    });
}, { rootMargin: '0px', threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

// Portfolio Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Active button
        filterBtns.forEach(b => b.classList.remove('active-filter'));
        btn.classList.add('active-filter');

        const filter = btn.getAttribute('data-filter');

        portfolioCards.forEach(card => {
            if(filter === 'all' || card.classList.contains(filter)) {
                card.classList.remove('hide-portfolio');
                // Re-trigger animation
                card.classList.remove('active');
                setTimeout(() => card.classList.add('active'), 50);
            } else {
                card.classList.add('hide-portfolio');
            }
        });
    });
});

// Modal Gallery
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalClose = document.getElementById('modal-close');
const popupBtns = document.querySelectorAll('.portfolio-popup-btn');

popupBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const imgSrc = btn.getAttribute('data-img');
        modalImg.src = imgSrc;
        modal.classList.add('show-modal');
    });
});

if(modalClose) {
    modalClose.addEventListener('click', () => {
        modal.classList.remove('show-modal');
    });
}

window.addEventListener('click', (e) => {
    if(e.target === modal) {
        modal.classList.remove('show-modal');
    }
});

// Testimonial Auto Slider
const track = document.getElementById('testimonial-track');
const slides = document.querySelectorAll('.testimonial-slide');
const dotsContainer = document.getElementById('slider-dots');

if(track && slides.length > 0) {
    let currentSlide = 0;
    
    // Create dots
    slides.forEach((_, idx) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if(idx === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(idx));
        dotsContainer.appendChild(dot);
    });
    
    const dots = document.querySelectorAll('.dot');

    function updateDots() {
        dots.forEach(dot => dot.classList.remove('active'));
        dots[currentSlide].classList.add('active');
    }

    function goToSlide(idx) {
        currentSlide = idx;
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
        updateDots();
    }

    // Auto Slide
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        goToSlide(currentSlide);
    }, 5000);
}

// FAQ Accordion
const accordionItems = document.querySelectorAll('.accordion-item');

accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    header.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        
        // Close all others
        accordionItems.forEach(acc => {
            acc.classList.remove('active');
            acc.querySelector('.accordion-content').style.maxHeight = null;
        });

        if(!isOpen) {
            item.classList.add('active');
            const content = item.querySelector('.accordion-content');
            content.style.maxHeight = content.scrollHeight + 30 + "px"; // + padding
        }
    });
});

// Toast Notification
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.classList.add('toast');
    
    const icon = type === 'success' ? '<i class="fa-solid fa-circle-check" style="color: #10b981;"></i>' : '<i class="fa-solid fa-circle-exclamation" style="color: #ef4444;"></i>';
    
    toast.innerHTML = `${icon} <span>${message}</span>`;
    container.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Form Validation
const contactForm = document.getElementById('contact-form');
if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Basic check
        const name = document.getElementById('name').value;
        if(name.trim() === '') {
            showToast('Please enter your name', 'error');
            return;
        }
        
        // Simulate sending
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
        btn.disabled = true;

        setTimeout(() => {
            showToast('Message sent successfully!');
            contactForm.reset();
            btn.innerHTML = originalText;
            btn.disabled = false;
        }, 1500);
    });
}

// Newsletter Form
const newsletterForm = document.getElementById('newsletter-form');
if(newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Subscribed to newsletter successfully!');
        newsletterForm.reset();
    });
}
