/**
 * Portfolio Website - JavaScript
 * Handles smooth scrolling, navigation, and scroll animations
 */

// ============================================
// DOM Elements
// ============================================
const header = document.getElementById('header');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const fadeElements = document.querySelectorAll('.fade-in');

// ============================================
// Header Scroll Effect
// ============================================
function handleHeaderScroll() {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

// Event listener for scroll
window.addEventListener('scroll', handleHeaderScroll);

// ============================================
// Mobile Navigation Toggle
// ============================================
function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
}

// Event listener for mobile menu toggle
if (navToggle) {
    navToggle.addEventListener('click', toggleMobileMenu);
}

// Close mobile menu when clicking on a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    const isClickInsideNav = navMenu.contains(e.target) || navToggle.contains(e.target);
    if (!isClickInsideNav && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
});

// ============================================
// Smooth Scroll Navigation
// ============================================
function smoothScroll(e) {
    e.preventDefault();
    
    const targetId = e.target.getAttribute('href');
    if (!targetId || !targetId.startsWith('#')) return;
    
    const targetSection = document.querySelector(targetId);
    if (!targetSection) return;
    
    const headerHeight = header.offsetHeight;
    const targetPosition = targetSection.offsetTop - headerHeight;
    
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
}

// Add smooth scroll to all navigation links
navLinks.forEach(link => {
    link.addEventListener('click', smoothScroll);
});

// Add smooth scroll to hero buttons
const heroButtons = document.querySelectorAll('.hero-buttons a');
heroButtons.forEach(button => {
    if (button.getAttribute('href')?.startsWith('#')) {
        button.addEventListener('click', smoothScroll);
    }
});

// ============================================
// Scroll Animation (Fade In)
// ============================================
function checkScrollAnimation() {
    const windowHeight = window.innerHeight;
    const scrollPosition = window.scrollY;
    
    fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150; // Trigger animation 150px before element is visible
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
}

// Initial check for elements already in viewport
checkScrollAnimation();

// Event listener for scroll animations
window.addEventListener('scroll', checkScrollAnimation);

// ============================================
// Active Navigation Link Highlighting
// ============================================
function updateActiveNavLink() {
    const sections = document.querySelectorAll('.section');
    const scrollPosition = window.scrollY + header.offsetHeight + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Event listener for active nav link
window.addEventListener('scroll', updateActiveNavLink);

// ============================================
// Intersection Observer for Better Performance
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all fade-in elements
fadeElements.forEach(element => {
    observer.observe(element);
});

// ============================================
// Keyboard Navigation Support
// ============================================
document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape key
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
});

// ============================================
// Page Load Animation
// ============================================
window.addEventListener('load', () => {
    // Add a class to body to indicate page is loaded
    document.body.classList.add('loaded');
    
    // Trigger initial animation check
    checkScrollAnimation();
});

// ============================================
// Smooth Scroll Polyfill for Older Browsers
// ============================================
if (!('scrollBehavior' in document.documentElement.style)) {
    // Polyfill would go here if needed
    // For modern browsers, this is not necessary
}

// ============================================
// Console Welcome Message
// ============================================
console.log('%c👋 Welcome to my Portfolio!', 'color: #4a9eff; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with HTML5, CSS3, and Vanilla JavaScript', 'color: #00d4aa; font-size: 12px;');

