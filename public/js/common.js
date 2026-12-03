const API_BASE = '/api';

const LANG_DICT = {
  en: {
    brand: '🌾 Krishi Mitra',
    dashboard: '📊 Dashboard',
    farmers: '👨‍🌾 Farmer Management',
    crops: '🌱 Crop Management',
    assistant: '🤖 AI Assistant',
    weather: '🌤️ Weather Dashboard',
    calendar: '📅 Crop Calendar',
    schemes: '🏛️ Govt Schemes',
    profile: '⚙️ Profile & Settings',
    logout: '🚪 Logout',
  },
  hi: {
    brand: '🌾 कृषि मित्र',
    dashboard: '📊 मुख्य डैशबोर्ड',
    farmers: '👨‍🌾 किसान प्रबंधन',
    crops: '🌱 फसल प्रबंधन',
    assistant: '🤖 AI कृषि सहायक',
    weather: '🌤️ मौसम डैशबोर्ड',
    calendar: '📅 फसल कैलेंडर',
    schemes: '🏛️ सरकारी योजनाएं',
    profile: '⚙️ प्रोफ़ाइल व सेटिंग्स',
    logout: '🚪 लॉगआउट',
  },
};

function getLang() {
  return localStorage.getItem('km_lang') || 'en';
}

function setLang(lang) {
  localStorage.setItem('km_lang', lang);
}

function t(key) {
  const lang = getLang();
  return (LANG_DICT[lang] && LANG_DICT[lang][key]) || LANG_DICT.en[key] || key;
}

function getUser() {
  const raw = localStorage.getItem('km_user');
  return raw ? JSON.parse(raw) : null;
}

function saveUser(user) {
  localStorage.setItem('km_user', JSON.stringify(user));
}

function logout() {
  localStorage.removeItem('km_user');
  window.location.href = '/login.html';
}

function requireAuth() {
  const user = getUser();
  if (!user || !user.token) {
    window.location.href = '/login.html';
    return null;
  }
  return user;
}

async function apiFetch(endpoint, options = {}) {
  const user = getUser();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  if (user && user.token) {
    headers.Authorization = `Bearer ${user.token}`;
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401) {
      logout();
    }
    throw new Error(data.message || 'Request failed');
  }
  return data;
}

function initLayout(activePage, pageTitle) {
  const user = requireAuth();
  if (!user) return null;

  const sidebarEl = document.getElementById('sidebar');
  if (sidebarEl) {
    const links = [
      { id: 'dashboard', href: '/dashboard.html', label: t('dashboard') },
      { id: 'farmers', href: '/farmers.html', label: t('farmers') },
      { id: 'crops', href: '/crops.html', label: t('crops') },
      { id: 'assistant', href: '/assistant.html', label: t('assistant') },
      { id: 'weather', href: '/weather.html', label: t('weather') },
      { id: 'calendar', href: '/calendar.html', label: t('calendar') },
      { id: 'schemes', href: '/schemes.html', label: t('schemes') },
      { id: 'profile', href: '/profile.html', label: t('profile') },
    ];

    sidebarEl.innerHTML = `
      <div class="sidebar-brand">${t('brand')}</div>
      <nav class="sidebar-nav">
        ${links
          .map(
            (l) =>
              `<a href="${l.href}" class="nav-item ${l.id === activePage ? 'active' : ''}">${l.label}</a>`
          )
          .join('')}
      </nav>
      <div class="sidebar-footer">
        <button id="langToggleBtn" class="btn btn-sm" style="background:rgba(255,255,255,0.16); color:#fff;">
          🌐 ${getLang() === 'en' ? 'Switch to हिंदी' : 'Switch to English'}
        </button>
        <button id="logoutBtn" class="btn btn-sm" style="background:#fee2e2; color:#b91c1c;">
          ${t('logout')}
        </button>
      </div>
    `;

    document.getElementById('logoutBtn').addEventListener('click', logout);
    document.getElementById('langToggleBtn').addEventListener('click', () => {
      setLang(getLang() === 'en' ? 'hi' : 'en');
      window.location.reload();
    });
  }

  const topbarEl = document.getElementById('topbar');
  if (topbarEl) {
    topbarEl.innerHTML = `
      <div style="display:flex; align-items:center; gap:10px;">
        <button class="menu-btn" onclick="document.getElementById('sidebar').classList.toggle('open')">☰</button>
        <div class="topbar-title">${pageTitle}</div>
      </div>
      <div style="font-size:0.9rem; font-weight:600; color:var(--primary);">
        👤 ${user.name} <span class="badge">${user.role}</span>
      </div>
    `;
  }

  return user;
}
