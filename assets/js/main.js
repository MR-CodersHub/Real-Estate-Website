/* ==========================================================================
   VALEN ESTATES — SHARED UI, NAVIGATION, MOTION & VALIDATION ENGINE
   Pure Vanilla ES6+ JavaScript — Zero external frameworks or libraries.
   ========================================================================== */

(function () {
  // Progressive enhancement marker so reveals never hide content without JS
  document.documentElement.classList.add('js-ready');

  const ICONS = {
    arrowRight: '<svg class="icon-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M20 12H4M10 6l-6 6 6 6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    bed: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M3 7v11M21 18V11a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v7M3 14h18M7 9V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/></svg>',
    bath: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4 12h16v4a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-4zM6 12V6a2 2 0 0 1 2-2h1M7 20l-1 2M17 20l1 2"/></svg>',
    area: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="4" y="4" width="16" height="16"/><path d="M9 4v16M4 12h16"/></svg>'
  };

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function statusClass(status) {
    const slug = String(status || 'available').toLowerCase().replace(/\s+/g, '-');
    if (slug.includes('construction')) return 'status-badge--under-construction';
    if (slug.includes('rented')) return 'status-badge--rented';
    if (slug.includes('sold')) return 'status-badge--sold';
    return 'status-badge--available';
  }

  function buildWhatsAppHref(message) {
    const cfg = window.VALEN_CONFIG || { whatsappNumber: '00000000000' };
    const text = encodeURIComponent(message || 'Hello, I would like to enquire about a property featured on the VALEN Estates showcase.');
    return `https://wa.me/${cfg.whatsappNumber}?text=${text}`;
  }

  function showToast(message) {
    let stack = document.querySelector('.toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.className = 'toast-stack';
      stack.setAttribute('aria-live', 'polite');
      document.body.appendChild(stack);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    stack.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 280ms ease, transform 280ms ease';
      setTimeout(() => toast.remove(), 300);
    }, 3600);
  }

  /* ------------------------------------------------------------------------
     Shared Property Card Renderers (used across Home, Listings, Res, Comm, Agents)
     ------------------------------------------------------------------------ */
  function renderPropertyCard(p, index) {
    const idxLabel = String((index || 0) + 1).padStart(2, '0');
    const detailUrl = `property-details.html?id=${encodeURIComponent(p.id)}`;
    const primaryImg = (p.images && p.images[0]) || 'assets/images/prop-maple-pavilion.jpg';
    const specsHtml = [];
    specsHtml.push(`<span>${ICONS.area} ${Number(p.areaSqFt || 0).toLocaleString()} <small>sq ft</small></span>`);
    if (p.bedrooms > 0) specsHtml.push(`<span>${ICONS.bed} ${escapeHtml(p.bedrooms)} <small>Beds</small></span>`);
    if (p.bathrooms > 0) specsHtml.push(`<span>${ICONS.bath} ${escapeHtml(p.bathrooms)} <small>Baths</small></span>`);

    return `
      <article class="prop-card reveal" data-property-id="${escapeHtml(p.id)}">
        <a href="${detailUrl}" class="prop-card__media" aria-label="View details for ${escapeHtml(p.title)}">
          <img src="${escapeHtml(primaryImg)}" alt="${escapeHtml(p.title)} in ${escapeHtml(p.location)}" loading="lazy" decoding="async" />
          <div class="prop-card__badges">
            <span class="prop-card__type-tag">${escapeHtml(p.type)}</span>
            <span class="status-badge ${statusClass(p.status)}">${escapeHtml(p.status)}</span>
          </div>
        </a>
        <div class="prop-card__body">
          <div class="prop-card__index">${idxLabel} / ${escapeHtml(p.category)}</div>
          <h3 class="prop-card__title"><a href="${detailUrl}">${escapeHtml(p.title)}</a></h3>
          <p class="prop-card__location">${escapeHtml(p.location)} · ${escapeHtml(p.city)}</p>
          <p class="prop-card__excerpt">${escapeHtml(p.description)}</p>
          <div class="prop-card__specs">${specsHtml.join('')}</div>
          <div class="prop-card__footer">
            <div class="prop-card__price">${escapeHtml(p.priceLabel)} <small>${escapeHtml(p.priceSuffix || '')}</small></div>
            <div class="prop-card__actions">
              <a href="${detailUrl}" class="link-arrow">View ${ICONS.arrowRight}</a>
            </div>
          </div>
        </div>
      </article>`;
  }

  function renderMosaicCard(p, slotClass) {
    const detailUrl = `property-details.html?id=${encodeURIComponent(p.id)}`;
    const primaryImg = (p.images && p.images[0]) || 'assets/images/prop-cliffside-villa.jpg';
    return `
      <a href="${detailUrl}" class="mosaic-card ${slotClass || ''} reveal-mask" aria-label="${escapeHtml(p.title)} — ${escapeHtml(p.location)}">
        <img src="${escapeHtml(primaryImg)}" alt="${escapeHtml(p.title)}" class="mosaic-card__img" loading="lazy" decoding="async" />
        <div class="mosaic-card__scrim"></div>
        <span class="status-badge ${statusClass(p.status)} mosaic-card__status">${escapeHtml(p.status)}</span>
        <div class="mosaic-card__content">
          <div>
            <div class="mosaic-card__meta">${escapeHtml(p.type)} · ${escapeHtml(p.city)}</div>
            <h3 class="mosaic-card__title">${escapeHtml(p.title)}</h3>
            <p class="mosaic-card__sub">${escapeHtml(p.priceLabel)} · ${Number(p.areaSqFt || 0).toLocaleString()} sq ft</p>
          </div>
          <svg class="mosaic-card__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg>
        </div>
      </a>`;
  }

  /* ------------------------------------------------------------------------
     Global Header Scroll, Active State, Dropdown & Full Drawer
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.querySelector('.site-header');
    const pathName = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

    // Mark active links
    document.querySelectorAll('.nav-link, .nav-dropdown__link, .drawer-nav__link').forEach((link) => {
      const href = (link.getAttribute('href') || '').split('?')[0].toLowerCase();
      if (href === pathName || (pathName === '' && href === 'index.html')) {
        link.classList.add('is-active');
      }
      if (['properties.html', 'residential.html', 'commercial.html', 'property-details.html'].includes(pathName)) {
        const trigger = link.closest('.nav-dropdown')?.querySelector('.nav-dropdown__trigger');
        if (trigger && link.getAttribute('href') === pathName) {
          trigger.classList.add('is-active');
        }
      }
    });

    // Sticky scroll state
    if (header && !header.classList.contains('is-solid')) {
      const onScroll = () => {
        if (window.scrollY > 42) header.classList.add('is-scrolled');
        else header.classList.remove('is-scrolled');
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    // Keyboard dropdown toggle
    document.querySelectorAll('.nav-dropdown').forEach((dd) => {
      const trigger = dd.querySelector('.nav-dropdown__trigger');
      if (!trigger) return;
      trigger.addEventListener('click', (e) => {
        if (trigger.tagName === 'BUTTON') {
          e.preventDefault();
          const open = dd.classList.toggle('is-open');
          trigger.setAttribute('aria-expanded', String(open));
        }
      });
      document.addEventListener('click', (e) => {
        if (!dd.contains(e.target)) {
          dd.classList.remove('is-open');
          trigger.setAttribute('aria-expanded', 'false');
        }
      });
      dd.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          dd.classList.remove('is-open');
          trigger.setAttribute('aria-expanded', 'false');
          trigger.focus();
        }
      });
    });

    // Drawer Menu
    const drawer = document.querySelector('.mobile-drawer');
    const toggleBtn = document.querySelector('.menu-toggle');
    if (drawer && toggleBtn) {
      const closeBtns = drawer.querySelectorAll('[data-drawer-close]');
      const openDrawer = () => {
        drawer.classList.add('is-open');
        drawer.setAttribute('aria-hidden', 'false');
        toggleBtn.setAttribute('aria-expanded', 'true');
        document.body.classList.add('no-scroll');
        const firstFocusable = drawer.querySelector('button, a');
        if (firstFocusable) firstFocusable.focus();
      };
      const closeDrawer = () => {
        drawer.classList.remove('is-open');
        drawer.setAttribute('aria-hidden', 'true');
        toggleBtn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('no-scroll');
        toggleBtn.focus();
      };
      toggleBtn.addEventListener('click', openDrawer);
      closeBtns.forEach((b) => b.addEventListener('click', closeDrawer));
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
      });
    }

    // Short internal page opacity transition (never blocks navigation)
    let veil = document.querySelector('.page-veil');
    if (!veil) {
      veil = document.createElement('div');
      veil.className = 'page-veil';
      document.body.appendChild(veil);
    }
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || a.target === '_blank' || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (href.endsWith('.html') || href.includes('.html?')) {
        e.preventDefault();
        veil.classList.add('is-active');
        setTimeout(() => { location.href = href; }, 190);
      }
    });

    // Clear veil if restored via browser bfcache
    window.addEventListener('pageshow', () => {
      if (veil) veil.classList.remove('is-active');
    });

    // Hydrate WhatsApp floating links
    document.querySelectorAll('[data-whatsapp-link]').forEach((el) => {
      const msg = el.getAttribute('data-whatsapp-msg') || '';
      el.setAttribute('href', buildWhatsAppHref(msg));
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal & Parallax & Animated Counters
     ------------------------------------------------------------------------ */
  function initScrollMotion() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = document.querySelectorAll('.reveal, .reveal-mask');

    if (prefersReduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

      targets.forEach((el) => observer.observe(el));

      // Safety fallback: never keep content hidden beyond 2.4s if viewport math misses
      window.addEventListener('load', () => {
        setTimeout(() => {
          document.querySelectorAll('.reveal:not(.is-visible), .reveal-mask:not(.is-visible)').forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight + 160) el.classList.add('is-visible');
          });
        }, 400);
      });
    }

    // Subtle scroll parallax on hero & banner imagery (disabled on small screens / reduced motion)
    if (!prefersReduced && window.innerWidth > 900) {
      const parallaxEls = document.querySelectorAll('[data-parallax]');
      if (parallaxEls.length) {
        let ticking = false;
        const update = () => {
          parallaxEls.forEach((el) => {
            const rect = el.parentElement.getBoundingClientRect();
            const speed = Number(el.getAttribute('data-parallax')) || 0.08;
            if (rect.bottom > 0 && rect.top < window.innerHeight) {
              const maxShift = Math.min(rect.height * 0.032, 22);
              const offset = Math.max(-maxShift, Math.min(maxShift, rect.top * -speed));
              el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.09)`;
            }
          });
          ticking = false;
        };
        window.addEventListener('scroll', () => {
          if (!ticking) {
            requestAnimationFrame(update);
            ticking = true;
          }
        }, { passive: true });
      }
    }

    // Animated counters
    const counters = document.querySelectorAll('[data-count-to]');
    if (counters.length) {
      const animateCounter = (el) => {
        const target = parseFloat(el.getAttribute('data-count-to'));
        const suffix = el.getAttribute('data-count-suffix') || '';
        const prefix = el.getAttribute('data-count-prefix') || '';
        const decimals = Number(el.getAttribute('data-count-decimals') || 0);
        if (prefersReduced || isNaN(target)) {
          el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
          return;
        }
        const duration = 1200;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          const current = (target * eased).toFixed(decimals);
          el.textContent = `${prefix}${current}${suffix}`;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      };

      if (!('IntersectionObserver' in window) || prefersReduced) {
        counters.forEach(animateCounter);
      } else {
        const cObs = new IntersectionObserver((entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.35 });
        counters.forEach((c) => cObs.observe(c));
      }
    }
  }

  /* ------------------------------------------------------------------------
     Shared Lightbox Engine (Gallery Images with Keyboard Arrows & Escape)
     ------------------------------------------------------------------------ */
  let lightboxState = { images: [], index: 0, captions: [] };

  function ensureLightbox() {
    let lb = document.querySelector('.lightbox');
    if (lb) return lb;
    lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Property image viewer');
    lb.innerHTML = `
      <button type="button" class="lightbox__btn lightbox__close" aria-label="Close gallery">${ICONS.close}</button>
      <div class="lightbox__stage">
        <button type="button" class="lightbox__btn lightbox__prev" aria-label="Previous image">${ICONS.arrowLeft}</button>
        <img class="lightbox__img" src="" alt="" />
        <button type="button" class="lightbox__btn lightbox__next" aria-label="Next image">${ICONS.arrowRight}</button>
      </div>
      <div class="lightbox__caption"></div>
    `;
    document.body.appendChild(lb);

    lb.querySelector('.lightbox__close').addEventListener('click', closeLightbox);
    lb.querySelector('.lightbox__prev').addEventListener('click', () => stepLightbox(-1));
    lb.querySelector('.lightbox__next').addEventListener('click', () => stepLightbox(1));
    lb.addEventListener('click', (e) => {
      if (e.target === lb) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });
    return lb;
  }

  function renderLightbox() {
    const lb = ensureLightbox();
    const img = lb.querySelector('.lightbox__img');
    const cap = lb.querySelector('.lightbox__caption');
    const { images, index, captions } = lightboxState;
    if (!images.length) return;
    img.src = images[index];
    img.alt = captions[index] || `Gallery image ${index + 1}`;
    cap.textContent = `${captions[index] || 'Property View'} — ${index + 1} / ${images.length}`;
  }

  function openLightbox(images, startIndex, captions) {
    lightboxState = {
      images: images || [],
      index: startIndex || 0,
      captions: captions || []
    };
    const lb = ensureLightbox();
    renderLightbox();
    lb.classList.add('is-open');
    document.body.classList.add('no-scroll');
  }

  function stepLightbox(delta) {
    const len = lightboxState.images.length;
    if (!len) return;
    lightboxState.index = (lightboxState.index + delta + len) % len;
    renderLightbox();
  }

  function closeLightbox() {
    const lb = document.querySelector('.lightbox');
    if (lb) lb.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
  }

  /* ------------------------------------------------------------------------
     Shared Generic Modal
     ------------------------------------------------------------------------ */
  function ensureModal() {
    let modal = document.querySelector('#valenModal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'valenModal';
    modal.className = 'modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
      <div class="modal__backdrop" data-modal-close></div>
      <div class="modal__dialog">
        <button type="button" class="modal__close" data-modal-close aria-label="Close modal">${ICONS.close}</button>
        <div class="modal__body"></div>
      </div>`;
    document.body.appendChild(modal);
    modal.querySelectorAll('[data-modal-close]').forEach((el) => el.addEventListener('click', closeModal));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });
    return modal;
  }

  function openModal(htmlContent) {
    const modal = ensureModal();
    modal.querySelector('.modal__body').innerHTML = htmlContent;
    modal.classList.add('is-open');
    document.body.classList.add('no-scroll');
    modal.querySelectorAll('[data-whatsapp-link]').forEach((el) => {
      el.setAttribute('href', buildWhatsAppHref(el.getAttribute('data-whatsapp-msg') || ''));
    });
  }

  function closeModal() {
    const modal = document.querySelector('#valenModal');
    if (modal) modal.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
  }

  /* ------------------------------------------------------------------------
     Client-Side Form Validation Helper (No fake server claims!)
     ------------------------------------------------------------------------ */
  function validateForm(form) {
    let valid = true;
    const groups = form.querySelectorAll('.form-group');
    groups.forEach((group) => {
      group.classList.remove('has-error');
      const err = group.querySelector('.form-error');
      if (err) err.textContent = '';
      const field = group.querySelector('input, select, textarea');
      if (!field) return;
      const val = (field.value || '').trim();
      let msg = '';
      if (field.hasAttribute('required') && !val) {
        msg = 'This field is required.';
      } else if (field.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        msg = 'Please enter a valid email address.';
      } else if (field.type === 'tel' && val && val.replace(/[^\d]/g, '').length < 7) {
        msg = 'Please enter a valid phone number (minimum 7 digits).';
      } else if (field.type === 'date' && val && field.hasAttribute('data-future-date')) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const picked = new Date(val + 'T00:00:00');
        if (picked < today) msg = 'Please select today or a future date.';
      }
      if (msg) {
        valid = false;
        group.classList.add('has-error');
        if (err) err.textContent = msg;
      }
    });
    return valid;
  }

  /* ------------------------------------------------------------------------
     Shared Accordion Controller (Services & FAQ)
     ------------------------------------------------------------------------ */
  function initAccordions() {
    document.querySelectorAll('.accordion-item').forEach((item) => {
      const btn = item.querySelector('.accordion-trigger');
      const panel = item.querySelector('.accordion-panel');
      if (!btn || !panel) return;
      btn.addEventListener('click', () => {
        const isOpen = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(isOpen));
        panel.style.maxHeight = isOpen ? panel.scrollHeight + 'px' : '0px';
      });
    });
  }

  /* ------------------------------------------------------------------------
     Shared Testimonial Carousel (Home & Testimonials pages)
     ------------------------------------------------------------------------ */
  function initCarousels() {
    document.querySelectorAll('[data-carousel]').forEach((root) => {
      const slides = Array.from(root.querySelectorAll('.quote-slide'));
      const dotsWrap = root.querySelector('.carousel-dots');
      if (!slides.length) return;
      let idx = 0;
      let timer = null;

      const show = (next) => {
        idx = (next + slides.length) % slides.length;
        slides.forEach((s, i) => s.classList.toggle('is-active', i === idx));
        if (dotsWrap) {
          Array.from(dotsWrap.children).forEach((d, i) => {
            d.classList.toggle('is-active', i === idx);
            d.setAttribute('aria-current', i === idx ? 'true' : 'false');
          });
        }
      };

      if (dotsWrap) {
        dotsWrap.innerHTML = slides.map((_, i) =>
          `<button type="button" class="carousel-dot ${i === 0 ? 'is-active' : ''}" aria-label="Show testimonial ${i + 1}"></button>`
        ).join('');
        Array.from(dotsWrap.children).forEach((dot, i) => dot.addEventListener('click', () => {
          show(i);
          restart();
        }));
      }

      root.querySelector('[data-carousel-prev]')?.addEventListener('click', () => { show(idx - 1); restart(); });
      root.querySelector('[data-carousel-next]')?.addEventListener('click', () => { show(idx + 1); restart(); });

      const restart = () => {
        if (timer) clearInterval(timer);
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          timer = setInterval(() => show(idx + 1), 6500);
        }
      };
      root.addEventListener('mouseenter', () => timer && clearInterval(timer));
      root.addEventListener('mouseleave', restart);
      restart();
    });
  }

  /* ------------------------------------------------------------------------
     Helper to observe dynamically inserted cards so they reveal smoothly
     ------------------------------------------------------------------------ */
  function revealDynamic(container) {
    if (!container) return;
    requestAnimationFrame(() => {
      container.querySelectorAll('.reveal, .reveal-mask').forEach((el, i) => {
        el.style.transitionDelay = `${Math.min(i * 45, 240)}ms`;
        el.classList.add('is-visible');
      });
    });
  }

  // Expose shared utilities globally
  window.ValenUI = {
    ICONS,
    escapeHtml,
    statusClass,
    buildWhatsAppHref,
    showToast,
    renderPropertyCard,
    renderMosaicCard,
    openLightbox,
    openModal,
    closeModal,
    validateForm,
    revealDynamic
  };

  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollMotion();
    initAccordions();
    initCarousels();
  });
})();
