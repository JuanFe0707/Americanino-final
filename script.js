// Americanino Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // Cursor personalizado y efectos de partículas
    createCustomCursor();
    createParticleSystem();
    createModelAnimations();
    initHeroSection();
    
    // Header scroll effect with enhanced animations
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;
    let ticking = false;
    
    function updateHeader() {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
            header.style.boxShadow = '0 2px 20px rgba(0, 102, 204, 0.1)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
            header.style.boxShadow = '0 2px 20px rgba(0, 102, 204, 0.2)';
        }
        
        // Add background blur when scrolled
        if (currentScrollY > 50) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.backdropFilter = 'blur(20px)';
            header.style.borderBottom = '1px solid rgba(0, 102, 204, 0.3)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(15px)';
            header.style.borderBottom = '1px solid rgba(0, 102, 204, 0.2)';
        }
        
        lastScrollY = currentScrollY;
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateHeader);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);

    // Carousel functionality
    const carousel = document.querySelector('.carousel');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    const productCards = document.querySelectorAll('.product-card');
    
    let currentIndex = 0;
    const cardWidth = 280 + 32; // card width + gap
    const visibleCards = Math.floor(carousel.parentElement.offsetWidth / cardWidth);
    const maxIndex = Math.max(0, productCards.length - visibleCards);
    
    function updateCarousel() {
        const translateX = -currentIndex * cardWidth;
        carousel.style.transform = `translateX(${translateX}px)`;
        
        // Update button states
        prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
        nextBtn.style.opacity = currentIndex >= maxIndex ? '0.5' : '1';
        
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex >= maxIndex;
    }
    
    function nextSlide() {
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateCarousel();
        }
    }
    
    function prevSlide() {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    }
    
    // Event listeners for carousel
    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);
    }
    
    // Touch/swipe support for carousel
    let startX = 0;
    let isDragging = false;
    
    carousel.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
    });
    
    carousel.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
    });
    
    carousel.addEventListener('touchend', (e) => {
        if (!isDragging) return;
        
        const endX = e.changedTouches[0].clientX;
        const diff = startX - endX;
        
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
        
        isDragging = false;
    });
    
    // Mouse drag support for carousel
    let mouseStartX = 0;
    let isMouseDragging = false;
    
    carousel.addEventListener('mousedown', (e) => {
        mouseStartX = e.clientX;
        isMouseDragging = true;
        carousel.style.cursor = 'grabbing';
    });
    
    carousel.addEventListener('mousemove', (e) => {
        if (!isMouseDragging) return;
        e.preventDefault();
    });
    
    carousel.addEventListener('mouseup', (e) => {
        if (!isMouseDragging) return;
        
        const mouseEndX = e.clientX;
        const diff = mouseStartX - mouseEndX;
        
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
        
        isMouseDragging = false;
        carousel.style.cursor = 'grab';
    });
    
    carousel.addEventListener('mouseleave', () => {
        isMouseDragging = false;
        carousel.style.cursor = 'grab';
    });
    
    // Initialize carousel
    updateCarousel();
    
    // Search functionality
    const searchBtn = document.querySelector('.search-btn');
    const searchOverlay = createSearchOverlay();
    
    searchBtn.addEventListener('click', () => {
        searchOverlay.style.display = 'flex';
        searchOverlay.querySelector('input').focus();
    });
    
    // Close search overlay
    searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) {
            searchOverlay.style.display = 'none';
        }
    });
    
    // Cart functionality
    const cartBtn = document.querySelector('.cart-btn');
    const cartCount = document.querySelector('.cart-count');
    let cartItems = 0;
    
    // Enhanced add to cart functionality for product cards
    productCards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            addToCart();
            
            // Add ripple effect
            createRippleEffect(e, card);
        });
    });
    
    function addToCart() {
        cartItems++;
        cartCount.textContent = cartItems;
        
        // Enhanced animation to cart button
        cartBtn.style.transform = 'scale(1.3) rotate(10deg)';
        cartBtn.style.color = '#0066CC';
        setTimeout(() => {
            cartBtn.style.transform = 'scale(1) rotate(0deg)';
            cartBtn.style.color = '#666';
        }, 300);
        
        // Show enhanced notification
        showNotification('✨ Producto agregado al carrito');
    }
    
    function createRippleEffect(event, element) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: radial-gradient(circle, rgba(0, 102, 204, 0.3) 0%, transparent 70%);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
            z-index: 1000;
        `;
        
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Enhanced Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                    entry.target.classList.add('animate-in');
                }, index * 100);
            }
        });
    }, observerOptions);
    
    // Observe elements for animation with staggered effect
    const animatedElements = document.querySelectorAll('.feed-card, .product-card, .trend-card');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px) scale(0.9)';
        el.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        el.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
    
    // Enhanced parallax effect for hero sections
    let parallaxTicking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.feed-card, .trend-card');
        
        parallaxElements.forEach((el, index) => {
            const rect = el.getBoundingClientRect();
            const speed = 0.3 + (index * 0.05);
            const yPos = -(scrolled * speed);
            
            // Only apply parallax if element is in viewport
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                el.style.transform = `translateY(${yPos}px) scale(${1 + (scrolled * 0.0001)})`;
            }
        });
        
        parallaxTicking = false;
    }
    
    function requestParallaxTick() {
        if (!parallaxTicking) {
            requestAnimationFrame(updateParallax);
            parallaxTicking = true;
        }
    }
    
    window.addEventListener('scroll', requestParallaxTick);
    
    // Lazy loading for images
    const images = document.querySelectorAll('img');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
    
    // Mobile menu toggle (if needed for smaller screens)
    function createMobileMenu() {
        const mobileMenuBtn = document.createElement('button');
        mobileMenuBtn.className = 'mobile-menu-btn';
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        mobileMenuBtn.style.display = 'none';
        
        const nav = document.querySelector('.nav');
        nav.parentNode.insertBefore(mobileMenuBtn, nav);
        
        mobileMenuBtn.addEventListener('click', () => {
            nav.classList.toggle('mobile-open');
        });
        
        // Show/hide mobile menu button based on screen size
        function toggleMobileMenu() {
            if (window.innerWidth <= 768) {
                mobileMenuBtn.style.display = 'block';
                nav.style.display = nav.classList.contains('mobile-open') ? 'block' : 'none';
            } else {
                mobileMenuBtn.style.display = 'none';
                nav.style.display = 'block';
            }
        }
        
        window.addEventListener('resize', toggleMobileMenu);
        toggleMobileMenu();
    }
    
    createMobileMenu();
    
    // Utility functions
    function createSearchOverlay() {
        const overlay = document.createElement('div');
        overlay.className = 'search-overlay';
        overlay.innerHTML = `
            <div class="search-content">
                <input type="text" placeholder="Buscar productos..." autocomplete="off">
                <button class="search-close">&times;</button>
            </div>
        `;
        
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: none;
            align-items: center;
            justify-content: center;
            z-index: 2000;
        `;
        
        const searchContent = overlay.querySelector('.search-content');
        searchContent.style.cssText = `
            background: white;
            padding: 2rem;
            border-radius: 12px;
            width: 90%;
            max-width: 500px;
            position: relative;
        `;
        
        const input = overlay.querySelector('input');
        input.style.cssText = `
            width: 100%;
            padding: 1rem;
            border: 2px solid #ddd;
            border-radius: 8px;
            font-size: 1rem;
            outline: none;
        `;
        
        const closeBtn = overlay.querySelector('.search-close');
        closeBtn.style.cssText = `
            position: absolute;
            top: 10px;
            right: 15px;
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #666;
        `;
        
        closeBtn.addEventListener('click', () => {
            overlay.style.display = 'none';
        });
        
        document.body.appendChild(overlay);
        return overlay;
    }
    
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, #0066CC 0%, #1976D2 100%);
            color: white;
            padding: 1rem 2rem;
            border-radius: 12px;
            z-index: 3000;
            animation: slideInRight 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            box-shadow: 0 8px 25px rgba(0, 102, 204, 0.3);
            font-weight: 500;
            backdrop-filter: blur(10px);
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 400);
        }, 3000);
    }
    
    // Add enhanced CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%) scale(0.8);
                opacity: 0;
            }
            to {
                transform: translateX(0) scale(1);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0) scale(1);
                opacity: 1;
            }
            to {
                transform: translateX(100%) scale(0.8);
                opacity: 0;
            }
        }
        
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .animate-in {
            animation: bounceIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
        
        @keyframes bounceIn {
            0% {
                transform: scale(0.3);
                opacity: 0;
            }
            50% {
                transform: scale(1.05);
            }
            70% {
                transform: scale(0.9);
            }
            100% {
                transform: scale(1);
                opacity: 1;
            }
        }
        
        .mobile-menu-btn {
            background: none;
            border: none;
            font-size: 1.5rem;
            color: #333;
            cursor: pointer;
            padding: 0.5rem;
            transition: all 0.3s ease;
        }
        
        .mobile-menu-btn:hover {
            color: #0066CC;
            transform: scale(1.1);
        }
        
        @media (max-width: 768px) {
            .nav {
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: rgba(255, 255, 255, 0.98);
                backdrop-filter: blur(20px);
                box-shadow: 0 8px 30px rgba(0, 102, 204, 0.2);
                transform: translateY(-100%);
                transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                border-radius: 0 0 16px 16px;
            }
            
            .nav.mobile-open {
                transform: translateY(0);
            }
            
            .nav-list {
                flex-direction: column;
                padding: 2rem 1rem;
                gap: 1.5rem;
            }
            
            .nav-link {
                font-size: 1.1rem;
                padding: 0.5rem 0;
                text-align: center;
            }
        }
        
        /* Enhanced hover effects */
        .feed-card:hover .card-image img {
            transform: scale(1.1) rotate(1deg);
        }
        
        .product-card:hover .product-image img {
            transform: scale(1.08) rotate(-1deg);
        }
        
        .trend-card:hover .trend-image img {
            transform: scale(1.05) rotate(0.5deg);
        }
        
        /* Loading animation */
        .loading-shimmer {
            background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
            background-size: 200% 100%;
            animation: shimmer 1.5s infinite;
        }
        
        @keyframes shimmer {
            0% {
                background-position: -200% 0;
            }
            100% {
                background-position: 200% 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Initialize everything
    console.log('Americanino website loaded successfully!');
});

// Funciones para efectos visuales avanzados
function createCustomCursor() {
    // Crear cursor principal
    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    document.body.appendChild(cursor);
    
    // Crear cursor seguidor
    const cursorFollower = document.createElement('div');
    cursorFollower.className = 'cursor-follower';
    document.body.appendChild(cursorFollower);
    
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;
    
    // Seguir el mouse
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
        
        // Crear rastro de partículas
        createCursorTrail(mouseX, mouseY);
    });
    
    // Animación suave del seguidor
    function animateFollower() {
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        
        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';
        
        requestAnimationFrame(animateFollower);
    }
    animateFollower();
    
    // Efectos de hover
    const interactiveElements = document.querySelectorAll('.feed-card, .product-card, .trend-card, .nav-link, button');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2)';
            cursorFollower.style.transform = 'scale(1.5)';
            cursor.style.background = 'radial-gradient(circle, rgba(0, 102, 204, 1) 0%, rgba(25, 118, 210, 0.6) 50%, transparent 100%)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursorFollower.style.transform = 'scale(1)';
            cursor.style.background = 'radial-gradient(circle, rgba(0, 102, 204, 0.8) 0%, rgba(25, 118, 210, 0.4) 50%, transparent 100%)';
        });
    });
}

