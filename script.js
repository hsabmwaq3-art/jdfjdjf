// ===== SUPER SPEED DELIVERY WEBSITE JAVASCRIPT =====

// ===== MOBILE NAVIGATION =====
class MobileNavigation {
    constructor() {
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        
        this.init();
    }
    
    init() {
        if (this.hamburger && this.navMenu) {
            this.hamburger.addEventListener('click', () => this.toggleMenu());
            
            // Close menu when clicking on nav links
            this.navLinks.forEach(link => {
                link.addEventListener('click', () => this.closeMenu());
            });
            
            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!this.hamburger.contains(e.target) && !this.navMenu.contains(e.target)) {
                    this.closeMenu();
                }
            });
        }
    }
    
    toggleMenu() {
        this.hamburger.classList.toggle('active');
        this.navMenu.classList.toggle('active');
        
        // Prevent scroll when menu is open
        if (this.navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }
    
    closeMenu() {
        this.hamburger.classList.remove('active');
        this.navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ===== SMOOTH SCROLLING & ACTIVE NAV =====
class SmoothScrolling {
    constructor() {
        this.navLinks = document.querySelectorAll('a[href^="#"]');
        this.sections = document.querySelectorAll('section[id]');
        
        this.init();
    }
    
    init() {
        // Smooth scrolling for anchor links
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Update active nav on scroll
        window.addEventListener('scroll', () => this.updateActiveNav());
    }
    
    updateActiveNav() {
        const scrollPosition = window.scrollY + 100;
        
        this.sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Remove active class from all nav links
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                
                // Add active class to current section nav link
                const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }
}

// ===== CONTACT FORM HANDLER =====
class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.deliveryRates = {
            'dubai-dubai': { express: 25, sameDay: 15, nextDay: 10 },
            'dubai-abudhabi': { express: 45, sameDay: 30, nextDay: 20 },
            'dubai-sharjah': { express: 35, sameDay: 25, nextDay: 15 },
            'dubai-ajman': { express: 40, sameDay: 28, nextDay: 18 },
            'dubai-fujairah': { express: 60, sameDay: 45, nextDay: 30 },
            'dubai-rak': { express: 65, sameDay: 50, nextDay: 35 },
            'dubai-uaq': { express: 55, sameDay: 40, nextDay: 28 },
            
            'abudhabi-dubai': { express: 45, sameDay: 30, nextDay: 20 },
            'abudhabi-abudhabi': { express: 25, sameDay: 15, nextDay: 10 },
            'abudhabi-sharjah': { express: 50, sameDay: 35, nextDay: 25 },
            'abudhabi-ajman': { express: 55, sameDay: 40, nextDay: 30 },
            'abudhabi-fujairah': { express: 70, sameDay: 55, nextDay: 40 },
            'abudhabi-rak': { express: 75, sameDay: 60, nextDay: 45 },
            'abudhabi-uaq': { express: 65, sameDay: 50, nextDay: 38 },
            
            'sharjah-dubai': { express: 35, sameDay: 25, nextDay: 15 },
            'sharjah-abudhabi': { express: 50, sameDay: 35, nextDay: 25 },
            'sharjah-sharjah': { express: 20, sameDay: 12, nextDay: 8 },
            'sharjah-ajman': { express: 25, sameDay: 18, nextDay: 12 },
            'sharjah-fujairah': { express: 45, sameDay: 35, nextDay: 25 },
            'sharjah-rak': { express: 50, sameDay: 40, nextDay: 30 },
            'sharjah-uaq': { express: 40, sameDay: 30, nextDay: 22 }
        };
        
        this.init();
    }
    
    init() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
            
            // Real-time validation
            const inputs = this.form.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                input.addEventListener('blur', () => this.validateField(input));
                input.addEventListener('input', () => this.clearErrors(input));
            });
            
            // Calculate estimate when route changes
            const fromSelect = document.getElementById('from');
            const toSelect = document.getElementById('to');
            const serviceSelect = document.getElementById('service');
            
            if (fromSelect && toSelect && serviceSelect) {
                [fromSelect, toSelect, serviceSelect].forEach(select => {
                    select.addEventListener('change', () => this.calculateEstimate());
                });
            }
        }
    }
    
    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';
        
        // Remove existing error
        this.clearErrors(field);
        
        // Validation rules
        switch (field.type) {
            case 'text':
                if (field.name === 'name') {
                    if (value.length < 2) {
                        isValid = false;
                        errorMessage = 'Name must be at least 2 characters long';
                    }
                }
                break;
                
            case 'tel':
                const phoneRegex = /^(\+971|971|0)?[1-9][0-9]{7,8}$/;
                if (!phoneRegex.test(value.replace(/\s+/g, ''))) {
                    isValid = false;
                    errorMessage = 'Please enter a valid UAE phone number';
                }
                break;
                
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    isValid = false;
                    errorMessage = 'Please enter a valid email address';
                }
                break;
        }
        
        // Required field validation
        if (field.required && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        }
        
        // Display error if invalid
        if (!isValid) {
            this.showError(field, errorMessage);
        }
        
        return isValid;
    }
    
    showError(field, message) {
        field.classList.add('error');
        
        // Create error message element
        const errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        errorElement.style.cssText = `
            color: #dc2626;
            font-size: 0.875rem;
            margin-top: 0.25rem;
            display: block;
        `;
        
        // Insert error message after the field
        field.parentNode.appendChild(errorElement);
    }
    
    clearErrors(field) {
        field.classList.remove('error');
        const errorMessage = field.parentNode.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    }
    
    calculateEstimate() {
        const fromLocation = document.getElementById('from')?.value;
        const toLocation = document.getElementById('to')?.value;
        const service = document.getElementById('service')?.value;
        
        if (fromLocation && toLocation && service) {
            const routeKey = `${fromLocation}-${toLocation}`;
            const rates = this.deliveryRates[routeKey];
            
            if (rates && rates[service.replace('-', '')]) {
                const price = rates[service.replace('-', '')];
                this.showEstimate(price, service);
            }
        } else {
            this.hideEstimate();
        }
    }
    
    showEstimate(price, service) {
        let estimateElement = document.querySelector('.delivery-estimate');
        
        if (!estimateElement) {
            estimateElement = document.createElement('div');
            estimateElement.className = 'delivery-estimate';
            estimateElement.style.cssText = `
                background: linear-gradient(135deg, #c41e3a 0%, #e53e3e 100%);
                color: white;
                padding: 1rem;
                border-radius: 0.75rem;
                margin-top: 1rem;
                text-align: center;
                animation: fadeInUp 0.3s ease-out;
            `;
            
            const form = document.getElementById('contactForm');
            form.appendChild(estimateElement);
        }
        
        const serviceNames = {
            'express': 'Express Delivery (2 hours)',
            'same-day': 'Same Day Delivery (4-6 hours)',
            'next-day': 'Next Day Delivery'
        };
        
        estimateElement.innerHTML = `
            <h4 style="margin: 0 0 0.5rem 0; font-size: 1.125rem;">Estimated Cost</h4>
            <div style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem;">AED ${price}</div>
            <div style="font-size: 0.875rem; opacity: 0.9;">${serviceNames[service] || service}</div>
        `;
    }
    
    hideEstimate() {
        const estimateElement = document.querySelector('.delivery-estimate');
        if (estimateElement) {
            estimateElement.remove();
        }
    }
    
    async handleSubmit(e) {
        e.preventDefault();
        
        // Validate all fields
        const fields = this.form.querySelectorAll('input[required], select[required], textarea[required]');
        let isFormValid = true;
        
        fields.forEach(field => {
            if (!this.validateField(field)) {
                isFormValid = false;
            }
        });
        
        if (!isFormValid) {
            this.showNotification('Please fix the errors before submitting', 'error');
            return;
        }
        
        // Get form data
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData.entries());
        
        // Add timestamp
        data.timestamp = new Date().toISOString();
        data.userAgent = navigator.userAgent;
        
        // Show loading state
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');
        
        try {
            // Simulate form submission (replace with actual endpoint)
            await this.simulateFormSubmission(data);
            
            // Success
            this.showNotification('Thank you! We\'ll contact you within 15 minutes with your quote.', 'success');
            this.form.reset();
            this.hideEstimate();
            
            // Trigger phone call suggestion
            setTimeout(() => {
                if (confirm('Would you like to call us now for immediate assistance?')) {
                    window.location.href = 'tel:+971523062079';
                }
            }, 2000);
            
        } catch (error) {
            console.error('Form submission error:', error);
            this.showNotification('Sorry, there was an error. Please call us directly at 052-306-2079', 'error');
        } finally {
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
        }
    }
    
    async simulateFormSubmission(data) {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Log form data (in production, send to server)
        console.log('Form submission data:', data);
        
        // Store in localStorage for demo purposes
        const submissions = JSON.parse(localStorage.getItem('superspeed_submissions') || '[]');
        submissions.push(data);
        localStorage.setItem('superspeed_submissions', JSON.stringify(submissions.slice(-10))); // Keep last 10
        
        return { success: true };
    }
    
    showNotification(message, type = 'info') {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            max-width: 400px;
            animation: slideInRight 0.3s ease-out;
            font-weight: 500;
        `;
        
        // Set colors based on type
        const colors = {
            success: { bg: '#10b981', text: '#ffffff' },
            error: { bg: '#ef4444', text: '#ffffff' },
            info: { bg: '#3b82f6', text: '#ffffff' }
        };
        
        notification.style.backgroundColor = colors[type].bg;
        notification.style.color = colors[type].text;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }
}

// ===== SCROLL ANIMATIONS =====
class ScrollAnimations {
    constructor() {
        this.animatedElements = document.querySelectorAll('.animate-on-scroll');
        this.observer = null;
        
        this.init();
    }
    
    init() {
        // Add animation classes to elements that should animate on scroll
        const elementsToAnimate = [
            '.service-card',
            '.emirate-card',
            '.feature',
            '.contact-item'
        ];
        
        elementsToAnimate.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => el.classList.add('animate-on-scroll'));
        });
        
        // Set up Intersection Observer
        if ('IntersectionObserver' in window) {
            this.observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animated');
                        this.observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });
            
            // Observe all animated elements
            document.querySelectorAll('.animate-on-scroll').forEach(el => {
                this.observer.observe(el);
            });
        } else {
            // Fallback for browsers without Intersection Observer
            document.querySelectorAll('.animate-on-scroll').forEach(el => {
                el.classList.add('animated');
            });
        }
    }
}

// ===== HEADER SCROLL EFFECT =====
class HeaderScrollEffect {
    constructor() {
        this.header = document.querySelector('.header');
        this.lastScrollTop = 0;
        
        this.init();
    }
    
    init() {
        if (this.header) {
            window.addEventListener('scroll', () => this.handleScroll());
        }
    }
    
    handleScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add/remove scrolled class based on scroll position
        if (scrollTop > 50) {
            this.header.classList.add('scrolled');
        } else {
            this.header.classList.remove('scrolled');
        }
        
        this.lastScrollTop = scrollTop;
    }
}

// ===== PERFORMANCE OPTIMIZATIONS =====
class PerformanceOptimizer {
    constructor() {
        this.init();
    }
    
    init() {
        // Lazy load images
        this.lazyLoadImages();
        
        // Preload critical resources
        this.preloadCriticalResources();
        
        // Optimize scroll events
        this.optimizeScrollEvents();
    }
    
    lazyLoadImages() {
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
    }
    
    preloadCriticalResources() {
        // Preload hero background image
        const heroImg = new Image();
        heroImg.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>';
    }
    
    optimizeScrollEvents() {
        let ticking = false;
        
        const optimizedScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    // Scroll event handlers will run here
                    ticking = false;
                });
                ticking = true;
            }
        };
        
        window.addEventListener('scroll', optimizedScroll, { passive: true });
    }
}

// ===== LANGUAGE SUPPORT =====
class LanguageSupport {
    constructor() {
        this.currentLanguage = localStorage.getItem('preferred-language') || 'en';
        this.init();
    }
    
    init() {
        // Set initial language state
        this.setLanguage(this.currentLanguage);
        
        // Add language toggle functionality
        window.toggleLanguage = () => this.toggleLanguage();
        
        // Update delivery calculator with Arabic numerals
        this.updateArabicNumerals();
        
        // Add language detection from browser
        this.detectBrowserLanguage();
    }
    
    toggleLanguage() {
        const newLanguage = this.currentLanguage === 'en' ? 'ar' : 'en';
        this.setLanguage(newLanguage);
    }
    
    setLanguage(language) {
        this.currentLanguage = language;
        localStorage.setItem('preferred-language', language);
        
        const html = document.documentElement;
        const body = document.body;
        
        if (language === 'ar') {
            html.setAttribute('lang', 'ar');
            html.setAttribute('dir', 'rtl');
            body.classList.add('rtl');
            this.showArabicContent();
        } else {
            html.setAttribute('lang', 'en');
            html.setAttribute('dir', 'ltr');
            body.classList.remove('rtl');
            this.showEnglishContent();
        }
        
        // Update language toggle button
        const langToggle = document.querySelector('.lang-toggle');
        if (langToggle) {
            langToggle.innerHTML = language === 'en' 
                ? '<i class="fas fa-globe"></i> العربية'
                : '<i class="fas fa-globe"></i> English';
        }
        
        // Update meta tags
        this.updateMetaTags(language);
        
        // Update form placeholders
        this.updateFormPlaceholders(language);
        
        // Trigger animation
        body.classList.add('lang-switching');
        setTimeout(() => body.classList.remove('lang-switching'), 500);
    }
    
    showArabicContent() {
        // Show Arabic, hide English
        document.querySelectorAll('[class*="-en"]').forEach(el => {
            el.style.display = 'none';
        });
        document.querySelectorAll('[class*="-ar"]').forEach(el => {
            el.style.display = 'block';
        });
    }
    
    showEnglishContent() {
        // Show English, hide Arabic
        document.querySelectorAll('[class*="-ar"]').forEach(el => {
            el.style.display = 'none';
        });
        document.querySelectorAll('[class*="-en"]').forEach(el => {
            el.style.display = 'block';
        });
    }
    
    updateMetaTags(language) {
        const title = document.querySelector('title');
        const description = document.querySelector('meta[name="description"]');
        
        if (language === 'ar') {
            if (title) {
                title.textContent = 'سوبر سبيد - خدمات التوصيل السريع في الإمارات العربية المتحدة';
            }
            if (description) {
                description.setAttribute('content', 'سوبر سبيد يقدم خدمات توصيل سريعة البرق في جميع أنحاء الإمارات العربية المتحدة. توصيل في نفس اليوم مضمون إلى دبي وأبوظبي والشارقة وجميع الإمارات. اتصل ٠٥٢٣٠٦٢٠٧٩ للحصول على عروض أسعار فورية.');
            }
        } else {
            if (title) {
                title.textContent = 'Super Speed سوبر سبيد - Fast Delivery Services in UAE | خدمات التوصيل السريع في الإمارات';
            }
            if (description) {
                description.setAttribute('content', 'Super Speed سوبر سبيد offers lightning-fast delivery services across UAE. Same-day delivery in Dubai, Abu Dhabi, Sharjah & all Emirates. Call ٠٥٢٣٠٦٢٠٧٩ for instant quotes. خدمات توصيل سريعة في جميع أنحاء الإمارات العربية المتحدة');
            }
        }
    }
    
    updateFormPlaceholders(language) {
        const placeholders = {
            en: {
                name: 'Your Name',
                phone: 'Phone Number',
                email: 'Email Address',
                from: 'Pick-up Location',
                to: 'Delivery Location',
                service: 'Select Service',
                message: 'Package details (size, weight, special instructions)'
            },
            ar: {
                name: 'اسمك الكريم',
                phone: 'رقم الهاتف',
                email: 'البريد الإلكتروني',
                from: 'موقع الاستلام',
                to: 'موقع التسليم',
                service: 'اختر الخدمة',
                message: 'تفاصيل الطرد (الحجم، الوزن، تعليمات خاصة)'
            }
        };
        
        Object.keys(placeholders[language]).forEach(key => {
            const element = document.getElementById(key) || document.querySelector(`[name="${key}"]`);
            if (element) {
                element.placeholder = placeholders[language][key];
                if (language === 'ar') {
                    element.style.direction = 'rtl';
                    element.style.textAlign = 'right';
                } else {
                    element.style.direction = 'ltr';
                    element.style.textAlign = 'left';
                }
            }
        });
    }
    
    updateArabicNumerals() {
        // Convert English numerals to Arabic numerals
        const arabicNumerals = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
        
        const convertToArabicNumerals = (text) => {
            return text.replace(/\d/g, (digit) => arabicNumerals[parseInt(digit)]);
        };
        
        // Update phone numbers
        document.querySelectorAll('.arabic-phone').forEach(el => {
            const originalText = el.textContent;
            if (!originalText.includes('٠')) { // Only convert if not already converted
                el.textContent = convertToArabicNumerals(originalText);
            }
        });
        
        // Update stats and other numeric content
        document.querySelectorAll('.stat h3').forEach(el => {
            if (!el.textContent.includes('٠')) {
                el.textContent = convertToArabicNumerals(el.textContent);
            }
        });
    }
    
    detectBrowserLanguage() {
        const browserLang = navigator.language || navigator.userLanguage;
        if (browserLang.startsWith('ar') && !localStorage.getItem('preferred-language')) {
            this.setLanguage('ar');
        }
    }
    
    // Method to get text in current language
    getText(englishText, arabicText) {
        return this.currentLanguage === 'ar' ? arabicText : englishText;
    }
}

// ===== ACCESSIBILITY ENHANCEMENTS =====
class AccessibilityEnhancements {
    constructor() {
        this.init();
    }
    
    init() {
        // Skip to main content link
        this.addSkipLink();
        
        // Keyboard navigation
        this.enhanceKeyboardNavigation();
        
        // ARIA labels
        this.addAriaLabels();
        
        // Focus management
        this.manageFocus();
    }
    
    addSkipLink() {
        const skipLink = document.createElement('a');
        skipLink.href = '#main';
        skipLink.textContent = 'Skip to main content';
        skipLink.className = 'skip-link';
        skipLink.style.cssText = `
            position: absolute;
            top: -40px;
            left: 6px;
            background: #000;
            color: #fff;
            padding: 8px;
            text-decoration: none;
            z-index: 10001;
            border-radius: 4px;
        `;
        
        skipLink.addEventListener('focus', () => {
            skipLink.style.top = '6px';
        });
        
        skipLink.addEventListener('blur', () => {
            skipLink.style.top = '-40px';
        });
        
        document.body.insertBefore(skipLink, document.body.firstChild);
    }
    
    enhanceKeyboardNavigation() {
        // Make cards keyboard focusable
        document.querySelectorAll('.service-card, .emirate-card').forEach(card => {
            card.setAttribute('tabindex', '0');
            card.setAttribute('role', 'article');
        });
        
        // Handle Enter key on focusable elements
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && e.target.matches('.service-card, .emirate-card')) {
                e.target.click();
            }
        });
    }
    
    addAriaLabels() {
        // Add ARIA labels to form elements
        const phoneInput = document.getElementById('phone');
        if (phoneInput) {
            phoneInput.setAttribute('aria-describedby', 'phone-help');
            
            const phoneHelp = document.createElement('div');
            phoneHelp.id = 'phone-help';
            phoneHelp.className = 'sr-only';
            phoneHelp.textContent = 'Enter your UAE phone number starting with 05 or +971';
            phoneInput.parentNode.appendChild(phoneHelp);
        }
        
        // Add ARIA labels to social links
        document.querySelectorAll('.social-links a').forEach(link => {
            const icon = link.querySelector('i');
            if (icon) {
                const platform = icon.className.split('-').pop();
                link.setAttribute('aria-label', `Follow us on ${platform}`);
            }
        });
    }
    
    manageFocus() {
        // Trap focus in mobile menu when open
        const mobileMenu = document.querySelector('.nav-menu');
        const hamburger = document.querySelector('.hamburger');
        
        if (mobileMenu && hamburger) {
            hamburger.addEventListener('click', () => {
                if (mobileMenu.classList.contains('active')) {
                    // Focus first menu item when menu opens
                    setTimeout(() => {
                        const firstLink = mobileMenu.querySelector('a');
                        if (firstLink) firstLink.focus();
                    }, 100);
                }
            });
        }
    }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    new MobileNavigation();
    new SmoothScrolling();
    new ContactForm();
    new ScrollAnimations();
    new HeaderScrollEffect();
    new PerformanceOptimizer();
    new AccessibilityEnhancements();
    
    // Add some CSS animations via JavaScript
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        .header.scrolled {
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(15px);
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }
        
        .form-group input.error,
        .form-group select.error,
        .form-group textarea.error {
            border-color: #dc2626;
            box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
        }
        
        .sr-only {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
        }
    `;
    document.head.appendChild(style);
    
    // Console message for developers
        // Initialize language support
    new LanguageSupport();

console.log(`
    🚀 Super Speed Delivery Website Loaded Successfully! سوبر سبيد
    
    📱 Features:
    ✅ Mobile-responsive design
    ✅ UAE delivery calculator
    ✅ Contact form validation
    ✅ Smooth scrolling navigation
    ✅ Accessibility enhancements
    ✅ SEO optimized
    ✅ Bilingual support (English/Arabic)
    
    📞 Contact: ٠٥٢٣٠٦٢٠٧٩ (052-306-2079)
    🌐 Coverage: All UAE Emirates - جميع إمارات دولة الإمارات
    ⚡ Speed: Same-day delivery available - توصيل في نفس اليوم
    `);
});

// ===== SERVICE WORKER REGISTRATION (Progressive Web App) =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}