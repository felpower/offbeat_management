/* ===================================================================
 * Main JS
 *
 * ------------------------------------------------------------------- */

(function() {

    'use strict';

   /* move header
    * -------------------------------------------------- */
    const ssMoveHeader = function () {

        const hdr = document.querySelector('.s-header');
        const hero = document.querySelector('#intro');
        if (!(hdr && hero)) return;

        function updatePosition() {
            const triggerHeight = hero.offsetHeight - 170;
            const y = window.scrollY;
            hdr.classList.toggle('sticky', y > triggerHeight);
            hdr.classList.toggle('offset', y > triggerHeight + 20);
            hdr.classList.toggle('scrolling', y > triggerHeight + 150);
        }

        window.addEventListener('scroll', updatePosition, { passive: true });
        window.addEventListener('resize', updatePosition);
        updatePosition();

    }; // end ssMoveHeader


   /* mobile menu
    * ---------------------------------------------------- */ 
    const ssMobileMenu = function() {

        const toggleButton = document.querySelector('.s-header__menu-toggle');
        const mainNavWrap = document.querySelector('.s-header__nav');
        const siteBody = document.querySelector('body');

        if (!(toggleButton && mainNavWrap)) return;

        function setOpen(open) {
            toggleButton.setAttribute('aria-expanded', String(open));
            toggleButton.classList.toggle('is-clicked', open);
            siteBody.classList.toggle('menu-is-open', open);
        }

        toggleButton.addEventListener('click', event => {
            event.preventDefault();
            setOpen(!siteBody.classList.contains('menu-is-open'));
        });
        mainNavWrap.addEventListener('click', event => {
            if (event.target.closest('a')) setOpen(false);
        });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && siteBody.classList.contains('menu-is-open')) {
                setOpen(false);
                toggleButton.focus();
            }
        });
        window.matchMedia('(min-width: 901px)').addEventListener('change', () => setOpen(false));

    }; // end ssMobileMenu


   /* highlight active menu link on pagescroll
    * ------------------------------------------------------ */
    const ssScrollSpy = function() {

        const sections = Array.from(document.querySelectorAll('.target-section'), section => ({
            section,
            item: document.querySelector('.s-header__nav a[href="#' + section.id + '"]')?.parentElement
        }));

        function navHighlight() {
            const scrollY = window.scrollY + 50;
            sections.forEach(({ section, item }) => {
                const top = section.offsetTop;
                item?.classList.toggle('current', scrollY >= top && scrollY < top + section.offsetHeight);
            });
        }
        window.addEventListener('scroll', navHighlight, { passive: true });
        navHighlight();

    }; // end ssScrollSpy


   /* glightbox
    * ------------------------------------------------------ */ 
    const ssGLightbox = function() {

        const lightbox = GLightbox({
            selector: '.glightbox',
            zoomable: false,
            touchNavigation: true,
            loop: false,
            autoplayVideos: true,
            svg: {
                close: '<svg clip-rule="evenodd" fill-rule="evenodd" stroke-linejoin="round" stroke-miterlimit="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="m12 10.93 5.719-5.72c.146-.146.339-.219.531-.219.404 0 .75.324.75.749 0 .193-.073.385-.219.532l-5.72 5.719 5.719 5.719c.147.147.22.339.22.531 0 .427-.349.75-.75.75-.192 0-.385-.073-.531-.219l-5.719-5.719-5.719 5.719c-.146.146-.339.219-.531.219-.401 0-.75-.323-.75-.75 0-.192.073-.384.22-.531l5.719-5.719-5.72-5.719c-.146-.147-.219-.339-.219-.532 0-.425.346-.749.75-.749.192 0 .385.073.531.219z"/></svg>',
                prev: '<svg clip-rule="evenodd" fill-rule="evenodd" stroke-linejoin="round" stroke-miterlimit="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="m9.474 5.209s-4.501 4.505-6.254 6.259c-.147.146-.22.338-.22.53s.073.384.22.53c1.752 1.754 6.252 6.257 6.252 6.257.145.145.336.217.527.217.191-.001.383-.074.53-.221.293-.293.294-.766.004-1.057l-4.976-4.976h14.692c.414 0 .75-.336.75-.75s-.336-.75-.75-.75h-14.692l4.978-4.979c.289-.289.287-.761-.006-1.054-.147-.147-.339-.221-.53-.221-.191-.001-.38.071-.525.215z" fill-rule="nonzero"/></svg>',
                next: '<svg clip-rule="evenodd" fill-rule="evenodd" stroke-linejoin="round" stroke-miterlimit="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="m14.523 18.787s4.501-4.505 6.255-6.26c.146-.146.219-.338.219-.53s-.073-.383-.219-.53c-1.753-1.754-6.255-6.258-6.255-6.258-.144-.145-.334-.217-.524-.217-.193 0-.385.074-.532.221-.293.292-.295.766-.004 1.056l4.978 4.978h-14.692c-.414 0-.75.336-.75.75s.336.75.75.75h14.692l-4.979 4.979c-.289.289-.286.762.006 1.054.148.148.341.222.533.222.19 0 .378-.072.522-.215z" fill-rule="nonzero"/></svg>'
            }
        });        

    } // end ssGLightbox


   /* swiper
    * ------------------------------------------------------ */ 
    const ssSwiper = function() {

        const testimonialsSwiper = new Swiper('.s-testimonials__slider', {

            slidesPerView: 1,
            spaceBetween: 20,
            loop: false,
            grabCursor: true,
            touchRatio: 1,
            touchAngle: 45,
            threshold: 5,
            longSwipesRatio: 0.5,
            resistance: true,
            resistanceRatio: 0.85,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                // when window width is > 400px
                401: {
                    slidesPerView: 1,
                    spaceBetween: 20
                },
                // when window width is > 800px
                801: {
                    slidesPerView: 2,
                    spaceBetween: 50
                },
                // when window width is > 1180px
                1181: {
                    slidesPerView: 3,
                    spaceBetween: 48
                }
            }
        });

    }; // end ssSwiper


   /* alert boxes
    * ------------------------------------------------------ */
    const ssAlertBoxes = function() {

        const boxes = document.querySelectorAll('.alert-box');
  
        boxes.forEach(function(box){

            box.addEventListener('click', function(e) {
                if (e.target.matches('.alert-box__close')) {
                    e.stopPropagation();
                    e.target.parentElement.classList.add('hideit');

                    setTimeout(function() {
                        box.style.display = 'none';
                    }, 500)
                }
            });
        })

    }; // end ssAlertBoxes


    /* Back to Top
    * ------------------------------------------------------ */
    const ssBackToTop = function() {

        const pxShow = 900;
        const goTopButton = document.querySelector(".ss-go-top");

        if (!goTopButton) return;

        // Show or hide the button
        if (window.scrollY >= pxShow) goTopButton.classList.add("link-is-visible");

        window.addEventListener('scroll', function() {
            if (window.scrollY >= pxShow) {
                if(!goTopButton.classList.contains('link-is-visible')) goTopButton.classList.add("link-is-visible")
            } else {
                goTopButton.classList.remove("link-is-visible")
            }
        });

    }; // end ssBackToTop


   /* smoothscroll
    * ------------------------------------------------------ */
    const ssMoveTo = function() {

        const easeFunctions = {
            easeInQuad: function (t, b, c, d) {
                t /= d;
                return c * t * t + b;
            },
            easeOutQuad: function (t, b, c, d) {
                t /= d;
                return -c * t* (t - 2) + b;
            },
            easeInOutQuad: function (t, b, c, d) {
                t /= d/2;
                if (t < 1) return c/2*t*t + b;
                t--;
                return -c/2 * (t*(t-2) - 1) + b;
            },
            easeInOutCubic: function (t, b, c, d) {
                t /= d/2;
                if (t < 1) return c/2*t*t*t + b;
                t -= 2;
                return c/2*(t*t*t + 2) + b;
            }
        }

        const triggers = document.querySelectorAll('.smoothscroll');
        
        const moveTo = new MoveTo({
            tolerance: 0,
            duration: 1200,
            easing: 'easeInOutCubic',
            container: window
        }, easeFunctions);

        triggers.forEach(function(trigger) {
            moveTo.registerTrigger(trigger);
        });

    }; // end ssMoveTo


   /* intro carousel
    * ------------------------------------------------------ */
    const ssIntroCarousel = function() {

        const carousel = document.querySelector('.intro-carousel');
        if (!carousel) return;

        const track = carousel.querySelector('.intro-carousel__track');
        const extraSlides = track?.querySelector('template');
        const dots = carousel.querySelector('.intro-carousel__dots');
        if (!extraSlides || !dots) return;

        const count = 1 + extraSlides.content.childElementCount;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        let index = 0;
        let timer;
        let startX = null;

        // Only the first portrait is needed until a gesture or the first rotation.
        function loadPortraits() {
            if (extraSlides.isConnected) extraSlides.replaceWith(extraSlides.content);
        }

        function scheduleRotation() {
            clearTimeout(timer);
            if (reducedMotion.matches || document.hidden || startX !== null) return;
            timer = setTimeout(() => {
                loadPortraits();
                timer = setTimeout(() => show(index + 1), 3000);
            }, 17000);
        }

        function show(next) {
            index = (next + count) % count;
            if (index !== 0) loadPortraits();
            track.style.transform = 'translateX(' + (-index * 100) + '%)';
            Array.from(dots.children).forEach((dot, i) => {
                dot.classList.toggle('is-active', i === index);
                dot.setAttribute('aria-pressed', String(i === index));
            });
            scheduleRotation();
        }

        for (let i = 0; i < count; i++) {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'intro-carousel__dot';
            dot.setAttribute('aria-label', 'Bild ' + (i + 1));
            dot.addEventListener('click', () => show(i));
            dots.appendChild(dot);
        }

        track.addEventListener('pointerdown', event => {
            if (!event.isPrimary || event.button !== 0) return;
            startX = event.clientX;
            clearTimeout(timer);
            loadPortraits();
            track.setPointerCapture(event.pointerId);
            track.classList.add('is-dragging');
        });
        track.addEventListener('pointermove', event => {
            if (!event.isPrimary || startX === null) return;
            const offset = (event.clientX - startX) / carousel.offsetWidth * 100;
            track.style.transform = 'translateX(' + (offset - index * 100) + '%)';
        });
        function finishDrag(event) {
            if (!event.isPrimary || startX === null) return;
            const delta = event.type === 'pointerup' ? event.clientX - startX : 0;
            startX = null;
            track.classList.remove('is-dragging');
            show(Math.abs(delta) > carousel.offsetWidth * 0.2 ? index - Math.sign(delta) : index);
        }
        track.addEventListener('pointerup', finishDrag);
        track.addEventListener('pointercancel', finishDrag);
        dots.addEventListener('keydown', event => {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            event.preventDefault();
            show(index + (event.key === 'ArrowLeft' ? -1 : 1));
            dots.children[index].focus();
        });
        document.addEventListener('visibilitychange', scheduleRotation);
        reducedMotion.addEventListener('change', scheduleRotation);
        show(0);
    }; // end ssIntroCarousel


   /* contact form
    * ------------------------------------------------------ */
    const ssContactForm = function() {
        const form = document.getElementById('contactForm');
        const submitBtn = form?.querySelector('button[type="submit"]');
        const msgSuccess = document.getElementById('message-success');
        const msgWarning = document.getElementById('message-warning');

        if (!form) return;

        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(form);
            const originalBtnText = submitBtn.textContent;

            // Disable button and show loading
            submitBtn.textContent = 'Wird gesendet...';
            submitBtn.disabled = true;
            msgSuccess.hidden = true;
            msgWarning.hidden = true;

            // Send form data
            fetch(form.action, {
                method: 'POST',
                body: formData
            })
            .then(response => {
                if (!response.ok && response.status !== 422) throw new Error('Mail service unavailable');
                return response.text();
            })
            .then(data => {
                if (data.trim() === 'OK') {
                    msgSuccess.hidden = false;
                    form.reset();
                } else {
                    msgWarning.textContent = data;
                    msgWarning.hidden = false;
                }
            })
            .catch(error => {
                msgWarning.textContent = 'Versand fehlgeschlagen. Bitte schreiben Sie mir direkt an martin@offbeat-management.at.';
                msgWarning.hidden = false;
            })
            .finally(() => {
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            });
        });
    };


   /* Initialize
    * ------------------------------------------------------ */
    (function ssInit() {

        ssMoveHeader();
        ssMobileMenu();
        ssScrollSpy();
        ssContactForm();
        ssIntroCarousel();
        ssAlertBoxes();
        if (typeof GLightbox === 'function') ssGLightbox();
        if (typeof Swiper === 'function') ssSwiper();
        if (typeof MoveTo === 'function') ssMoveTo();

    })();

})();