// Enhanced particle system
function createParticles() {
    const particlesContainer = document.querySelector('.particles');
    const particleCount = 100;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        const size = Math.random() * 3 + 1;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 5;
        const startX = Math.random() * 100;
        const startY = Math.random() * 100;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, ${Math.random() * 0.6 + 0.2});
            border-radius: 50%;
            left: ${startX}%;
            top: ${startY}%;
            box-shadow: 0 0 ${size * 2}px rgba(102, 126, 234, 0.5);
            animation: float-particle-${i} ${duration}s infinite ease-in-out;
            animation-delay: ${delay}s;
        `;
        
        particlesContainer.appendChild(particle);
        
        // Create unique animation for each particle
        const style = document.createElement('style');
        const endX = Math.random() * 200 - 100;
        const endY = Math.random() * 200 - 100;
        style.textContent = `
            @keyframes float-particle-${i} {
                0% {
                    transform: translate(0, 0) rotate(0deg) scale(1);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translate(${endX}px, ${endY}px) rotate(360deg) scale(0.5);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Mouse interaction effects
function initMouseEffects() {
    const content = document.querySelector('.content');
    const cards = document.querySelectorAll('.feature-card');
    
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 30;
        const y = (e.clientY / window.innerHeight - 0.5) * 30;
        
        // Subtle parallax on content
        content.style.transform = `perspective(1000px) rotateY(${x * 0.02}deg) rotateX(${-y * 0.02}deg)`;
        
        // Mouse follower effect on cards
        cards.forEach((card, index) => {
            const rect = card.getBoundingClientRect();
            const cardX = e.clientX - (rect.left + rect.width / 2);
            const cardY = e.clientY - (rect.top + rect.height / 2);
            
            const rotateX = (cardY / rect.height) * 10;
            const rotateY = (cardX / rect.width) * -10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
    });
    
    // Reset transforms when mouse leaves
    document.addEventListener('mouseleave', () => {
        content.style.transform = '';
        cards.forEach(card => {
            card.style.transform = '';
        });
    });
}

// Intersection Observer for scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    const animatedElements = document.querySelectorAll('.feature-card, .stay-tuned');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Logo 3D tilt effect
function initLogoTilt() {
    const logoWrapper = document.querySelector('.logo-wrapper');
    if (!logoWrapper) return;
    
    logoWrapper.addEventListener('mousemove', (e) => {
        const rect = logoWrapper.getBoundingClientRect();
        const x = e.clientX - (rect.left + rect.width / 2);
        const y = e.clientY - (rect.top + rect.height / 2);
        
        const rotateX = (y / rect.height) * 20;
        const rotateY = (x / rect.width) * -20;
        
        logoWrapper.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });
    
    logoWrapper.addEventListener('mouseleave', () => {
        logoWrapper.style.transform = '';
    });
}

// Animated gradient background
function initAnimatedGradient() {
    const orbs = document.querySelectorAll('.gradient-orb');
    orbs.forEach((orb, index) => {
        setInterval(() => {
            const randomX = (Math.random() - 0.5) * 200;
            const randomY = (Math.random() - 0.5) * 200;
            orb.style.transform = `translate(${randomX}px, ${randomY}px)`;
        }, 5000 + index * 1000);
    });
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    initMouseEffects();
    initScrollAnimations();
    initLogoTilt();
    initAnimatedGradient();
    
    // Smooth entrance animation
    const content = document.querySelector('.content');
    content.style.opacity = '0';
    content.style.transform = 'scale(0.95) translateY(30px)';
    
    setTimeout(() => {
        content.style.transition = 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1)';
        content.style.opacity = '1';
        content.style.transform = 'scale(1) translateY(0)';
    }, 100);
    
    // Add ripple effect on click
    document.addEventListener('click', (e) => {
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: rgba(102, 126, 234, 0.6);
            pointer-events: none;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            transform: translate(-50%, -50%);
            animation: ripple 0.6s ease-out;
            z-index: 9999;
        `;
        document.body.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
    
    // Add ripple animation
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: translate(-50%, -50%) scale(20);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);
});

// Performance optimization: Reduce animations on low-end devices
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('*').forEach(el => {
        el.style.animation = 'none';
    });
}
