// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Header scroll effects
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    const scrolled = window.scrollY > 50;
    
    if (scrolled) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Update scroll progress indicator
    updateScrollProgress();
    
    // Parallax effect for hero background
    const heroBackground = document.querySelector('.hero__bg');
    if (heroBackground) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        heroBackground.style.transform = `translateY(${rate}px)`;
    }
});

// Scroll progress indicator
function updateScrollProgress() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    
    let indicator = document.querySelector('.scroll-indicator');
    if (!indicator) {
        indicator = document.createElement('div');
        indicator.className = 'scroll-indicator';
        document.body.appendChild(indicator);
    }
    
    indicator.style.transform = `scaleX(${scrolled / 100})`;
}

// Mobile navigation toggle
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navMenu = document.getElementById('nav-menu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show');
    });
}

if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show');
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Trigger counter animations for impact stats
            if (entry.target.classList.contains('impact__stat')) {
                animateCounter(entry.target);
            }
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature__card, .step, .impact__stat, .testimonial__card, .about__content').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Counter animation for impact statistics
function animateCounter(element) {
    const numberElement = element.querySelector('.impact__number');
    if (!numberElement || numberElement.classList.contains('animated')) return;
    
    const target = parseInt(numberElement.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const step = target / (duration / 16); // 60fps
    let current = 0;
    
    numberElement.classList.add('animated');
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        numberElement.textContent = Math.floor(current);
    }, 16);
}

// FAQ Accordion
document.querySelectorAll('.faq__question').forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Close all FAQ items
        document.querySelectorAll('.faq__item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// Testimonials carousel
class TestimonialsCarousel {
    constructor() {
        this.track = document.getElementById('testimonials-track');
        this.prevBtn = document.getElementById('testimonials-prev');
        this.nextBtn = document.getElementById('testimonials-next');
        this.cards = document.querySelectorAll('.testimonial__card');
        this.currentIndex = 0;
        this.cardWidth = 424; // 400px + 24px gap
        this.visibleCards = this.getVisibleCards();
        
        this.init();
    }
    
    init() {
        if (!this.track || this.cards.length === 0) return;
        
        this.updateVisibleCards();
        this.bindEvents();
        this.startAutoPlay();
        
        // Handle window resize
        window.addEventListener('resize', () => {
            this.updateVisibleCards();
        });
    }
    
    getVisibleCards() {
        const containerWidth = this.track.parentElement.offsetWidth;
        return Math.floor(containerWidth / this.cardWidth) || 1;
    }
    
    updateVisibleCards() {
        this.visibleCards = this.getVisibleCards();
        this.updateCarousel();
    }
    
    bindEvents() {
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prev());
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.next());
        }
        
        // Pause auto-play on hover
        this.track.addEventListener('mouseenter', () => this.stopAutoPlay());
        this.track.addEventListener('mouseleave', () => this.startAutoPlay());
    }
    
    prev() {
        this.currentIndex = Math.max(0, this.currentIndex - 1);
        this.updateCarousel();
    }
    
    next() {
        const maxIndex = Math.max(0, this.cards.length - this.visibleCards);
        this.currentIndex = Math.min(maxIndex, this.currentIndex + 1);
        this.updateCarousel();
    }
    
    updateCarousel() {
        const translateX = -this.currentIndex * this.cardWidth;
        this.track.style.transform = `translateX(${translateX}px)`;
        
        // Update button states
        if (this.prevBtn) {
            this.prevBtn.disabled = this.currentIndex === 0;
        }
        
        if (this.nextBtn) {
            const maxIndex = Math.max(0, this.cards.length - this.visibleCards);
            this.nextBtn.disabled = this.currentIndex >= maxIndex;
        }
    }
    
    startAutoPlay() {
        this.stopAutoPlay();
        this.autoPlayTimer = setInterval(() => {
            const maxIndex = Math.max(0, this.cards.length - this.visibleCards);
            if (this.currentIndex >= maxIndex) {
                this.currentIndex = 0;
            } else {
                this.currentIndex++;
            }
            this.updateCarousel();
        }, 4000);
    }
    
    stopAutoPlay() {
        if (this.autoPlayTimer) {
            clearInterval(this.autoPlayTimer);
            this.autoPlayTimer = null;
        }
    }
}

