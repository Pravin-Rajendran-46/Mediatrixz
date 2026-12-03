/* ============================================================
   MEDIATRIXZ — GSAP animations & scroll reveals
   ============================================================ */

(function () {
  'use strict';

  if (!window.gsap) {
    // Fallback: reveal everything if GSAP failed to load
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      el.classList.add('is-visible');
    });
    return;
  }

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);

  /* ------------------------------------------------------------
     1. Scroll reveal for [data-reveal]
     ------------------------------------------------------------ */
  function initReveals() {
    const els = document.querySelectorAll('[data-reveal]');
    els.forEach((el) => {
      if (el.dataset.revealBound) return;
      el.dataset.revealBound = '1';

      ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        once: true,
        onEnter: () => el.classList.add('is-visible')
      });
    });
  }

  /* ------------------------------------------------------------
     2. Hero intro timeline
     ------------------------------------------------------------ */
  function heroIntro() {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    const label = document.querySelector('.hero__label');
    const words = document.querySelectorAll('.hero__title .word');
    const desc = document.querySelector('.hero__desc');
    const actions = document.querySelector('.hero__actions');
    const meta = document.querySelector('.hero__meta');
    const scroll = document.querySelector('.hero__scroll');

    if (label) {
      gsap.set(label, { opacity: 0, y: 20 });
      tl.to(label, { opacity: 1, y: 0, duration: 0.8 }, 0.1);
    }

    if (words.length) {
      gsap.set(words, { opacity: 0, yPercent: 110 });
      tl.to(
        words,
        {
          opacity: 1,
          yPercent: 0,
          duration: 1,
          stagger: 0.08,
          ease: 'expo.out'
        },
        0.2
      );
    }

    if (desc) {
      gsap.set(desc, { opacity: 0, y: 20 });
      tl.to(desc, { opacity: 1, y: 0, duration: 0.9 }, 0.9);
    }
    if (actions) {
      gsap.set(actions, { opacity: 0, y: 20 });
      tl.to(actions, { opacity: 1, y: 0, duration: 0.9 }, 1.05);
    }
    if (meta) {
      gsap.set(meta, { opacity: 0, y: 20 });
      tl.to(meta, { opacity: 1, y: 0, duration: 0.9 }, 1.2);
    }
    if (scroll) {
      gsap.set(scroll, { opacity: 0 });
      tl.to(scroll, { opacity: 1, duration: 0.8 }, 1.5);
    }

    // Animate decorative orbs and shapes
    gsap.from('.hero__ring', {
      scale: 0.8,
      opacity: 0,
      duration: 1.6,
      ease: 'expo.out',
      delay: 0.2
    });
    gsap.from('.hero__float-shape', {
      opacity: 0,
      scale: 0.6,
      duration: 1.2,
      stagger: 0.15,
      ease: 'expo.out',
      delay: 0.6
    });
  }

  /* ------------------------------------------------------------
     3. Hero mouse-follow light
     ------------------------------------------------------------ */
  function heroMouseLight() {
    const light = document.getElementById('mouseLight');
    const hero = document.getElementById('home');
    if (!light || !hero) return;

    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      light.style.left = x + 'px';
      light.style.top = y + 'px';
      light.style.opacity = '1';
    });
    hero.addEventListener('mouseleave', () => {
      light.style.opacity = '0';
    });
  }

  /* ------------------------------------------------------------
     4. Hero parallax on scroll
     ------------------------------------------------------------ */
  function heroParallax() {
    const hero = document.getElementById('home');
    if (!hero) return;

    gsap.to('.hero__orb--1', {
      y: -120,
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    });
    gsap.to('.hero__orb--2', {
      y: 100,
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    });
    gsap.to('.hero__ring', {
      y: 80,
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    });
    gsap.to('.hero__content', {
      y: -60,
      opacity: 0.6,
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    });
  }

  /* ------------------------------------------------------------
     5. Service accordion behaviour
     ------------------------------------------------------------ */
  function servicesAccordion() {
    document.querySelectorAll('[data-service]').forEach((service) => {
      service.addEventListener('click', () => {
        service.classList.toggle('open');
      });
    });
  }

  /* ------------------------------------------------------------
     6. Work item hover 3D tilt (subtle)
     ------------------------------------------------------------ */
  function workTilt() {
    document.querySelectorAll('.work__item').forEach((item) => {
      item.addEventListener('mousemove', (e) => {
        const rect = item.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(item, {
          rotateY: x * 6,
          rotateX: -y * 6,
          transformPerspective: 900,
          duration: 0.5,
          ease: 'power2.out'
        });
      });
      item.addEventListener('mouseleave', () => {
        gsap.to(item, {
          rotateY: 0,
          rotateX: 0,
          duration: 0.8,
          ease: 'power3.out'
        });
      });
    });
  }

  /* ------------------------------------------------------------
     Init
     ------------------------------------------------------------ */
  function init() {
    initReveals();
    heroIntro();
    heroMouseLight();
    heroParallax();
    servicesAccordion();
    workTilt();

    // Refresh ScrollTrigger after dynamic renders
    if (ScrollTrigger) {
      setTimeout(() => ScrollTrigger.refresh(), 400);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose a hook for dynamic content
  window.MEDIATRIXZ = window.MEDIATRIXZ || {};
  window.MEDIATRIXZ.refreshReveals = function () {
    initReveals();
    if (ScrollTrigger) ScrollTrigger.refresh();
    // Re-bind work tilt for new items
    workTilt();
  };

})();