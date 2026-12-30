/* ==========================================================================
   VALEN ESTATES — PAGE CONTROLLERS
   ========================================================================== */

(function () {
  const UI = window.ValenUI;
  const Store = window.ValenStore;

  function queryParam(name) {
    return new URLSearchParams(window.location.search).get(name) || '';
  }

  /* ------------------------------------------------------------------------
     01. HOME PAGE
     ------------------------------------------------------------------------ */
  function initHomePage() {
    const mosaicRoot = document.querySelector('#homeMosaicGrid');
    const featuredRoot = document.querySelector('#homeFeaturedRow');
    const searchForm = document.querySelector('#homeSearchForm');
    const quoteRoot = document.querySelector('#homeQuoteSlides');

    const props = Store.getProperties();

    if (mosaicRoot) {
      const slotMap = {
        tall: props.find((p) => p.mosaicSlot === 'tall') || props[0],
        'left-bottom': props.find((p) => p.mosaicSlot === 'left-bottom') || props[1],
        'tr-top': props.find((p) => p.mosaicSlot === 'tr-top') || props[2],
        'tr-mid': props.find((p) => p.mosaicSlot === 'tr-mid') || props[3],
        'bottom-mid': props.find((p) => p.mosaicSlot === 'bottom-mid') || props[4],
        'bottom-right': props.find((p) => p.mosaicSlot === 'bottom-right') || props[5]
      };
      const introHtml = mosaicRoot.querySelector('.mosaic-intro')?.outerHTML || '';
      mosaicRoot.innerHTML = introHtml +
        (slotMap['left-bottom'] ? UI.renderMosaicCard(slotMap['left-bottom'], 'mosaic-slot-left-bottom') : '') +
        (slotMap.tall ? UI.renderMosaicCard(slotMap.tall, 'mosaic-slot-tall') : '') +
        (slotMap['tr-top'] ? UI.renderMosaicCard(slotMap['tr-top'], 'mosaic-slot-tr-top') : '') +
        (slotMap['tr-mid'] ? UI.renderMosaicCard(slotMap['tr-mid'], 'mosaic-slot-tr-mid') : '') +
        (slotMap['bottom-mid'] ? UI.renderMosaicCard(slotMap['bottom-mid'], 'mosaic-slot-bottom-mid') : '') +
        (slotMap['bottom-right'] ? UI.renderMosaicCard(slotMap['bottom-right'], 'mosaic-slot-bottom-right') : '');
      UI.revealDynamic(mosaicRoot);
    }

    if (featuredRoot) {
      const picks = [
        props.find((p) => p.category === 'Commercial') || props[0],
        props.find((p) => p.type === 'Villa' && p.status === 'Available') || props[1],
        props.find((p) => p.type === 'Plot') || props[2]
      ].filter(Boolean);
      featuredRoot.innerHTML = picks.map((p, i) => UI.renderPropertyCard(p, i)).join('');
      UI.revealDynamic(featuredRoot);
    }

    if (quoteRoot && window.VALEN_TESTIMONIALS) {
      const starSvg = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>';
      const items = window.VALEN_TESTIMONIALS.slice(0, 4);
      const getInitials = (name) => {
        const clean = String(name || 'C').replace(/[^a-zA-Z\s]/g, '').trim();
        const parts = clean.split(/\s+/).filter(Boolean);
        return (parts.length >= 2 ? parts[0][0] + parts[parts.length - 1][0] : (parts[0] || 'C').slice(0, 2)).toUpperCase();
      };
      quoteRoot.innerHTML = items.map((t, i) => {
        const rating = Math.max(1, Math.min(5, Number(t.rating || 5)));
        const stars = Array.from({ length: rating }, () => starSvg).join('');
        const tag = String(t.transaction || '').split('·')[0].trim() || 'Client Story';
        const initials = getInitials(t.author);
        return `
        <div class="quote-slide ${i === 0 ? 'is-active' : ''}">
          <div class="review-slide-top">
            <span class="reviews-stars" aria-label="${rating} out of 5 stars">${stars}</span>
            <span class="review-tag">${UI.escapeHtml(tag)}</span>
          </div>
          <blockquote>“${UI.escapeHtml(t.quote)}”</blockquote>
          <div class="review-author-bar">
            <span class="review-avatar">${t.avatar ? `<img src="${UI.escapeHtml(t.avatar)}" alt="${UI.escapeHtml(t.author)}" loading="lazy" />` : UI.escapeHtml(initials)}</span>
            <div class="review-author-meta">
              <span class="quote-slide__name">${UI.escapeHtml(t.author)}</span>
              <span class="quote-slide__role">${UI.escapeHtml(t.context)}</span>
            </div>
          </div>
        </div>`;
      }).join('');

      const tabRail = document.querySelector('#homeQuoteTabs');
      if (tabRail) {
        tabRail.innerHTML = items.map((t, i) => {
          const tag = String(t.transaction || '').split('·')[0].trim() || 'Client Story';
          const initials = getInitials(t.author);
          return `
          <button type="button" class="review-tab ${i === 0 ? 'is-active' : ''}" data-carousel-goto="${i}" aria-pressed="${i === 0 ? 'true' : 'false'}">
            <span class="review-tab__avatar">${t.avatar ? `<img src="${UI.escapeHtml(t.avatar)}" alt="" loading="lazy" />` : UI.escapeHtml(initials)}</span>
            <span class="review-tab__body">
              <span class="review-tab__name">${UI.escapeHtml(t.author)}</span>
              <span class="review-tab__tag">${UI.escapeHtml(tag)}</span>
            </span>
          </button>`;
        }).join('');
      }
      UI.initCarousels?.();
    }

    if (searchForm) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(searchForm);
        const params = new URLSearchParams();
        ['location', 'type', 'budget', 'bedrooms'].forEach((k) => {
          const v = String(fd.get(k) || '').trim();
          if (v) params.set(k, v);
        });
        location.href = `properties.html${params.toString() ? '?' + params.toString() : ''}`;
      });
    }
  }

  /* ------------------------------------------------------------------------
     03. PROPERTIES / LISTINGS PAGE
     ------------------------------------------------------------------------ */
  function initListingsPage() {
    const grid = document.querySelector('#listingsGrid');
    if (!grid) return;

    const countEl = document.querySelector('#resultsCount');
    const locationInput = document.querySelector('#filterLocation');
    const typeSelect = document.querySelector('#filterType');
    const statusSelect = document.querySelector('#filterStatus');
    const budgetSelect = document.querySelector('#filterBudget');
    const bedsSelect = document.querySelector('#filterBeds');
    const areaSelect = document.querySelector('#filterArea');
    const sortSelect = document.querySelector('#sortSelect');
    const resetBtn = document.querySelector('#resetFiltersBtn');
    const pillBtns = document.querySelectorAll('[data-type-pill]');
    const viewBtns = document.querySelectorAll('[data-view-mode]');

    // Hydrate from URL query (sent from Home search bar or category links)
    if (queryParam('location') && locationInput) locationInput.value = queryParam('location');
    if (queryParam('type') && typeSelect) typeSelect.value = queryParam('type');
    if (queryParam('budget') && budgetSelect) budgetSelect.value = queryParam('budget');
    if (queryParam('bedrooms') && bedsSelect) bedsSelect.value = queryParam('bedrooms');
    if (queryParam('status') && statusSelect) statusSelect.value = queryParam('status');

    let currentSort = queryParam('sort') || 'featured';
    if (sortSelect) sortSelect.value = currentSort;

    const syncPills = () => {
      const activeType = typeSelect ? typeSelect.value : '';
      pillBtns.forEach((b) => {
        b.classList.toggle('is-active', b.getAttribute('data-type-pill') === activeType);
      });
    };

    const matchesBudget = (p, budgetKey) => {
      if (!budgetKey) return true;
      if (budgetKey === 'under-2m') return p.priceValue < 2000000;
      if (budgetKey === '2m-4m') return p.priceValue >= 2000000 && p.priceValue <= 4000000;
      if (budgetKey === '4m-plus') return p.priceValue > 4000000;
      return true;
    };

    const matchesArea = (p, areaKey) => {
      if (!areaKey) return true;
      if (areaKey === 'under-3500') return p.areaSqFt < 3500;
      if (areaKey === '3500-6000') return p.areaSqFt >= 3500 && p.areaSqFt <= 6000;
      if (areaKey === '6000-plus') return p.areaSqFt > 6000;
      return true;
    };

    const applyFilters = () => {
      const props = Store.getProperties();
      const qLoc = (locationInput?.value || '').trim().toLowerCase();
      const qType = typeSelect?.value || '';
      const qStatus = statusSelect?.value || '';
      const qBudget = budgetSelect?.value || '';
      const qBeds = Number(bedsSelect?.value || 0);
      const qArea = areaSelect?.value || '';
      const sortMode = sortSelect?.value || 'featured';

      let filtered = props.filter((p) => {
        if (qLoc && !`${p.title} ${p.location} ${p.city} ${p.category} ${p.type}`.toLowerCase().includes(qLoc)) return false;
        if (qType && p.type !== qType) return false;
        if (qStatus && p.status !== qStatus) return false;
        if (!matchesBudget(p, qBudget)) return false;
        if (qBeds > 0 && (Number(p.bedrooms) || 0) < qBeds) return false;
        if (!matchesArea(p, qArea)) return false;
        return true;
      });

      if (sortMode === 'price-asc') filtered.sort((a, b) => a.priceValue - b.priceValue);
      else if (sortMode === 'price-desc') filtered.sort((a, b) => b.priceValue - a.priceValue);
      else if (sortMode === 'area-desc') filtered.sort((a, b) => b.areaSqFt - a.areaSqFt);
      else if (sortMode === 'newest') filtered.sort((a, b) => (b.addedOrder || 0) - (a.addedOrder || 0));
      else filtered.sort((a, b) => Number(b.featured) - Number(a.featured) || (b.addedOrder || 0) - (a.addedOrder || 0));

      syncPills();
      if (countEl) {
        countEl.innerHTML = `Showing <strong>${filtered.length}</strong> of <strong>${props.length}</strong> properties`;
      }

      if (!filtered.length) {
        grid.innerHTML = `
          <div class="empty-state">
            <h3>No properties match these filters.</h3>
            <p>Try broadening the location, price bracket, or bedroom count to explore our full portfolio.</p>
            <button type="button" class="btn btn--outline" id="emptyResetBtn">Reset All Filters</button>
          </div>`;
        grid.querySelector('#emptyResetBtn')?.addEventListener('click', resetAll);
        return;
      }

      grid.innerHTML = filtered.map((p, i) => UI.renderPropertyCard(p, i)).join('');
      UI.revealDynamic(grid);
    };

    const resetAll = () => {
      if (locationInput) locationInput.value = '';
      if (typeSelect) typeSelect.value = '';
      if (statusSelect) statusSelect.value = '';
      if (budgetSelect) budgetSelect.value = '';
      if (bedsSelect) bedsSelect.value = '';
      if (areaSelect) areaSelect.value = '';
      if (sortSelect) sortSelect.value = 'featured';
      applyFilters();
    };

    [locationInput, typeSelect, statusSelect, budgetSelect, bedsSelect, areaSelect, sortSelect].forEach((el) => {
      if (!el) return;
      el.addEventListener(el.tagName === 'INPUT' ? 'input' : 'change', applyFilters);
    });

    pillBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (typeSelect) typeSelect.value = btn.getAttribute('data-type-pill') || '';
        applyFilters();
      });
    });

    resetBtn?.addEventListener('click', resetAll);

    viewBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-view-mode');
        viewBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        grid.classList.toggle('listings-grid--list', mode === 'list');
      });
    });

    // Quick Site Visit form inside Listings page
    const quickVisit = document.querySelector('#listingsVisitForm');
    if (quickVisit) {
      const refSelect = quickVisit.querySelector('[name="propertyRef"]');
      if (refSelect) {
        refSelect.innerHTML = '<option value="General Portfolio Viewing">General Portfolio Viewing</option>' +
          Store.getProperties().map((p) => `<option value="${UI.escapeHtml(p.id + ' · ' + p.title)}">${UI.escapeHtml(p.id + ' · ' + p.title)}</option>`).join('');
      }
      bindVisitForm(quickVisit);
    }

    applyFilters();
  }

  /* ------------------------------------------------------------------------
     04. PROPERTY DETAILS PAGE (Dynamic ?id=...)
     ------------------------------------------------------------------------ */
  function initPropertyDetailPage() {
    const root = document.querySelector('#propertyDetailRoot');
    if (!root) return;

    const p = Store.getPropertyById(queryParam('id'));
    if (!p) return;

    document.title = `${p.title} — VALEN Estates`;
    const heroTitle = document.querySelector('#detailBreadcrumbTitle');
    if (heroTitle) heroTitle.textContent = p.title;

    const agent = (window.VALEN_AGENTS || []).find((a) => a.id === p.agentId) || (window.VALEN_AGENTS || [])[0];
    const images = p.images && p.images.length ? p.images : ['assets/images/prop-cliffside-villa.jpg'];
    const captions = images.map((_, i) => `${p.title} — View ${i + 1}`);

    root.innerHTML = `
      <div class="detail-header reveal is-visible">
        <div>
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;align-items:center;margin-bottom:0.85rem;">
            <span class="eyebrow">${UI.escapeHtml(p.id)} · ${UI.escapeHtml(p.category)} · ${UI.escapeHtml(p.type)}</span>
            <span class="status-badge ${UI.statusClass(p.status)}">${UI.escapeHtml(p.status)}</span>
          </div>
          <h1 class="section-heading">${UI.escapeHtml(p.title)}</h1>
          <p class="lead-copy" style="margin-top:0.65rem;">${UI.escapeHtml(p.subtitle)} — ${UI.escapeHtml(p.location)}, ${UI.escapeHtml(p.city)}.</p>
        </div>
        <div style="text-align:right;">
          <div class="meta-text" style="text-transform:uppercase;letter-spacing:0.18em;margin-bottom:0.25rem;">${UI.escapeHtml(p.priceSuffix || 'Guide Price')}</div>
          <div class="detail-price">${UI.escapeHtml(p.priceLabel)}</div>
        </div>
      </div>

      <div class="detail-gallery reveal is-visible">
        <div class="detail-gallery__main" id="galleryMainTrigger" role="button" tabindex="0" aria-label="Open full image gallery">
          <img id="galleryMainImg" src="${UI.escapeHtml(images[0])}" alt="${UI.escapeHtml(p.title)}" />
          <span class="detail-gallery__expand">Open Lightbox · ${images.length} Views</span>
        </div>
        <div class="detail-gallery__thumbs">
          ${images.slice(0, 4).map((src, i) => `
            <button type="button" class="detail-gallery__thumb ${i === 0 ? 'is-active' : ''}" data-thumb-idx="${i}" aria-label="View image ${i + 1}">
              <img src="${UI.escapeHtml(src)}" alt="${UI.escapeHtml(p.title)} thumbnail ${i + 1}" loading="lazy" />
            </button>
          `).join('')}
        </div>
      </div>

      <div class="detail-layout">
        <div>
          <div class="specs-grid">
            <div class="spec-box"><div class="spec-box__label">Floor / Land Area</div><div class="spec-box__value">${Number(p.areaSqFt || 0).toLocaleString()} sq ft</div></div>
            <div class="spec-box"><div class="spec-box__label">Bedrooms</div><div class="spec-box__value">${p.bedrooms > 0 ? UI.escapeHtml(p.bedrooms) : '—'}</div></div>
            <div class="spec-box"><div class="spec-box__label">Bathrooms</div><div class="spec-box__value">${p.bathrooms > 0 ? UI.escapeHtml(p.bathrooms) : '—'}</div></div>
            <div class="spec-box"><div class="spec-box__label">Parking / Year</div><div class="spec-box__value">${UI.escapeHtml(p.parking || 0)} · ${UI.escapeHtml(p.yearBuilt || '—')}</div></div>
          </div>

          <section style="margin-bottom:3rem;">
            <span class="eyebrow eyebrow--line">Architectural Overview</span>
            <h2 class="sub-heading" style="margin:0.85rem 0 1rem;">Property Narrative</h2>
            <p class="lead-copy">${UI.escapeHtml(p.description)}</p>
            <div class="split-editorial__pillars" style="margin-top:1.75rem;">
              ${(p.overviewHighlights || []).map((h) => `<div class="pillar-item">${UI.escapeHtml(h)}</div>`).join('')}
            </div>
          </section>

          <section style="margin-bottom:3rem;">
            <span class="eyebrow eyebrow--line">Specifications & Features</span>
            <h2 class="sub-heading" style="margin:0.85rem 0 1.25rem;">Amenities</h2>
            <div class="amenities-grid">
              ${(p.amenities || []).map((a) => `<div class="amenity-item">${UI.escapeHtml(a)}</div>`).join('')}
            </div>
          </section>

          <section style="margin-bottom:3rem;">
            <span class="eyebrow eyebrow--line">Technical Dossier</span>
            <h2 class="sub-heading" style="margin:0.85rem 0 1.25rem;">Floor Plans & Specifications</h2>
            <div class="tabs-bar" id="detailTabs">
              ${(p.floorPlans || []).map((fp, i) => `
                <button type="button" class="tab-btn ${i === 0 ? 'is-active' : ''}" data-fp-tab="${i}">${UI.escapeHtml(fp.label)}</button>
              `).join('')}
              <button type="button" class="tab-btn" data-fp-tab="specs">Full Specifications</button>
            </div>
            <div id="detailTabContent"></div>
          </section>

          <section>
            <span class="eyebrow eyebrow--line">Location Context</span>
            <h2 class="sub-heading" style="margin:0.85rem 0 1.25rem;">Location Map & Nearby Facilities</h2>
            <div class="map-embed">
              <iframe
                title="Google Map for ${UI.escapeHtml(p.title)}"
                src="https://maps.google.com/maps?q=${encodeURIComponent(p.location + ', ' + p.city)}&amp;t=&amp;z=13&amp;ie=UTF8&amp;iwloc=&amp;output=embed"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                allowfullscreen
              ></iframe>
              <div class="map-embed__bar">
                <span class="meta-text">${UI.escapeHtml(p.location)} · ${UI.escapeHtml(p.city)}</span>
                <a class="btn btn--sm btn--outline" target="_blank" rel="noopener" href="https://maps.google.com/?q=${encodeURIComponent(p.location + ' ' + p.city)}">Open in Google Maps</a>
              </div>
            </div>
            <div class="nearby-list">
              ${(p.nearby || []).map((n) => `<div class="nearby-item"><span>${UI.escapeHtml(n.place)}</span><span>${UI.escapeHtml(n.distance)}</span></div>`).join('')}
            </div>
          </section>
        </div>

        <aside class="detail-sidebar">
          <div class="sidebar-card">
            <span class="eyebrow">Assigned Advisor</span>
            ${agent ? `
              <div class="agent-mini" style="margin-top:1.1rem;">
                <img src="${UI.escapeHtml(agent.image)}" alt="${UI.escapeHtml(agent.name)}" loading="lazy" />
                <div>
                  <h3 style="font-family:var(--font-serif);font-size:1.35rem;color:var(--text-white);font-weight:400;">${UI.escapeHtml(agent.name)}</h3>
                  <p class="meta-text">${UI.escapeHtml(agent.location)}</p>
                  <p class="meta-text" style="color:var(--accent-bronze-light);margin-top:0.25rem;">${UI.escapeHtml(agent.phone)}</p>
                </div>
              </div>
              <div style="display:flex;flex-direction:column;gap:0.65rem;">
                <a href="${UI.buildWhatsAppHref('Hello, I am interested in ' + p.id + ' (' + p.title + '). Please share the dossier.')}" target="_blank" rel="noopener" class="btn btn--bronze" style="width:100%;">WhatsApp Enquiry</a>
                <a href="${UI.escapeHtml(window.VALEN_CONFIG.telHref)}" class="btn btn--outline" style="width:100%;">Direct Call · +91 9876543210</a>
              </div>
            ` : ''}
          </div>

          <div class="sidebar-card">
            <div class="tabs-bar" style="margin-bottom:1.25rem;">
              <button type="button" class="tab-btn is-active" data-sidebar-tab="enquiry">Enquire</button>
              <button type="button" class="tab-btn" data-sidebar-tab="visit">Book Site Visit</button>
            </div>

            <form id="detailEnquiryForm" novalidate>
              <input type="hidden" name="propertyRef" value="${UI.escapeHtml(p.id + ' · ' + p.title)}" />
              <div class="form-group" style="margin-bottom:0.9rem;">
                <label class="form-label" for="deName">Full Name <span class="req">*</span></label>
                <input class="form-control" id="deName" name="name" type="text" required placeholder="Your name" />
                <div class="form-error"></div>
              </div>
              <div class="form-group" style="margin-bottom:0.9rem;">
                <label class="form-label" for="deEmail">Email <span class="req">*</span></label>
                <input class="form-control" id="deEmail" name="email" type="email" required placeholder="you@domain.com" />
                <div class="form-error"></div>
              </div>
              <div class="form-group" style="margin-bottom:0.9rem;">
                <label class="form-label" for="dePhone">Phone <span class="req">*</span></label>
                <input class="form-control" id="dePhone" name="phone" type="tel" required placeholder="+91 9876543210" />
                <div class="form-error"></div>
              </div>
              <div class="form-group" style="margin-bottom:1rem;">
                <label class="form-label" for="deMsg">Message <span class="req">*</span></label>
                <textarea class="form-control" id="deMsg" name="message" required rows="3">I would like more details about ${UI.escapeHtml(p.title)} (${UI.escapeHtml(p.id)}).</textarea>
                <div class="form-error"></div>
              </div>
              <button type="submit" class="btn btn--primary" style="width:100%;">Submit Enquiry</button>
              
              <div class="form-feedback"></div>
            </form>

            <form id="detailVisitForm" style="display:none;" novalidate>
              <input type="hidden" name="propertyRef" value="${UI.escapeHtml(p.id + ' · ' + p.title)}" />
              <div class="form-group" style="margin-bottom:0.9rem;">
                <label class="form-label" for="dvName">Full Name <span class="req">*</span></label>
                <input class="form-control" id="dvName" name="name" type="text" required placeholder="Your name" />
                <div class="form-error"></div>
              </div>
              <div class="form-group" style="margin-bottom:0.9rem;">
                <label class="form-label" for="dvEmail">Email <span class="req">*</span></label>
                <input class="form-control" id="dvEmail" name="email" type="email" required placeholder="you@domain.com" />
                <div class="form-error"></div>
              </div>
              <div class="form-group" style="margin-bottom:0.9rem;">
                <label class="form-label" for="dvPhone">Phone <span class="req">*</span></label>
                <input class="form-control" id="dvPhone" name="phone" type="tel" required placeholder="+91 9876543210" />
                <div class="form-error"></div>
              </div>
              <div class="form-grid" style="margin-bottom:0.9rem;">
                <div class="form-group">
                  <label class="form-label" for="dvDate">Date <span class="req">*</span></label>
                  <input class="form-control" id="dvDate" name="preferredDate" type="date" data-future-date required />
                  <div class="form-error"></div>
                </div>
                <div class="form-group">
                  <label class="form-label" for="dvTime">Time <span class="req">*</span></label>
                  <select class="form-control" id="dvTime" name="preferredTime" required>
                    <option value="">Select</option>
                    <option>10:00</option>
                    <option>12:00</option>
                    <option>15:00</option>
                    <option>17:00</option>
                  </select>
                  <div class="form-error"></div>
                </div>
              </div>
              <div class="form-group" style="margin-bottom:1rem;">
                <label class="form-label" for="dvNotes">Notes</label>
                <textarea class="form-control" id="dvNotes" name="notes" rows="2" placeholder="Optional preferences..."></textarea>
                <div class="form-error"></div>
              </div>
              <button type="submit" class="btn btn--primary" style="width:100%;">Request Site Visit</button>
              
              <div class="form-feedback"></div>
            </form>
          </div>
        </aside>
      </div>`;

    // Gallery switching & Lightbox
    let activeImgIdx = 0;
    const mainImg = root.querySelector('#galleryMainImg');
    const thumbs = root.querySelectorAll('.detail-gallery__thumb');
    thumbs.forEach((t) => {
      t.addEventListener('click', () => {
        activeImgIdx = Number(t.getAttribute('data-thumb-idx')) || 0;
        if (mainImg) mainImg.src = images[activeImgIdx];
        thumbs.forEach((x) => x.classList.remove('is-active'));
        t.classList.add('is-active');
      });
    });
    const openLb = () => UI.openLightbox(images, activeImgIdx, captions);
    root.querySelector('#galleryMainTrigger')?.addEventListener('click', openLb);
    root.querySelector('#galleryMainTrigger')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(); }
    });

    // Floor-plan & Specifications tabs
    const tabContent = root.querySelector('#detailTabContent');
    const renderTab = (key) => {
      if (!tabContent) return;
      if (key === 'specs') {
        const rows = Object.entries(p.specifications || {}).map(([k, v]) => `
          <tr><th style="width:36%;">${UI.escapeHtml(k)}</th><td>${UI.escapeHtml(v)}</td></tr>
        `).join('');
        tabContent.innerHTML = `<div class="table-wrap"><table class="data-table" style="min-width:100%;"><tbody>${rows}</tbody></table></div>`;
      } else {
        const fp = (p.floorPlans || [])[Number(key)] || (p.floorPlans || [])[0];
        tabContent.innerHTML = `
          <div class="floorplan-card">
            <img src="${UI.escapeHtml(p.floorPlanImage || 'assets/images/floorplan-modern.svg')}" alt="Indicative floor plan for ${UI.escapeHtml(p.title)}" />
            <div>
              <span class="eyebrow">${UI.escapeHtml(fp?.label || 'Floor Plan')}</span>
              <h3 class="sub-heading" style="margin:0.5rem 0 0.75rem;color:var(--text-on-ivory);">${UI.escapeHtml(fp?.area || '')}</h3>
              <p style="font-size:0.88rem;line-height:1.65;color:var(--text-muted-ivory);margin-bottom:1.1rem;">${UI.escapeHtml(fp?.summary || '')}</p>
              <button type="button" class="btn btn--dark btn--sm" id="zoomFloorplanBtn">Inspect Plan</button>
              <p style="font-size:0.7rem;color:var(--text-muted-ivory);margin-top:0.85rem;">Indicative schematic illustration — not a measured survey.</p>
            </div>
          </div>`;
        tabContent.querySelector('#zoomFloorplanBtn')?.addEventListener('click', () => {
          UI.openLightbox([p.floorPlanImage || 'assets/images/floorplan-modern.svg'], 0, [`${p.title} — Indicative Floor Plan`]);
        });
      }
    };
    renderTab(0);
    root.querySelectorAll('[data-fp-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        root.querySelectorAll('[data-fp-tab]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderTab(btn.getAttribute('data-fp-tab'));
      });
    });

    // Sidebar Enquiry / Visit toggle
    const enqForm = root.querySelector('#detailEnquiryForm');
    const visForm = root.querySelector('#detailVisitForm');
    root.querySelectorAll('[data-sidebar-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-sidebar-tab');
        root.querySelectorAll('[data-sidebar-tab]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        enqForm.style.display = mode === 'enquiry' ? 'block' : 'none';
        visForm.style.display = mode === 'visit' ? 'block' : 'none';
      });
    });

    bindEnquiryForm(enqForm, 'Property Enquiry');
    bindVisitForm(visForm);

    // Related properties
    const relatedRoot = document.querySelector('#relatedPropertiesGrid');
    if (relatedRoot) {
      const related = Store.getProperties().filter((x) => x.id !== p.id && (x.category === p.category || x.type === p.type)).slice(0, 3);
      relatedRoot.innerHTML = related.map((x, i) => UI.renderPropertyCard(x, i)).join('');
      UI.revealDynamic(relatedRoot);
    }
  }

  /* ------------------------------------------------------------------------
     05. RESIDENTIAL & 06. COMMERCIAL PAGES
     ------------------------------------------------------------------------ */
  function initCategoryPage(categoryName, containerId, filterPrefix) {
    const root = document.querySelector(containerId);
    if (!root) return;
    const pills = document.querySelectorAll(`[data-${filterPrefix}-filter]`);
    const render = (subType) => {
      const list = Store.getProperties().filter((p) => {
        if (p.category !== categoryName) return false;
        if (!subType || subType === 'all') return true;
        if (subType === 'new') return p.isNew;
        if (subType === 'office') return /office/i.test(p.specifications?.['Sub-type'] || p.title);
        if (subType === 'retail') return /retail|showroom/i.test(p.specifications?.['Sub-type'] || p.title);
        if (subType === 'industrial') return /industrial|warehouse|logistics/i.test(p.specifications?.['Sub-type'] || p.title);
        if (subType === 'gated') return /gated|enclave/i.test(p.title + ' ' + (p.plotSize || ''));
        return p.type.toLowerCase() === subType.toLowerCase();
      });
      if (!list.length) {
        root.innerHTML = `<div class="empty-state"><h3>No matching ${categoryName.toLowerCase()} listings.</h3><p>Switch category tab to view all ${categoryName.toLowerCase()} spaces.</p></div>`;
        return;
      }
      root.innerHTML = list.map((p, i) => UI.renderPropertyCard(p, i)).join('');
      UI.revealDynamic(root);
    };
    pills.forEach((btn) => {
      btn.addEventListener('click', () => {
        pills.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        render(btn.getAttribute(`data-${filterPrefix}-filter`));
      });
    });
    render('all');
  }

  /* ------------------------------------------------------------------------
     07. PROJECTS / DEVELOPMENTS PAGE
     ------------------------------------------------------------------------ */
  function initProjectsPage() {
    const root = document.querySelector('#projectsGrid');
    if (!root) return;
    const pills = document.querySelectorAll('[data-project-filter]');
    const projects = window.VALEN_PROJECTS || [];

    const render = (status) => {
      const list = status && status !== 'All' ? projects.filter((pr) => pr.status === status) : projects;
      root.innerHTML = list.map((pr) => `
        <article class="project-card reveal is-visible">
          <div class="project-card__media">
            <img src="${UI.escapeHtml(pr.image)}" alt="${UI.escapeHtml(pr.title)}" loading="lazy" />
            <div class="prop-card__badges">
              <span class="prop-card__type-tag">${UI.escapeHtml(pr.category)}</span>
              <span class="status-badge ${pr.status === 'Completed' ? 'status-badge--available' : pr.status === 'Ongoing' ? 'status-badge--under-construction' : 'status-badge--rented'}">${UI.escapeHtml(pr.status)}</span>
            </div>
          </div>
          <div class="project-card__body">
            <span class="meta-text" style="text-transform:uppercase;letter-spacing:0.16em;">${UI.escapeHtml(pr.location)}</span>
            <h3 class="sub-heading" style="margin:0.45rem 0 0.7rem;color:var(--text-white);">${UI.escapeHtml(pr.title)}</h3>
            <p class="lead-copy" style="font-size:0.86rem;margin-bottom:1.2rem;">${UI.escapeHtml(pr.summary)}</p>
            <div style="margin-top:auto;">
              <div style="display:flex;justify-content:space-between;font-size:0.72rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--text-muted);">
                <span>Illustrative Progress</span>
                <span style="color:var(--accent-bronze-light);">${UI.escapeHtml(pr.progress)}%</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${Number(pr.progress)}%;"></div></div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:1.35rem;gap:0.75rem;flex-wrap:wrap;">
                <span class="meta-text">${UI.escapeHtml(pr.completion)}</span>
                <button type="button" class="link-arrow" data-project-open="${UI.escapeHtml(pr.id)}">View Dossier ${UI.ICONS.arrowRight}</button>
              </div>
            </div>
          </div>
        </article>
      `).join('');

      root.querySelectorAll('[data-project-open]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pr = projects.find((x) => x.id === btn.getAttribute('data-project-open'));
          if (!pr) return;
          UI.openModal(`
            <span class="eyebrow">${UI.escapeHtml(pr.id)} · ${UI.escapeHtml(pr.status)} · ${UI.escapeHtml(pr.category)}</span>
            <h2 class="section-heading" style="margin:0.65rem 0 0.75rem;">${UI.escapeHtml(pr.title)}</h2>
            <p class="meta-text" style="margin-bottom:1.5rem;">${UI.escapeHtml(pr.location)} · ${UI.escapeHtml(pr.units)} · ${UI.escapeHtml(pr.completion)}</p>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:0.75rem;margin-bottom:1.5rem;">
              ${(pr.gallery || [pr.image]).map((img, i) => `<img src="${UI.escapeHtml(img)}" alt="${UI.escapeHtml(pr.title)} ${i + 1}" style="width:100%;aspect-ratio:16/10;object-fit:cover;cursor:zoom-in;" data-proj-lb="${i}" />`).join('')}
            </div>
            <p class="lead-copy" style="margin-bottom:1.5rem;">${UI.escapeHtml(pr.summary)}</p>
            <div class="amenities-grid" style="margin-bottom:1.75rem;">
              ${(pr.amenities || []).map((a) => `<div class="amenity-item">${UI.escapeHtml(a)}</div>`).join('')}
            </div>
            
            <div style="display:flex;flex-wrap:wrap;gap:0.85rem;">
              <a href="contact.html?ref=${encodeURIComponent(pr.id + ' · ' + pr.title)}" class="btn btn--primary">Request Project Visit</a>
              <a data-whatsapp-link data-whatsapp-msg="Hello, please share development details for ${UI.escapeHtml(pr.title)}." target="_blank" rel="noopener" class="btn btn--outline">WhatsApp</a>
            </div>
          `);
          document.querySelectorAll('[data-proj-lb]').forEach((imgEl) => {
            imgEl.addEventListener('click', () => {
              UI.openLightbox(pr.gallery || [pr.image], Number(imgEl.getAttribute('data-proj-lb')) || 0, (pr.gallery || [pr.image]).map((_, i) => `${pr.title} — View ${i + 1}`));
            });
          });
        });
      });
    };

    pills.forEach((btn) => {
      btn.addEventListener('click', () => {
        pills.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        render(btn.getAttribute('data-project-filter'));
      });
    });

    render('All');
    bindVisitForm(document.querySelector('#projectVisitForm'));
  }

  /* ------------------------------------------------------------------------
     09. AGENTS / TEAM PAGE
     ------------------------------------------------------------------------ */
  function initAgentsPage() {
    const root = document.querySelector('#agentsGrid');
    if (!root) return;
    const pills = document.querySelectorAll('[data-agent-filter]');
    const agents = window.VALEN_AGENTS || [];

    const render = (focus) => {
      const list = focus && focus !== 'All'
        ? agents.filter((a) => `${a.role} ${a.location} ${(a.specializations || []).join(' ')}`.toLowerCase().includes(focus.toLowerCase()))
        : agents;
      root.innerHTML = list.map((a) => {
        const count = Store.getProperties().filter((p) => p.agentId === a.id).length;
        return `
          <article class="agent-card reveal is-visible">
            <div class="agent-card__media"><img src="${UI.escapeHtml(a.image)}" alt="${UI.escapeHtml(a.name)}" loading="lazy" /></div>
            <div class="agent-card__body">
              <div class="agent-card__role">${UI.escapeHtml(a.role)}</div>
              <h3 class="agent-card__name">${UI.escapeHtml(a.name)}</h3>
              <p class="agent-card__loc">${UI.escapeHtml(a.location)} · ${UI.escapeHtml(a.experience)}</p>
              <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-bottom:1.25rem;">
                ${(a.specializations || []).map((s) => `<span class="prop-card__type-tag" style="background:rgba(165,138,106,0.12);color:var(--accent-bronze-light);">${UI.escapeHtml(s)}</span>`).join('')}
              </div>
              <div class="agent-card__actions">
                <span class="meta-text">${count} linked listing${count === 1 ? '' : 's'}</span>
                <button type="button" class="link-arrow" data-agent-open="${UI.escapeHtml(a.id)}">Profile ${UI.ICONS.arrowRight}</button>
              </div>
            </div>
          </article>`;
      }).join('');

      root.querySelectorAll('[data-agent-open]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const a = agents.find((x) => x.id === btn.getAttribute('data-agent-open'));
          if (!a) return;
          const listings = Store.getProperties().filter((p) => p.agentId === a.id);
          UI.openModal(`
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:2rem;align-items:start;">
              <div class="agent-modal-left">
                <img src="${UI.escapeHtml(a.image)}" alt="${UI.escapeHtml(a.name)}" />
                <div class="agent-modal-quick">
                  <div class="agent-modal-quick__row"><span>Direct</span><a href="tel:+919876543210">${UI.escapeHtml(a.phone)}</a></div>
                  <div class="agent-modal-quick__row"><span>Territory</span><strong>${UI.escapeHtml(a.location)}</strong></div>
                  <div class="agent-modal-quick__row"><span>Languages</span><strong>${UI.escapeHtml(a.languages)}</strong></div>
                  <div class="agent-modal-quick__row"><span>Availability</span><strong>Mon – Sat &middot; By Appt.</strong></div>
                </div>
              </div>
              <div>
                <span class="eyebrow">${UI.escapeHtml(a.role)}</span>
                <h2 class="section-heading" style="margin:0.6rem 0 0.75rem;">${UI.escapeHtml(a.name)}</h2>
                <p class="lead-copy" style="font-size:0.9rem;margin-bottom:1.25rem;">${UI.escapeHtml(a.bio)}</p>
                <p class="meta-text" style="margin-bottom:0.35rem;"><strong style="color:var(--text-white);">Location Focus:</strong> ${UI.escapeHtml(a.location)}</p>
                <p class="meta-text" style="margin-bottom:0.35rem;"><strong style="color:var(--text-white);">Languages:</strong> ${UI.escapeHtml(a.languages)}</p>
                <p class="meta-text" style="margin-bottom:0.35rem;"><strong style="color:var(--text-white);">Phone:</strong> ${UI.escapeHtml(a.phone)}</p>
                <p class="meta-text" style="margin-bottom:1.35rem;"><strong style="color:var(--text-white);">Email:</strong> ${UI.escapeHtml(a.email)}</p>
                <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
                  <a href="contact.html?ref=${encodeURIComponent('Advisor: ' + a.name)}" class="btn btn--primary btn--sm">Send Enquiry</a>
                  <a data-whatsapp-link data-whatsapp-msg="Hello, I would like to connect with ${UI.escapeHtml(a.name)}." target="_blank" rel="noopener" class="btn btn--outline btn--sm">WhatsApp</a>
                </div>
                <div class="agent-modal-stats">
                  <div class="agent-modal-stat">
                    <div class="agent-modal-stat__val">${UI.escapeHtml(String(a.experience || '').split(' ')[0] || '10+')}</div>
                    <div class="agent-modal-stat__lbl">Years Exp.</div>
                  </div>
                  <div class="agent-modal-stat">
                    <div class="agent-modal-stat__val">${listings.length}</div>
                    <div class="agent-modal-stat__lbl">Active Listings</div>
                  </div>
                  <div class="agent-modal-stat">
                    <div class="agent-modal-stat__val">${(a.specializations || []).length}</div>
                    <div class="agent-modal-stat__lbl">Focus Areas</div>
                  </div>
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-top:1.15rem;">
                  ${(a.specializations || []).map((sp) => `<span class="lang-chip">${UI.escapeHtml(sp)}</span>`).join('')}
                </div>
                <div class="agent-modal-note">
                  <p>&ldquo;Every mandate begins with listening closely to light, proportion, and long-term purpose.&rdquo;</p>
                  <span>Mon – Sat &middot; Private Appointments &amp; Twilight Viewings</span>
                </div>
              </div>
            </div>
            ${listings.length ? `
              <div style="margin-top:2.25rem;padding-top:1.75rem;border-top:1px solid var(--border-dark-soft);">
                <span class="eyebrow">Associated Listings</span>
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1rem;margin-top:1.1rem;">
                  ${listings.map((p) => `
                    <a href="property-details.html?id=${encodeURIComponent(p.id)}" style="display:block;border:1px solid var(--border-dark-soft);padding:0.75rem;background:var(--bg-deep-soft);">
                      <img src="${UI.escapeHtml(p.images[0])}" alt="${UI.escapeHtml(p.title)}" style="width:100%;aspect-ratio:16/10;object-fit:cover;margin-bottom:0.65rem;" />
                      <div style="font-family:var(--font-serif);font-size:1.15rem;color:var(--text-white);">${UI.escapeHtml(p.title)}</div>
                      <div class="meta-text">${UI.escapeHtml(p.priceLabel)} · ${UI.escapeHtml(p.status)}</div>
                    </a>
                  `).join('')}
                </div>
              </div>` : ''}
          `);
        });
      });
    };

    pills.forEach((btn) => {
      btn.addEventListener('click', () => {
        pills.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        render(btn.getAttribute('data-agent-filter'));
      });
    });

    render('All');
  }

  /* ------------------------------------------------------------------------
     10. BLOG / INSIGHTS PAGE
     ------------------------------------------------------------------------ */
  function initBlogPage() {
    const featuredRoot = document.querySelector('#blogFeatured');
    const gridRoot = document.querySelector('#blogGrid');
    if (!gridRoot) return;
    const articles = window.VALEN_ARTICLES || [];
    const pills = document.querySelectorAll('[data-blog-filter]');

    const feat = articles.find((x) => x.featured) || articles[0];
    if (featuredRoot && feat) {
      const featUrl = `blog-details.html?id=${encodeURIComponent(feat.id)}`;
      featuredRoot.innerHTML = `
        <article class="blog-featured">
          <a href="${featUrl}" class="blog-featured__media" aria-label="Read ${UI.escapeHtml(feat.title)}"><img src="${UI.escapeHtml(feat.image)}" alt="${UI.escapeHtml(feat.title)}" /></a>
          <div class="blog-featured__body">
            <span class="eyebrow">${UI.escapeHtml(feat.category)} · Featured Insight</span>
            <h2 class="section-heading" style="margin:0.75rem 0 0.85rem;font-size:clamp(1.65rem,2.4vw,2.2rem);"><a href="${featUrl}">${UI.escapeHtml(feat.title)}</a></h2>
            <p class="lead-copy" style="font-size:0.88rem;margin-bottom:1.3rem;">${UI.escapeHtml(feat.excerpt)}</p>
            <div style="display:flex;align-items:center;gap:1.25rem;flex-wrap:wrap;">
              <a href="${featUrl}" class="btn btn--primary btn--sm">Read Article</a>
              <span class="meta-text">${UI.escapeHtml(feat.date)} · ${UI.escapeHtml(feat.readTime)}</span>
            </div>
          </div>
        </article>`;
    }

    const render = (cat) => {
      const list = cat && cat !== 'All' ? articles.filter((a) => a.category === cat) : articles.filter((a) => !a.featured);
      gridRoot.innerHTML = list.map((a) => {
        const url = `blog-details.html?id=${encodeURIComponent(a.id)}`;
        return `
        <article class="article-card reveal is-visible">
          <a href="${url}" class="article-card__media article-card__link" aria-label="Read ${UI.escapeHtml(a.title)}"><img src="${UI.escapeHtml(a.image)}" alt="${UI.escapeHtml(a.title)}" loading="lazy" /></a>
          <div class="article-card__meta"><span>${UI.escapeHtml(a.category)}</span><span>·</span><span>${UI.escapeHtml(a.readTime)}</span></div>
          <h3><a href="${url}">${UI.escapeHtml(a.title)}</a></h3>
          <p>${UI.escapeHtml(a.excerpt)}</p>
          <a href="${url}" class="link-arrow">Read Story ${UI.ICONS.arrowRight}</a>
        </article>`;
      }).join('');
    };

    const activateTopic = (cat) => {
      pills.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-blog-filter') === cat));
      render(cat);
    };

    pills.forEach((btn) => {
      btn.addEventListener('click', () => activateTopic(btn.getAttribute('data-blog-filter')));
    });

    document.querySelectorAll('[data-jump-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activateTopic(btn.getAttribute('data-jump-topic'));
        gridRoot.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });

    render('All');
  }

  /* ------------------------------------------------------------------------
     10B. BLOG DETAILS PAGE (Dynamic Single File via ?id=...)
     ------------------------------------------------------------------------ */
  function initBlogDetailPage() {
    const root = document.querySelector('#blogDetailRoot');
    if (!root) return;
    const articles = window.VALEN_ARTICLES || [];
    const reqId = queryParam('id');
    const idx = Math.max(0, articles.findIndex((x) => x.id === reqId));
    const a = articles[idx] || articles[0];
    if (!a) return;

    document.title = `${a.title} — VALEN Estates`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', a.excerpt || '');
    const metaTop = document.querySelector('#blogDetailMetaTop');
    if (metaTop) metaTop.textContent = `${a.category} · ${a.date}`;

    const prevArt = articles[(idx - 1 + articles.length) % articles.length];
    const nextArt = articles[(idx + 1) % articles.length];
    const related = articles.filter((x) => x.id !== a.id).slice(0, 3);
    const paras = a.content || [];

    root.innerHTML = `
      <header class="article-detail-header reveal is-visible">
        <div class="article-detail-meta">
          <span>${UI.escapeHtml(a.category)}</span>
          <span>·</span>
          <span>${UI.escapeHtml(a.date)}</span>
          <span>·</span>
          <span>${UI.escapeHtml(a.readTime)}</span>
        </div>
        <h1 class="article-detail-title">${UI.escapeHtml(a.title)}</h1>
        <p class="article-detail-lead">${UI.escapeHtml(a.excerpt)}</p>
      </header>

      <div class="article-detail-hero reveal is-visible">
        <img src="${UI.escapeHtml(a.image)}" alt="${UI.escapeHtml(a.title)}" />
      </div>

      <div class="article-detail-layout">
        <div>
          <article class="article-detail-prose">
            ${paras.map((para, i) => i === 1 ? `<blockquote class="article-pullquote">&ldquo;${UI.escapeHtml(a.excerpt)}&rdquo;</blockquote><p>${UI.escapeHtml(para)}</p>` : `<p>${UI.escapeHtml(para)}</p>`).join('')}
          </article>

          <div class="article-nav-row">
            <a href="blog-details.html?id=${encodeURIComponent(prevArt.id)}" class="article-nav-card">
              <span>Previous Story</span>
              <strong>${UI.escapeHtml(prevArt.title)}</strong>
            </a>
            <a href="blog-details.html?id=${encodeURIComponent(nextArt.id)}" class="article-nav-card article-nav-card--next">
              <span>Next Story</span>
              <strong>${UI.escapeHtml(nextArt.title)}</strong>
            </a>
          </div>
        </div>

        <aside class="detail-sidebar">
          <div class="sidebar-card">
            <span class="eyebrow">Article Dossier</span>
            <div class="agent-modal-quick" style="margin-top:1.1rem;">
              <div class="agent-modal-quick__row"><span>Author</span><strong>${UI.escapeHtml(a.author)}</strong></div>
              <div class="agent-modal-quick__row"><span>Category</span><strong>${UI.escapeHtml(a.category)}</strong></div>
              <div class="agent-modal-quick__row"><span>Published</span><strong>${UI.escapeHtml(a.date)}</strong></div>
              <div class="agent-modal-quick__row"><span>Read Time</span><strong>${UI.escapeHtml(a.readTime)}</strong></div>
            </div>
            <div style="display:flex;flex-direction:column;gap:0.65rem;margin-top:1.25rem;">
              <a href="contact.html?ref=${encodeURIComponent('Journal: ' + a.title)}" class="btn btn--primary btn--sm" style="width:100%;">Discuss This Topic</a>
              <a href="${UI.buildWhatsAppHref('Hello, I just read "' + a.title + '" and would like to speak with an advisor.')}" target="_blank" rel="noopener" class="btn btn--outline btn--sm" style="width:100%;">WhatsApp Advisory</a>
            </div>
          </div>
        </aside>
      </div>
    `;

    const relGrid = document.querySelector('#blogRelatedGrid');
    if (relGrid) {
      relGrid.innerHTML = related.map((r) => {
        const url = `blog-details.html?id=${encodeURIComponent(r.id)}`;
        return `
          <article class="article-card reveal is-visible">
            <a href="${url}" class="article-card__media article-card__link" aria-label="Read ${UI.escapeHtml(r.title)}"><img src="${UI.escapeHtml(r.image)}" alt="${UI.escapeHtml(r.title)}" loading="lazy" /></a>
            <div class="article-card__meta"><span>${UI.escapeHtml(r.category)}</span><span>·</span><span>${UI.escapeHtml(r.readTime)}</span></div>
            <h3><a href="${url}">${UI.escapeHtml(r.title)}</a></h3>
            <p>${UI.escapeHtml(r.excerpt)}</p>
            <a href="${url}" class="link-arrow">Read Story ${UI.ICONS.arrowRight}</a>
          </article>`;
      }).join('');
    }
  }

  /* ------------------------------------------------------------------------
     11. TESTIMONIALS PAGE
     ------------------------------------------------------------------------ */
  function initTestimonialsPage() {
    const slides = document.querySelector('#testiCarouselSlides');
    const grid = document.querySelector('#reviewsGrid');
    const items = window.VALEN_TESTIMONIALS || [];

    if (slides) {
      slides.innerHTML = items.slice(0, 4).map((t, i) => `
        <div class="quote-slide ${i === 0 ? 'is-active' : ''}">
          <blockquote>“${UI.escapeHtml(t.quote)}”</blockquote>
          <div class="review-author-bar" style="border-top:none;padding-top:0;margin-top:1.5rem;">
            <span class="review-avatar">${t.avatar ? `<img src="${UI.escapeHtml(t.avatar)}" alt="${UI.escapeHtml(t.author)}" loading="lazy" />` : ''}</span>
            <div class="review-author-meta">
              <span class="quote-slide__name">${UI.escapeHtml(t.author)}</span>
              <span class="quote-slide__role">${UI.escapeHtml(t.context)}</span>
            </div>
          </div>
        </div>
      `).join('');
      UI.initCarousels?.();
    }
    if (grid) {
      grid.innerHTML = items.map((t) => `
        <article class="review-card reveal is-visible">
          <div class="review-card__stars" aria-label="${Number(t.rating || 5)} out of 5 rating">★ ★ ★ ★ ★</div>
          <blockquote>“${UI.escapeHtml(t.quote)}”</blockquote>
          <div class="review-card__footer">
            <div class="review-card__author">
              <span class="review-avatar">${t.avatar ? `<img src="${UI.escapeHtml(t.avatar)}" alt="${UI.escapeHtml(t.author)}" loading="lazy" />` : ''}</span>
              <div>
                <div class="quote-slide__name">${UI.escapeHtml(t.author)}</div>
                <div class="meta-text" style="margin-top:0.2rem;">${UI.escapeHtml(t.context)}</div>
              </div>
            </div>
            <span class="review-tag">${UI.escapeHtml(t.transaction)}</span>
          </div>
        </article>
      `).join('');
    }

    const revForm = document.querySelector('#reviewSubmitForm');
    if (revForm) {
      const starBtns = Array.from(revForm.querySelectorAll('[data-star]'));
      const ratingInput = revForm.querySelector('#rvRating');
      const setRating = (val) => {
        if (ratingInput) ratingInput.value = String(val);
        starBtns.forEach((b) => b.classList.toggle('is-active', Number(b.getAttribute('data-star')) <= val));
      };
      starBtns.forEach((btn) => {
        btn.addEventListener('click', () => setRating(Number(btn.getAttribute('data-star')) || 5));
      });

      revForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!UI.validateForm(revForm)) return;
        const fd = new FormData(revForm);
        const name = String(fd.get('name') || '').trim();
        const tx = String(fd.get('transaction') || 'Client Story').trim();
        const rating = Math.max(1, Math.min(5, Number(fd.get('rating') || 5)));
        const quote = String(fd.get('quote') || '').trim();
        if (grid) {
          const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || 'CL';
          const stars = '★ '.repeat(rating).trim();
          const card = document.createElement('article');
          card.className = 'review-card reveal is-visible';
          card.innerHTML = `
            <div class="review-card__stars" aria-label="${rating} out of 5 rating">${stars}</div>
            <blockquote>“${UI.escapeHtml(quote)}”</blockquote>
            <div class="review-card__footer">
              <div class="review-card__author">
                <span class="review-avatar">${UI.escapeHtml(initials)}</span>
                <div>
                  <div class="quote-slide__name">${UI.escapeHtml(name)}</div>
                  <div class="meta-text" style="margin-top:0.2rem;">Submitted Client Perspective</div>
                </div>
              </div>
              <span class="review-tag">${UI.escapeHtml(tx)}</span>
            </div>`;
          grid.prepend(card);
        }
        const fb = revForm.querySelector('.form-feedback');
        if (fb) {
          fb.innerHTML = `<strong>Thank You, ${UI.escapeHtml(name)}</strong>Your review has been added to the stories grid above.`;
          fb.classList.add('is-visible');
        }
        UI.showToast('Thank you for sharing your experience with VALEN Estates.');
        revForm.reset();
        setRating(5);
      });
    }
  }

  /* ------------------------------------------------------------------------
     12. CONTACT PAGE & Shared Enquiry/Visit Form Bindings
     ------------------------------------------------------------------------ */
  function bindEnquiryForm(form, typeLabel) {
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!UI.validateForm(form)) return;
      const fd = new FormData(form);
      const saved = Store.addEnquiry({
        type: typeLabel || String(fd.get('enquiryType') || 'General Enquiry'),
        propertyRef: String(fd.get('propertyRef') || 'General Portfolio'),
        name: String(fd.get('name') || '').trim(),
        email: String(fd.get('email') || '').trim(),
        phone: String(fd.get('phone') || '').trim(),
        message: String(fd.get('message') || '').trim()
      });
      const fb = form.querySelector('.form-feedback');
      if (fb) {
        fb.innerHTML = `<strong>Enquiry Received (${UI.escapeHtml(saved.id)})</strong>Thank you for reaching out. Our advisory desk will follow up with you shortly.`;
        fb.classList.add('is-visible');
      }
      UI.showToast(`Enquiry ${saved.id} submitted — our team will be in touch.`);
      form.reset();
    });
  }

  function bindVisitForm(form) {
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!UI.validateForm(form)) return;
      const fd = new FormData(form);
      const saved = Store.addVisit({
        propertyRef: String(fd.get('propertyRef') || 'General Site Visit'),
        name: String(fd.get('name') || '').trim(),
        email: String(fd.get('email') || '').trim(),
        phone: String(fd.get('phone') || '').trim(),
        preferredDate: String(fd.get('preferredDate') || '').trim(),
        preferredTime: String(fd.get('preferredTime') || '').trim(),
        notes: String(fd.get('notes') || '').trim()
      });
      const fb = form.querySelector('.form-feedback');
      if (fb) {
        fb.innerHTML = `<strong>Visit Request Confirmed (${UI.escapeHtml(saved.id)})</strong>Requested for ${UI.escapeHtml(saved.preferredDate)} at ${UI.escapeHtml(saved.preferredTime)}. Our advisory desk will follow up with private viewing details.`;
        fb.classList.add('is-visible');
      }
      UI.showToast(`Visit request ${saved.id} confirmed — our team will be in touch.`);
      form.reset();
    });
  }

  function initContactPage() {
    const form = document.querySelector('#contactEnquiryForm');
    if (form) {
      const ref = queryParam('ref');
      const refInput = form.querySelector('[name="propertyRef"]');
      if (ref && refInput) refInput.value = ref;
      bindEnquiryForm(form, 'Consultation / General Enquiry');
    }
    bindVisitForm(document.querySelector('#contactVisitForm'));
    document.querySelectorAll('[data-select-enquiry]').forEach((card) => {
      card.addEventListener('click', () => {
        const val = card.getAttribute('data-select-enquiry');
        const sel = document.querySelector('#ceType');
        if (sel && val) sel.value = val;
      });
    });
  }

  /* ------------------------------------------------------------------------
     ADMIN DASHBOARD
     ------------------------------------------------------------------------ */
  function initAdminPage() {
    const tableBody = document.querySelector('#adminListingsBody');
    if (!tableBody) return;

    const kpiTotal = document.querySelector('#kpiTotalProps');
    const kpiAvail = document.querySelector('#kpiAvailable');
    const kpiEnq = document.querySelector('#kpiEnquiries');
    const kpiVisits = document.querySelector('#kpiVisits');
    const enqBody = document.querySelector('#adminEnquiriesBody');
    const visitsBody = document.querySelector('#adminVisitsBody');
    const form = document.querySelector('#adminPropForm');
    const formTitle = document.querySelector('#adminFormTitle');
    const editIdInput = document.querySelector('#adminEditId');
    const cancelEditBtn = document.querySelector('#adminCancelEdit');
    const resetDemoBtn = document.querySelector('#adminResetDemo');

    const renderAll = () => {
      const props = Store.getProperties();
      const enqs = Store.getEnquiries();
      const visits = Store.getVisits();

      if (kpiTotal) kpiTotal.textContent = props.length;
      if (kpiAvail) kpiAvail.textContent = props.filter((p) => p.status === 'Available').length;
      if (kpiEnq) kpiEnq.textContent = enqs.length;
      if (kpiVisits) kpiVisits.textContent = visits.length;

      tableBody.innerHTML = props.map((p) => `
        <tr>
          <td><img class="table-thumb" src="${UI.escapeHtml((p.images && p.images[0]) || 'assets/images/prop-maple-pavilion.jpg')}" alt="${UI.escapeHtml(p.title)}" /></td>
          <td><strong>${UI.escapeHtml(p.title)}</strong><div class="meta-text">${UI.escapeHtml(p.id)} · ${UI.escapeHtml(p.location)}</div></td>
          <td>${UI.escapeHtml(p.category)}<div class="meta-text">${UI.escapeHtml(p.type)}</div></td>
          <td>${UI.escapeHtml(p.priceLabel)}</td>
          <td>
            <select class="form-control" style="padding:0.45rem 1.8rem 0.45rem 0.65rem;font-size:0.74rem;min-width:155px;" data-status-id="${UI.escapeHtml(p.id)}" aria-label="Change status for ${UI.escapeHtml(p.title)}">
              ${['Available', 'Under Construction', 'Rented', 'Sold'].map((st) => `<option value="${st}" ${p.status === st ? 'selected' : ''}>${st}</option>`).join('')}
            </select>
          </td>
          <td>
            <div style="display:flex;gap:0.5rem;">
              <button type="button" class="btn btn--outline btn--sm" data-edit-id="${UI.escapeHtml(p.id)}">Edit</button>
              <button type="button" class="btn btn--outline btn--sm" style="border-color:rgba(212,140,132,0.5);color:var(--error-tone);" data-delete-id="${UI.escapeHtml(p.id)}">Remove</button>
            </div>
          </td>
        </tr>
      `).join('');

      tableBody.querySelectorAll('[data-status-id]').forEach((sel) => {
        sel.addEventListener('change', () => {
          Store.updateProperty(sel.getAttribute('data-status-id'), { status: sel.value });
          UI.showToast(`Status updated locally to "${sel.value}".`);
          renderAll();
        });
      });

      tableBody.querySelectorAll('[data-edit-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = Store.getProperties().find((x) => x.id === btn.getAttribute('data-edit-id'));
          if (!item || !form) return;
          editIdInput.value = item.id;
          form.title.value = item.title;
          form.category.value = item.category;
          form.type.value = item.type;
          form.status.value = item.status;
          form.location.value = item.location;
          form.city.value = item.city;
          form.priceValue.value = item.priceValue;
          form.areaSqFt.value = item.areaSqFt;
          form.bedrooms.value = item.bedrooms;
          form.bathrooms.value = item.bathrooms;
          form.image.value = (item.images && item.images[0]) || 'assets/images/prop-maple-pavilion.jpg';
          formTitle.textContent = `Edit Property (${item.id})`;
          cancelEditBtn.style.display = 'inline-flex';
          form.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      });

      tableBody.querySelectorAll('[data-delete-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-delete-id');
          Store.deleteProperty(id);
          UI.showToast(`Removed listing ${id}.`);
          renderAll();
        });
      });

      if (enqBody) {
        enqBody.innerHTML = enqs.length ? enqs.map((e) => `
          <tr>
            <td><strong>${UI.escapeHtml(e.id)}</strong><div class="meta-text">${UI.escapeHtml(e.createdAt)}</div></td>
            <td>${UI.escapeHtml(e.name)}<div class="meta-text">${UI.escapeHtml(e.email)} · ${UI.escapeHtml(e.phone)}</div></td>
            <td>${UI.escapeHtml(e.propertyRef || e.type)}</td>
            <td style="max-width:280px;">${UI.escapeHtml(e.message)}</td>
            <td>
              <select class="form-control" style="padding:0.4rem 1.8rem 0.4rem 0.6rem;font-size:0.74rem;" data-enq-status="${UI.escapeHtml(e.id)}">
                ${['New', 'Reviewed', 'Followed Up', 'Closed'].map((st) => `<option ${e.status === st ? 'selected' : ''}>${st}</option>`).join('')}
              </select>
            </td>
          </tr>
        `).join('') : '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:2rem;">No enquiries saved locally yet.</td></tr>';

        enqBody.querySelectorAll('[data-enq-status]').forEach((sel) => {
          sel.addEventListener('change', () => {
            Store.updateEnquiryStatus(sel.getAttribute('data-enq-status'), sel.value);
            UI.showToast('Enquiry status updated in browser storage.');
          });
        });
      }

      if (visitsBody) {
        visitsBody.innerHTML = visits.length ? visits.map((v) => `
          <tr>
            <td><strong>${UI.escapeHtml(v.id)}</strong><div class="meta-text">${UI.escapeHtml(v.createdAt)}</div></td>
            <td>${UI.escapeHtml(v.name)}<div class="meta-text">${UI.escapeHtml(v.email)} · ${UI.escapeHtml(v.phone)}</div></td>
            <td>${UI.escapeHtml(v.propertyRef)}</td>
            <td>${UI.escapeHtml(v.preferredDate)} · ${UI.escapeHtml(v.preferredTime)}</td>
            <td>${UI.escapeHtml(v.notes || '—')}</td>
          </tr>
        `).join('') : '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:2rem;">No site visits saved locally yet.</td></tr>';
      }
    };

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!UI.validateForm(form)) return;
        const payload = {
          title: form.title.value.trim(),
          category: form.category.value,
          type: form.type.value,
          status: form.status.value,
          location: form.location.value.trim(),
          city: form.city.value.trim(),
          priceValue: Number(form.priceValue.value),
          priceLabel: `$${Number(form.priceValue.value).toLocaleString()}`,
          areaSqFt: Number(form.areaSqFt.value),
          bedrooms: Number(form.bedrooms.value),
          bathrooms: Number(form.bathrooms.value),
          image: form.image.value
        };
        if (editIdInput.value) {
          Store.updateProperty(editIdInput.value, payload);
          UI.showToast(`Updated ${editIdInput.value} locally in browser storage.`);
        } else {
          const added = Store.addProperty(payload);
          UI.showToast(`Added ${added.id} locally in browser storage.`);
        }
        editIdInput.value = '';
        formTitle.textContent = 'Add New Property';
        cancelEditBtn.style.display = 'none';
        form.reset();
        renderAll();
      });
    }

    cancelEditBtn?.addEventListener('click', () => {
      editIdInput.value = '';
      formTitle.textContent = 'Add New Property';
      cancelEditBtn.style.display = 'none';
      form?.reset();
    });

    resetDemoBtn?.addEventListener('click', () => {
      Store.resetAll();
      UI.showToast('Portfolio restored to defaults.');
      renderAll();
    });

    // Admin Tabs
    document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-admin-tab');
        document.querySelectorAll('[data-admin-tab]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        document.querySelectorAll('[data-admin-pane]').forEach((pane) => {
          pane.style.display = pane.getAttribute('data-admin-pane') === target ? 'block' : 'none';
        });
      });
    });

    renderAll();
  }

  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.getAttribute('data-page');
    if (page === 'home') initHomePage();
    if (page === 'properties') initListingsPage();
    if (page === 'property-details') initPropertyDetailPage();
    if (page === 'residential') initCategoryPage('Residential', '#residentialGrid', 'res');
    if (page === 'commercial') initCategoryPage('Commercial', '#commercialGrid', 'comm');
    if (page === 'projects') initProjectsPage();
    if (page === 'agents') initAgentsPage();
    if (page === 'blog') initBlogPage();
    if (page === 'blog-details') initBlogDetailPage();
    if (page === 'testimonials') initTestimonialsPage();
    if (page === 'contact') initContactPage();
    if (page === 'admin') initAdminPage();
  });
})();
