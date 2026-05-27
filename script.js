/**
 * Portfolio JavaScript - Bakary Diassy
 * Gestion des interactions et animations
 */

// ===========================
// SMOOTH SCROLL
// ===========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80; // Offset pour la navbar fixe
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===========================
// NAVBAR SCROLL EFFECT
// ===========================

let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Ajouter une ombre à la navbar lors du scroll
    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// ===========================
// ACTIVE NAVIGATION LINKS & TIMELINE DOTS
// ===========================

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function highlightNavigation() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 120;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            // Navbar links highlighting
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
            
            // Timeline dots highlighting
            const timelineDecorations = document.querySelectorAll('.timeline-decoration');
            timelineDecorations.forEach(deco => {
                const dots = deco.querySelectorAll('.timeline-dot');
                dots.forEach(dot => {
                    dot.classList.remove('active');
                    if (dot.getAttribute('href') === `#${sectionId}`) {
                        dot.classList.add('active');
                    }
                });
            });
        }
    });
}

window.addEventListener('scroll', highlightNavigation);
window.addEventListener('load', highlightNavigation);

// ===========================
// SCROLL ANIMATIONS
// ===========================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer tous les éléments à animer
const animatedElements = document.querySelectorAll('.skill-card, .project-card, .section-header');

animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===========================
// ANIMATION DES COMPTEURS (si nécessaire)
// ===========================

function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value;
        
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    
    window.requestAnimationFrame(step);
}

// ===========================
// TYPING ANIMATION
// ===========================

function initTypingAnimation() {
    const typingElement = document.getElementById('typingText');
    const typingPrefix = document.querySelector('.typing-prefix');
    
    if (!typingElement) return;
    
    // Les textes à afficher
    const texts = [
        { text: "Hello ,I'm Bakary Diassy", showPrefix: true },  // Première phrase avec Hello
        { text: "Aka L'alchimiste du code", showPrefix: false }  // Deuxième phrase sans Hello
    ];
    
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function type() {
        const currentText = texts[textIndex];
        
        // Gérer l'affichage du préfixe "Hello, "
        // On le rend transparent mais il garde sa place
        if (currentText.showPrefix) {
            typingPrefix.style.visibility = 'visible';
        } else {
            typingPrefix.style.visibility = 'hidden';
        }
        
        if (isDeleting) {
            typingElement.textContent = currentText.text.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentText.text.substring(0, charIndex + 1);
            charIndex++;
        }
        
        // Changer la couleur selon la phrase
        // Première phrase: "Hello ," en blanc, "I'm Bakary Diassy" en rouge
        // Deuxième phrase: "Aka" en blanc, "L'alchimiste du code" en rouge
        if (textIndex === 0) {
            const helloPart = "Hello ,";
            const typedPart = typingElement.textContent;
            
            if (typedPart.length <= helloPart.length) {
                typingElement.style.color = 'var(--color-text)';
            } else {
                // Créer le HTML avec les couleurs
                const helloHtml = `<span style="color: var(--color-text)">${helloPart}</span>`;
                const redPart = typedPart.substring(helloPart.length);
                typingElement.innerHTML = helloHtml + `<span style="color: var(--color-accent)">${redPart}</span>`;
            }
        } else {
            const akaPart = "Aka";
            const typedPart = typingElement.textContent;
            
            if (typedPart.length <= akaPart.length) {
                typingElement.style.color = 'var(--color-text)';
            } else {
                // Créer le HTML avec les couleurs
                const akaHtml = `<span style="color: var(--color-text)">${akaPart}</span>`;
                const redPart = typedPart.substring(akaPart.length);
                typingElement.innerHTML = akaHtml + `<span style="color: var(--color-accent)">${redPart}</span>`;
            }
        }
        
        // Déterminer la vitesse
        let typeSpeed = isDeleting ? 30 : 50;
        
        // Si le texte est complet
        if (!isDeleting && charIndex === currentText.text.length) {
            typeSpeed = 3000;  // Attendre 3 secondes
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Passer au message suivant ou recommencer
            textIndex = (textIndex + 1) % texts.length;
            isDeleting = false;
            typeSpeed = 500;
        }
        
        setTimeout(type, typeSpeed);
    }
    
    // Démarrer l'animation
    type();
}

