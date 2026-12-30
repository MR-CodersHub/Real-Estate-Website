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
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01a8.22 8.22 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.69 8.23-8.23 8.23zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.06 0 1.22.89 2.39 1.01 2.56.12.16 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29z"/></svg>',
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
    const cfg = window.VALEN_CONFIG || { whatsappNumber: '919876543210' };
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

    // Profile / Account Dropdown (click toggle, outside close, Escape close, Enter/Space native button)
    document.querySelectorAll('.profile-dropdown').forEach((pd) => {
      const trigger = pd.querySelector('.profile-trigger');
      if (!trigger) return;
      const closeMenu = () => {
        pd.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
      };
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = pd.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(isOpen));
      });
      pd.querySelectorAll('.profile-menu__link').forEach((item) => {
        item.addEventListener('click', closeMenu);
      });
      document.addEventListener('click', (e) => {
        if (!pd.contains(e.target)) closeMenu();
      });
      pd.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && pd.classList.contains('is-open')) {
          closeMenu();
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
      const closeDrawer = (restoreFocus = true) => {
        if (!drawer.classList.contains('is-open')) return;
        drawer.classList.remove('is-open');
        drawer.setAttribute('aria-hidden', 'true');
        toggleBtn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('no-scroll');
        if (restoreFocus && toggleBtn.offsetParent !== null) {
          toggleBtn.focus();
        }
      };
      const syncDrawerViewport = () => {
        if (window.innerWidth > 1024 && drawer.classList.contains('is-open')) {
          closeDrawer(false);
        }
      };
      toggleBtn.addEventListener('click', openDrawer);
      closeBtns.forEach((b) => b.addEventListener('click', () => closeDrawer(true)));
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer(true);
      });
      const desktopMq = window.matchMedia('(min-width: 1025px)');
      if (typeof desktopMq.addEventListener === 'function') {
        desktopMq.addEventListener('change', (e) => {
          if (e.matches) closeDrawer(false);
        });
      } else if (typeof desktopMq.addListener === 'function') {
        desktopMq.addListener((e) => {
          if (e.matches) closeDrawer(false);
        });
      }
      window.addEventListener('resize', syncDrawerViewport, { passive: true });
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
        setTimeout(() => { location.href = href; }, 260);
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

    // Subtle scroll parallax + hero depth curtain (disabled on small screens / reduced motion)
    if (!prefersReduced && window.innerWidth > 900) {
      const parallaxEls = document.querySelectorAll('[data-parallax]');
      const heroEl = document.querySelector('.hero-cinematic');
      if (parallaxEls.length || heroEl) {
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
          if (heroEl) {
            const hRect = heroEl.getBoundingClientRect();
            const progress = Math.max(0, Math.min(1, -hRect.top / Math.max(hRect.height, 1)));
            heroEl.style.setProperty('--hero-scroll', progress.toFixed(3));
          }
          ticking = false;
        };
        window.addEventListener('scroll', () => {
          if (!ticking) {
            requestAnimationFrame(update);
            ticking = true;
          }
        }, { passive: true });
        update();
      }
    }

    // Pointer-tracking bronze sheen & glass hover ring (desktop fine pointer only)
    if (!prefersReduced && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const initSpotlight = (root = document) => {
        const sel = '.mosaic-card, .prop-card__media, .svc-card__media, .project-card__media, .spec-card';
        root.querySelectorAll(sel).forEach((card) => {
          if (card.dataset.spotlightBound) return;
          card.dataset.spotlightBound = '1';
          let ring = null;
          if (card.classList.contains('mosaic-card')) {
            ring = document.createElement('span');
            ring.className = 'card-hover-ring';
            ring.setAttribute('aria-hidden', 'true');
            card.appendChild(ring);
          }
          let raf = 0;
          let lastX = 0;
          let lastY = 0;
          card.addEventListener('pointermove', (ev) => {
            const r = card.getBoundingClientRect();
            lastX = ev.clientX - r.left;
            lastY = ev.clientY - r.top;
            if (!raf) {
              raf = requestAnimationFrame(() => {
                card.style.setProperty('--mx', `${lastX.toFixed(0)}px`);
                card.style.setProperty('--my', `${lastY.toFixed(0)}px`);
                if (ring) {
                  ring.style.transform = `translate3d(${(lastX - 29).toFixed(1)}px, ${(lastY - 29).toFixed(1)}px, 0) scale(1)`;
                }
                raf = 0;
              });
            }
          }, { passive: true });
          card.addEventListener('pointerleave', () => {
            if (ring) {
              ring.style.transform = `translate3d(${(lastX - 29).toFixed(1)}px, ${(lastY - 29).toFixed(1)}px, 0) scale(0.72)`;
            }
          }, { passive: true });
        });
      };
      initSpotlight();
      // Re-bind dynamically rendered property/mosaic cards cleanly
      const mo = new MutationObserver((muts) => {
        for (const m of muts) {
          if (m.addedNodes.length) { initSpotlight(); break; }
        }
      });
      mo.observe(document.body, { childList: true, subtree: true });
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
      const tabs = Array.from(root.querySelectorAll('[data-carousel-goto]'));
      const counterEl = root.querySelector('[data-carousel-counter]');
      if (!slides.length || root.dataset.carouselBound === 'true') return;
      root.dataset.carouselBound = 'true';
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
        tabs.forEach((t, i) => {
          const active = i === idx;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-pressed', String(active));
        });
        if (counterEl) {
          counterEl.innerHTML = `<strong>${String(idx + 1).padStart(2, '0')}</strong> / ${String(slides.length).padStart(2, '0')}`;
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

      tabs.forEach((tab) => tab.addEventListener('click', () => {
        show(Number(tab.getAttribute('data-carousel-goto')) || 0);
        restart();
      }));

      root.querySelector('[data-carousel-prev]')?.addEventListener('click', () => { show(idx - 1); restart(); });
      root.querySelector('[data-carousel-next]')?.addEventListener('click', () => { show(idx + 1); restart(); });
      show(0);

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

  /* ------------------------------------------------------------------------
     Custom Accessible Dropdown for Hero Search Bar (Arrow + Padded Options)
     ------------------------------------------------------------------------ */
  function initCustomSearchSelects() {
    const selects = Array.from(document.querySelectorAll('.search-bar__field select'));
    if (!selects.length) return;

    const closeAll = (except) => {
      document.querySelectorAll('.cs-select.is-open').forEach((wrap) => {
        if (wrap === except) return;
        wrap.classList.remove('is-open');
        wrap.closest('.search-bar__field')?.classList.remove('is-dropdown-open');
        wrap.querySelector('.cs-select__trigger')?.setAttribute('aria-expanded', 'false');
      });
    };

    selects.forEach((select) => {
      if (select.dataset.csEnhanced === 'true') return;
      select.dataset.csEnhanced = 'true';

      const field = select.closest('.search-bar__field');
      const wrap = document.createElement('div');
      wrap.className = 'cs-select';

      const listId = `${select.id || 'cs'}-listbox`;
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'cs-select__trigger';
      trigger.setAttribute('aria-haspopup', 'listbox');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute('aria-controls', listId);
      if (select.id) {
        const lbl = document.querySelector(`label[for="${select.id}"]`);
        if (lbl) {
          if (!lbl.id) lbl.id = `${select.id}-label`;
          trigger.setAttribute('aria-labelledby', `${lbl.id} ${select.id}-val`);
          lbl.addEventListener('click', (e) => {
            e.preventDefault();
            trigger.focus();
            toggleMenu();
          });
        }
      }

      const valSpan = document.createElement('span');
      valSpan.className = 'cs-select__value';
      if (select.id) valSpan.id = `${select.id}-val`;
      valSpan.textContent = select.options[select.selectedIndex]?.textContent || '';

      const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      arrow.setAttribute('class', 'cs-select__arrow');
      arrow.setAttribute('viewBox', '0 0 24 24');
      arrow.setAttribute('fill', 'none');
      arrow.setAttribute('stroke', 'currentColor');
      arrow.setAttribute('stroke-width', '2');
      arrow.setAttribute('stroke-linecap', 'round');
      arrow.setAttribute('stroke-linejoin', 'round');
      arrow.setAttribute('aria-hidden', 'true');
      arrow.innerHTML = '<path d="M6 9l6 6 6-6"/>';

      trigger.appendChild(valSpan);
      trigger.appendChild(arrow);

      const menu = document.createElement('div');
      menu.className = 'cs-select__menu';
      menu.id = listId;
      menu.setAttribute('role', 'listbox');

      const optionButtons = Array.from(select.options).map((opt, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cs-select__option' + (idx === select.selectedIndex ? ' is-selected' : '');
        btn.setAttribute('role', 'option');
        btn.setAttribute('aria-selected', String(idx === select.selectedIndex));
        btn.dataset.value = opt.value;
        btn.dataset.index = String(idx);
        btn.textContent = opt.textContent;
        menu.appendChild(btn);
        return btn;
      });

      const syncFromNative = () => {
        const curIdx = select.selectedIndex;
        valSpan.textContent = select.options[curIdx]?.textContent || '';
        optionButtons.forEach((btn, idx) => {
          const active = idx === curIdx;
          btn.classList.toggle('is-selected', active);
          btn.setAttribute('aria-selected', String(active));
        });
      };

      const setOpen = (open, focusSelected = false) => {
        if (open) {
          closeAll(wrap);
          wrap.classList.add('is-open');
          field?.classList.add('is-dropdown-open');
          trigger.setAttribute('aria-expanded', 'true');
          if (focusSelected) {
            const target = optionButtons[select.selectedIndex] || optionButtons[0];
            target?.focus();
          }
        } else {
          wrap.classList.remove('is-open');
          field?.classList.remove('is-dropdown-open');
          trigger.setAttribute('aria-expanded', 'false');
        }
      };

      const toggleMenu = (focusSelected = false) => {
        setOpen(!wrap.classList.contains('is-open'), focusSelected);
      };

      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMenu(false);
      });

      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          setOpen(true, true);
        } else if (e.key === 'Escape') {
          setOpen(false);
        }
      });

      optionButtons.forEach((btn, idx) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          select.selectedIndex = idx;
          select.dispatchEvent(new Event('change', { bubbles: true }));
          syncFromNative();
          setOpen(false);
          trigger.focus();
        });
        btn.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            optionButtons[(idx + 1) % optionButtons.length]?.focus();
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            optionButtons[(idx - 1 + optionButtons.length) % optionButtons.length]?.focus();
          } else if (e.key === 'Home') {
            e.preventDefault();
            optionButtons[0]?.focus();
          } else if (e.key === 'End') {
            e.preventDefault();
            optionButtons[optionButtons.length - 1]?.focus();
          } else if (e.key === 'Escape') {
            e.preventDefault();
            setOpen(false);
            trigger.focus();
          }
        });
      });

      select.addEventListener('change', syncFromNative);
      select.parentNode.insertBefore(wrap, select);
      select.classList.add('cs-select__native');
      select.setAttribute('tabindex', '-1');
      wrap.appendChild(select);
      wrap.appendChild(trigger);
      wrap.appendChild(menu);
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.cs-select')) closeAll(null);
    });
  }

  /* ------------------------------------------------------------------------
     Home Stats 3D Book-Spine Shelf Accordion (Click / Hover / Keyboard / Auto)
     ------------------------------------------------------------------------ */
  function initStatsShelf() {
    const shelf = document.querySelector('.home-stats__shelf');
    if (!shelf) return;
    const books = [...shelf.querySelectorAll('[data-stat-book]')];
    if (!books.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let current = Math.max(0, books.findIndex((b) => b.classList.contains('is-active')));
    let timer = null;
    let inView = false;
    let userPaused = false;

    const activate = (idx) => {
      current = ((idx % books.length) + books.length) % books.length;
      books.forEach((b, i) => {
        const active = i === current;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    };

    const stopAuto = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };

    const startAuto = () => {
      stopAuto();
      if (prefersReduced || userPaused || !inView || window.innerWidth <= 900) return;
      timer = setInterval(() => activate(current + 1), 3400);
    };

    books.forEach((book, idx) => {
      book.addEventListener('click', () => activate(idx));
      book.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse' && window.innerWidth > 900) activate(idx);
      });
      book.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate(idx);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          const next = (idx + 1) % books.length;
          activate(next);
          books[next].focus();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = (idx - 1 + books.length) % books.length;
          activate(prev);
          books[prev].focus();
        }
      });
    });

    shelf.addEventListener('pointerenter', () => { userPaused = true; stopAuto(); });
    shelf.addEventListener('pointerleave', () => { userPaused = false; startAuto(); });
    shelf.addEventListener('focusin', () => { userPaused = true; stopAuto(); });
    shelf.addEventListener('focusout', () => { userPaused = false; startAuto(); });

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          inView = entry.isIntersecting;
          if (inView) startAuto();
          else stopAuto();
        });
      }, { threshold: 0.25 });
      obs.observe(shelf);
    } else {
      inView = true;
      startAuto();
    }

    window.addEventListener('resize', () => {
      if (window.innerWidth <= 900) stopAuto();
      else startAuto();
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Asset Classes Scatter Cluster Animation (Clusters at center → Scatters on view)
     ------------------------------------------------------------------------ */
  function initSpecScatter() {
    const stage = document.querySelector('[data-spec-scatter]');
    if (!stage) return;
    const cards = [...stage.querySelectorAll('.spec-scatter__card')];
    if (!cards.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rotations = [-9, 8, -5, 7, -6];

    if (prefersReduced || window.innerWidth <= 980 || !('IntersectionObserver' in window)) {
      stage.classList.add('is-scattered');
      return;
    }

    // Compute exact offset vector pulling each card cleanly to dead-center stack
    const computeOffsets = () => {
      if (window.innerWidth <= 980) {
        stage.classList.add('is-scattered');
        return;
      }
      const sr = stage.getBoundingClientRect();
      const scx = sr.left + sr.width / 2;
      const scy = sr.top + sr.height / 2;
      // Temporarily measure resting positions without current scatter transform
      const wasScattered = stage.classList.contains('is-scattered');
      stage.classList.add('is-scattered');
      const prevTrans = cards.map((c) => c.style.transition);
      cards.forEach((c) => { c.style.transition = 'none'; });
      void stage.offsetHeight;

      cards.forEach((card, i) => {
        const cr = card.getBoundingClientRect();
        const ccx = cr.left + cr.width / 2;
        const ccy = cr.top + cr.height / 2;
        const jitterX = [0, 10, -14, 16, -6][i] || 0;
        const jitterY = [-8, 12, 10, -10, 4][i] || 0;
        card.style.setProperty('--cx', `${(scx - ccx + jitterX).toFixed(1)}px`);
        card.style.setProperty('--cy', `${(scy - ccy + jitterY).toFixed(1)}px`);
        card.style.setProperty('--rot', `${rotations[i] || 0}deg`);
      });

      void stage.offsetHeight;
      cards.forEach((c, i) => { c.style.transition = prevTrans[i]; });
      if (!wasScattered) stage.classList.remove('is-scattered');
    };

    computeOffsets();

    let timer = null;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (timer) clearTimeout(timer);
          timer = setTimeout(() => stage.classList.add('is-scattered'), 140);
        } else {
          if (timer) clearTimeout(timer);
          stage.classList.remove('is-scattered');
        }
      });
    }, { threshold: 0.22 });
    obs.observe(stage);

    let rRaf = 0;
    window.addEventListener('resize', () => {
      if (rRaf) cancelAnimationFrame(rRaf);
      rRaf = requestAnimationFrame(computeOffsets);
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Shared-Element FLIP Expand-to-Fullscreen Card Showcase
     Applies cleanly to Service cards, Project cards & Property card photos
     ------------------------------------------------------------------------ */
  function initFlipShowcase() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let overlay = null;
    let activeCard = null;
    let activeGrid = null;
    let isAnimating = false;

    const ensureOverlay = () => {
      if (overlay) return overlay;
      overlay = document.createElement('div');
      overlay.className = 'flip-showcase';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-hidden', 'true');
      overlay.innerHTML = `
        <div class="flip-showcase__backdrop" data-flip-close></div>
        <div class="flip-showcase__panel">
          <div class="flip-showcase__topbar">
            <span class="flip-showcase__eyebrow" data-flip-eyebrow></span>
            <button type="button" class="flip-showcase__close" data-flip-close aria-label="Close expanded view">
              <span>Close</span>
              ${ICONS.close}
            </button>
          </div>
          <div class="flip-showcase__grid">
            <div class="flip-showcase__copy">
              <div class="flip-showcase__meta" data-flip-meta></div>
              <h2 class="flip-showcase__title" data-flip-title></h2>
              <div class="flip-showcase__price" data-flip-price></div>
              <p class="flip-showcase__desc" data-flip-desc></p>
              <div class="flip-showcase__specs" data-flip-specs></div>
              <div class="flip-showcase__actions">
                <a class="btn btn--primary" data-flip-cta href="#"></a>
                <button type="button" class="btn btn--outline" data-flip-close>Back to Grid</button>
              </div>
            </div>
            <div class="flip-showcase__media">
              <img data-flip-img src="" alt="" />
            </div>
          </div>
        </div>`;
      document.body.appendChild(overlay);
      overlay.querySelectorAll('[data-flip-close]').forEach((el) => el.addEventListener('click', closeShowcase));
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeShowcase();
      });
      return overlay;
    };

    const extractData = (card) => {
      if (card.classList.contains('svc-card')) {
        const badge = card.querySelector('.svc-card__badge')?.textContent?.trim() || '';
        const tag = card.querySelector('.svc-card__tag')?.textContent?.trim() || 'Advisory Service';
        const title = card.querySelector('.svc-card__title')?.textContent?.trim() || '';
        const desc = card.querySelector('.svc-card__text')?.textContent?.trim() || '';
        const img = card.querySelector('.svc-card__media img');
        const link = card.querySelector('.svc-card__foot a');
        return {
          eyebrow: `${badge ? badge + ' · ' : ''}${tag}`,
          meta: 'VALEN Estates Advisory Discipline',
          title,
          price: '',
          desc,
          specs: ['Tailored Mandate', 'End-to-End Execution', 'Direct Advisor Desk'],
          imgSrc: img?.getAttribute('src') || '',
          imgAlt: img?.getAttribute('alt') || title,
          ctaHref: link?.getAttribute('href') || 'contact.html',
          ctaLabel: 'Enquire About Service'
        };
      }
      if (card.classList.contains('project-card')) {
        const cat = card.querySelector('.prop-card__type-tag')?.textContent?.trim() || 'Development';
        const status = card.querySelector('.status-badge')?.textContent?.trim() || '';
        const loc = card.querySelector('.project-card__body .meta-text')?.textContent?.trim() || '';
        const title = card.querySelector('.project-card__body h3')?.textContent?.trim() || '';
        const desc = card.querySelector('.project-card__body .lead-copy')?.textContent?.trim() || '';
        const img = card.querySelector('.project-card__media img');
        const link = card.querySelector('a[href]');
        const progText = [...card.querySelectorAll('.project-card__body span')].map((s) => s.textContent.trim()).find((t) => /^\d+%$/.test(t));
        const specs = [cat];
        if (status) specs.push(status);
        if (progText) specs.push(`Progress: ${progText}`);
        return {
          eyebrow: `${cat}${status ? ' · ' + status : ''}`,
          meta: loc,
          title,
          price: '',
          desc,
          specs,
          imgSrc: img?.getAttribute('src') || '',
          imgAlt: img?.getAttribute('alt') || title,
          ctaHref: link?.getAttribute('href') || 'contact.html',
          ctaLabel: 'Schedule a Briefing'
        };
      }
      // Property card
      const idxMeta = card.querySelector('.prop-card__index')?.textContent?.trim() || '';
      const type = card.querySelector('.prop-card__type-tag')?.textContent?.trim() || '';
      const status = card.querySelector('.status-badge')?.textContent?.trim() || '';
      const title = card.querySelector('.prop-card__title')?.textContent?.trim() || '';
      const loc = card.querySelector('.prop-card__location')?.textContent?.trim() || '';
      const desc = card.querySelector('.prop-card__excerpt')?.textContent?.trim() || '';
      const price = card.querySelector('.prop-card__price')?.textContent?.replace(/\s+/g, ' ').trim() || '';
      const specs = [...card.querySelectorAll('.prop-card__specs > span')].map((s) => s.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean);
      const img = card.querySelector('.prop-card__media img');
      const link = card.querySelector('.prop-card__title a') || card.querySelector('.prop-card__media');
      return {
        eyebrow: `${idxMeta ? idxMeta + ' · ' : ''}${type}${status ? ' · ' + status : ''}`,
        meta: loc,
        title,
        price,
        desc: desc || `${title} in ${loc}. Inspect full floor plans, gallery images, specifications, and location context in the property dossier.`,
        specs,
        imgSrc: img?.getAttribute('src') || '',
        imgAlt: img?.getAttribute('alt') || title,
        ctaHref: link?.getAttribute('href') || 'properties.html',
        ctaLabel: 'Open Full Dossier'
      };
    };

    const openShowcase = (card) => {
      if (isAnimating || !card) return;
      isAnimating = true;
      const ui = ensureOverlay();
      const panel = ui.querySelector('.flip-showcase__panel');
      const data = extractData(card);

      ui.querySelector('[data-flip-eyebrow]').textContent = data.eyebrow;
      ui.querySelector('[data-flip-meta]').textContent = data.meta;
      ui.querySelector('[data-flip-title]').textContent = data.title;
      const priceEl = ui.querySelector('[data-flip-price]');
      priceEl.textContent = data.price;
      priceEl.style.display = data.price ? 'block' : 'none';
      ui.querySelector('[data-flip-desc]').textContent = data.desc;
      ui.querySelector('[data-flip-specs]').innerHTML = data.specs.map((s) => `<span class="flip-showcase__chip">${escapeHtml(s)}</span>`).join('');
      const imgEl = ui.querySelector('[data-flip-img]');
      imgEl.src = data.imgSrc;
      imgEl.alt = data.imgAlt;
      const cta = ui.querySelector('[data-flip-cta]');
      cta.href = data.ctaHref;
      cta.innerHTML = `${escapeHtml(data.ctaLabel)} ${ICONS.arrowRight}`;

      activeCard = card;
      activeGrid = card.closest('.svc-grid, .project-grid, .listings-grid, .grid-3, .grid-2');
      const origin = card.getBoundingClientRect();

      ui.classList.remove('is-content-ready');
      panel.style.transition = 'none';
      panel.style.transform = 'none';
      ui.classList.add('is-open');
      ui.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');

      if (activeGrid) activeGrid.classList.add('has-flip-open');
      card.classList.add('is-flip-source');

      if (prefersReduced) {
        ui.classList.add('is-content-ready');
        isAnimating = false;
        ui.querySelector('.flip-showcase__close')?.focus();
        return;
      }

      const finalRect = panel.getBoundingClientRect();
      const dx = (origin.left + origin.width / 2) - (finalRect.left + finalRect.width / 2);
      const dy = (origin.top + origin.height / 2) - (finalRect.top + finalRect.height / 2);
      const sx = Math.max(0.18, origin.width / Math.max(finalRect.width, 1));
      const sy = Math.max(0.18, origin.height / Math.max(finalRect.height, 1));

      panel.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
      void panel.offsetWidth;

      requestAnimationFrame(() => {
        panel.style.transition = 'transform 580ms cubic-bezier(0.22, 1, 0.36, 1)';
        panel.style.transform = 'translate3d(0, 0, 0) scale(1, 1)';
        ui.classList.add('is-content-ready');
        setTimeout(() => {
          isAnimating = false;
          ui.querySelector('.flip-showcase__close')?.focus();
        }, 590);
      });
    };

    const closeShowcase = () => {
      if (!overlay || !overlay.classList.contains('is-open') || isAnimating) return;
      isAnimating = true;
      const ui = overlay;
      const panel = ui.querySelector('.flip-showcase__panel');
      const card = activeCard;
      const grid = activeGrid;

      ui.classList.remove('is-content-ready');

      const finish = () => {
        ui.classList.remove('is-open');
        ui.setAttribute('aria-hidden', 'true');
        panel.style.transition = 'none';
        panel.style.transform = 'none';
        if (grid) grid.classList.remove('has-flip-open');
        if (card) card.classList.remove('is-flip-source');
        document.body.classList.remove('no-scroll');
        activeCard = null;
        activeGrid = null;
        isAnimating = false;
      };

      if (prefersReduced || !card) {
        finish();
        return;
      }

      const origin = card.getBoundingClientRect();
      const finalRect = panel.getBoundingClientRect();
      const dx = (origin.left + origin.width / 2) - (finalRect.left + finalRect.width / 2);
      const dy = (origin.top + origin.height / 2) - (finalRect.top + finalRect.height / 2);
      const sx = Math.max(0.18, origin.width / Math.max(finalRect.width, 1));
      const sy = Math.max(0.18, origin.height / Math.max(finalRect.height, 1));

      panel.style.transition = 'transform 460ms cubic-bezier(0.4, 0, 0.2, 1)';
      panel.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
      setTimeout(finish, 465);
    };

    // Capture phase listener so .prop-card__media opens FLIP smoothly instead of jumping straight to page
    document.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;

      // Case 1: Property card photo thumbnail opens FLIP preview (title / "View" still navigate directly)
      const propMedia = e.target.closest('.prop-card__media');
      if (propMedia) {
        const card = propMedia.closest('.prop-card');
        if (card) {
          e.preventDefault();
          e.stopPropagation();
          openShowcase(card);
        }
        return;
      }

      // Case 2: Service card or Project card body opens FLIP preview (direct links/buttons inside still work)
      if (e.target.closest('a, button')) return;
      const card = e.target.closest('.svc-card, .project-card');
      if (card) {
        e.preventDefault();
        openShowcase(card);
      }
    }, true);
  }

  function initFooterNewsletter() {
    const form = document.querySelector('#footerNewsletterForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateForm(form)) return;
      form.reset();
      showToast('Subscribed — curated property releases and insights from VALEN Estates are on their way.');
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
    initCarousels,
    revealDynamic
  };

  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollMotion();
    initAccordions();
    initCarousels();
    initStatsShelf();
    initSpecScatter();
    initFlipShowcase();
    initCustomSearchSelects();
    initFooterNewsletter();
  });
})();
