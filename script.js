// Configuración global
const CONFIG = {
    // AQUÍ SE CAMBIA EL NÚMERO DE WHATSAPP
    whatsappNumber: "527124339422", // Formato: código país + número sin espacios
    // AQUÍ SE CAMBIA EL NÚMERO DE TELÉFONO PARA MOSTRAR
    phoneNumber: "712-433-9422"
};

// DOM Elements
const header = document.querySelector('.header');
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navItems = document.querySelectorAll('.nav-item a');
const statNumbers = document.querySelectorAll('.stat-number');
const productoCards = document.querySelectorAll('.producto-card');

// Inicialización cuando el DOM está listo
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Función principal de inicialización
function initializeApp() {
    initScrollEffects();
    initMobileMenu();
    initSmoothScrolling();
    initAnimationObserver();
    initCounterAnimation();
    initProductCards();
    initFloatingParticles();
    initWhatsAppIntegration();
    updateContactInfo();
}

// Efectos de scroll en el header
function initScrollEffects() {
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Menú móvil
function initMobileMenu() {
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
            
            // Cambiar icono
            const icon = this.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Cerrar menú al hacer click en un enlace
        navItems.forEach(item => {
            item.addEventListener('click', function() {
                navMenu.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }
}

// Scroll suave
function initSmoothScrolling() {
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Actualizar enlace activo
                navItems.forEach(link => link.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
}

// Observer para animaciones al hacer scroll
function initAnimationObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Elementos a observar
    const elementsToAnimate = document.querySelectorAll('.section-title, .producto-card, .nosotros-content, .ubicacion-content, .contacto-content');
    
    elementsToAnimate.forEach(element => {
        element.classList.add('fade-in');
        observer.observe(element);
    });
}

// Animación de contadores
function initCounterAnimation() {
    let countersAnimated = false;

    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersAnimated) {
                countersAnimated = true;
                animateCounters();
            }
        });
    });

    const nosotrosSection = document.querySelector('.nosotros');
    if (nosotrosSection) {
        counterObserver.observe(nosotrosSection);
    }
}

function animateCounters() {
    statNumbers.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;

        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.floor(current);
                setTimeout(updateCounter, 20);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    });
}

// Efectos en las tarjetas de productos
function initProductCards() {
    productoCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });

        // Efecto de clic
        card.addEventListener('click', function() {
            const producto = this.getAttribute('data-producto');
            showProductModal(producto);
        });
    });
}

// Modal de productos (función placeholder)
function showProductModal(producto) {
    // Crear mensaje personalizado para WhatsApp según el producto
    let mensaje = "Hola! Me interesa el producto: ";
    
    switch(producto) {
        case 'alfalfa':
            mensaje += "Alfalfa Premium. ¿Podrían darme más información sobre precios y disponibilidad?";
            break;
        case 'zacate':
            mensaje += "Zacate Molido. ¿Podrían darme más información sobre precios y disponibilidad?";
            break;
        case 'pacas':
            mensaje += "Pacas de Zacate. ¿Podrían darme más información sobre precios y disponibilidad?";
            break;
        case 'costales':
            mensaje += "Costales de Zacate Molido. ¿Podrían darme más información sobre precios y disponibilidad?";
            break;
        default:
            mensaje += "sus productos. ¿Podrían darme más información?";
    }
    
    // Abrir WhatsApp con el mensaje personalizado
    openWhatsApp(mensaje);
}

// Partículas flotantes
function initFloatingParticles() {
    const hero = document.querySelector('.hero');
    
    if (hero) {
        // Crear contenedor de partículas
        const particlesContainer = document.createElement('div');
        particlesContainer.classList.add('particles');
        hero.appendChild(particlesContainer);

        // Generar partículas
        setInterval(() => {
            createParticle(particlesContainer);
        }, 2000);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    // Posición y tamaño aleatorio
    const size = Math.random() * 6 + 2;
    const left = Math.random() * 100;
    
    particle.style.left = left + '%';
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.animationDuration = (Math.random() * 3 + 5) + 's';
    
    container.appendChild(particle);
    
    // Remover partícula después de la animación
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, 8000);
}

// Integración con WhatsApp
function initWhatsAppIntegration() {
    const whatsappButtons = document.querySelectorAll('.whatsapp-btn, .cta-button[href*="wa.me"]');
    
    whatsappButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const defaultMessage = "Hola! Me interesa hacer un pedido de alimento para ganado. ¿Podrían darme más información?";
            openWhatsApp(defaultMessage);
        });
    });
}

