// ============================================
// Main Script - i18n from external JSON files
// ============================================

document.addEventListener('DOMContentLoaded', async function() {
    // ==========================================
    // State
    // ==========================================
    let translations = {};
    let currentLang = localStorage.getItem('lang') || 'es';
    let currentTheme = localStorage.getItem('theme') || 'light';
    let currentTestimonial = 0;
    let activeFilter = 'all';
    let isMenuOpen = false;

    // ==========================================
    // Load Translations
    // ==========================================
    async function loadTranslations(lang) {
        try {
            const response = await fetch(`js/i18n/${lang}.json`);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            translations = await response.json();
            return true;
        } catch (error) {
            console.error('Error loading translations:', error);
            // Fallback: try English if Spanish fails
            if (lang !== 'en') {
                try {
                    const fallbackResponse = await fetch('js/i18n/en.json');
                    translations = await fallbackResponse.json();
                    return true;
                } catch (fbError) {
                    console.error('Fallback also failed:', fbError);
                    return false;
                }
            }
            return false;
        }
    }

    // ==========================================
    // DOM Elements
    // ==========================================
    const header = document.getElementById('header');
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelectorAll('.nav__link');
    const themeToggles = document.querySelectorAll('#theme-toggle, #theme-toggle-mobile');
    const langToggles = document.querySelectorAll('#lang-toggle, #lang-toggle-mobile');
    const backToTop = document.getElementById('back-to-top');
    const portfolioGrid = document.getElementById('portfolio-grid');
    const portfolioFilters = document.querySelectorAll('.portfolio__filter');
    const testimonialsSlider = document.getElementById('testimonials-slider');
    const testimonialPrev = document.getElementById('testimonial-prev');
    const testimonialNext = document.getElementById('testimonial-next');
    const testimonialDots = document.getElementById('testimonial-dots');
    const contactForm = document.getElementById('contact-form');
    const currentYearSpan = document.getElementById('current-year');
    const faqItems = document.querySelectorAll('.faq-item');
    const formFeedback = document.getElementById('form-feedback');

    // ==========================================
    // Initialization
    // ==========================================
    async function init() {
        // Cargar traducciones primero
        const loaded = await loadTranslations(currentLang);
        if (!loaded) {
            console.warn('Could not load translations, using defaults');
        }
        
        setTheme(currentTheme);
        applyTranslations();
        updateLangButtonText();
        renderPortfolio();
        renderTestimonials();
        setupFAQ();
        updateActiveNavOnScroll();
        
        if (currentYearSpan) {
            currentYearSpan.textContent = new Date().getFullYear();
        }
    }

    // ==========================================
    // Theme Management
    // ==========================================
    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        currentTheme = theme;
        
        const iconClass = theme === 'dark' ? 'fa-sun' : 'fa-moon';
        themeToggles.forEach(btn => {
            const icon = btn.querySelector('i');
            if (icon) {
                icon.className = `fas ${iconClass}`;
            }
        });
    }

    themeToggles.forEach(btn => {
        btn.addEventListener('click', () => {
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            setTheme(newTheme);
        });
    });

    // ==========================================
    // Language Management
    // ==========================================
    function getNestedTranslation(key) {
        const keys = key.split('.');
        let result = translations;
        
        for (const k of keys) {
            if (result && typeof result === 'object' && k in result) {
                result = result[k];
            } else {
                // Intentar buscar en inglés como fallback
                if (currentLang !== 'en') {
                    // Recargar temporalmente en inglés para buscar
                    const enFallback = findInEnglishFallback(key);
                    if (enFallback) return enFallback;
                }
                return key; // Devolver la clave si no se encuentra
            }
        }
        
        return typeof result === 'string' ? result : key;
    }

    function findInEnglishFallback(key) {
        // Esta función es un fallback simple
        // En producción, podrías cargar ambos idiomas y buscar aquí
        return null;
    }

    function applyTranslations() {
        // Aplicar a todos los elementos con data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            const translation = getNestedTranslation(key);
            
            if (translation && translation !== key) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = translation;
                } else if (el.tagName === 'SELECT') {
                    const firstOption = el.querySelector('option[data-i18n]');
                    if (firstOption) {
                        firstOption.textContent = translation;
                    }
                } else {
                    el.textContent = translation;
                }
            }
        });

        // Actualizar componentes dinámicos
        updateServiceOptions();
        renderPortfolio();
        renderTestimonials();
        renderFAQ();
    }

    async function setLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('lang', lang);
        
        // Recargar traducciones
        await loadTranslations(lang);
        
        // Aplicar todas las traducciones
        applyTranslations();
        updateLangButtonText();
        
        // Actualizar opciones del formulario
        updateServiceOptions();
    }

    function updateLangButtonText() {
        const nextLang = currentLang === 'es' ? 'EN' : 'ES';
        langToggles.forEach(btn => {
            btn.textContent = nextLang;
            btn.setAttribute('aria-label', `Cambiar a ${nextLang === 'ES' ? 'español' : 'english'}`);
        });
    }

    function updateServiceOptions() {
        const serviceSelect = document.getElementById('service');
        if (!serviceSelect) return;

        const services = getNestedTranslation('contact.form');
        
        const options = [
            { value: '', text: getNestedTranslation('contact.form.select') },
            { value: 'kitchen', text: getNestedTranslation('services.kitchen.title') },
            { value: 'bathroom', text: getNestedTranslation('services.bathroom.title') },
            { value: 'living', text: getNestedTranslation('services.living.title') },
            { value: 'custom', text: getNestedTranslation('services.furniture.title') },
            { value: 'repair', text: getNestedTranslation('services.repair.title') },
            { value: 'other', text: currentLang === 'es' ? 'Otro' : 'Other' }
        ];

        serviceSelect.innerHTML = options.map(opt =>
            `<option value="${opt.value}">${opt.text}</option>`
        ).join('');
    }

    // Toggle language
    async function toggleLanguage() {
        const newLang = currentLang === 'es' ? 'en' : 'es';
        await setLanguage(newLang);
    }

    langToggles.forEach(btn => {
        btn.addEventListener('click', toggleLanguage);
    });

    // ==========================================
    // Portfolio Rendering
    // ==========================================
    function renderPortfolio(filter = 'all') {
        if (!portfolioGrid) return;

        const filteredData = filter === 'all'
            ? AppData.portfolio
            : AppData.portfolio.filter(item => item.category === filter);

        portfolioGrid.innerHTML = filteredData.map(item => `
            <div class="portfolio-card" data-category="${item.category}">
                <div class="portfolio-card__image">
                    <img src="${item.image}" alt="${item.title[currentLang] || item.title['en']}" loading="lazy">
                    <div class="portfolio-card__overlay">
                        <span><i class="fas fa-search-plus"></i></span>
                    </div>
                </div>
                <div class="portfolio-card__info">
                    <h3>${item.title[currentLang] || item.title['en']}</h3>
                    <p>${item.description[currentLang] || item.description['en']}</p>
                    <span class="portfolio-card__tag">${item.tag[currentLang] || item.tag['en']}</span>
                </div>
            </div>
        `).join('');
    }

    // Portfolio Filters
    portfolioFilters.forEach(filterBtn => {
        filterBtn.addEventListener('click', () => {
            portfolioFilters.forEach(b => b.classList.remove('active'));
            filterBtn.classList.add('active');
            activeFilter = filterBtn.dataset.filter;
            renderPortfolio(activeFilter);
        });
    });

    // ==========================================
    // Testimonials Slider
    // ==========================================
    function renderTestimonials() {
        if (!testimonialsSlider) return;

        const testimonials = AppData.testimonials;
        if (!testimonials || testimonials.length === 0) return;

        currentTestimonial = Math.min(currentTestimonial, testimonials.length - 1);

        testimonialsSlider.innerHTML = testimonials.map((t, index) => `
            <div class="testimonial-card" style="display: ${index === currentTestimonial ? 'block' : 'none'};">
                <div class="testimonial-card__stars">
                    ${'★'.repeat(t.stars)}${'☆'.repeat(5 - t.stars)}
                </div>
                <p class="testimonial-card__text">"${t.text[currentLang] || t.text['en']}"</p>
                <p class="testimonial-card__author">${t.author}</p>
                <p class="testimonial-card__location">${t.location}</p>
            </div>
        `).join('');

        // Render dots
        if (testimonialDots) {
            testimonialDots.innerHTML = testimonials.map((_, i) => `
                <span class="testimonial-dot ${i === currentTestimonial ? 'active' : ''}" data-index="${i}"></span>
            `).join('');

            document.querySelectorAll('.testimonial-dot').forEach(dot => {
                dot.addEventListener('click', () => {
                    goToTestimonial(parseInt(dot.dataset.index));
                });
            });
        }
    }

    function goToTestimonial(index) {
        const testimonials = AppData.testimonials;
        if (!testimonials || testimonials.length === 0) return;
        if (index < 0) index = testimonials.length - 1;
        if (index >= testimonials.length) index = 0;
        currentTestimonial = index;
        renderTestimonials();
    }

    if (testimonialPrev) {
        testimonialPrev.addEventListener('click', () => goToTestimonial(currentTestimonial - 1));
    }
    if (testimonialNext) {
        testimonialNext.addEventListener('click', () => goToTestimonial(currentTestimonial + 1));
    }

    // Auto-rotate with pause on hover
    let testimonialInterval = setInterval(() => {
        goToTestimonial(currentTestimonial + 1);
    }, 6000);

    if (testimonialsSlider) {
        testimonialsSlider.addEventListener('mouseenter', () => clearInterval(testimonialInterval));
        testimonialsSlider.addEventListener('mouseleave', () => {
            testimonialInterval = setInterval(() => {
                goToTestimonial(currentTestimonial + 1);
            }, 6000);
        });
    }

    // ==========================================
    // FAQ Accordion
    // ==========================================
    function setupFAQ() {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-item__question');
            if (question) {
                question.addEventListener('click', () => {
                    const isActive = item.classList.contains('active');
                    faqItems.forEach(i => i.classList.remove('active'));
                    if (!isActive) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }

    function renderFAQ() {
        faqItems.forEach((item, index) => {
            const faqData = AppData.faq[index];
            if (!faqData) return;

            const questionEl = item.querySelector('.faq-item__question span');
            const answerEl = item.querySelector('.faq-item__answer p');

            if (questionEl) {
                questionEl.textContent = faqData.question[currentLang] || faqData.question['en'];
            }
            if (answerEl) {
                answerEl.textContent = faqData.answer[currentLang] || faqData.answer['en'];
            }
        });
    }

    // ==========================================
    // Mobile Menu
    // ==========================================
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            isMenuOpen = !isMenuOpen;
            navMenu.classList.toggle('active', isMenuOpen);
            navToggle.classList.toggle('active', isMenuOpen);
            document.body.style.overflow = isMenuOpen ? 'hidden' : '';
        });
    }

    // Smooth scroll for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }

            // Close mobile menu
            if (isMenuOpen) {
                isMenuOpen = false;
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                document.body.style.overflow = '';
            }

            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // ==========================================
    // Active Nav on Scroll
    // ==========================================
    function updateActiveNavOnScroll() {
        const sections = document.querySelectorAll('section[id]');

        window.addEventListener('scroll', () => {
            let scrollY = window.scrollY + 100;

            sections.forEach(section => {
                const sectionHeight = section.offsetHeight;
                const sectionTop = section.offsetTop;
                const sectionId = section.getAttribute('id');

                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });

            // Back to top button
            if (backToTop) {
                if (window.scrollY > 500) {
                    backToTop.classList.add('visible');
                } else {
                    backToTop.classList.remove('visible');
                }
            }

            // Header shadow
            if (header) {
                header.style.boxShadow = window.scrollY > 50 ? 'var(--shadow-md)' : 'none';
            }
        });
    }

    // ==========================================
    // Back to Top
    // ==========================================
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==========================================
    // Contact Form
    // ==========================================
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            const formData = new FormData(contactForm);
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = currentLang === 'es' ? 'Enviando...' : 'Sending...';
            submitBtn.disabled = true;

            try {
                const response = await fetch('send.php', {
                    method: 'POST',
                    body: formData
                });

                if (response.ok) {
                    window.location.href = 'thanks.html';
                } else {
                    throw new Error('Server error');
                }
            } catch (error) {
                if (formFeedback) {
                    formFeedback.style.display = 'block';
                    formFeedback.className = 'form__feedback error';
                    formFeedback.textContent = currentLang === 'es'
                        ? 'Hubo un error al enviar el mensaje. Por favor, inténtelo de nuevo o llámenos directamente.'
                        : 'There was an error sending your message. Please try again or call us directly.';
                }
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    // ==========================================
    // Start the app
    // ==========================================
    await init();
});