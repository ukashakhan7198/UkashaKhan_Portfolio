/* Advanced motion layer — GSAP + ScrollTrigger.
   The CSS reveal system stays in place as a fallback. This file adds the
   hero entrance, mask reveals, image curtains, timeline draw, magnetic
   buttons and a resize-safe split-text reveal. */

(() => {
  'use strict';

  const intro = document.getElementById('intro');
  if (intro) {
    setTimeout(() => intro.remove(), 2000);
  }

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !window.gsap || !window.ScrollTrigger) return;

  const gsap = window.gsap;
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);

  // Mobile browsers resize the viewport when the URL bar moves.
  ScrollTrigger.config({ ignoreMobileResize: true });

  /* Split a heading into lines and reveal each line from a mask.
     autoSplit re-splits after a resize, so a line never stays clipped. */
  const splitReveal = (element, options = {}) => {
    if (!element || !window.SplitText) return null;

    let firstRun = true;

    return SplitText.create(element, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) => gsap.from(self.lines, {
        yPercent: 110,
        opacity: 0,
        duration: 0.95,
        stagger: 0.08,
        delay: firstRun ? (options.delay || 0) : 0,
        ease: 'power3.out',
        scrollTrigger: options.scrollTrigger,
        onComplete: () => { firstRun = false; }
      })
    });
  };

  /* Hero entrance — starts while the name card fades out */
  splitReveal(document.querySelector('.hero-title'), { delay: 1.35 });

  gsap.from('.hero .reveal-up, .hero-stack', {
    y: 24,
    opacity: 0,
    duration: 0.85,
    stagger: 0.07,
    delay: 1.5,
    ease: 'power3.out'
  });

  const portrait = document.querySelector('.portrait-frame');
  if (portrait) {
    gsap.from(portrait, {
      clipPath: 'inset(0 0 100% 0)',
      duration: 1.2,
      delay: 1.55,
      ease: 'power3.inOut'
    });
  }

  /* Masked heading reveals on scroll */
  ['.about-title', '.why-heading', '.contact-title'].forEach((selector) => {
    splitReveal(document.querySelector(selector), {
      scrollTrigger: { trigger: selector, start: 'top 85%', once: true }
    });
  });

  /* Project images open like a curtain */
  gsap.utils.toArray('.project-media').forEach((media) => {
    gsap.from(media, {
      clipPath: 'inset(0 100% 0 0)',
      duration: 1.1,
      ease: 'power3.inOut',
      scrollTrigger: { trigger: media, start: 'top 85%', once: true }
    });
  });

  /* Timeline line draws with scroll */
  const line = document.querySelector('.exp-line');
  if (line) {
    gsap.from(line, {
      scaleY: 0,
      transformOrigin: 'top center',
      ease: 'none',
      scrollTrigger: {
        trigger: '.exp-timeline',
        start: 'top 75%',
        end: 'bottom 60%',
        scrub: 0.6
      }
    });
  }

  /* Signature line drawing */
  const signature = document.querySelector('.contact-sig-path');
  if (signature && signature.getTotalLength) {
    const length = signature.getTotalLength();
    gsap.set(signature, { strokeDasharray: length, strokeDashoffset: length });
    gsap.to(signature, {
      strokeDashoffset: 0,
      duration: 1.4,
      ease: 'power2.inOut',
      scrollTrigger: { trigger: '.contact-title', start: 'top 80%', once: true }
    });
  }

  /* Magnetic buttons — fine pointers only, never on touch */
  if (window.matchMedia('(pointer: fine)').matches && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.btn-primary, .btn-secondary, .contact-btn').forEach((button) => {
      const strength = 8;

      button.addEventListener('pointermove', (event) => {
        const rect = button.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2);
        const y = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2);
        gsap.to(button, { x: x * strength, y: y * strength, duration: 0.4, ease: 'power2.out' });
      });

      button.addEventListener('pointerleave', () => {
        gsap.to(button, { x: 0, y: 0, duration: 0.5, ease: 'power2.out' });
      });
    });
  }

  /* Recalculate trigger positions after a resize */
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 250);
  });
})();