function openWhatsApp(message) {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`;
    
    // Abrir en nueva ventana/pestaña
    window.open(whatsappUrl, '_blank');
    
    // Agregar efecto visual al botón
    const whatsappCards = document.querySelectorAll('.whatsapp-card');
    whatsappCards.forEach(card => {
        card.style.transform = 'scale(0.95)';
        setTimeout(() => {
            card.style.transform = 'scale(1)';
        }, 150);
    });
}

// Actualizar información de contacto
function updateContactInfo() {
    // Actualizar números de teléfono mostrados
    const phoneElements = document.querySelectorAll('.numero-telefono, .footer-section ul li:contains("712")');
    phoneElements.forEach(element => {
        if (element.textContent.includes('712')) {
            element.textContent = element.textContent.replace(/712-433-9422/g, CONFIG.phoneNumber);
        }
    });
}

// Efectos de hover mejorados
function initAdvancedHoverEffects() {
    // Efecto de ondas en los botones
    const buttons = document.querySelectorAll('.cta-button, .whatsapp-btn, .ver-mapa-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Funciones de utilidad
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Detección de dispositivo móvil
function isMobile() {
    return window.innerWidth <= 768;
}

// Optimización para dispositivos móviles
function optimizeForMobile() {
    if (isMobile()) {
        // Reducir animaciones en móviles para mejor rendimiento
        document.body.classList.add('mobile-optimized');
        
        // Lazy loading para imágenes
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.loading = 'lazy';
        });
    }
}

// Event listeners adicionales
window.addEventListener('resize', debounce(function() {
    optimizeForMobile();
}, 250));

window.addEventListener('load', function() {
    // Preloader (opcional)
    document.body.classList.add('loaded');
    
    // Inicializar efectos avanzados
    initAdvancedHoverEffects();
    optimizeForMobile();
});

// Manejo de errores
window.addEventListener('error', function(e) {
    console.log('Error en la aplicación:', e.error);
});

// Animación de escritura para el hero
function initTypewriterEffect() {
    const heroTitle = document.querySelector('.hero h1');
    const heroSubtitle = document.querySelector('.hero p');
    
    if (heroTitle && heroSubtitle) {
        const titleText = heroTitle.textContent;
        const subtitleText = heroSubtitle.textContent;
        
        heroTitle.textContent = '';
        heroSubtitle.textContent = '';
        
        // Animar título
        let titleIndex = 0;
        const titleInterval = setInterval(() => {
            heroTitle.textContent += titleText[titleIndex];
            titleIndex++;
            
            if (titleIndex >= titleText.length) {
                clearInterval(titleInterval);
                
                // Animar subtítulo
                let subtitleIndex = 0;
                const subtitleInterval = setInterval(() => {
                    heroSubtitle.textContent += subtitleText[subtitleIndex];
                    subtitleIndex++;
                    
                    if (subtitleIndex >= subtitleText.length) {
                        clearInterval(subtitleInterval);
                    }
                }, 50);
            }
        }, 100);
    }
}

// Efectos de partículas más avanzados
function createAdvancedParticles() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.zIndex = '-1';
    canvas.style.pointerEvents = 'none';
    
    document.body.appendChild(canvas);
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    
    const particles = [];
    
    function Particle(x, y) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 2;
        this.vy = (Math.random() - 0.5) * 2;
        this.radius = Math.random() * 3 + 1;
        this.opacity = Math.random() * 0.5 + 0.2;
    }
    
    function createParticles() {
        for (let i = 0; i < 50; i++) {
            particles.push(new Particle(
                Math.random() * canvas.width,
                Math.random() * canvas.height
            ));
        }
    }
    
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach((particle, index) => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Rebotar en los bordes
            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
            
            // Dibujar partícula
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(76, 175, 80, ${particle.opacity})`;
            ctx.fill();
        });
        
        requestAnimationFrame(animateParticles);
    }
    
    createParticles();
    animateParticles();
}

// Inicializar efectos adicionales cuando la página esté completamente cargada
window.addEventListener('load', function() {
    // Solo en dispositivos de escritorio para mejor rendimiento
    if (!isMobile()) {
        setTimeout(() => {
            createAdvancedParticles();
        }, 1000);
    }
});