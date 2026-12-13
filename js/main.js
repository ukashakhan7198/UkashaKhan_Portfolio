document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initMobileMenu();
  initScrollReveal();
  initStatsCounter();
  initProjectFilter();
  initContactForm();
});

/* ==========================================================================
   NAVBAR & SCROLL PROGRESS
   ========================================================================== */
function initNavbarScroll() {
  const header = document.querySelector('header');
  const progressBar = document.getElementById('scroll-progress-bar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a, .nav-mobile a');

  const onScroll = () => {
    // 1. Sticky navbar styling
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // 2. Scroll progress bar
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && scrollHeight > 0) {
      progressBar.style.width = `${(window.scrollY / scrollHeight) * 100}%`;
    }

    // 3. Active navigation link
    let currentId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 140;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + section.offsetHeight) {
        currentId = section.id;
      }
    });

    navLinks.forEach(link => {
      const isActive = link.getAttribute('href') === `#${currentId}`;
      link.classList.toggle('active', isActive);
      if (link.closest('nav')) {
        if (isActive) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ==========================================================================
   MOBILE MENU DRAWER
   ========================================================================== */
function initMobileMenu() {
  const burger = document.querySelector('.burger-menu');
  const menu = document.querySelector('.nav-mobile');
  const links = menu ? Array.from(menu.querySelectorAll('a')) : [];

  if (!burger || !menu) return;

  menu.inert = true;

  function setMenu(open) {
    burger.classList.toggle('open', open);
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.setAttribute('aria-hidden', String(!open));
    menu.inert = !open;
    document.body.style.overflow = open ? 'hidden' : '';

    if (open && links.length) {
      links[0].focus();
    }
  }

  burger.addEventListener('click', () => {
    setMenu(!menu.classList.contains('open'));
  });

  links.forEach(link => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (!menu.classList.contains('open')) return;

    if (event.key === 'Escape') {
      setMenu(false);
      burger.focus();
      return;
    }

    // Keep Tab inside the open drawer.
    if (event.key === 'Tab' && links.length) {
      const first = links[0];
      const last = links[links.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

/* ==========================================================================
   SCROLL REVEAL (INTERSECTION OBSERVER)
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');

  if (!('IntersectionObserver' in window)) {
    revealElements.forEach(el => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   STATS ANIMATED COUNTER
   ========================================================================== */
function initStatsCounter() {
  const stats = document.querySelectorAll('.fact-number');
  if (stats.length === 0) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const countUp = (element) => {
    const target = parseFloat(element.getAttribute('data-count'));
    if (!Number.isFinite(target)) return;

    if (reduceMotion) {
      element.textContent = String(target);
      return;
    }

    const duration = 900;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      element.textContent = String(Math.round(target * progress));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  stats.forEach(stat => {
    // Keep the real number in the HTML. Only start from 0 when the value is
    // safely below the fold, so a fast scroll never leaves a wrong number.
    if (reduceMotion) return;
    if (stat.getBoundingClientRect().top > window.innerHeight) {
      stat.textContent = '0';
      observer.observe(stat);
    }
  });
}

/* ==========================================================================
   PROJECTS CATEGORY FILTER
   ========================================================================== */
function initProjectFilter() {
  const tabs = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('.project-row');
  const grid = document.querySelector('.projects-list');

  if (tabs.length === 0 || cards.length === 0 || !grid) return;

  const apply = (filter) => {
    cards.forEach(card => {
      const match = filter === 'all' || card.getAttribute('data-category') === filter;
      card.classList.toggle('hide', !match);
    });
  };

  const setPressed = (activeTab) => {
    tabs.forEach(tab => {
      const isActive = tab === activeTab;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-pressed', String(isActive));
    });
  };

  tabs.forEach(tab => {
    tab.setAttribute('aria-pressed', String(tab.classList.contains('active')));

    tab.addEventListener('click', () => {
      setPressed(tab);
      apply(tab.getAttribute('data-filter'));
    });
  });
}

/* ==========================================================================
   CONTACT FORM — opens the visitor's email app with the message ready

   The message, the sender name and the sender email all go into the email.
   The visitor only has to press Send.
   ========================================================================== */
const CONTACT_EMAIL = 'ukashakhan7198@gmail.com';

function buildMailtoUrl({ name, email, subject, message }) {
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function setFeedback(feedback, text, type) {
  feedback.className = `form-feedback ${type}`;
  feedback.textContent = text;
  feedback.style.display = 'block';
}

function initContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  const feedback = document.getElementById('contact-form-feedback');

  if (!form || !feedback) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const subject = document.getElementById('form-subject').value.trim();
    const message = document.getElementById('form-message').value.trim();

    feedback.className = 'form-feedback';

    if (!name || !email || !subject || !message) {
      setFeedback(feedback, 'Please fill out all fields before sending.', 'error');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setFeedback(feedback, 'Please provide a valid email address.', 'error');
      return;
    }

    const mailtoUrl = buildMailtoUrl({ name, email, subject, message });

    window.location.href = mailtoUrl;

    setFeedback(
      feedback,
      'Your email app will open with this message ready. Please press Send there.',
      'success'
    );
    feedback.insertAdjacentHTML(
      'beforeend',
      ` If nothing opened, <a href="${mailtoUrl}">open your email app here</a>.`
    );
  });
}