function createCursorTrail(x, y) {
    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    trail.style.left = x + 'px';
    trail.style.top = y + 'px';
    document.body.appendChild(trail);
    
    setTimeout(() => {
        trail.remove();
    }, 500);
}

function createParticleSystem() {
    const particleContainer = document.createElement('div');
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
    `;
    document.body.appendChild(particleContainer);
    
    // Crear partículas flotantes
    function createFloatingParticle() {
        const particle = document.createElement('div');
        const size = Math.random() * 4 + 2;
        const startX = Math.random() * window.innerWidth;
        const startY = window.innerHeight + 10;
        const endY = -10;
        const duration = Math.random() * 10 + 5;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.3) 50%, transparent 100%);
            border-radius: 50%;
            left: ${startX}px;
            top: ${startY}px;
            animation: floatUp ${duration}s linear forwards;
            box-shadow: 0 0 8px rgba(0, 0, 0, 0.4);
        `;
        
        particleContainer.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, duration * 1000);
    }
    
    // Crear partículas cada 800ms (menos frecuente)
    setInterval(createFloatingParticle, 800);
    
    // Agregar animación CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 0.8;
            }
            50% {
                transform: translateY(-50vh) rotate(180deg);
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

function createModelAnimations() {
    // Crear modelos animados en el fondo
    const modelContainer = document.createElement('div');
    modelContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
    `;
    document.body.appendChild(modelContainer);
    
    // Crear modelo femenino
    const femaleModel = document.createElement('div');
    femaleModel.style.cssText = `
        position: absolute;
        top: 20%;
        right: 5%;
        width: 150px;
        height: 300px;
        background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 200"><circle cx="50" cy="30" r="15" fill="%230066CC" opacity="0.3"/><rect x="35" y="45" width="30" height="80" rx="15" fill="%231976D2" opacity="0.2"/><rect x="30" y="125" width="40" height="40" rx="5" fill="%232196F3" opacity="0.25"/><rect x="25" y="165" width="50" height="20" rx="10" fill="%230066CC" opacity="0.2"/></svg>') no-repeat center;
        background-size: contain;
        animation: modelWalk 8s ease-in-out infinite;
    `;
    modelContainer.appendChild(femaleModel);
    
    // Crear modelo masculino
    const maleModel = document.createElement('div');
    maleModel.style.cssText = `
        position: absolute;
        bottom: 15%;
        left: 3%;
        width: 120px;
        height: 250px;
        background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 160"><circle cx="40" cy="25" r="12" fill="%232196F3" opacity="0.3"/><rect x="28" y="37" width="24" height="70" rx="12" fill="%230066CC" opacity="0.2"/><rect x="25" y="107" width="30" height="35" rx="4" fill="%231976D2" opacity="0.25"/><rect x="20" y="142" width="40" height="15" rx="7" fill="%230066CC" opacity="0.2"/></svg>') no-repeat center;
        background-size: contain;
        animation: modelWalk 10s ease-in-out infinite reverse;
    `;
    modelContainer.appendChild(maleModel);
    
    // Agregar animaciones CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes modelWalk {
            0%, 100% { 
                transform: translateY(0) translateX(0) rotate(0deg);
                opacity: 0.6;
            }
            25% { 
                transform: translateY(-20px) translateX(10px) rotate(2deg);
                opacity: 0.8;
            }
            50% { 
                transform: translateY(-35px) translateX(0) rotate(-1deg);
                opacity: 0.9;
            }
            75% { 
                transform: translateY(-15px) translateX(-10px) rotate(1deg);
                opacity: 0.7;
            }
        }
    `;
    document.head.appendChild(style);
}

// Efectos de partículas explosivas en hover
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.feed-card, .product-card, .trend-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', (e) => {
            createExplosionEffect(e.target);
        });
    });
});

