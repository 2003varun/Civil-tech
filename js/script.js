/**
 * Civil Tech Consultants and Engineers — Homepage Interactions
 * Pure Vanilla JavaScript (ES6+), modular and accessibility-first.
 */
(function () {
    'use strict';

    document.documentElement.classList.add('js-enabled');

    const MOBILE_BREAKPOINT = 820;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const PARTIAL_CONFIG = {
        header: {
            placeholderId: 'site-header-placeholder',
            existingSelector: '#site-header',
            url: 'partials/header.html'
        },
        footer: {
            placeholderId: 'site-footer-placeholder',
            existingSelector: '#footer-contact',
            url: 'partials/footer.html'
        }
    };

    const HEADER_FALLBACK_HTML = `
        <header class="site-header" id="site-header">
            <div class="container header-inner">
                <a href="index.html" class="brand-link" aria-label="Civil Tech Consultants and Engineers — Home">
                    <img src="images/logo/logo-with-gap.png" alt="Civil Tech Consultants and Engineers" class="brand-logo" width="1000" height="401">
                </a>
                <div class="header-right">
                    <div class="header-utility-inline">
                        <div class="utility-badges">
                            <span><strong>NABL Accredited Testing Laboratory as per ISO/IEC 17025 | ISO 9001:2015 Certified Company</strong></span>
                        </div>
                    </div>
                    <div class="header-nav-row">
                        <nav class="primary-nav" id="primary-nav" aria-label="Primary Navigation">
                            <ul class="nav-list">
                                <li><a href="index.html" class="nav-link" data-nav-page="index.html">Home</a></li>
                                <li><a href="about.html" class="nav-link" data-nav-page="about.html">About Us</a></li>
                                <li><a href="services.html" class="nav-link" data-nav-page="services.html">Services</a></li>
                                <li><a href="laboratory.html" class="nav-link" data-nav-page="laboratory.html">Laboratory</a></li>
                                <li><a href="gallery.html" class="nav-link" data-nav-page="gallery.html">Gallery</a></li>
                                <li><a href="contact.html#footer-location" class="nav-link" data-nav-page="contact.html">Location</a></li>
                            </ul>
                            <div class="nav-mobile-cta">
                                <a href="contact.html" class="btn btn-primary btn-block" data-close-nav>Get in Touch</a>
                            </div>
                        </nav>
                        <div class="header-actions">
                            <a href="contact.html" class="btn btn-primary header-cta">Get in Touch</a>
                            <button
                                type="button"
                                class="nav-toggle"
                                id="nav-toggle"
                                aria-label="Open navigation menu"
                                aria-expanded="false"
                                aria-controls="primary-nav"
                            >
                                <span class="nav-toggle-bar"></span>
                                <span class="nav-toggle-bar"></span>
                                <span class="nav-toggle-bar"></span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    `.trim();

    const FOOTER_FALLBACK_HTML = `
        <footer class="site-footer" id="footer-contact">
            <div class="container footer-grid">
                <div class="footer-brand-col">
                    <div class="footer-logo-box">
                        <img
                            src="images/logo/alignedlogo.png"
                            alt="Civil Tech Consultants and Engineers"
                            class="footer-logo"
                            width="900"
                            height="301"
                        >
                    </div>
                    <p class="footer-company-name">Civil-Tech Consultants &amp; Engineers Pvt. Ltd.</p>

                    <hr class="footer-divider" aria-hidden="true">

                    <div class="footer-contact-details">
                        <div class="contact-row">
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                            </svg>
                            <span><a href="tel:+918023223227">080-23223227</a></span>
                        </div>
                        <div class="contact-row">
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                                <rect x="6" y="2" width="12" height="20" rx="2"/>
                                <path d="M12 18h.01"/>
                            </svg>
                            <span><a href="tel:+919342839190">+91 9342839190</a> / <a href="tel:+91960814488">+91 960814488</a></span>
                        </div>
                        <div class="contact-row">
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <rect x="2" y="4" width="20" height="16" rx="2"/>
                                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                            </svg>
                            <span><a href="mailto:info@civiltechconsultants.com">info@civiltechconsultants.com</a></span>
                        </div>
                        <div class="contact-row">
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <rect x="2" y="4" width="20" height="16" rx="2"/>
                                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                            </svg>
                            <span><a href="mailto:vishwanath.ia@civiltechconsultants.com">vishwanath.ia@civiltechconsultants.com</a></span>
                        </div>
                    </div>
                </div>

                <div class="footer-col footer-addresses-col" id="footer-location">
                    <address class="footer-address-cards">
                        <a
                            class="footer-address-card"
                            href="https://www.google.com/maps/place/Civil-Tech+Consultants+%26+Engineers/@12.9804348,77.5106129,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae3d91bae7d441:0xc2543ee944e60295!8m2!3d12.9804296!4d77.5131878!16s%2Fg%2F11bwl3r9nk?entry=ttu&amp;g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Get Google Maps directions to Civil-Tech Office in Nagarbhavi, Bangalore (opens in a new tab)"
                        >
                            <div class="footer-address-card-header">
                                <span class="footer-card-icon" aria-hidden="true">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                                        <circle cx="12" cy="10" r="3"/>
                                    </svg>
                                </span>
                                <h3 class="footer-card-title">Office</h3>
                            </div>
                            <p class="footer-card-text">
                                #41/A, 3rd Floor, Patela Arcade, 1st Main Road, 2nd Stage, Next to BBMP Office, BDA Layout, Nagarbhavi, Bangalore &ndash; 560 072, Karnataka, India
                            </p>
                        </a>

                        <a
                            class="footer-address-card"
                            href="https://www.google.com/maps/place/12%C2%B059'40.5%22N+77%C2%B032'03.2%22E/@12.994566,77.5342575,939a,50.5y,251.15h,91.72t/data=!3m7!1e1!3m5!1sABBF9_1eF8CGl3QH_F2-LA!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-1.7153190309277875%26panoid%3DABBF9_1eF8CGl3QH_F2-LA%26yaw%3D251.15273066185358!7i13312!8i6656!4m4!3m3!8m2!3d12.9945773!4d77.5342083?hl=en&amp;entry=ttu&amp;g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Get Google Maps directions to Civil-Tech Laboratory in Basaveshwaranagar, Bengaluru (opens in a new tab)"
                        >
                            <div class="footer-address-card-header">
                                <span class="footer-card-icon" aria-hidden="true">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
                                        <path d="M9 3h6"/>
                                        <path d="M10 3v6l-5 8.5A2 2 0 0 0 6.7 20.5h10.6a2 2 0 0 0 1.7-3L14 9V3"/>
                                    </svg>
                                </span>
                                <h3 class="footer-card-title">Laboratory</h3>
                            </div>
                            <p class="footer-card-text">
                                #23/14, 7th Cross, 3rd Stage, 4th Block, Shakthinganapathi Nagara, Basaveshwaranagar, Bengaluru &ndash; 560 079, Karnataka, India
                            </p>
                        </a>
                    </address>
                </div>
            </div>

            <div class="footer-bottom">
                <div class="container footer-bottom-inner">
                    <p>&copy; <span id="current-year">2026</span> Civil-Tech Consultants &amp; Engineers Pvt. Ltd. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    `.trim();

    let sharedPartialsLoaded = false;

    const elements = {
        header: document.getElementById('site-header'),
        main: document.getElementById('main-content'),
        footer: document.getElementById('footer-contact'),
        navToggle: document.getElementById('nav-toggle'),
        primaryNav: document.getElementById('primary-nav'),
        navLinks: Array.from(document.querySelectorAll('.nav-link')),
        closeNavTargets: Array.from(document.querySelectorAll('[data-close-nav]')),
        backToTop: document.getElementById('back-to-top'),
        revealItems: Array.from(document.querySelectorAll('.reveal')),
        openInquiryBtn: document.getElementById('open-inquiry-btn'),
        inquiryTriggers: Array.from(document.querySelectorAll('#open-inquiry-btn, [data-open-inquiry]')),
        inquiryModal: document.getElementById('inquiry-modal'),
        modalDialog: document.querySelector('#inquiry-modal .modal-dialog'),
        closeModalBtn: document.getElementById('modal-close-btn'),
        inquiryForm: document.getElementById('inquiry-form'),
        formStatus: document.getElementById('form-status'),
        yearEl: document.getElementById('current-year')
    };

    function refreshDynamicElements() {
        elements.header = document.getElementById('site-header');
        elements.footer = document.getElementById('footer-contact');
        elements.navToggle = document.getElementById('nav-toggle');
        elements.primaryNav = document.getElementById('primary-nav');
        elements.navLinks = Array.from(document.querySelectorAll('.nav-link'));
        elements.closeNavTargets = Array.from(document.querySelectorAll('[data-close-nav]'));
        elements.yearEl = document.getElementById('current-year');
    }

    async function mountPartial(config, fallbackHtml) {
        const placeholder = document.getElementById(config.placeholderId);
        const existingNode = document.querySelector(config.existingSelector);

        if (existingNode) {
            if (placeholder) {
                placeholder.remove();
            }
            return;
        }

        if (!placeholder) return;

        let markup = '';
        try {
            const response = await fetch(config.url, { cache: 'no-store' });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status} loading ${config.url}`);
            }
            markup = (await response.text()).trim();
        } catch (err) {
            console.warn(`Shared partial load failed (${config.url}):`, err);
            markup = fallbackHtml;
        }

        if (!markup) {
            markup = fallbackHtml;
        }

        // Replace placeholder node directly so sticky <header> sits directly under <body>.
        if (!document.querySelector(config.existingSelector) && placeholder.isConnected) {
            placeholder.outerHTML = markup;
        }
    }

    function getCurrentPageFilename() {
        const cleanPath = (window.location.pathname || '').split('?')[0].split('#')[0];
        const lastSegment = cleanPath.substring(cleanPath.lastIndexOf('/') + 1).toLowerCase();
        if (!lastSegment || lastSegment === 'index' || lastSegment === 'index.html') {
            return 'index.html';
        }
        return lastSegment.endsWith('.html') ? lastSegment : `${lastSegment}.html`;
    }

    function initActiveNavigation() {
        const currentPage = getCurrentPageFilename();
        elements.navLinks.forEach((link) => {
            const targetPage = (link.getAttribute('data-nav-page') || link.getAttribute('href') || '')
                .split('?')[0]
                .split('#')[0]
                .toLowerCase();
            const isMatch = targetPage === currentPage;
            link.classList.toggle('is-active', isMatch);
            if (isMatch) {
                link.setAttribute('aria-current', 'page');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    const state = {
        mobileNavOpen: false,
        modalOpen: false
    };

    /* ----------------------------------------------------------------------
       Shared Scroll Lock & Background Inert Management
       ---------------------------------------------------------------------- */
    function syncOverlayState() {
        const shouldLockScroll = state.mobileNavOpen || state.modalOpen;
        document.body.style.overflow = shouldLockScroll ? 'hidden' : '';

        const backgroundNodes = [
            elements.header,
            elements.main,
            elements.footer,
            elements.backToTop
        ].filter(Boolean);

        backgroundNodes.forEach((node) => {
            node.inert = state.modalOpen;
            if (state.modalOpen) {
                node.setAttribute('aria-hidden', 'true');
            } else {
                node.removeAttribute('aria-hidden');
            }
        });
    }

    function syncMobileNavAccessibility() {
        if (elements.header && window.innerWidth <= MOBILE_BREAKPOINT) {
            document.documentElement.style.setProperty('--header-height', `${elements.header.offsetHeight}px`);
        } else {
            document.documentElement.style.removeProperty('--header-height');
        }

        if (!elements.primaryNav) return;

        const isMobileViewport = window.innerWidth <= MOBILE_BREAKPOINT;
        const hideOffscreenNav = isMobileViewport && !state.mobileNavOpen;

        elements.primaryNav.inert = hideOffscreenNav;
        if (hideOffscreenNav) {
            elements.primaryNav.setAttribute('aria-hidden', 'true');
        } else {
            elements.primaryNav.removeAttribute('aria-hidden');
        }
    }

    /* ----------------------------------------------------------------------
       1. Dynamic Copyright Year
       ---------------------------------------------------------------------- */
    function initCurrentYear() {
        if (elements.yearEl) {
            elements.yearEl.textContent = String(new Date().getFullYear());
        }
    }

    /* ----------------------------------------------------------------------
       2. Sticky Header State & Back-to-Top Visibility
       ---------------------------------------------------------------------- */
    function updateScrollUI() {
        const scrollY = window.scrollY || window.pageYOffset;

        if (elements.header) {
            elements.header.classList.toggle('is-scrolled', scrollY > 12);
        }

        if (elements.backToTop) {
            elements.backToTop.classList.toggle('is-visible', scrollY > 480);
        }
    }

    function initBackToTop() {
        if (!elements.backToTop) return;

        elements.backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? 'auto' : 'smooth'
            });
            if (window.location.hash) {
                history.pushState(null, '', window.location.pathname + window.location.search);
            }
        });
    }

    /* ----------------------------------------------------------------------
       3. Responsive Mobile Navigation Menu
       ---------------------------------------------------------------------- */
    function setMobileNavOpen(isOpen, options = {}) {
        const { restoreFocus = false } = options;
        if (!elements.primaryNav || !elements.navToggle) return;

        state.mobileNavOpen = Boolean(isOpen);
        syncMobileNavAccessibility();
        elements.primaryNav.classList.toggle('is-open', state.mobileNavOpen);
        elements.navToggle.setAttribute('aria-expanded', String(state.mobileNavOpen));
        elements.navToggle.setAttribute(
            'aria-label',
            state.mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'
        );

        syncOverlayState();

        if (!state.mobileNavOpen && restoreFocus) {
            elements.navToggle.focus();
        }
    }

    function initMobileNav() {
        if (!elements.navToggle || !elements.primaryNav) return;

        syncMobileNavAccessibility();
        window.addEventListener('load', syncMobileNavAccessibility);

        if (typeof ResizeObserver === 'function' && elements.header) {
            const headerObserver = new ResizeObserver(() => {
                syncMobileNavAccessibility();
            });
            headerObserver.observe(elements.header);
        }

        elements.navToggle.addEventListener('click', () => {
            setMobileNavOpen(!state.mobileNavOpen);
        });

        elements.navLinks.forEach((link) => {
            link.addEventListener('click', () => setMobileNavOpen(false));
        });

        elements.closeNavTargets.forEach((el) => {
            el.addEventListener('click', () => setMobileNavOpen(false));
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > MOBILE_BREAKPOINT && state.mobileNavOpen) {
                setMobileNavOpen(false);
            } else {
                syncMobileNavAccessibility();
            }
        });
    }

    /* ----------------------------------------------------------------------
       4. Smooth Anchor Scrolling & Active Navigation Spy
       ---------------------------------------------------------------------- */
    function scrollToSection(targetEl, useSmooth = true) {
        if (!targetEl) return;

        const headerOffset = elements.header ? elements.header.offsetHeight : 0;
        const scrollMargin = parseFloat(window.getComputedStyle(targetEl).scrollMarginTop) || 0;
        const effectiveOffset = Math.max(headerOffset + 16, scrollMargin);
        const elementTop = targetEl.getBoundingClientRect().top + window.scrollY;
        const destination = Math.max(0, elementTop - effectiveOffset);

        window.scrollTo({
            top: destination,
            behavior: useSmooth && !prefersReducedMotion ? 'smooth' : 'auto'
        });
    }

    function initSmoothScroll() {
        const anchorLinks = document.querySelectorAll('a[href*="#"]:not([data-open-inquiry])');
        const currentPage = getCurrentPageFilename();

        function isSamePageLink(resolved) {
            if (resolved.pathname === window.location.pathname) return true;
            const rawSegment = (resolved.pathname.split('/').pop() || 'index.html').toLowerCase();
            const normalizedLinkPage = rawSegment.endsWith('.html') ? rawSegment : `${rawSegment}.html`;
            return normalizedLinkPage === currentPage;
        }

        anchorLinks.forEach((link) => {
            link.addEventListener('click', (event) => {
                const rawHref = link.getAttribute('href');
                if (!rawHref || rawHref === '#') return;

                let resolved;
                try {
                    resolved = new URL(link.href, window.location.href);
                } catch {
                    return;
                }

                if (!resolved.hash || !isSamePageLink(resolved)) return;

                const targetEl = document.querySelector(resolved.hash);
                if (!targetEl) return;

                event.preventDefault();
                setMobileNavOpen(false);
                requestAnimationFrame(() => scrollToSection(targetEl, true));

                if (window.location.hash !== resolved.hash) {
                    history.pushState(null, '', resolved.hash);
                }
            });
        });

        window.addEventListener('hashchange', () => {
            const { hash } = window.location;
            if (!hash) return;
            const targetEl = document.querySelector(hash);
            if (targetEl) {
                scrollToSection(targetEl, true);
            }
        });

        if (window.location.hash) {
            const initialTarget = document.querySelector(window.location.hash);
            if (initialTarget) {
                requestAnimationFrame(() => scrollToSection(initialTarget, true));
                window.addEventListener(
                    'load',
                    () => {
                        const targetOnLoad = document.querySelector(window.location.hash);
                        if (targetOnLoad) {
                            scrollToSection(targetOnLoad, false);
                        }
                    },
                    { once: true }
                );
            }
        }
    }

    function initScrollSpy() {
        const trackedIds = elements.navLinks
            .map((link) => link.getAttribute('href'))
            .filter((href) => href && href.startsWith('#'));

        const sections = trackedIds
            .map((id) => document.querySelector(id))
            .filter(Boolean);

        if (sections.length < 2) return;

        function setActiveLink(activeId) {
            elements.navLinks.forEach((link) => {
                const isMatch = link.getAttribute('href') === `#${activeId}`;
                link.classList.toggle('is-active', isMatch);
                if (isMatch) {
                    link.setAttribute('aria-current', 'location');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        }

        function onScrollSpy() {
            const headerHeight = elements.header ? elements.header.offsetHeight : 80;
            const probeY = window.scrollY + headerHeight + 120;

            const atBottom =
                window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

            if (atBottom) {
                setActiveLink(sections[sections.length - 1].id);
                return;
            }

            let currentId = sections[0].id;
            for (const section of sections) {
                if (section.offsetTop <= probeY) {
                    currentId = section.id;
                }
            }
            setActiveLink(currentId);
        }

        window.addEventListener('scroll', onScrollSpy, { passive: true });
        onScrollSpy();
    }

    /* ----------------------------------------------------------------------
       5. Subtle Scroll-Reveal Animations
       ---------------------------------------------------------------------- */
    function revealVisibleElements() {
        const thresholdY = window.innerHeight * 0.96;
        elements.revealItems.forEach((item) => {
            if (item.classList.contains('is-visible')) return;
            const rect = item.getBoundingClientRect();
            if (rect.top <= thresholdY) {
                item.classList.add('is-visible');
            }
        });
    }

    function initScrollReveal() {
        if (!elements.revealItems.length) return;

        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            elements.revealItems.forEach((item) => item.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.08,
                rootMargin: '0px 0px -20px 0px'
            }
        );

        elements.revealItems.forEach((item) => observer.observe(item));
        revealVisibleElements();
        window.addEventListener('scroll', revealVisibleElements, { passive: true });
    }

    /* ----------------------------------------------------------------------
       6. Accessible Project Inquiry Modal (Focus Trap + Keyboard Handling)
       ---------------------------------------------------------------------- */
    let lastFocusedElement = null;

    function getModalFocusableElements() {
        if (!elements.modalDialog) return [];
        const selector = [
            'a[href]',
            'button:not([disabled])',
            'input:not([disabled]):not([type="hidden"])',
            'select:not([disabled])',
            'textarea:not([disabled])',
            '[tabindex]:not([tabindex="-1"])'
        ].join(', ');

        return Array.from(elements.modalDialog.querySelectorAll(selector)).filter(
            (el) => el.offsetParent !== null || el === document.activeElement
        );
    }

    function trapModalFocus(event) {
        if (!state.modalOpen || event.key !== 'Tab') return;

        const focusable = getModalFocusableElements();
        if (!focusable.length) {
            event.preventDefault();
            return;
        }

        const firstEl = focusable[0];
        const lastEl = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
            if (active === firstEl || !elements.modalDialog.contains(active)) {
                event.preventDefault();
                lastEl.focus();
            }
        } else if (active === lastEl || !elements.modalDialog.contains(active)) {
            event.preventDefault();
            firstEl.focus();
        }
    }

    function openModal() {
        if (!elements.inquiryModal || state.modalOpen) return;

        lastFocusedElement = document.activeElement;
        state.modalOpen = true;
        elements.inquiryModal.hidden = false;

        syncOverlayState();

        if (elements.formStatus) {
            elements.formStatus.textContent = '';
            elements.formStatus.className = 'form-status';
        }

        const focusable = getModalFocusableElements();
        const firstField = elements.inquiryModal.querySelector('input, select, textarea');
        const targetFocus = firstField || focusable[0];
        if (targetFocus) {
            targetFocus.focus();
        }
    }

    function closeModal() {
        if (!elements.inquiryModal || !state.modalOpen) return;

        state.modalOpen = false;
        elements.inquiryModal.hidden = true;
        syncOverlayState();

        const restoreTarget = lastFocusedElement;
        lastFocusedElement = null;
        if (restoreTarget && typeof restoreTarget.focus === 'function') {
            restoreTarget.focus();
        }
    }

    function initInquiryModal() {
        if (elements.inquiryForm) {
            elements.inquiryForm.addEventListener('submit', handleInquirySubmit);
        }

        if (!elements.inquiryModal || !elements.inquiryTriggers.length) return;

        elements.inquiryTriggers.forEach((trigger) => {
            trigger.addEventListener('click', (event) => {
                event.preventDefault();
                openModal();
            });
        });

        if (elements.closeModalBtn) {
            elements.closeModalBtn.addEventListener('click', closeModal);
        }

        elements.inquiryModal.addEventListener('click', (event) => {
            if (event.target === elements.inquiryModal) {
                closeModal();
            }
        });

        document.addEventListener('keydown', (event) => {
            if (state.modalOpen) {
                if (event.key === 'Escape') {
                    event.preventDefault();
                    closeModal();
                    return;
                }
                trapModalFocus(event);
                return;
            }

            if (event.key === 'Escape' && state.mobileNavOpen) {
                event.preventDefault();
                setMobileNavOpen(false, { restoreFocus: true });
            }
        });
    }

    function handleInquirySubmit(event) {
        event.preventDefault();

        const name = elements.inquiryForm.elements.name.value.trim();
        const phone = elements.inquiryForm.elements.phone.value.trim();
        const email = elements.inquiryForm.elements.email.value.trim();
        const service = elements.inquiryForm.elements.service.value;
        const message = elements.inquiryForm.elements.message.value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneCharPattern = /^[+\d\s()-]+$/;
        const phoneDigits = phone.replace(/\D/g, '');

        if (!name) {
            showFormStatus('Please enter your full name.', true);
            elements.inquiryForm.elements.name.focus();
            return;
        }

        if (!phone || !phoneCharPattern.test(phone) || phoneDigits.length < 10 || phoneDigits.length > 15) {
            showFormStatus(
                'Please enter a valid contact number (10 to 15 digits; numbers, spaces, +, -, and parentheses only).',
                true
            );
            elements.inquiryForm.elements.phone.focus();
            return;
        }

        if (!emailPattern.test(email)) {
            showFormStatus('Please enter a valid email address.', true);
            elements.inquiryForm.elements.email.focus();
            return;
        }

        if (!message) {
            showFormStatus('Please enter your project or testing requirements.', true);
            elements.inquiryForm.elements.message.focus();
            return;
        }

        const subject = encodeURIComponent(`Engineering Inquiry: ${service} — ${name}`);
        const body = encodeURIComponent(
            `Name: ${name}\nContact No: ${phone}\nEmail: ${email}\nService: ${service}\n\nRequirements:\n${message}`
        );

        showFormStatus(
            'Your email draft has been prepared. Please review and send it from your default email application (vishwanath.ia@civiltechconsultants.com).',
            false
        );

        window.location.href = `mailto:vishwanath.ia@civiltechconsultants.com?subject=${subject}&body=${body}`;
    }

    function showFormStatus(text, isError) {
        if (!elements.formStatus) return;
        elements.formStatus.textContent = text;
        elements.formStatus.className = isError ? 'form-status is-error' : 'form-status is-success';
    }

    /* ----------------------------------------------------------------------
       7. Gallery Lightbox Preview (Independent Category Groups)
       ---------------------------------------------------------------------- */
    function initGalleryLightbox() {
        const lightbox = document.getElementById('gallery-lightbox');
        const grids = Array.from(document.querySelectorAll('[data-gallery-grid]'));
        if (!lightbox || !grids.length) return;

        const imgEl = document.getElementById('lightbox-img');
        const captionEl = document.getElementById('lightbox-caption');
        const titleEl = document.getElementById('lightbox-title');
        const counterEl = document.getElementById('lightbox-counter');
        const closeBtn = document.getElementById('lightbox-close-btn');
        const prevBtn = document.getElementById('lightbox-prev-btn');
        const nextBtn = document.getElementById('lightbox-next-btn');

        let activeItems = [];
        let activeIndex = 0;
        let activeCategory = '';
        let lastTrigger = null;

        function setPageInert(isInert) {
            const targets = [
                elements.header,
                elements.main,
                elements.footer,
                elements.backToTop
            ].filter(Boolean);
            targets.forEach((node) => {
                node.inert = isInert;
                if (isInert) node.setAttribute('aria-hidden', 'true');
                else node.removeAttribute('aria-hidden');
            });
        }

        function renderSlide() {
            const current = activeItems[activeIndex];
            if (!current || !imgEl) return;
            imgEl.src = current.src;
            imgEl.alt = current.alt;
            if (captionEl) captionEl.textContent = current.caption || current.alt;
            if (titleEl) titleEl.textContent = activeCategory;
            if (counterEl) counterEl.textContent = `${activeIndex + 1} / ${activeItems.length}`;
        }

        function openLightbox(category, items, startIndex, triggerEl) {
            if (!items.length) return;
            activeCategory = category;
            activeItems = items;
            activeIndex = startIndex;
            lastTrigger = triggerEl || document.activeElement;
            const portfolioGrid = lastTrigger && typeof lastTrigger.closest === 'function'
                ? lastTrigger.closest('.gallery-portfolio-grid')
                : null;
            if (portfolioGrid) {
                portfolioGrid.classList.add('is-lightbox-paused');
            }
            renderSlide();
            lightbox.hidden = false;
            document.body.classList.add('modal-open');
            setPageInert(true);
            if (closeBtn) closeBtn.focus();
        }

        function closeLightbox() {
            if (lightbox.hidden) return;
            lightbox.hidden = true;
            document.body.classList.remove('modal-open');
            setPageInert(false);
            document.querySelectorAll('.gallery-portfolio-grid.is-lightbox-paused').forEach((grid) => {
                grid.classList.remove('is-lightbox-paused');
            });
            if (lastTrigger && typeof lastTrigger.closest === 'function' && lastTrigger.closest('.gallery-marquee-track')) {
                if (typeof lastTrigger.blur === 'function') {
                    lastTrigger.blur();
                }
            } else if (lastTrigger && typeof lastTrigger.focus === 'function') {
                lastTrigger.focus();
            }
        }

        function stepSlide(delta) {
            if (!activeItems.length) return;
            activeIndex = (activeIndex + delta + activeItems.length) % activeItems.length;
            renderSlide();
        }

        grids.forEach((grid) => {
            const category = grid.getAttribute('data-gallery-grid') || 'Gallery';
            const cards = Array.from(grid.querySelectorAll('.gallery-photo-card'));
            const items = cards
                .map((card) => {
                    const thumb = card.querySelector('img');
                    if (!thumb) return null;
                    const cardTitle = card.querySelector('.gallery-card-title')?.textContent.trim() || '';
                    const cardSubtitle = card.querySelector('.gallery-card-subtitle')?.textContent.trim() || '';
                    const combinedCaption = [cardTitle, cardSubtitle].filter(Boolean).join(' — ');
                    return {
                        src: thumb.getAttribute('src') || '',
                        alt: thumb.getAttribute('alt') || category,
                        caption: combinedCaption || thumb.getAttribute('alt') || category
                    };
                })
                .filter(Boolean);

            cards.forEach((card, index) => {
                card.addEventListener('click', () => openLightbox(category, items, index, card));
            });
        });

        if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
        if (prevBtn) prevBtn.addEventListener('click', () => stepSlide(-1));
        if (nextBtn) nextBtn.addEventListener('click', () => stepSlide(1));

        lightbox.addEventListener('click', (event) => {
            if (event.target === lightbox) closeLightbox();
        });

        document.addEventListener('keydown', (event) => {
            if (lightbox.hidden) return;
            if (event.key === 'Escape') {
                closeLightbox();
            } else if (event.key === 'ArrowLeft') {
                stepSlide(-1);
            } else if (event.key === 'ArrowRight') {
                stepSlide(1);
            }
        });
    }

    /* ----------------------------------------------------------------------
       Initialize All Modules
       ---------------------------------------------------------------------- */
    async function init() {
        if (!sharedPartialsLoaded) {
            sharedPartialsLoaded = true;
            await Promise.all([
                mountPartial(PARTIAL_CONFIG.header, HEADER_FALLBACK_HTML),
                mountPartial(PARTIAL_CONFIG.footer, FOOTER_FALLBACK_HTML)
            ]);
            refreshDynamicElements();
        }

        initActiveNavigation();
        initCurrentYear();
        updateScrollUI();
        window.addEventListener('scroll', updateScrollUI, { passive: true });
        initBackToTop();
        initMobileNav();
        initSmoothScroll();
        initScrollSpy();
        initScrollReveal();
        initInquiryModal();
        initGalleryLightbox();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
