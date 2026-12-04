/**
 * Civil Tech Consultants and Engineers — Homepage Interactions
 * Pure Vanilla JavaScript (ES6+), modular and accessibility-first.
 */
(function () {
    'use strict';

    document.documentElement.classList.add('js-enabled');

    const MOBILE_BREAKPOINT = 820;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
        inquiryModal: document.getElementById('inquiry-modal'),
        modalDialog: document.querySelector('#inquiry-modal .modal-dialog'),
        closeModalBtn: document.getElementById('modal-close-btn'),
        inquiryForm: document.getElementById('inquiry-form'),
        formStatus: document.getElementById('form-status'),
        yearEl: document.getElementById('current-year')
    };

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
        elements.primaryNav.classList.toggle('is-open', state.mobileNavOpen);
        elements.navToggle.setAttribute('aria-expanded', String(state.mobileNavOpen));
        elements.navToggle.setAttribute(
            'aria-label',
            state.mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'
        );

        syncMobileNavAccessibility();
        syncOverlayState();

        if (!state.mobileNavOpen && restoreFocus) {
            elements.navToggle.focus();
        }
    }

    function initMobileNav() {
        if (!elements.navToggle || !elements.primaryNav) return;

        syncMobileNavAccessibility();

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
        const elementTop = targetEl.getBoundingClientRect().top + window.scrollY;
        const destination = Math.max(0, elementTop - headerOffset);

        window.scrollTo({
            top: destination,
            behavior: useSmooth && !prefersReducedMotion ? 'smooth' : 'auto'
        });
    }

    function initSmoothScroll() {
        const anchorLinks = document.querySelectorAll('a[href^="#"]');

        anchorLinks.forEach((link) => {
            link.addEventListener('click', (event) => {
                const targetId = link.getAttribute('href');
                if (!targetId || targetId === '#') return;

                const targetEl = document.querySelector(targetId);
                if (!targetEl) return;

                event.preventDefault();
                scrollToSection(targetEl, true);

                if (window.location.hash !== targetId) {
                    history.pushState(null, '', targetId);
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
        if (!elements.inquiryModal || !elements.openInquiryBtn) return;

        elements.openInquiryBtn.addEventListener('click', openModal);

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

        if (elements.inquiryForm) {
            elements.inquiryForm.addEventListener('submit', handleInquirySubmit);
        }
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
       Initialize All Modules
       ---------------------------------------------------------------------- */
    function init() {
        initCurrentYear();
        updateScrollUI();
        window.addEventListener('scroll', updateScrollUI, { passive: true });
        initBackToTop();
        initMobileNav();
        initSmoothScroll();
        initScrollSpy();
        initScrollReveal();
        initInquiryModal();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