// ===========================
// EFFET DE TYPING (optionnel)
// ===========================

function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ===========================
// PARALLAX EFFECT (léger)
// ===========================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-decoration');
    
    parallaxElements.forEach(el => {
        const speed = 0.5;
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===========================
// CURSOR CUSTOM (optionnel - effet avancé)
// ===========================

const cursor = {
    init: function() {
        // Créer un curseur personnalisé si souhaité
        // Code optionnel pour un effet premium
    }
};

// ===========================
// MOBILE MENU TOGGLE
// ===========================

function createMobileMenu() {
    const nav = document.querySelector('.navbar .container');
    
    // Créer le bouton hamburger
    const menuToggle = document.createElement('button');
    menuToggle.className = 'mobile-menu-toggle';
    menuToggle.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;
    menuToggle.setAttribute('aria-label', 'Toggle menu');
    
    // Ajouter le style pour le bouton
    const style = document.createElement('style');
    style.textContent = `
        .mobile-menu-toggle {
            display: none;
            flex-direction: column;
            gap: 5px;
            background: none;
            border: none;
            cursor: pointer;
            padding: 5px;
        }
        
        .mobile-menu-toggle span {
            width: 25px;
            height: 3px;
            background: var(--color-text);
            border-radius: 3px;
            transition: all 0.3s ease;
        }
        
        .mobile-menu-toggle.active span:nth-child(1) {
            transform: rotate(45deg) translate(8px, 8px);
        }
        
        .mobile-menu-toggle.active span:nth-child(2) {
            opacity: 0;
        }
        
        .mobile-menu-toggle.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -7px);
        }
        
        @media (max-width: 768px) {
            .mobile-menu-toggle {
                display: flex;
            }
            
            .nav-links {
                position: fixed;
                top: 70px;
                right: -100%;
                width: 70%;
                height: calc(100vh - 70px);
                background: var(--color-bg-light);
                flex-direction: column;
                padding: 2rem;
                gap: 1.5rem;
                transition: right 0.3s ease;
                border-left: 1px solid rgba(255, 255, 255, 0.05);
            }
            
            .nav-links.active {
                right: 0;
            }
        }
    `;
    
    document.head.appendChild(style);
    
    // Ajouter le bouton au DOM
    const logo = nav.querySelector('.logo');
    nav.insertBefore(menuToggle, logo.nextSibling);
    
    // Toggle du menu
    const navLinks = document.querySelector('.nav-links');
    
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    // Fermer le menu lors du clic sur un lien
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// ===========================
// INITIALISATION
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio Bakary Diassy - Chargé avec succès! 🚀');
    
    // Initialiser le menu mobile
    createMobileMenu();
    
    // Initialiser l'animation de typing
    initTypingAnimation();
    
    // Initialiser le formulaire de contact
    initContactForm();
    
    // Effet de chargement initial
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Style de chargement initial
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';

// ===========================
// PERFORMANCE OPTIMIZATION
// ===========================

// Lazy loading des images (si ajoutées)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===========================
// FORM SUBMISSION
// ===========================

function initContactForm() {
    const form = document.getElementById('contactForm');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Simuler l'envoi (vous pouvez connecter à un service comme Formspree)
        console.log('Form submitted:', data);
        
        // Afficher un message de succès
        alert('Merci pour votre message ! Je vous répondrai sous peu.');
        
        // Réinitialiser le formulaire
        form.reset();
    });
}

// ===========================
// EASTER EGG (optionnel)
// ===========================

let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join('') === konamiSequence.join('')) {
        document.body.style.filter = 'hue-rotate(180deg)';
        setTimeout(() => {
            document.body.style.filter = 'none';
        }, 3000);
    }
});