// Initialize testimonials carousel
document.addEventListener('DOMContentLoaded', () => {
    new TestimonialsCarousel();
});

// Email validation and form handling
function validateEmail(email) {
    const eduEmailRegex = /^[^\s@]+@[^\s@]+\.edu$/;
    const generalEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    return {
        isValid: generalEmailRegex.test(email),
        isEduEmail: eduEmailRegex.test(email)
    };
}

// Handle email signup forms
document.querySelectorAll('.footer__signup, .hero__cta').forEach(form => {
    const emailInput = form.querySelector('input[type="email"], .footer__email-input');
    const submitBtn = form.querySelector('button, .btn');
    
    if (emailInput && submitBtn) {
        submitBtn.addEventListener('click', (e) => {
            e.preventDefault();
            handleEmailSignup(emailInput, submitBtn);
        });
        
        emailInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleEmailSignup(emailInput, submitBtn);
            }
        });
    }
});

// Handle CTA buttons
document.querySelectorAll('.btn--primary').forEach(btn => {
    btn.addEventListener('click', (e) => {
        if (!btn.closest('form') && !btn.classList.contains('testimonials__btn')) {
            e.preventDefault();
            showSignupModal();
        }
    });
});

function handleEmailSignup(emailInput, submitBtn) {
    const email = emailInput.value.trim();
    
    if (!email) {
        showMessage('Please enter your email address', 'error');
        return;
    }
    
    const validation = validateEmail(email);
    
    if (!validation.isValid) {
        showMessage('Please enter a valid email address', 'error');
        return;
    }
    
    if (!validation.isEduEmail) {
        showMessage('Please use your .edu email address to get free student access', 'warning');
        return;
    }
    
    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.textContent = 'Signing up...';
    
    // Simulate API call
    setTimeout(() => {
        submitBtn.classList.remove('loading');
        submitBtn.textContent = 'Get Started';
        emailInput.value = '';
        showMessage('Welcome to PantryPal! Check your email for next steps.', 'success');
    }, 1500);
}

function showSignupModal() {
    const modal = createSignupModal();
    document.body.appendChild(modal);
    
    // Animate in
    requestAnimationFrame(() => {
        modal.classList.add('show');
    });
}

function createSignupModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal__overlay">
            <div class="modal__content">
                <button class="modal__close">&times;</button>
                <h3>Join PantryPal Today</h3>
                <p>Enter your .edu email to get started with free student access</p>
                <form class="modal__form">
                    <input type="email" placeholder="your.name@university.edu" class="form-control" required>
                    <button type="submit" class="btn btn--primary btn--full-width">Get Started Free</button>
                </form>
                <p class="modal__note">Already have an account? <a href="#">Sign in here</a></p>
            </div>
        </div>
    `;
    
    // Add modal styles
    const style = document.createElement('style');
    style.textContent = `
        .modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
            opacity: 0;
            visibility: hidden;
            transition: all var(--duration-normal) var(--ease-standard);
        }
        
        .modal.show {
            opacity: 1;
            visibility: visible;
        }
        
        .modal__overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: var(--space-20);
        }
        
        .modal__content {
            background: var(--color-surface);
            border-radius: var(--radius-lg);
            padding: var(--space-32);
            max-width: 400px;
            width: 100%;
            position: relative;
            transform: translateY(30px);
            transition: transform var(--duration-normal) var(--ease-standard);
        }
        
        .modal.show .modal__content {
            transform: translateY(0);
        }
        
        .modal__close {
            position: absolute;
            top: var(--space-16);
            right: var(--space-16);
            background: none;
            border: none;
            font-size: var(--font-size-2xl);
            cursor: pointer;
            color: var(--color-text-secondary);
            transition: color var(--duration-fast) var(--ease-standard);
        }
        
        .modal__close:hover {
            color: var(--color-text);
        }
        
        .modal__content h3 {
            margin-bottom: var(--space-16);
            text-align: center;
        }
        
        .modal__content p {
            text-align: center;
            margin-bottom: var(--space-24);
            color: var(--color-text-secondary);
        }
        
        .modal__form {
            display: flex;
            flex-direction: column;
            gap: var(--space-16);
        }
        
        .modal__note {
            text-align: center;
            margin-top: var(--space-16);
            margin-bottom: 0;
            font-size: var(--font-size-sm);
        }
        
        .modal__note a {
            color: var(--color-primary);
        }
    `;
    
    if (!document.querySelector('#modal-styles')) {
        style.id = 'modal-styles';
        document.head.appendChild(style);
    }
    
    // Handle modal interactions
    const closeBtn = modal.querySelector('.modal__close');
    const overlay = modal.querySelector('.modal__overlay');
    const form = modal.querySelector('.modal__form');
    
    closeBtn.addEventListener('click', () => closeModal(modal));
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal(modal);
    });
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = form.querySelector('input[type="email"]');
        const submitBtn = form.querySelector('button');
        handleEmailSignup(emailInput, submitBtn);
        setTimeout(() => closeModal(modal), 2000);
    });
    
    return modal;
}

function closeModal(modal) {
    modal.classList.remove('show');
    setTimeout(() => {
        if (modal.parentNode) {
            modal.parentNode.removeChild(modal);
        }
    }, 300);
}

// Message display system
function showMessage(text, type = 'info') {
    const message = document.createElement('div');
    message.className = `message message--${type}`;
    message.textContent = text;
    
    // Add message styles if not exists
    if (!document.querySelector('#message-styles')) {
        const style = document.createElement('style');
        style.id = 'message-styles';
        style.textContent = `
            .message {
                position: fixed;
                top: 100px;
                right: var(--space-20);
                padding: var(--space-16) var(--space-20);
                border-radius: var(--radius-base);
                color: white;
                font-weight: var(--font-weight-medium);
                z-index: 10001;
                transform: translateX(100%);
                transition: transform var(--duration-normal) var(--ease-standard);
                max-width: 400px;
                box-shadow: var(--shadow-lg);
            }
            
            .message--success { background: var(--color-success); }
            .message--error { background: var(--color-error); }
            .message--warning { background: var(--color-warning); }
            .message--info { background: var(--color-info); }
            
            .message.show {
                transform: translateX(0);
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(message);
    
    // Animate in
    requestAnimationFrame(() => {
        message.classList.add('show');
    });
    
    // Auto remove
    setTimeout(() => {
        message.classList.remove('show');
        setTimeout(() => {
            if (message.parentNode) {
                message.parentNode.removeChild(message);
            }
        }, 300);
    }, 4000);
}

// Enhanced hover effects for cards
document.querySelectorAll('.feature__card, .testimonial__card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Button ripple effect
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple 0.6s linear;
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple animation
if (!document.querySelector('#ripple-styles')) {
    const rippleStyle = document.createElement('style');
    rippleStyle.id = 'ripple-styles';
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);
}

// Smooth reveal animations for images
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.style.opacity = '1';
            img.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('img').forEach(img => {
    img.style.opacity = '0';
    img.style.transform = 'translateY(20px)';
    img.style.transition = 'all 0.6s ease-out';
    imageObserver.observe(img);
});

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll events
window.removeEventListener('scroll', window.scrollHandler);
window.scrollHandler = throttle(() => {
    const header = document.querySelector('.header');
    const scrolled = window.scrollY > 50;
    
    if (scrolled) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    updateScrollProgress();
    
    // Parallax effect
    const heroBackground = document.querySelector('.hero__bg');
    if (heroBackground) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        heroBackground.style.transform = `translateY(${rate}px)`;
    }
}, 16);

window.addEventListener('scroll', window.scrollHandler);

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('PantryPal landing page loaded successfully!');
    
    // Add loading animation to page
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in-out';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});