function createExplosionEffect(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Crear múltiples partículas explosivas (reducido)
    for (let i = 0; i < 6; i++) {
        const particle = document.createElement('div');
        const angle = (i / 12) * Math.PI * 2;
        const velocity = Math.random() * 100 + 50;
        const size = Math.random() * 6 + 3;
        
        particle.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.3) 50%, transparent 100%);
            border-radius: 50%;
            left: ${centerX}px;
            top: ${centerY}px;
            pointer-events: none;
            z-index: 1000;
            box-shadow: 0 0 8px rgba(0, 0, 0, 0.5);
        `;
        
        document.body.appendChild(particle);
        
        // Animar la partícula
        const endX = centerX + Math.cos(angle) * velocity;
        const endY = centerY + Math.sin(angle) * velocity;
        
        particle.animate([
            { 
                transform: 'translate(0, 0) scale(1)',
                opacity: 1
            },
            { 
                transform: `translate(${endX - centerX}px, ${endY - centerY}px) scale(0)`,
                opacity: 0
            }
        ], {
            duration: 800,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
        }).onfinish = () => {
            particle.remove();
        };
    }
}

// Función para inicializar la sección hero
function initHeroSection() {
    const heroButtons = document.querySelectorAll('.btn-primary, .btn-secondary');
    const heroSection = document.querySelector('.hero');
    const scrollIndicator = document.querySelector('.hero-scroll-indicator');
    
    // Efectos de hover para los botones
    heroButtons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'translateY(-8px) scale(1.08)';
            button.style.boxShadow = '0 20px 50px rgba(0, 102, 204, 0.8)';
            
            // Crear efecto de partículas en el botón
            createButtonParticles(button);
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translateY(0) scale(1)';
            button.style.boxShadow = '0 8px 25px rgba(0, 102, 204, 0.4)';
        });
        
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Efecto de click con ondas
            createRippleEffect(e, button);
            
            // Animación de click
            button.style.transform = 'translateY(-5px) scale(0.95)';
            setTimeout(() => {
                button.style.transform = 'translateY(-8px) scale(1.08)';
            }, 150);
            
            // Scroll suave a la sección correspondiente
            if (button.classList.contains('btn-primary')) {
                document.querySelector('.style-feed').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            } else if (button.classList.contains('btn-secondary')) {
                document.querySelector('.trends').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Efecto de scroll indicator
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            document.querySelector('.style-feed').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    }
    
    // Efectos de parallax en el hero
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroImage = document.querySelector('.hero-image');
        const heroOverlay = document.querySelector('.hero-overlay');
        const heroContent = document.querySelector('.hero-content');
        
        if (heroImage) {
            heroImage.style.transform = `translateY(${scrolled * 0.5}px) scale(${1 + scrolled * 0.0001})`;
        }
        
        if (heroOverlay) {
            heroOverlay.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
        }
        
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.8;
        }
    });
    
    // Efectos de partículas en el título
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.addEventListener('mouseenter', () => {
            createTitleParticles(heroTitle);
        });
    }
}

function createButtonParticles(button) {
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 4; i++) {
        const particle = document.createElement('div');
        const angle = (i / 8) * Math.PI * 2;
        const velocity = Math.random() * 30 + 20;
        const size = Math.random() * 3 + 2;
        
        particle.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.2) 50%, transparent 100%);
            border-radius: 50%;
            left: ${centerX}px;
            top: ${centerY}px;
            pointer-events: none;
            z-index: 1000;
            box-shadow: 0 0 6px rgba(0, 0, 0, 0.4);
        `;
        
        document.body.appendChild(particle);
        
        const endX = centerX + Math.cos(angle) * velocity;
        const endY = centerY + Math.sin(angle) * velocity;
        
        particle.animate([
            { 
                transform: 'translate(0, 0) scale(1)',
                opacity: 1
            },
            { 
                transform: `translate(${endX - centerX}px, ${endY - centerY}px) scale(0)`,
                opacity: 0
            }
        ], {
            duration: 600,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
        }).onfinish = () => {
            particle.remove();
        };
    }
}

function createTitleParticles(element) {
    const rect = element.getBoundingClientRect();
    const particles = [];
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 4 + 2;
        const startX = rect.left + Math.random() * rect.width;
        const startY = rect.top + Math.random() * rect.height;
        const endY = startY - Math.random() * 100 - 50;
        const duration = Math.random() * 2 + 1;
        
        particle.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.3) 50%, transparent 100%);
            border-radius: 50%;
            left: ${startX}px;
            top: ${startY}px;
            pointer-events: none;
            z-index: 1000;
            box-shadow: 0 0 8px rgba(0, 0, 0, 0.5);
        `;
        
        document.body.appendChild(particle);
        particles.push(particle);
        
        particle.animate([
            { 
                transform: 'translate(0, 0) scale(1)',
                opacity: 1
            },
            { 
                transform: `translate(0, ${endY - startY}px) scale(0)`,
                opacity: 0
            }
        ], {
            duration: duration * 1000,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
        }).onfinish = () => {
            particle.remove();
        };
    }
}
