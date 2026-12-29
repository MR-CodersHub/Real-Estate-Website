/* ==========================================================================
   VALEN ESTATES — AUTHENTICATION STORE & FORM CONTROLLERS (Login & Signup)
   NOTE: Front-end only localStorage/sessionStorage demo authentication.
   No server backend, real OAuth, or email recovery service is connected.
   ========================================================================== */

(function () {
  const USERS_KEY = 'valen_demo_users_v1';
  const SESSION_KEY = 'valen_demo_session_v1';
  const SAVED_KEY = 'valen_demo_saved_v1';
  const PREFS_KEY = 'valen_demo_prefs_v1';

  const EYE_OPEN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>';
  const EYE_OFF_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.58 10.58a2 2 0 0 0 2.83 2.83"/><path d="M9.88 5.09A10.6 10.6 0 0 1 12 4.9c6.5 0 10 7.1 10 7.1a18.6 18.6 0 0 1-2.62 3.55"/><path d="M6.61 6.61A18.3 18.3 0 0 0 2 12s3.5 7.1 10 7.1a10.4 10.4 0 0 0 5.39-1.5"/></svg>';

  const SEED_USERS = [
    {
      id: 'USR-ADMIN-1',
      name: 'Admin Account',
      email: 'admin@valen-estates.example',
      phone: '+91 9876543210',
      role: 'admin',
      interest: 'Platform Administration',
      password: 'Admin@123',
      createdAt: '2026-12-28'
    },
    {
      id: 'USR-CUST-1',
      name: 'Karthik Raman',
      email: 'customer@valen-estates.example',
      phone: '+91 9876543210',
      role: 'customer',
      interest: 'Residential Buyer',
      password: 'Customer@123',
      createdAt: '2026-12-28'
    }
  ];

  function safeParse(raw, fallback) {
    try {
      const parsed = JSON.parse(raw);
      return parsed != null ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function ensureUsersSeeded() {
    const existing = safeParse(localStorage.getItem(USERS_KEY), null);
    if (!Array.isArray(existing) || !existing.length) {
      localStorage.setItem(USERS_KEY, JSON.stringify(SEED_USERS));
      return SEED_USERS.slice();
    }
    return existing;
  }

  function getUsers() {
    return ensureUsersSeeded();
  }

  function getSession() {
    const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
    const s = safeParse(raw, null);
    if (!s || !s.email) return null;
    const match = getUsers().find((u) => u.email.toLowerCase() === String(s.email).toLowerCase());
    return match || null;
  }

  function setSession(user, remember) {
    if (!user) return;
    const payload = JSON.stringify({
      id: user.id,
      email: user.email,
      role: user.role,
      signedInAt: new Date().toISOString()
    });
    if (remember === false) {
      localStorage.removeItem(SESSION_KEY);
      sessionStorage.setItem(SESSION_KEY, payload);
    } else {
      sessionStorage.removeItem(SESSION_KEY);
      localStorage.setItem(SESSION_KEY, payload);
    }
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  }

  function signup(payload) {
    const users = getUsers();
    const email = String(payload.email || '').trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === email)) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const newUser = {
      id: `USR-${Date.now().toString().slice(-5)}`,
      name: String(payload.name || '').trim(),
      email,
      phone: String(payload.phone || '').trim() || '+91 9876543210',
      role: 'customer',
      interest: String(payload.interest || 'Residential Buyer'),
      password: String(payload.password || ''),
      createdAt: new Date().toISOString().slice(0, 10)
    };
    users.unshift(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return { ok: true, user: newUser };
  }

  function login(emailRaw, passwordRaw, remember) {
    const email = String(emailRaw || '').trim().toLowerCase();
    const password = String(passwordRaw || '');
    const match = getUsers().find((u) => u.email.toLowerCase() === email);
    if (!match || match.password !== password) {
      return { ok: false, error: 'Invalid email or password. Please verify your credentials or create an account.' };
    }
    setSession(match, remember);
    return { ok: true, user: match };
  }

  function updateProfile(emailRaw, patch) {
    const email = String(emailRaw || '').trim().toLowerCase();
    const users = getUsers();
    const idx = users.findIndex((u) => u.email.toLowerCase() === email);
    if (idx === -1) return null;
    users[idx] = Object.assign({}, users[idx], {
      name: patch.name !== undefined ? String(patch.name).trim() : users[idx].name,
      phone: patch.phone !== undefined ? String(patch.phone).trim() : users[idx].phone,
      interest: patch.interest !== undefined ? String(patch.interest) : users[idx].interest
    });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return users[idx];
  }

  function changePassword(emailRaw, currentPw, nextPw) {
    const email = String(emailRaw || '').trim().toLowerCase();
    const users = getUsers();
    const idx = users.findIndex((u) => u.email.toLowerCase() === email);
    if (idx === -1) return { ok: false, error: 'Account not found.' };
    if (users[idx].password !== currentPw) return { ok: false, error: 'Current password does not match.' };
    if (!nextPw || nextPw.length < 6) return { ok: false, error: 'New password must be at least 6 characters.' };
    users[idx].password = nextPw;
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return { ok: true };
  }

  function getSavedMap() {
    const raw = safeParse(localStorage.getItem(SAVED_KEY), null);
    if (raw && typeof raw === 'object' && !Array.isArray(raw)) return raw;
    const seeded = { 'customer@valen-estates.example': ['VE-101', 'VE-104'] };
    localStorage.setItem(SAVED_KEY, JSON.stringify(seeded));
    return seeded;
  }

  function getSavedIds(emailRaw) {
    const key = String(emailRaw || 'customer@valen-estates.example').toLowerCase();
    const map = getSavedMap();
    if (!Array.isArray(map[key])) {
      map[key] = ['VE-101', 'VE-104'];
      localStorage.setItem(SAVED_KEY, JSON.stringify(map));
    }
    return map[key];
  }

  function toggleSaved(emailRaw, propertyId) {
    const key = String(emailRaw || 'customer@valen-estates.example').toLowerCase();
    const map = getSavedMap();
    const list = Array.isArray(map[key]) ? map[key].slice() : ['VE-101', 'VE-104'];
    const idx = list.indexOf(propertyId);
    let saved = false;
    if (idx === -1) {
      list.unshift(propertyId);
      saved = true;
    } else {
      list.splice(idx, 1);
    }
    map[key] = list;
    localStorage.setItem(SAVED_KEY, JSON.stringify(map));
    return { saved, list };
  }

  function getPrefs(emailRaw) {
    const key = String(emailRaw || 'customer@valen-estates.example').toLowerCase();
    const map = safeParse(localStorage.getItem(PREFS_KEY), {});
    return map[key] || { newListings: true, priceUpdates: true, visitReminders: true, marketJournal: false };
  }

  function savePrefs(emailRaw, prefs) {
    const key = String(emailRaw || 'customer@valen-estates.example').toLowerCase();
    const map = safeParse(localStorage.getItem(PREFS_KEY), {});
    map[key] = prefs;
    localStorage.setItem(PREFS_KEY, JSON.stringify(map));
  }

  function getInitials(name) {
    const parts = String(name || 'VE').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'VE';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function resetDemoAuth() {
    localStorage.setItem(USERS_KEY, JSON.stringify(SEED_USERS));
    logout();
    localStorage.setItem(SAVED_KEY, JSON.stringify({ 'customer@valen-estates.example': ['VE-101', 'VE-104'] }));
  }

  /* ------------------------------------------------------------------------
     Standalone Form UI Helpers
     ------------------------------------------------------------------------ */
  function showAlert(el, msg, type) {
    if (!el) return;
    el.textContent = msg;
    el.className = `auth-alert is-visible auth-alert--${type || 'error'}`;
  }

  function setFieldError(input, msg) {
    const group = input?.closest('.form-group, .auth-terms');
    if (!group) return;
    group.classList.toggle('has-error', Boolean(msg));
    const err = group.querySelector('.form-error');
    if (err) err.textContent = msg || '';
  }

  function initPasswordToggles() {
    document.querySelectorAll('[data-pw-toggle]').forEach((btn) => {
      btn.innerHTML = EYE_OPEN_SVG;
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.getAttribute('data-pw-toggle'));
        if (!target) return;
        const showing = target.type === 'text';
        target.type = showing ? 'password' : 'text';
        btn.innerHTML = showing ? EYE_OPEN_SVG : EYE_OFF_SVG;
        btn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
        btn.setAttribute('aria-pressed', String(!showing));
      });
    });
  }

  function initLegalNotices(alertEl) {
    document.querySelectorAll('[data-legal-notice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const kind = btn.getAttribute('data-legal-notice') === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions';
        showAlert(alertEl, `No dedicated ${kind} page exists yet in this front-end project. Replace with the approved document URL before launch.`, 'info');
      });
    });
  }

  function initLoginPage() {
    const form = document.getElementById('loginForm');
    if (!form) return;
    const emailInput = document.getElementById('loginEmail');
    const pwInput = document.getElementById('loginPassword');
    const rememberInput = document.getElementById('loginRemember');
    const alertBox = document.getElementById('loginAlert');

    const params = new URLSearchParams(window.location.search);
    if (params.get('registered') === '1') {
      showAlert(alertBox, 'Account created successfully in local demo storage. Sign in to continue.', 'success');
      if (params.get('email') && emailInput) emailInput.value = params.get('email');
    } else if (params.get('signedout') === '1') {
      showAlert(alertBox, 'You have been signed out.', 'success');
    }

    document.getElementById('forgotPwBtn')?.addEventListener('click', () => {
      showAlert(alertBox, 'Password recovery is not connected to a backend in this front-end build. Please sign in with your existing account or create a new one.', 'info');
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      const email = (emailInput.value || '').trim();
      const pw = pwInput.value || '';

      setFieldError(emailInput, '');
      setFieldError(pwInput, '');

      if (!email) {
        setFieldError(emailInput, 'Email address is required.');
        ok = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError(emailInput, 'Please enter a valid email address.');
        ok = false;
      }
      if (!pw) {
        setFieldError(pwInput, 'Password is required.');
        ok = false;
      }
      if (!ok) return;

      const result = login(email, pw, Boolean(rememberInput?.checked));
      if (!result.ok) {
        showAlert(alertBox, result.error, 'error');
        return;
      }
      showAlert(alertBox, `Welcome back, ${result.user.name}. Redirecting...`, 'success');
      setTimeout(() => {
        window.location.href = result.user.role === 'admin' ? 'admin.html' : 'customer-dashboard.html';
      }, 400);
    });
  }

  function initSignupPage() {
    const form = document.getElementById('signupForm');
    if (!form) return;
    const alertBox = document.getElementById('signupAlert');

    initLegalNotices(alertBox);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameEl = document.getElementById('suName');
      const emailEl = document.getElementById('suEmail');
      const phoneEl = document.getElementById('suPhone');
      const pwEl = document.getElementById('suPassword');
      const confirmEl = document.getElementById('suConfirm');
      const termsEl = document.getElementById('suTerms');

      [nameEl, emailEl, phoneEl, pwEl, confirmEl, termsEl].forEach((el) => setFieldError(el, ''));
      let ok = true;

      if (!nameEl.value.trim() || nameEl.value.trim().length < 2) {
        setFieldError(nameEl, 'Please enter your full name.');
        ok = false;
      }
      if (!emailEl.value.trim()) {
        setFieldError(emailEl, 'Email address is required.');
        ok = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
        setFieldError(emailEl, 'Please enter a valid email address.');
        ok = false;
      }
      if (phoneEl.value.trim() && phoneEl.value.replace(/[^\d]/g, '').length < 7) {
        setFieldError(phoneEl, 'Please enter a valid phone number.');
        ok = false;
      }
      if (!pwEl.value || pwEl.value.length < 6) {
        setFieldError(pwEl, 'Password must be at least 6 characters.');
        ok = false;
      }
      if (!confirmEl.value) {
        setFieldError(confirmEl, 'Please confirm your password.');
        ok = false;
      } else if (confirmEl.value !== pwEl.value) {
        setFieldError(confirmEl, 'Passwords do not match.');
        ok = false;
      }
      if (!termsEl.checked) {
        setFieldError(termsEl, 'Please agree to the Terms & Conditions and Privacy Policy.');
        ok = false;
      }
      if (!ok) return;

      const result = signup({
        name: nameEl.value,
        email: emailEl.value,
        phone: phoneEl.value,
        password: pwEl.value
      });
      if (!result.ok) {
        showAlert(alertBox, result.error, 'error');
        return;
      }
      showAlert(alertBox, 'Account created in local browser storage. Redirecting to Sign In...', 'success');
      setTimeout(() => {
        window.location.href = `login.html?registered=1&email=${encodeURIComponent(result.user.email)}`;
      }, 450);
    });
  }

  window.ValenAuth = {
    escapeHtml,
    getUsers,
    getSession,
    setSession,
    logout,
    signup,
    login,
    updateProfile,
    changePassword,
    getSavedIds,
    toggleSaved,
    getPrefs,
    savePrefs,
    getInitials,
    resetDemoAuth
  };

  document.addEventListener('DOMContentLoaded', () => {
    ensureUsersSeeded();
    initPasswordToggles();
    initLoginPage();
    initSignupPage();
  });
})();
