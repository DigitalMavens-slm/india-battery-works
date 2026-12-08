/* ==========================================================================
   India Battery Works — Interactions
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Sticky header shadow ---------- */
  const header = document.querySelector('.site-header');
  const topBtn = document.querySelector('#backToTop');
  const onScroll = () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 20);
    if (topBtn) topBtn.classList.toggle('visible', window.scrollY > 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    const setMenu = (open) => {
      toggle.classList.toggle('open', open);
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    // clicking a dropdown parent toggles its submenu on small screens
    document.querySelectorAll('.has-dropdown > a').forEach((link) => {
      link.addEventListener('click', (e) => {
        if (window.innerWidth <= 1220) {
          e.preventDefault();
          link.parentElement.classList.toggle('open');
        }
      });
    });
    // close nav when clicking outside
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
    });
    // reset mobile menu when returning to desktop size
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1220) setMenu(false);
    });
    // close mobile menu after choosing a page
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 1220 && !link.closest('.has-dropdown > a')) setMenu(false);
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    const cObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count || 0);
        const duration = 1400;
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(target * eased).toLocaleString('en-IN') + (el.dataset.suffix || '');
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        cObs.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach((el) => cObs.observe(el));
  }

  /* ---------- Product category filter ---------- */
  const tabs = document.querySelectorAll('.filter-tab');
  const products = document.querySelectorAll('.product-card');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.filter;
      products.forEach((p) => {
        p.classList.toggle('hide', cat !== 'all' && p.dataset.category !== cat);
      });
    });
  });

  /* ---------- Accordion / FAQ ---------- */
  document.querySelectorAll('.acc-header').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.acc-item');
      const body = item.querySelector('.acc-body');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.acc-item').forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.acc-body').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  /* ---------- Gallery lightbox ---------- */
  const lightbox = document.querySelector('#lightbox');
  if (lightbox) {
    const lbImg = lightbox.querySelector('img');
    const items = [...document.querySelectorAll('.gallery-item')];
    let index = 0;
    const show = (i) => {
      index = (i + items.length) % items.length;
      lbImg.src = items[index].querySelector('img').src;
      lbImg.alt = items[index].querySelector('img').alt || '';
    };
    const closeLightbox = () => {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };
    items.forEach((item, i) => item.addEventListener('click', () => {
      show(i);
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }));
    lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    lightbox.querySelector('.lightbox-prev').addEventListener('click', () => show(index - 1));
    lightbox.querySelector('.lightbox-next').addEventListener('click', () => show(index + 1));
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      const rtl = document.documentElement.dir === 'rtl';
      if (e.key === 'ArrowLeft') show(index + (rtl ? 1 : -1));
      if (e.key === 'ArrowRight') show(index + (rtl ? -1 : 1));
    });
  }

  /* ---------- Contact form (demo validation) ---------- */
  const form = document.querySelector('#contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      const required = form.querySelectorAll('[required]');
      required.forEach((field) => {
        const group = field.closest('.form-group');
        const ok = field.value.trim() !== '' &&
          (field.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value));
        group.classList.toggle('has-error', !ok);
        field.classList.toggle('error', !ok);
        if (!ok) valid = false;
      });
      // validate an optional email only when one is entered
      const email = form.elements.email;
      if (email && email.value.trim() !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.closest('.form-group').classList.add('has-error');
        email.classList.add('error');
        valid = false;
      }
      if (!valid) return;
      const value = (name) => (form.elements[name] ? form.elements[name].value.trim() : '');
      const lines = [
        'New enquiry from the India Battery Works website',
        'Name: ' + value('name'),
        'Phone: ' + value('phone')
      ];
      if (value('email')) lines.push('Email: ' + value('email'));
      if (value('product')) lines.push('Product / service: ' + value('product'));
      lines.push('Message: ' + value('message'));
      const waUrl = 'https://wa.me/919500721007?text=' + encodeURIComponent(lines.join('\n'));
      const opened = window.open(waUrl, '_blank', 'noopener');
      if (!opened) window.location.href = waUrl;
      const success = document.querySelector('.form-success');
      if (success) {
        success.classList.add('show');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      form.reset();
    });
    form.querySelectorAll('input, select, textarea').forEach((field) => {
      field.addEventListener('input', () => {
        field.closest('.form-group').classList.remove('has-error');
        field.classList.remove('error');
      });
    });
  }

  /* ---------- Back to top ---------- */
  if (topBtn) topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Set current year in footer ---------- */
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
