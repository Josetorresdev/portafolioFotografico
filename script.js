/**
 * Jose Torres Photography - Portfolio
 * JavaScript functionality: language toggle, navigation, lightbox, filters
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initLanguageToggle();
    initMobileMenu();
    initSmoothScroll();
    initHeaderScroll();
    initPortfolioFilters();
    initLightbox();
});

/**
 * Language Toggle (ES/EN)
 */
function initLanguageToggle() {
    const toggles = document.querySelectorAll('#langToggle, #langToggleMobile');
    let currentLang = localStorage.getItem('lang') || 'es';

    // Apply initial language
    applyLanguage(currentLang);
    updateToggleUI(currentLang);

    toggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            currentLang = currentLang === 'es' ? 'en' : 'es';
            localStorage.setItem('lang', currentLang);
            applyLanguage(currentLang);
            updateToggleUI(currentLang);
        });
    });

    function applyLanguage(lang) {
        document.documentElement.lang = lang;

        // Update all elements with data-es and data-en attributes
        const elements = document.querySelectorAll('[data-es][data-en]');
        elements.forEach(el => {
            const text = el.getAttribute(`data-${lang}`);
            if (text) {
                el.textContent = text;
            }
        });
    }

    function updateToggleUI(lang) {
        toggles.forEach(toggle => {
            const current = toggle.querySelector('.lang-toggle__current');
            const other = toggle.querySelector('.lang-toggle__other');
            if (current && other) {
                current.textContent = lang.toUpperCase();
                other.textContent = lang === 'es' ? 'EN' : 'ES';
            }
        });
    }
}

/**
 * Mobile Menu
 */
function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    const mobileLinks = mobileNav.querySelectorAll('a');

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        mobileNav.classList.toggle('active');
        document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking a link
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('active');
            mobileNav.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/**
 * Smooth Scroll for anchor links
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    const headerHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height'));

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Header scroll effect
 */
function initHeaderScroll() {
    const header = document.getElementById('header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }

        lastScroll = currentScroll;
    });
}

/**
 * Portfolio Filters + Ver más
 */
function initPortfolioFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio__item');
    const moreBtn = document.getElementById('portfolioMoreBtn');
    const moreWrapper = document.getElementById('portfolioMore');

    let isExpanded = false;
    let currentFilter = 'all';

    // Language integration for ver más button
    function updateMoreBtnText() {
        const lang = document.documentElement.lang || 'es';
        if (!moreBtn) return;
        if (isExpanded) {
            moreBtn.textContent = moreBtn.getAttribute(`data-${lang}-less`);
        } else {
            moreBtn.textContent = moreBtn.getAttribute(`data-${lang}-more`);
        }
    }

    function applyFilter(filter, expanded) {
        let hasExtra = false;

        portfolioItems.forEach(item => {
            const category = item.dataset.category;
            const isFeatured = item.hasAttribute('data-featured');
            const matchesFilter = filter === 'all' || category === filter;

            if (!matchesFilter) {
                // Doesn't match current category filter → always hide
                item.classList.add('hidden');
            } else if (filter === 'all' && !isFeatured && !expanded) {
                // All view, collapsed, not featured → hide
                item.classList.add('hidden');
                hasExtra = true;
            } else {
                // Show
                item.classList.remove('hidden');
                if (filter === 'all' && !isFeatured) hasExtra = true;
            }
        });

        // Show/hide ver más button only in "all" view when there are extra items
        if (moreWrapper) {
            moreWrapper.style.display = (filter === 'all' && hasExtra) ? 'flex' : 'none';
        }

        updateMoreBtnText();
    }

    // Initial state
    applyFilter('all', false);

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentFilter = btn.dataset.filter;
            isExpanded = false;

            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            applyFilter(currentFilter, isExpanded);
        });
    });

    if (moreBtn) {
        moreBtn.addEventListener('click', () => {
            isExpanded = !isExpanded;
            applyFilter(currentFilter, isExpanded);
        });
    }

    // React to language changes (re-render button text)
    document.addEventListener('langChanged', updateMoreBtnText);
}


/**
 * Lightbox for portfolio images
 */
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = lightbox.querySelector('.lightbox__image');
    const closeBtn = lightbox.querySelector('.lightbox__close');
    const prevBtn = lightbox.querySelector('.lightbox__prev');
    const nextBtn = lightbox.querySelector('.lightbox__next');
    const portfolioItems = document.querySelectorAll('.portfolio__item');

    let currentIndex = 0;
    let visibleImages = [];

    function updateVisibleImages() {
        visibleImages = Array.from(portfolioItems)
            .filter(item => !item.classList.contains('hidden'))
            .map(item => item.querySelector('img'));
    }

    function openLightbox(index) {
        updateVisibleImages();
        currentIndex = index;
        lightboxImg.src = visibleImages[currentIndex].src;
        lightboxImg.alt = visibleImages[currentIndex].alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function navigate(direction) {
        currentIndex = (currentIndex + direction + visibleImages.length) % visibleImages.length;
        lightboxImg.src = visibleImages[currentIndex].src;
        lightboxImg.alt = visibleImages[currentIndex].alt;
    }

    // Event listeners
    portfolioItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            updateVisibleImages();
            const img = item.querySelector('img');
            const actualIndex = visibleImages.indexOf(img);
            openLightbox(actualIndex);
        });
    });

    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', () => navigate(-1));
    nextBtn.addEventListener('click', () => navigate(1));

    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        switch (e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                navigate(-1);
                break;
            case 'ArrowRight':
                navigate(1);
                break;
        }
    });
}
