/* ==========================================================================
   VALEN ESTATES — APP-SHELL CONTROLLERS (Admin Console & Customer Portal)
   Pure Vanilla ES6+ JavaScript — Synced live via localStorage (Demo Mode).
   ========================================================================== */

(function () {
  const Store = window.ValenStore;
  const Auth = window.ValenAuth;
  const esc = Auth.escapeHtml;

  function cleanStatus(value, fallback) {
    return String(value || fallback || '').replace(/\s*\(Demo\)\s*/gi, '').trim();
  }

  function statusClass(status) {
    const slug = String(status || 'available').toLowerCase().replace(/\s+/g, '-');
    if (slug.includes('construction')) return 'status-badge--under-construction';
    if (slug.includes('rented')) return 'status-badge--rented';
    if (slug.includes('sold')) return 'status-badge--sold';
    return 'status-badge--available';
  }

  function showToast(msg) {
    let stack = document.querySelector('.toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.className = 'toast-stack';
      stack.setAttribute('aria-live', 'polite');
      document.body.appendChild(stack);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    stack.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 260ms ease, transform 260ms ease';
      setTimeout(() => toast.remove(), 280);
    }, 3200);
  }

  function openDashModal(html) {
    let modal = document.getElementById('dashModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'dashModal';
      modal.className = 'modal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.innerHTML = `
        <div class="modal__backdrop" data-dm-close></div>
        <div class="modal__dialog" style="max-width:640px;">
          <button type="button" class="modal__close" data-dm-close aria-label="Close modal">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
          <div class="modal__body"></div>
        </div>`;
      document.body.appendChild(modal);
      modal.querySelectorAll('[data-dm-close]').forEach((el) => el.addEventListener('click', () => {
        modal.classList.remove('is-open');
        document.body.classList.remove('no-scroll');
      }));
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) {
          modal.classList.remove('is-open');
          document.body.classList.remove('no-scroll');
        }
      });
    }
    modal.querySelector('.modal__body').innerHTML = html;
    modal.classList.add('is-open');
    document.body.classList.add('no-scroll');
  }

  function validateForm(form) {
    let valid = true;
    form.querySelectorAll('.form-group').forEach((group) => {
      group.classList.remove('has-error');
      const err = group.querySelector('.form-error');
      if (err) err.textContent = '';
      const field = group.querySelector('input, select, textarea');
      if (!field) return;
      const val = (field.value || '').trim();
      let msg = '';
      if (field.hasAttribute('required') && !val) msg = 'This field is required.';
      else if (field.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) msg = 'Enter a valid email address.';
      else if (field.type === 'tel' && val && val.replace(/[^\d]/g, '').length < 7) msg = 'Enter a valid phone number.';
      else if (field.type === 'date' && val && field.hasAttribute('data-future-date')) {
        const today = new Date(); today.setHours(0, 0, 0, 0);
        if (new Date(val + 'T00:00:00') < today) msg = 'Select today or a future date.';
      }
      if (msg) {
        valid = false;
        group.classList.add('has-error');
        if (err) err.textContent = msg;
      }
    });
    return valid;
  }

  /* Shared Sidebar Drawer + Pane Switcher */
  function initShell(paneTitles, onPaneChange) {
    const sidebar = document.querySelector('.app-sidebar');
    const backdrop = document.querySelector('.app-backdrop');
    const openBtn = document.querySelector('[data-sb-open]');
    const closeBtn = document.querySelector('[data-sb-close]');
    const heading = document.getElementById('topbarHeading');
    const crumb = document.getElementById('topbarCrumb');

    const closeSb = () => {
      sidebar?.classList.remove('is-open');
      backdrop?.classList.remove('is-open');
      openBtn?.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('no-scroll');
    };
    openBtn?.setAttribute('aria-expanded', 'false');
    openBtn?.addEventListener('click', () => {
      sidebar?.classList.add('is-open');
      backdrop?.classList.add('is-open');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('no-scroll');
    });
    closeBtn?.addEventListener('click', closeSb);
    backdrop?.addEventListener('click', closeSb);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sidebar?.classList.contains('is-open')) closeSb();
    });
    const desktopMq = window.matchMedia('(min-width: 1025px)');
    const handleViewportChange = (e) => {
      if (e.matches && sidebar?.classList.contains('is-open')) closeSb();
    };
    if (typeof desktopMq.addEventListener === 'function') {
      desktopMq.addEventListener('change', handleViewportChange);
    } else if (typeof desktopMq.addListener === 'function') {
      desktopMq.addListener(handleViewportChange);
    }

    const switchPane = (paneId) => {
      document.querySelectorAll('[data-pane]').forEach((pane) => {
        pane.classList.toggle('is-active', pane.getAttribute('data-pane') === paneId);
      });
      document.querySelectorAll('[data-nav-pane]').forEach((btn) => {
        btn.classList.toggle('is-active', btn.getAttribute('data-nav-pane') === paneId);
      });
      const meta = paneTitles[paneId];
      if (meta) {
        if (heading) heading.textContent = meta.title;
        if (crumb) crumb.textContent = meta.crumb;
      }
      closeSb();
      if (typeof onPaneChange === 'function') onPaneChange(paneId);
    };

    document.querySelectorAll('[data-nav-pane]').forEach((btn) => {
      btn.addEventListener('click', () => switchPane(btn.getAttribute('data-nav-pane')));
    });

    document.getElementById('signOutBtn')?.addEventListener('click', () => {
      Auth.logout();
      window.location.href = 'login.html?signedout=1';
    });

    return { switchPane };
  }

  /* ========================================================================
     ADMIN CONSOLE CONTROLLER (admin.html)
     ======================================================================== */
  function initAdminApp() {
    const session = Auth.getSession();
    const activeAdmin = session && session.role === 'admin'
      ? session
      : { name: 'Admin Account', email: 'admin@valen-estates.example', role: 'admin' };

    document.getElementById('sbUserName').textContent = activeAdmin.name;
    document.getElementById('sbUserEmail').textContent = activeAdmin.email;
    document.getElementById('sbUserAvatar').textContent = Auth.getInitials(activeAdmin.name);

    const state = { search: '', propStatus: '', propCat: '', enqStatus: '' };
    const shell = initShell({
      overview: { title: 'Overview', crumb: 'Admin Console' },
      properties: { title: 'Properties', crumb: 'Admin Console / Inventory' },
      editor: { title: 'Add / Edit Property', crumb: 'Admin Console / Editor' },
      enquiries: { title: 'Enquiries Inbox', crumb: 'Admin Console / Leads' },
      visits: { title: 'Site Visits', crumb: 'Admin Console / Schedule' },
      users: { title: 'Registered Users', crumb: 'Admin Console / Accounts' }
    });

    const searchInput = document.getElementById('adminGlobalSearch');
    const propStatusSel = document.getElementById('adminPropStatusFilter');
    const propCatSel = document.getElementById('adminPropCatFilter');
    const enqStatusSel = document.getElementById('adminEnqStatusFilter');

    const propForm = document.getElementById('adminPropForm');
    const editIdEl = document.getElementById('adminEditId');
    const formTitleEl = document.getElementById('adminFormTitle');
    const cancelEditBtn = document.getElementById('adminCancelEdit');

    function syncPreview() {
      if (!propForm) return;
      const img = propForm.image.value || 'assets/images/prop-maple-pavilion.jpg';
      const price = Number(propForm.priceValue.value) || 0;
      document.getElementById('prevImg').src = img;
      document.getElementById('prevTitle').textContent = propForm.title.value.trim() || 'Untitled Residence';
      document.getElementById('prevMeta').textContent = `${propForm.category.value} · ${propForm.type.value} · ${propForm.location.value.trim() || 'Location'}`;
      document.getElementById('prevPrice').textContent = price > 0 ? `$${price.toLocaleString()}` : '$—';
      const st = document.getElementById('prevStatus');
      st.textContent = propForm.status.value;
      st.className = `status-badge ${statusClass(propForm.status.value)}`;
    }

    function renderAll() {
      const props = Store.getProperties();
      const enqs = Store.getEnquiries();
      const visits = Store.getVisits();
      const users = Auth.getUsers();

      // Sidebar badges
      document.getElementById('badgeProps').textContent = props.length;
      document.getElementById('badgeEnqs').textContent = enqs.length;
      document.getElementById('badgeVisits').textContent = visits.length;
      document.getElementById('badgeUsers').textContent = users.length;

      // Overview KPIs
      const availCount = props.filter((p) => p.status === 'Available').length;
      const openEnqs = enqs.filter((e) => !String(e.status).toLowerCase().includes('closed')).length;
      document.getElementById('kpiTotalProps').textContent = props.length;
      document.getElementById('kpiAvailable').textContent = availCount;
      document.getElementById('kpiEnquiries').textContent = openEnqs;
      document.getElementById('kpiVisits').textContent = visits.length;

      // Overview Breakdown Bars
      const total = Math.max(1, props.length);
      const countBy = (fn) => props.filter(fn).length;
      const resCount = countBy((p) => p.category === 'Residential');
      const comCount = countBy((p) => p.category === 'Commercial');
      const ucCount = countBy((p) => p.status === 'Under Construction');
      const rentCount = countBy((p) => p.status === 'Rented');
      const soldCount = countBy((p) => p.status === 'Sold');

      document.getElementById('statusBreakdown').innerHTML = [
        { label: 'Available', val: availCount, cls: 'bar-fill--avail' },
        { label: 'Under Construction', val: ucCount, cls: 'bar-fill--build' },
        { label: 'Rented', val: rentCount, cls: 'bar-fill--rent' },
        { label: 'Sold', val: soldCount, cls: 'bar-fill--sold' }
      ].map((r) => `
        <div class="bar-row">
          <div class="bar-row__meta"><span>${r.label}</span><span>${r.val} (${Math.round((r.val / total) * 100)}%)</span></div>
          <div class="bar-track"><div class="bar-fill ${r.cls}" style="width:${(r.val / total) * 100}%"></div></div>
        </div>`).join('');

      document.getElementById('divisionBreakdown').innerHTML = [
        { label: 'Residential Division', val: resCount },
        { label: 'Commercial Division', val: comCount }
      ].map((r) => `
        <div class="bar-row">
          <div class="bar-row__meta"><span>${r.label}</span><span>${r.val} listings</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:${(r.val / total) * 100}%"></div></div>
        </div>`).join('');

      // Recent feeds
      document.getElementById('overviewEnqFeed').innerHTML = enqs.slice(0, 4).map((e) => `
        <div class="feed-item">
          <div>
            <div class="feed-item__title">${esc(e.name)}</div>
            <div class="feed-item__sub">${esc(e.propertyRef || e.type)} · ${esc(e.createdAt)}</div>
          </div>
          <span class="status-badge status-badge--under-construction">${esc(cleanStatus(e.status, 'New'))}</span>
        </div>`).join('') || '<p class="meta-text">No enquiries logged yet.</p>';

      document.getElementById('overviewVisitFeed').innerHTML = visits.slice(0, 4).map((v) => `
        <div class="feed-item">
          <div>
            <div class="feed-item__title">${esc(v.name)}</div>
            <div class="feed-item__sub">${esc(v.propertyRef)} · ${esc(v.preferredDate)} ${esc(v.preferredTime)}</div>
          </div>
          <span class="status-badge status-badge--available">${esc(cleanStatus(v.status, 'Requested'))}</span>
        </div>`).join('') || '<p class="meta-text">No site visits logged yet.</p>';

      // Properties Table
      const q = state.search.toLowerCase();
      const filteredProps = props.filter((p) => {
        if (state.propStatus && p.status !== state.propStatus) return false;
        if (state.propCat && p.category !== state.propCat) return false;
        if (q && !`${p.id} ${p.title} ${p.location} ${p.city} ${p.type}`.toLowerCase().includes(q)) return false;
        return true;
      });
      document.getElementById('adminListingsBody').innerHTML = filteredProps.length ? filteredProps.map((p) => `
        <tr>
          <td><img class="table-thumb" src="${esc((p.images && p.images[0]) || 'assets/images/prop-maple-pavilion.jpg')}" alt="${esc(p.title)}" /></td>
          <td><strong>${esc(p.title)}</strong><div class="meta-text">${esc(p.id)} · ${esc(p.location)}, ${esc(p.city)}</div></td>
          <td>${esc(p.category)}<div class="meta-text">${esc(p.type)} · ${Number(p.areaSqFt || 0).toLocaleString()} sq ft</div></td>
          <td><strong>${esc(p.priceLabel)}</strong></td>
          <td>
            <select class="form-control dash-select" data-prop-status="${esc(p.id)}" aria-label="Status for ${esc(p.title)}">
              ${['Available', 'Under Construction', 'Rented', 'Sold'].map((st) => `<option value="${st}" ${p.status === st ? 'selected' : ''}>${st}</option>`).join('')}
            </select>
          </td>
          <td>
            <div style="display:flex;gap:0.45rem;flex-wrap:nowrap;">
              <a href="property-details.html?id=${encodeURIComponent(p.id)}" class="btn btn--outline btn--sm" target="_blank" rel="noopener">View</a>
              <button type="button" class="btn btn--outline btn--sm" data-edit-prop="${esc(p.id)}">Edit</button>
              <button type="button" class="btn btn--outline btn--sm" style="border-color:rgba(212,140,132,0.5);color:var(--error-tone);" data-del-prop="${esc(p.id)}">Delete</button>
            </div>
          </td>
        </tr>`).join('') : '<tr><td colspan="6" style="text-align:center;padding:2.25rem;color:var(--text-muted);">No properties match the active filters.</td></tr>';

      // Enquiries Table
      const filteredEnqs = enqs.filter((e) => {
        if (state.enqStatus && cleanStatus(e.status, 'New') !== state.enqStatus) return false;
        if (q && !`${e.id} ${e.name} ${e.email} ${e.propertyRef} ${e.message}`.toLowerCase().includes(q)) return false;
        return true;
      });
      document.getElementById('adminEnquiriesBody').innerHTML = filteredEnqs.length ? filteredEnqs.map((e) => {
        const curSt = cleanStatus(e.status, 'New');
        return `
        <tr>
          <td><strong>${esc(e.id)}</strong><div class="meta-text">${esc(e.createdAt)}</div></td>
          <td><strong>${esc(e.name)}</strong><div class="meta-text">${esc(e.email)} · ${esc(e.phone)}</div></td>
          <td>${esc(e.propertyRef || e.type)}</td>
          <td style="max-width:240px;">${esc(String(e.message || '').slice(0, 95))}${String(e.message || '').length > 95 ? '…' : ''}</td>
          <td>
            <select class="form-control dash-select" data-enq-status="${esc(e.id)}">
              ${['New', 'Reviewed', 'Followed Up', 'Closed'].map((st) => `<option value="${st}" ${curSt === st ? 'selected' : ''}>${st}</option>`).join('')}
            </select>
          </td>
          <td>
            <div style="display:flex;gap:0.4rem;">
              <button type="button" class="btn btn--outline btn--sm" data-view-enq="${esc(e.id)}">Read</button>
              <button type="button" class="btn btn--outline btn--sm" style="border-color:rgba(212,140,132,0.5);color:var(--error-tone);" data-del-enq="${esc(e.id)}">Del</button>
            </div>
          </td>
        </tr>`;
      }).join('') : '<tr><td colspan="6" style="text-align:center;padding:2.25rem;color:var(--text-muted);">No enquiries match the active filters.</td></tr>';

      // Site Visits Table
      document.getElementById('adminVisitsBody').innerHTML = visits.length ? visits.map((v) => {
        const curVs = cleanStatus(v.status, 'Requested');
        return `
        <tr>
          <td><strong>${esc(v.id)}</strong><div class="meta-text">${esc(v.createdAt)}</div></td>
          <td><strong>${esc(v.name)}</strong><div class="meta-text">${esc(v.email)} · ${esc(v.phone)}</div></td>
          <td>${esc(v.propertyRef)}</td>
          <td><strong>${esc(v.preferredDate)}</strong><div class="meta-text">${esc(v.preferredTime)}</div></td>
          <td style="max-width:220px;">${esc(v.notes || '—')}</td>
          <td>
            <select class="form-control dash-select" data-visit-status="${esc(v.id)}">
              ${['Requested', 'Scheduled', 'Completed', 'Cancelled'].map((st) => `<option value="${st}" ${curVs === st ? 'selected' : ''}>${st}</option>`).join('')}
            </select>
          </td>
        </tr>`;
      }).join('') : '<tr><td colspan="6" style="text-align:center;padding:2.25rem;color:var(--text-muted);">No site visits scheduled yet.</td></tr>';

      // Users Table
      document.getElementById('adminUsersBody').innerHTML = users.map((u) => `
        <tr>
          <td><strong>${esc(u.name)}</strong><div class="meta-text">${esc(u.id)}</div></td>
          <td>${esc(u.email)}<div class="meta-text">${esc(u.phone || '—')}</div></td>
          <td><span class="status-badge ${u.role === 'admin' ? 'status-badge--under-construction' : 'status-badge--available'}">${esc(u.role)}</span></td>
          <td>${esc(u.interest || 'General')}</td>
          <td>${esc(u.createdAt || '—')}</td>
        </tr>`).join('');

      // Bind inline table handlers
      document.querySelectorAll('[data-prop-status]').forEach((sel) => {
        sel.addEventListener('change', () => {
          Store.updateProperty(sel.getAttribute('data-prop-status'), { status: sel.value });
          showToast(`Listing status updated to ${sel.value}.`);
          renderAll();
        });
      });
      document.querySelectorAll('[data-del-prop]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-del-prop');
          Store.deleteProperty(id);
          showToast(`Removed ${id} from inventory.`);
          renderAll();
        });
      });
      document.querySelectorAll('[data-edit-prop]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = Store.getProperties().find((x) => x.id === btn.getAttribute('data-edit-prop'));
          if (!item || !propForm) return;
          editIdEl.value = item.id;
          propForm.title.value = item.title;
          propForm.category.value = item.category;
          propForm.type.value = item.type;
          propForm.status.value = item.status;
          propForm.location.value = item.location;
          propForm.city.value = item.city;
          propForm.priceValue.value = item.priceValue;
          propForm.areaSqFt.value = item.areaSqFt;
          propForm.bedrooms.value = item.bedrooms;
          propForm.bathrooms.value = item.bathrooms;
          propForm.image.value = (item.images && item.images[0]) || 'assets/images/prop-maple-pavilion.jpg';
          formTitleEl.textContent = `Edit Property · ${item.id}`;
          cancelEditBtn.style.display = 'inline-flex';
          syncPreview();
          shell.switchPane('editor');
        });
      });
      document.querySelectorAll('[data-enq-status]').forEach((sel) => {
        sel.addEventListener('change', () => {
          Store.updateEnquiryStatus(sel.getAttribute('data-enq-status'), sel.value);
          showToast('Enquiry status updated.');
          renderAll();
        });
      });
      document.querySelectorAll('[data-del-enq]').forEach((btn) => {
        btn.addEventListener('click', () => {
          Store.deleteEnquiry(btn.getAttribute('data-del-enq'));
          showToast('Enquiry deleted.');
          renderAll();
        });
      });
      document.querySelectorAll('[data-view-enq]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const e = Store.getEnquiries().find((x) => x.id === btn.getAttribute('data-view-enq'));
          if (!e) return;
          openDashModal(`
            <span class="eyebrow">${esc(e.id)} · ${esc(e.type)}</span>
            <h2 class="section-heading" style="margin:0.5rem 0 0.75rem;font-size:1.95rem;">${esc(e.name)}</h2>
            <p class="meta-text" style="margin-bottom:1.25rem;">${esc(e.email)} · ${esc(e.phone)} · Logged ${esc(e.createdAt)}</p>
            <p class="meta-text" style="color:var(--accent-bronze-light);margin-bottom:0.85rem;">Reference: ${esc(e.propertyRef || 'General')}</p>
            <div style="padding:1.15rem;background:var(--bg-deep-soft);border:1px solid var(--border-dark-soft);font-size:0.92rem;line-height:1.7;">${esc(e.message)}</div>
          `);
        });
      });
      document.querySelectorAll('[data-visit-status]').forEach((sel) => {
        sel.addEventListener('change', () => {
          Store.updateVisitStatus(sel.getAttribute('data-visit-status'), sel.value);
          showToast(`Visit marked ${sel.value}.`);
          renderAll();
        });
      });
    }

    searchInput?.addEventListener('input', () => { state.search = searchInput.value; renderAll(); });
    propStatusSel?.addEventListener('change', () => { state.propStatus = propStatusSel.value; renderAll(); });
    propCatSel?.addEventListener('change', () => { state.propCat = propCatSel.value; renderAll(); });
    enqStatusSel?.addEventListener('change', () => { state.enqStatus = enqStatusSel.value; renderAll(); });

    document.querySelectorAll('[data-quick-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        editIdEl.value = '';
        propForm?.reset();
        formTitleEl.textContent = 'Add New Property';
        cancelEditBtn.style.display = 'none';
        syncPreview();
        shell.switchPane('editor');
      });
    });

    cancelEditBtn?.addEventListener('click', () => {
      editIdEl.value = '';
      propForm?.reset();
      formTitleEl.textContent = 'Add New Property';
      cancelEditBtn.style.display = 'none';
      syncPreview();
    });

    propForm?.querySelectorAll('input, select').forEach((el) => {
      el.addEventListener('input', syncPreview);
      el.addEventListener('change', syncPreview);
    });

    propForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateForm(propForm)) return;
      const payload = {
        title: propForm.title.value.trim(),
        category: propForm.category.value,
        type: propForm.type.value,
        status: propForm.status.value,
        location: propForm.location.value.trim(),
        city: propForm.city.value.trim(),
        priceValue: Number(propForm.priceValue.value),
        priceLabel: `$${Number(propForm.priceValue.value).toLocaleString()}`,
        areaSqFt: Number(propForm.areaSqFt.value),
        bedrooms: Number(propForm.bedrooms.value),
        bathrooms: Number(propForm.bathrooms.value),
        image: propForm.image.value
      };
      if (editIdEl.value) {
        Store.updateProperty(editIdEl.value, payload);
        showToast(`Updated ${editIdEl.value}.`);
      } else {
        const added = Store.addProperty(payload);
        showToast(`Created ${added.id}.`);
      }
      editIdEl.value = '';
      propForm.reset();
      formTitleEl.textContent = 'Add New Property';
      cancelEditBtn.style.display = 'none';
      syncPreview();
      renderAll();
      shell.switchPane('properties');
    });

    document.getElementById('resetDemoBtn')?.addEventListener('click', () => {
      Store.resetAll();
      Auth.resetDemoAuth();
      showToast('Listings, enquiries, visits, and accounts reset.');
      renderAll();
    });

    syncPreview();
    renderAll();
  }

  /* ========================================================================
     CUSTOMER PORTAL CONTROLLER (customer-dashboard.html)
     ======================================================================== */
  function initCustomerApp() {
    const session = Auth.getSession();
    let activeUser = session && session.role === 'customer'
      ? session
      : (session || { name: 'Karthik Raman', email: 'customer@valen-estates.example', phone: '+91 9876543210', interest: 'Residential Buyer', role: 'customer' });

    const hydrateProfileUI = () => {
      document.getElementById('sbUserName').textContent = activeUser.name;
      document.getElementById('sbUserEmail').textContent = activeUser.email;
      document.getElementById('sbUserAvatar').textContent = Auth.getInitials(activeUser.name);
      document.getElementById('custWelcomeName').textContent = activeUser.name.split(' ')[0];
      const profForm = document.getElementById('custProfileForm');
      if (profForm) {
        profForm.name.value = activeUser.name || '';
        profForm.email.value = activeUser.email || '';
        profForm.phone.value = activeUser.phone || '+91 9876543210';
        profForm.interest.value = activeUser.interest || 'Residential Buyer';
      }
    };

    const shell = initShell({
      overview: { title: 'Overview', crumb: 'Client Portal' },
      saved: { title: 'Saved Properties', crumb: 'Client Portal / Shortlist' },
      enquiries: { title: 'My Enquiries', crumb: 'Client Portal / Messages' },
      visits: { title: 'My Site Visits', crumb: 'Client Portal / Schedule' },
      browse: { title: 'Browse Listings', crumb: 'Client Portal / Discovery' },
      profile: { title: 'Profile & Settings', crumb: 'Client Portal / Account' }
    });

    const browseState = { q: '', cat: '' };
    document.getElementById('custBrowseSearch')?.addEventListener('input', (e) => { browseState.q = e.target.value; renderAll(); });
    document.getElementById('custBrowseCat')?.addEventListener('change', (e) => { browseState.cat = e.target.value; renderAll(); });

    function populateRefSelects(props) {
      const opts = props.map((p) => `<option value="${esc(p.id + ' · ' + p.title)}">${esc(p.id + ' · ' + p.title)}</option>`).join('');
      const enqRef = document.getElementById('cePropRef');
      const visRef = document.getElementById('cvPropRef');
      if (enqRef) enqRef.innerHTML = '<option value="General Advisory Brief">General Advisory Brief</option>' + opts;
      if (visRef) visRef.innerHTML = opts;
    }

    function renderPropertyTile(p, savedSet) {
      const isSaved = savedSet.has(p.id);
      return `
        <article class="dash-prop-card">
          <div class="dash-prop-card__media">
            <img src="${esc((p.images && p.images[0]) || 'assets/images/prop-maple-pavilion.jpg')}" alt="${esc(p.title)}" loading="lazy" />
            <span class="status-badge ${statusClass(p.status)}" style="position:absolute;top:0.7rem;left:0.7rem;">${esc(p.status)}</span>
            <button type="button" class="save-heart-btn ${isSaved ? 'is-saved' : ''}" data-toggle-save="${esc(p.id)}" aria-label="${isSaved ? 'Remove from saved' : 'Save property'}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7-4.5-9.5-8.5C.8 9.4 2.5 5 6.8 5c2.2 0 3.7 1.2 5.2 2.9C13.5 6.2 15 5 17.2 5c4.3 0 6 4.4 4.3 7.5C19 16.5 12 21 12 21z"/></svg>
            </button>
          </div>
          <div class="dash-prop-card__body">
            <div class="meta-text" style="text-transform:uppercase;letter-spacing:0.14em;font-size:0.62rem;">${esc(p.type)} · ${esc(p.location)}</div>
            <h3 class="dash-prop-card__title">${esc(p.title)}</h3>
            <div class="meta-text">${Number(p.areaSqFt || 0).toLocaleString()} sq ft${p.bedrooms > 0 ? ' · ' + esc(p.bedrooms) + ' Beds' : ''}</div>
            <div class="dash-prop-card__price">${esc(p.priceLabel)}</div>
            <div class="dash-prop-card__actions">
              <a href="property-details.html?id=${encodeURIComponent(p.id)}" class="btn btn--outline btn--sm">Details</a>
              <button type="button" class="btn btn--primary btn--sm" data-book-prop="${esc(p.id + ' · ' + p.title)}">Book Visit</button>
            </div>
          </div>
        </article>`;
    }

    function renderAll() {
      const props = Store.getProperties();
      const savedIds = Auth.getSavedIds(activeUser.email);
      const savedSet = new Set(savedIds);
      const savedProps = props.filter((p) => savedSet.has(p.id));

      const allEnqs = Store.getEnquiries();
      const myEnqs = allEnqs.filter((e) =>
        String(e.email || '').toLowerCase() === activeUser.email.toLowerCase() ||
        (activeUser.email === 'customer@valen-estates.example' && e.id === 'ENQ-DEMO-1')
      );
      const allVisits = Store.getVisits();
      const myVisits = allVisits.filter((v) =>
        String(v.email || '').toLowerCase() === activeUser.email.toLowerCase() ||
        (activeUser.email === 'customer@valen-estates.example' && v.id === 'VIS-DEMO-1')
      );

      document.getElementById('badgeSaved').textContent = savedProps.length;
      document.getElementById('badgeMyEnqs').textContent = myEnqs.length;
      document.getElementById('badgeMyVisits').textContent = myVisits.length;

      document.getElementById('custKpiSaved').textContent = savedProps.length;
      document.getElementById('custKpiEnqs').textContent = myEnqs.length;
      document.getElementById('custKpiVisits').textContent = myVisits.length;
      document.getElementById('custKpiMatches').textContent = props.filter((p) => p.status === 'Available').length;

      populateRefSelects(props);

      // Overview saved preview
      document.getElementById('custOverviewSaved').innerHTML = savedProps.length
        ? savedProps.slice(0, 3).map((p) => renderPropertyTile(p, savedSet)).join('')
        : '<div class="empty-state"><p>You have no saved properties yet. Browse listings to shortlist homes.</p></div>';

      // Overview visits feed
      document.getElementById('custOverviewVisits').innerHTML = myVisits.length
        ? myVisits.slice(0, 4).map((v) => `
          <div class="feed-item">
            <div>
              <div class="feed-item__title">${esc(v.propertyRef)}</div>
              <div class="feed-item__sub">${esc(v.preferredDate)} at ${esc(v.preferredTime)}</div>
            </div>
            <span class="status-badge status-badge--available">${esc(cleanStatus(v.status, 'Requested'))}</span>
          </div>`).join('')
        : '<p class="meta-text">No upcoming site visits yet. Use "Book Site Visit" to schedule one.</p>';

      // Saved pane
      document.getElementById('custSavedGrid').innerHTML = savedProps.length
        ? savedProps.map((p) => renderPropertyTile(p, savedSet)).join('')
        : '<div class="empty-state" style="grid-column:1/-1;"><h3>No saved properties yet.</h3><p>Click the heart icon inside Browse Listings to build your shortlist.</p></div>';

      // Browse pane
      const q = browseState.q.toLowerCase();
      const browseList = props.filter((p) => {
        if (browseState.cat && p.category !== browseState.cat) return false;
        if (q && !`${p.title} ${p.location} ${p.city} ${p.type}`.toLowerCase().includes(q)) return false;
        return true;
      });
      document.getElementById('custBrowseGrid').innerHTML = browseList.length
        ? browseList.map((p) => renderPropertyTile(p, savedSet)).join('')
        : '<div class="empty-state" style="grid-column:1/-1;"><h3>No properties found.</h3><p>Try a different keyword or division.</p></div>';

      // My Enquiries table
      document.getElementById('custEnquiriesBody').innerHTML = myEnqs.length ? myEnqs.map((e) => `
        <tr>
          <td><strong>${esc(e.id)}</strong><div class="meta-text">${esc(e.createdAt)}</div></td>
          <td>${esc(e.propertyRef || e.type)}</td>
          <td style="max-width:300px;">${esc(e.message)}</td>
          <td><span class="status-badge status-badge--under-construction">${esc(cleanStatus(e.status, 'New'))}</span></td>
        </tr>`).join('') : '<tr><td colspan="4" style="text-align:center;padding:2rem;color:var(--text-muted);">No enquiries submitted yet.</td></tr>';

      // My Visits table
      document.getElementById('custVisitsBody').innerHTML = myVisits.length ? myVisits.map((v) => `
        <tr>
          <td><strong>${esc(v.id)}</strong><div class="meta-text">${esc(v.createdAt)}</div></td>
          <td>${esc(v.propertyRef)}</td>
          <td><strong>${esc(v.preferredDate)}</strong> · ${esc(v.preferredTime)}</td>
          <td>${esc(v.notes || '—')}</td>
          <td><span class="status-badge status-badge--available">${esc(cleanStatus(v.status, 'Requested'))}</span></td>
        </tr>`).join('') : '<tr><td colspan="5" style="text-align:center;padding:2rem;color:var(--text-muted);">No site visits requested yet.</td></tr>';

      // Save / Unsave handlers
      document.querySelectorAll('[data-toggle-save]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-toggle-save');
          const res = Auth.toggleSaved(activeUser.email, id);
          showToast(res.saved ? 'Property saved to your shortlist.' : 'Removed from saved properties.');
          renderAll();
        });
      });

      // Book Visit shortcut buttons
      document.querySelectorAll('[data-book-prop]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ref = btn.getAttribute('data-book-prop');
          shell.switchPane('visits');
          const visSel = document.getElementById('cvPropRef');
          if (visSel && ref) visSel.value = ref;
          document.getElementById('custVisitForm')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      });
    }

    // Customer New Enquiry Form (syncs straight to Admin Console!)
    document.getElementById('custEnquiryForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.target;
      if (!validateForm(form)) return;
      const saved = Store.addEnquiry({
        type: 'Client Portal Enquiry',
        propertyRef: form.propertyRef.value,
        name: activeUser.name,
        email: activeUser.email,
        phone: activeUser.phone || '+91 9876543210',
        message: form.message.value.trim()
      });
      form.reset();
      showToast(`Enquiry ${saved.id} submitted.`);
      renderAll();
    });

    // Customer Site Visit Form (syncs straight to Admin Console!)
    document.getElementById('custVisitForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.target;
      if (!validateForm(form)) return;
      const saved = Store.addVisit({
        propertyRef: form.propertyRef.value,
        name: activeUser.name,
        email: activeUser.email,
        phone: activeUser.phone || '+91 9876543210',
        preferredDate: form.preferredDate.value,
        preferredTime: form.preferredTime.value,
        notes: form.notes.value.trim()
      });
      form.reset();
      showToast(`Site visit ${saved.id} requested.`);
      renderAll();
    });

    // Profile Update Form
    document.getElementById('custProfileForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.target;
      if (!validateForm(form)) return;
      const updated = Auth.updateProfile(activeUser.email, {
        name: form.name.value,
        phone: form.phone.value,
        interest: form.interest.value
      });
      if (updated) activeUser = updated;
      else activeUser = Object.assign({}, activeUser, { name: form.name.value.trim(), phone: form.phone.value.trim(), interest: form.interest.value });
      hydrateProfileUI();
      showToast('Profile updated successfully.');
    });

    // Preferences toggles
    const prefs = Auth.getPrefs(activeUser.email);
    document.querySelectorAll('[data-pref-key]').forEach((chk) => {
      const k = chk.getAttribute('data-pref-key');
      chk.checked = Boolean(prefs[k]);
      chk.addEventListener('change', () => {
        const next = Auth.getPrefs(activeUser.email);
        next[k] = chk.checked;
        Auth.savePrefs(activeUser.email, next);
        showToast('Notification preference saved.');
      });
    });

    // Demo password change
    document.getElementById('custPasswordForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.target;
      const res = Auth.changePassword(activeUser.email, form.currentPassword.value, form.newPassword.value);
      const fb = document.getElementById('custPwFeedback');
      if (!res.ok) {
        fb.textContent = res.error;
        fb.className = 'auth-alert is-visible auth-alert--error';
        return;
      }
      fb.textContent = 'Password updated successfully.';
      fb.className = 'auth-alert is-visible auth-alert--success';
      form.reset();
    });

    hydrateProfileUI();
    renderAll();
  }

  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.getAttribute('data-page');
    if (page === 'admin-app') initAdminApp();
    if (page === 'customer-app') initCustomerApp();
  });
})();
