/* =============================================
   MENDERES DEMİR DOĞRAMA - SCRIPT.JS
   Animations, Navigation, WhatsApp, and Form
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ===== NAVBAR =====
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const allNavLinks = document.querySelectorAll('.nav-link');

    // Scroll effect
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    allNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    const updateActiveLink = () => {
        const scrollPos = window.scrollY + 150;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${id}"]`);
            if (link) {
                if (scrollPos >= top && scrollPos < top + height) {
                    allNavLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                } 
            }
        });
    };
    window.addEventListener('scroll', updateActiveLink);

    // ===== SCROLL ANIMATIONS =====
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animateElements.forEach(el => observer.observe(el));

    // ===== HERO PARTICLES (SPARKS) =====
    const particlesContainer = document.getElementById('heroParticles');
    if (particlesContainer) {
        const createSpark = () => {
            const spark = document.createElement('div');
            spark.classList.add('spark');
            spark.style.left = Math.random() * 100 + '%';
            spark.style.bottom = Math.random() * 30 + '%';
            spark.style.animationDuration = (Math.random() * 2 + 2) + 's';
            spark.style.animationDelay = Math.random() * 2 + 's';
            spark.style.width = (Math.random() * 3 + 1) + 'px';
            spark.style.height = spark.style.width;
            particlesContainer.appendChild(spark);

            setTimeout(() => {
                spark.remove();
            }, 5000);
        };

        // Create sparks periodically
        setInterval(createSpark, 300);

        // Initial batch
        for (let i = 0; i < 15; i++) {
            setTimeout(createSpark, i * 200);
        }
    }

    // ===== COUNTER ANIMATION =====
    const statNumbers = document.querySelectorAll('.stat-number');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target'));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;

                const updateCounter = () => {
                    current += step;
                    if (current < target) {
                        el.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        el.textContent = target;
                    }
                };

                updateCounter();
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));

    // ===== WHATSAPP FLOAT =====
    const whatsappBtn = document.getElementById('whatsappBtn');
    const whatsappPopup = document.getElementById('whatsappPopup');
    const popupClose = document.getElementById('popupClose');

    if (whatsappBtn && whatsappPopup) {
        whatsappBtn.addEventListener('click', () => {
            whatsappPopup.classList.toggle('active');
        });

        if (popupClose) {
            popupClose.addEventListener('click', (e) => {
                e.stopPropagation();
                whatsappPopup.classList.remove('active');
            });
        }

        // Close popup when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.whatsapp-float')) {
                whatsappPopup.classList.remove('active');
            }
        });

        // Auto show popup after 5 seconds
        setTimeout(() => {
            if (!whatsappPopup.classList.contains('active')) {
                whatsappPopup.classList.add('active');
                setTimeout(() => {
                    whatsappPopup.classList.remove('active');
                }, 5000);
            }
        }, 5000);
    }

    // ===== CONTACT FORM -> WHATSAPP =====
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('formName').value.trim();
            const phone = document.getElementById('formPhone').value.trim();
            const service = document.getElementById('formService').value;
            const message = document.getElementById('formMessage').value.trim();

            // Service name mapping
            const serviceNames = {
                'ferforje': 'Ferforje Korkuluk',
                'celik': 'Çelik Konstrüksiyon',
                'prefabrik': 'Prefabrik Ev',
                'demir': 'Demir Doğrama',
                'diger': 'Diğer'
            };

            const whatsappMessage = `Merhaba, web siteniz üzerinden teklif almak istiyorum.

*İsim:* ${name}
*Telefon:* ${phone}
*Hizmet:* ${serviceNames[service] || service}
*Mesaj:* ${message || 'Bilgi almak istiyorum.'}`;

            const encodedMessage = encodeURIComponent(whatsappMessage);
            window.open(`https://wa.me/905551234567?text=${encodedMessage}`, '_blank');
        });
    }

    // ===== SMOOTH SCROLL for ALL ANCHORS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                e.preventDefault();
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

});
