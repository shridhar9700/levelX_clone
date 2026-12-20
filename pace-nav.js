/* PACE 2027 — shared sidebar navigation */
window.PACE_SESSION_KEY = 'pace_user';
window.PACE_DEMO_EMAIL = 'student@pace2027.com';
window.PACE_DEMO_PASSWORD = 'pace2027';
window.PACE_SSO_URL =
  window.PACE_SSO_URL || 'https://meetings.ccbp.in/mid/acad-pace-2027';
window.PACE_PAYMENT_LINK =
  window.PACE_PAYMENT_LINK || 'https://forms.ccbp.in/form/acad-payment-concerns/?source=pace';

window.paceIsLocalHost = function () {
  try {
    var host = String(window.location.hostname || '').toLowerCase();
    return host === 'localhost' || host === '127.0.0.1' || host === '::1';
  } catch (e) {
    return false;
  }
};

/** Stable per-browser anonymous id when no SSO UID yet */
window.paceGetOrCreateAnonymousUserId = function () {
  var key = 'pace_anonymous_user_id';
  try {
    var existing = localStorage.getItem(key);
    if (existing && existing.trim()) return existing.trim();
  } catch (e) {}
  var id =
    'anon-' +
    (typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : String(Date.now()) + '-' + Math.random().toString(36).slice(2, 10));
  try {
    localStorage.setItem(key, id);
  } catch (e) {}
  return id;
};

/** Open session for anyone with the link — each browser gets its own account id */
window.paceEnsureOpenSession = function () {
  try {
    migratePaceSession();
    var existing = getPaceSessionRaw();
    if (existing) {
      var user = JSON.parse(existing);
      if (user) {
        user.hasLandingAccess = true;
        // Preserve whatever real payment/dashboard status this session
        // already has — never force it to true. Dashboard access is only
        // granted by the backend (via SSO login), not by opening a page.
        user.hasDashboardAccess = !!user.hasDashboardAccess;
        user.paymentStatus = user.paymentStatus || 'UNPAID';
        // Migrate shared open-access / blank ids to a private anonymous id
        var uid = String(user.userId || user.user_id || '').trim();
        if (
          !uid ||
          uid === 'open-access-user' ||
          uid === 'local-dev-user'
        ) {
          user.userId = paceGetOrCreateAnonymousUserId();
        }
        if (!user.name || user.name === 'Harika Vavilapalli') {
          user.name = 'PACE Student';
        }
        if (user.email === PACE_DEMO_EMAIL) {
          user.email = '';
        }
        sessionStorage.setItem(PACE_SESSION_KEY, JSON.stringify(user));
        return user;
      }
    }
  } catch (e) {}

  var anonId = paceGetOrCreateAnonymousUserId();
  var session = {
    name: 'PACE Student',
    email: '',
    userId: anonId,
    level: 40,
    badge: 'YOG',
    batch: '2027 YOG',
    eligibleTier: 'Pro',
    eligibleRange: '8–12 LPA',
    yog: 2027,
    paymentStatus: 'UNPAID',
    hasLandingAccess: true,
    hasDashboardAccess: false,
    openAccess: true,
  };
  sessionStorage.setItem(PACE_SESSION_KEY, JSON.stringify(session));
  sessionStorage.removeItem('rise_user');
  return session;
};

/** @deprecated use paceEnsureOpenSession — kept for older callers */
window.paceEnsureLocalDevSession = function () {
  return paceEnsureOpenSession();
};

window.normalizeTierName = window.normalizeTierName || function (name) {
  var legacy = { 'Type A': 'Legend', 'Type B': 'Pro', 'Type C': 'Rookie' };
  return legacy[name] || name;
};

window.PACE_COMPETENCY_NAV_FALLBACK = [
  { id: 'problem-solving-dsa', name: 'Programming with Problem Solving (DSA)', iconKey: 'code' },
  { id: 'frontend', name: 'Frontend Development', iconKey: 'frontend' },
  { id: 'programming-oops', name: 'Software Engineering Fundamentals', iconKey: 'code' },
  { id: 'backend', name: 'Backend Development', iconKey: 'backend' },
  { id: 'system-design', name: 'System Design', iconKey: 'system' },
  { id: 'apti-verbal', name: 'Aptitude & Professional Skills', iconKey: 'apti' },
  { id: 'gen-ai', name: 'Generative AI Engineering', iconKey: 'genai' },
  { id: 'data-science-ml', name: 'Data Science & Machine Learning', iconKey: 'code' },
  { id: 'cloud-devops', name: 'Cloud and DevOps', iconKey: 'system' },
];

window.PACE_NAV_ITEMS = [
  { href: '/dashboard', iconKey: 'dashboard', label: 'Dashboard', key: 'dashboard' },
  { href: '/competencies', iconKey: 'competencies', label: 'Competencies', key: 'competencies' },
  { href: '/assessments', iconKey: 'assessments', label: 'Competency Assessments Calendar', key: 'assessments' },
  { href: '/weekly-practice', iconKey: 'practice', label: 'Weekly Practice Assessments', key: 'weekly-practice' },
  { href: '/hiring-intelligence', iconKey: 'hiring', label: 'Hiring Intelligence', key: 'hiring-intelligence' },
  { href: '/placement-assistance', iconKey: 'placement', label: 'Mentorship Sessions', key: 'placement-assistance' },
  { href: '/your-profile', iconKey: 'profile', label: 'My Portfolio', key: 'your-profile' },
  { href: '/my-badges', iconKey: 'badges', label: 'My Badges', key: 'my-badges' },
  { href: '/about', iconKey: 'info', label: 'About', key: 'about' },
  { type: 'divider', label: 'Competency Hub' },
];

window.getPaceCompetencyNavSource = function () {
  if (window.COMPETENCY_ENGINE && COMPETENCY_ENGINE.competencies) {
    return COMPETENCY_ENGINE.competencies.map(function (c) {
      return {
        id: c.id,
        name: c.name,
        iconKey: c.iconKey || (typeof getCompetencyIconKey === 'function' ? getCompetencyIconKey(c.id) : 'code'),
      };
    });
  }
  return PACE_COMPETENCY_NAV_FALLBACK;
};

window.buildPaceNavItems = function () {
  var items = [];
  var comps = getPaceCompetencyNavSource();
  var canBadges =
    typeof canSeePaceBadgeFeatures !== "function" || canSeePaceBadgeFeatures();
  PACE_NAV_ITEMS.forEach(function (item) {
    if (item.type === 'divider' && item.label === 'Competency Hub') {
      items.push(item);
      comps.forEach(function (c) {
        items.push({
          href: '/competencies?c=' + encodeURIComponent(c.id),
          iconKey: c.iconKey || 'code',
          label: c.name,
          key: 'comp-' + c.id,
          compId: c.id,
        });
      });
      return;
    }
    if (item.key === 'my-badges' && !canBadges) return;
    items.push(item);
  });
  return items;
};

window.getPaceCompIdFromUrl = function () {
  try {
    var search = window.location.search;
    if ((!search || search === '?') && window.top && window.top !== window) {
      search = window.top.location.search;
    }
    return new URLSearchParams(search).get('c');
  } catch (e) {
    return null;
  }
};

window.refreshPaceNav = function () {
  var nav = document.getElementById('pace-nav') || document.getElementById('rise-nav');
  if (!nav || !window.PACE_ACTIVE_NAV_KEY) return;
  var compId = window.PACE_ACTIVE_COMP_ID != null ? window.PACE_ACTIVE_COMP_ID : getPaceCompIdFromUrl();
  renderPaceNav(window.PACE_ACTIVE_NAV_KEY, nav, compId);
};

window.setCompetencyNavRoute = function (compId) {
  window.PACE_ACTIVE_COMP_ID = compId || null;
  var qs = compId ? '?c=' + encodeURIComponent(compId) : '';
  try {
    if (window.location.pathname.indexOf('competencies') >= 0) {
      var htmlPath = window.location.pathname.indexOf('.html') >= 0 ? window.location.pathname : '/competencies.html';
      window.history.replaceState(null, '', htmlPath + qs);
    }
    if (window.top && window.top !== window && String(window.top.location.pathname).indexOf('competencies') >= 0) {
      window.top.history.replaceState(null, '', '/competencies' + qs);
    }
  } catch (e) {}
  refreshPaceNav();
};

window.getPaceSessionRaw = function () {
  try {
    return sessionStorage.getItem(PACE_SESSION_KEY) || sessionStorage.getItem('rise_user');
  } catch (e) {
    return null;
  }
};

window.migratePaceSession = function () {
  try {
    var legacy = sessionStorage.getItem('rise_user');
    if (legacy && !sessionStorage.getItem(PACE_SESSION_KEY)) {
      sessionStorage.setItem(PACE_SESSION_KEY, legacy);
    }
    if (legacy) sessionStorage.removeItem('rise_user');
  } catch (e) {}
};

window.renderPaceNav = function (activeKey, container, activeCompId) {
  const el = typeof container === 'string' ? document.getElementById(container) : container;
  if (!el) return;

  const items = buildPaceNavItems().map(function (item) {
    if (item.type === 'divider') {
      return '<div class="pace-nav-divider-label">' + item.label + '</div>';
    }
    var iconHtml =
      item.iconKey && typeof renderPaceGlyph === 'function'
        ? renderPaceGlyph(item.iconKey, 'nav')
        : '<span class="pace-nav-icon">' +
          String(item.icon || '')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;') +
          '</span>';
    if (item.type === 'action') {
      return (
        '<button type="button" class="pace-nav-item pace-nav-action" id="' +
        (item.id || item.actionId || 'acad-about-btn') +
        '">' +
        iconHtml +
        '<span class="pace-nav-label">' + item.label + '</span>' +
        '</button>'
      );
    }
    var isCompActive = item.compId && activeCompId && item.compId === activeCompId;
    var isPageActive = !activeCompId && item.key === activeKey;
    const act = isCompActive || isPageActive ? ' active' : '';
    return (
      '<a href="' +
      item.href +
      '" target="_top" class="pace-nav-item' +
      act +
      '">' +
      iconHtml +
      '<span class="pace-nav-label">' + item.label + '</span>' +
      '</a>'
    );
  }).join('');

  el.innerHTML =
    items +
    '<div class="pace-nav-divider"></div>' +
    '<a href="#" class="pace-nav-item pace-nav-signout" onclick="paceSignOut();return false;">' +
    (typeof renderPaceGlyph === 'function' ? renderPaceGlyph('signout', 'nav') : '<span class="pace-nav-icon">⎋</span>') +
    '<span class="pace-nav-label">Logout</span></a>';
};

/*
 * Keep the shared sidebar mounted while moving between PACE pages.
 *
 * The portal remains a set of static HTML entry points so direct URLs and
 * refreshes stay reliable. Same-origin sidebar clicks use the destination
 * document only as a data source and replace the right-side content panel.
 */
window.paceNavigatePartial = async function (href) {
  var targetUrl;
  try {
    targetUrl = new URL(href, window.location.href);
  } catch (e) {
    return false;
  }
  if (targetUrl.origin !== window.location.origin) return false;

  var currentMain = document.querySelector('.acad-main, .pace-main');
  if (!currentMain) return false;
  if (targetUrl.href === window.location.href && !window.PACE_PARTIAL_NAV_FROM_POPSTATE) {
    return true;
  }
  var originalUrl = window.location.href;
  var documentUrl = new URL(targetUrl.href);
  if (!/\.html$/i.test(documentUrl.pathname)) {
    documentUrl.pathname = documentUrl.pathname.replace(/\/?$/, '.html');
  }

  window.PACE_PARTIAL_NAV_TOKEN = (window.PACE_PARTIAL_NAV_TOKEN || 0) + 1;
  var token = window.PACE_PARTIAL_NAV_TOKEN;
  var controller = new AbortController();
  if (window.PACE_PARTIAL_NAV_CONTROLLER) {
    window.PACE_PARTIAL_NAV_CONTROLLER.abort();
  }
  window.PACE_PARTIAL_NAV_CONTROLLER = controller;

  var loading = document.createElement('div');
  loading.className = 'pace-partial-loading';
  loading.setAttribute('role', 'status');
  loading.innerHTML =
    '<span class="pace-partial-loading-dot"></span><span>Loading section…</span>';
  currentMain.classList.add('pace-partial-main-loading');
  currentMain.appendChild(loading);

  function clearLoading() {
    currentMain.classList.remove('pace-partial-main-loading');
    if (loading.parentNode) loading.parentNode.removeChild(loading);
  }

  try {
    var response = await fetch(documentUrl.href, {
      headers: { 'X-Pace-Partial': '1', Accept: 'text/html' },
      signal: controller.signal,
    });
    if (!response.ok) throw new Error('Page returned HTTP ' + response.status);
    var html = await response.text();
    if (token !== window.PACE_PARTIAL_NAV_TOKEN) return true;

    var parsed = new DOMParser().parseFromString(html, 'text/html');
    var nextMain = parsed.querySelector('.acad-main, .pace-main');
    if (!nextMain) throw new Error('Destination page has no content panel');

    // Load destination-specific CSS once, without reloading the shell styles.
    Array.prototype.forEach.call(
      parsed.head.querySelectorAll('link[rel="stylesheet"]'),
      function (link) {
        var url = new URL(link.href, targetUrl.href);
        if (url.origin !== window.location.origin) return;
        var alreadyLoaded = Array.prototype.some.call(
          document.querySelectorAll('link[rel="stylesheet"]'),
          function (existing) {
            try {
              return new URL(existing.href, window.location.href).pathname === url.pathname;
            } catch (e) {
              return false;
            }
          },
        );
        if (!alreadyLoaded) {
          var styleLink = document.createElement('link');
          styleLink.rel = 'stylesheet';
          styleLink.href = url.href;
          styleLink.dataset.pacePartialStyle = '1';
          document.head.appendChild(styleLink);
        }
      },
    );

    var scripts = Array.prototype.slice.call(parsed.querySelectorAll('script'));
    Array.prototype.slice.call(currentMain.attributes).forEach(function (attribute) {
      currentMain.removeAttribute(attribute.name);
    });
    Array.prototype.slice.call(nextMain.attributes).forEach(function (attribute) {
      currentMain.setAttribute(attribute.name, attribute.value);
    });
    currentMain.innerHTML = nextMain.innerHTML;
    document.title = parsed.title ? parsed.title.textContent : document.title;
    if (window.location.href !== targetUrl.href) {
      if (window.top === window) {
        window.history.pushState({}, '', targetUrl.href);
      } else {
        // The React parent owns browser Back/Forward. Keep this frame's URL
        // current for page scripts that read location.search, without adding
        // a second competing history entry inside the iframe.
        window.history.replaceState({}, '', targetUrl.href);
      }
    }

    // Shell scripts are already present. Page-specific scripts are loaded in
    // their original order, and their inline entry point runs after them.
    window.PACE_PARTIAL_SCRIPTS = window.PACE_PARTIAL_SCRIPTS || {};
    Array.prototype.forEach.call(document.scripts, function (script) {
      if (script.src) {
        try {
          window.PACE_PARTIAL_SCRIPTS[new URL(script.src).pathname] = true;
        } catch (e) {}
      }
    });

    for (var i = 0; i < scripts.length; i += 1) {
      var source = scripts[i];
      if (source.src) {
        var scriptUrl = new URL(source.src, targetUrl.href);
        if (scriptUrl.origin !== window.location.origin) continue;
        var scriptKey = scriptUrl.pathname;
        if (window.PACE_PARTIAL_SCRIPTS[scriptKey]) continue;
        await new Promise(function (resolve, reject) {
          var script = document.createElement('script');
          script.src = scriptUrl.href;
          script.dataset.pacePartialScript = '1';
          script.onload = resolve;
          script.onerror = reject;
          document.body.appendChild(script);
          window.PACE_PARTIAL_SCRIPTS[scriptKey] = true;
        });
      } else if (source.textContent && source.textContent.trim()) {
        var inlineScript = document.createElement('script');
        inlineScript.textContent = source.textContent;
        inlineScript.dataset.pacePartialScript = '1';
        document.body.appendChild(inlineScript);
        inlineScript.remove();
      }
    }

    clearLoading();
    window.scrollTo(0, 0);
    return true;
  } catch (error) {
    clearLoading();
    if (window.location.href !== originalUrl) {
      window.history.replaceState({}, '', originalUrl);
    }
    if (error && error.name === 'AbortError') return true;
    console.warn('[pace-partial-nav]', error instanceof Error ? error.message : error);
    return false;
  }
};

window.initPacePartialNavigation = function () {
  if (window.PACE_PARTIAL_NAV_BOUND) return;
  var sidebar = document.getElementById('pace-sidebar');
  if (!sidebar) return;
  window.PACE_PARTIAL_NAV_BOUND = true;
  if (!document.getElementById('pace-partial-nav-styles')) {
    var style = document.createElement('style');
    style.id = 'pace-partial-nav-styles';
    style.textContent =
      '.pace-partial-main-loading{position:relative}.pace-partial-loading{' +
      'position:absolute;z-index:10;top:16px;right:20px;display:flex;align-items:center;' +
      'gap:8px;padding:8px 12px;border:1px solid rgba(29,78,216,.16);border-radius:999px;' +
      'background:rgba(255,255,255,.94);box-shadow:0 8px 24px rgba(15,23,42,.12);' +
      'color:#334155;font:600 12px/1.2 Inter,system-ui,sans-serif}.pace-partial-loading-dot{' +
      'width:8px;height:8px;border-radius:50%;background:#2563eb;animation:pace-partial-pulse 1s infinite}' +
      '@keyframes pace-partial-pulse{0%,100%{opacity:.35;transform:scale(.8)}50%{opacity:1;transform:scale(1)}}';
    document.head.appendChild(style);
  }

  sidebar.addEventListener('click', function (event) {
    var link = event.target.closest('a.pace-nav-item');
    if (!link || link.classList.contains('pace-nav-signout')) return;
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    var url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    event.preventDefault();
    if (window.top !== window) {
      window.parent.postMessage(
        {
          type: 'pace:partial-navigation',
          href: url.pathname + url.search + url.hash,
        },
        window.location.origin,
      );
    }
    window.paceNavigatePartial(url.href).then(function (handled) {
      if (!handled) window.location.assign(url.href);
    });
  });

  window.addEventListener('popstate', function () {
    window.PACE_PARTIAL_NAV_FROM_POPSTATE = true;
    window.paceNavigatePartial(window.location.href);
    window.PACE_PARTIAL_NAV_FROM_POPSTATE = false;
  });

  window.addEventListener('message', function (event) {
    if (event.origin !== window.location.origin) return;
    var data = event.data || {};
    if (data.type !== 'pace:sync-partial-navigation' || !data.href) return;
    window.PACE_PARTIAL_NAV_FROM_POPSTATE = true;
    window.paceNavigatePartial(data.href);
    window.PACE_PARTIAL_NAV_FROM_POPSTATE = false;
  });
};

window.paceRedirectToSso = function () {
  var url = window.PACE_SSO_URL || 'https://meetings.ccbp.in/mid/acad-pace-2027';
  try {
    window.top.location.replace(url);
  } catch (e) {
    window.location.replace(url);
  }
};

window.paceGetUrlSearchParams = function () {
  var merged = new URLSearchParams();
  try {
    var local = new URLSearchParams(window.location.search || '');
    local.forEach(function (value, key) {
      merged.set(key, value);
    });
  } catch (e) {}
  try {
    if (window.top && window.top !== window) {
      var topParams = new URLSearchParams(window.top.location.search || '');
      topParams.forEach(function (value, key) {
        if (!merged.has(key)) merged.set(key, value);
      });
    }
  } catch (e) {}
  return merged;
};

window.paceGetAuthTokenFromUrl = function () {
  var params = paceGetUrlSearchParams();
  return (
    params.get('auth_token') ||
    params.get('token') ||
    params.get('authToken') ||
    ''
  ).trim();
};

window.paceHasLandingAccess = function () {
  try {
    paceEnsureOpenSession();
    return true;
  } catch (e) {
    return true;
  }
};

window.paceAuthGate = function () {
  try {
    migratePaceSession();
    var authToken = paceGetAuthTokenFromUrl();
    if (authToken) {
      // Optional SSO identity → always grant, then landing
      window.top.location.replace(
        '/login?auth_token=' +
          encodeURIComponent(authToken) +
          '&next=' +
          encodeURIComponent('/')
      );
      return;
    }
    paceEnsureOpenSession();
    syncPaceSession();
  } catch (e) {}
};

window.paceSignOut = function () {
  sessionStorage.removeItem(PACE_SESSION_KEY);
  sessionStorage.removeItem('rise_user');
  try {
    window.top.location.replace('/');
  } catch (e) {
    window.location.replace('/');
  }
};

/** Tier defaults only — never use as shared account identity */
window.getPaceStudentProfile = function () {
  var s = (window.PLACEMENT_ENGINE && PLACEMENT_ENGINE.student) || {};
  var tierName = normalizeTierName(s.eligibleTier || s.tier || 'Pro');
  var tierRange = s.eligibleRange || '8–12 LPA';
  return {
    name: 'PACE Student',
    email: '',
    level: s.level || 40,
    badge: s.badge || 'YOG',
    batch: s.batch || '2027 YOG',
    eligibleTier: tierName,
    eligibleRange: tierRange,
    tierLabel: tierName + ' · ' + tierRange,
  };
};

/** Resolve tier label for sidebar & hero — uses student profile, not computed signals */
window.getPaceTierLabel = function (profile) {
  profile = profile || getPaceUser();
  return (profile.eligibleTier || 'Pro') + ' · ' + (profile.eligibleRange || '8–12 LPA');
};

/** Keep sessionStorage in sync without overwriting per-user identity with demo data */
window.syncPaceSession = function () {
  var defaults = getPaceStudentProfile();
  try {
    migratePaceSession();
    var raw = getPaceSessionRaw();
    var user = raw ? JSON.parse(raw) : {};
    var uid = String(user.userId || user.user_id || '').trim();
    if (!uid || uid === 'open-access-user' || uid === 'local-dev-user') {
      uid = paceGetOrCreateAnonymousUserId();
    }
    var name = String(user.name || '').trim();
    if (!name || name === 'Harika Vavilapalli') name = 'PACE Student';
    var email = String(user.email || '').trim();
    if (email === PACE_DEMO_EMAIL) email = '';
    var next = {
      name: name,
      email: email,
      userId: uid,
      level: user.level != null ? user.level : defaults.level,
      badge: user.badge || defaults.badge,
      batch: user.batch || defaults.batch,
      eligibleTier: normalizeTierName(user.eligibleTier || defaults.eligibleTier),
      eligibleRange: user.eligibleRange || defaults.eligibleRange,
      yog: user.yog || 2027,
      paymentStatus: user.paymentStatus || 'UNPAID',
      hasLandingAccess: true,
      hasDashboardAccess: !!user.hasDashboardAccess,
    };
    if (
      !raw ||
      user.name !== next.name ||
      user.email !== next.email ||
      user.userId !== next.userId ||
      user.level !== next.level ||
      user.badge !== next.badge ||
      user.batch !== next.batch ||
      normalizeTierName(user.eligibleTier) !== next.eligibleTier ||
      user.paymentStatus !== next.paymentStatus ||
      !!user.hasDashboardAccess !== !!next.hasDashboardAccess
    ) {
      sessionStorage.setItem(PACE_SESSION_KEY, JSON.stringify(next));
    }
    sessionStorage.removeItem('rise_user');
    return next;
  } catch (e) {
    return paceEnsureOpenSession();
  }
};

window.getPaceUser = function () {
  var defaults = getPaceStudentProfile();
  try {
    migratePaceSession();
    var raw = getPaceSessionRaw();
    if (!raw) return Object.assign({}, defaults, paceEnsureOpenSession());
    var user = JSON.parse(raw);
    return Object.assign({}, defaults, user, {
      name: user.name || defaults.name,
      email: user.email || '',
      userId: user.userId || user.user_id || '',
      batch: user.batch || defaults.batch,
      eligibleTier: normalizeTierName(user.eligibleTier || defaults.eligibleTier),
      eligibleRange: user.eligibleRange || defaults.eligibleRange,
      photoUrl:
        user.photoUrl ||
        user.photo_url ||
        user.profilePhotoUrl ||
        user.profile_photo_url ||
        user.avatarUrl ||
        user.avatar_url ||
        user.imageUrl ||
        user.image_url ||
        user.photo ||
        '',
    });
  } catch (e) {
    return defaults;
  }
};

/** Merge identity fields into the active session (per logged-in student) */
window.paceUpdateSessionIdentity = function (patch) {
  patch = patch || {};
  try {
    migratePaceSession();
    var raw = getPaceSessionRaw();
    var user = raw ? JSON.parse(raw) : paceEnsureOpenSession();
    if (patch.name != null && String(patch.name).trim()) {
      user.name = String(patch.name).trim();
    }
    if (patch.email != null) {
      user.email = String(patch.email).trim();
    }
    if (patch.userId != null && String(patch.userId).trim()) {
      user.userId = String(patch.userId).trim();
    }
    if (patch.photoUrl != null || patch.photo_url != null) {
      var photo = String(patch.photoUrl != null ? patch.photoUrl : patch.photo_url || '').trim();
      user.photoUrl = photo;
      user.photo_url = photo;
    }
    if (patch.yog != null && patch.yog !== '') {
      var yogNum = Number(patch.yog);
      if (Number.isFinite(yogNum)) user.yog = yogNum;
    }
    user.hasLandingAccess = true;
    // Identity patches (name/email) never change payment/dashboard status.
    user.hasDashboardAccess = !!user.hasDashboardAccess;
    user.paymentStatus = user.paymentStatus || 'UNPAID';
    sessionStorage.setItem(PACE_SESSION_KEY, JSON.stringify(user));
    if (typeof applyPaceProfile === 'function') applyPaceProfile(getPaceUser());
    return user;
  } catch (e) {
    return null;
  }
};

window.applyPaceProfile = function (profile) {
  profile = profile || getPaceUser();
  var displayName = String(profile.name || 'PACE Student').trim() || 'PACE Student';
  var initials = displayName
    .split(' ')
    .filter(Boolean)
    .map(function (n) {
      return n[0];
    })
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'PS';

  var nameEls = document.querySelectorAll('#hero-name, .sb-name, [data-pace-name]');
  nameEls.forEach(function (el) {
    el.textContent = displayName;
  });

  var tierLabel = getPaceTierLabel(profile);
  var batchRaw = String(profile.batch || '2027 YOG');
  var batchLabel = batchRaw.indexOf('Batch') === 0 ? batchRaw : 'Batch ' + batchRaw;

  var badgeEls = document.querySelectorAll(
    '#pace-profile-badge, .sb-badge, [data-pace-badge]'
  );
  badgeEls.forEach(function (el) {
    el.textContent = tierLabel;
  });

  var avatar = document.getElementById('hero-avatar');
  if (avatar) avatar.textContent = initials;

  var acadAvatar = document.getElementById('acad-avatar');
  if (acadAvatar) acadAvatar.textContent = initials;

  var tierEl = document.getElementById('hero-tier') || document.getElementById('hero-level');
  if (tierEl) tierEl.textContent = tierLabel;

  var batchEl = document.getElementById('hero-batch');
  if (batchEl) batchEl.textContent = batchLabel;

  var badgeTag = document.getElementById('hero-badge');
  if (badgeTag) badgeTag.style.display = 'none';

  var emailEls = document.querySelectorAll('[data-pace-email]');
  emailEls.forEach(function (el) {
    el.textContent = profile.email || '';
  });
};

window.renderAcadProfilePopover = function (profile) {
  profile = profile || getPaceUser();
  var name = String(profile.name || 'PACE Student').trim() || 'PACE Student';
  var email = String(profile.email || '').trim();
  var uid = String(profile.userId || profile.user_id || '').trim();
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  return (
    '<div class="acad-profile-popover" id="acad-profile-popover" hidden>' +
    '<div class="acad-profile-popover-identity">' +
    '<strong class="acad-profile-popover-name" data-pace-name>' +
    esc(name) +
    '</strong>' +
    (email
      ? '<span class="acad-profile-popover-email" data-pace-email>' + esc(email) + '</span>'
      : '<span class="acad-profile-popover-email" data-pace-email></span>') +
    (uid
      ? '<span class="acad-profile-popover-uid">UID · ' +
        esc(uid.slice(0, 12)) +
        (uid.length > 12 ? '…' : '') +
        '</span>'
      : '') +
    '</div>' +
    '<div class="acad-profile-popover-actions">' +
    '<a class="acad-profile-popover-link" href="/your-profile" target="_top">My Portfolio</a>' +
    (typeof canSeePaceBadgeFeatures !== 'function' || canSeePaceBadgeFeatures()
      ? '<a class="acad-profile-popover-link" href="/my-badges" target="_top">My Badges</a>'
      : '') +
    '<button type="button" class="acad-profile-popover-signout" onclick="paceSignOut();return false;">Logout</button>' +
    '</div></div>'
  );
};

window.initAcadProfileMenu = function () {
  var btn = document.getElementById('acad-profile-btn');
  var pop = document.getElementById('acad-profile-popover');
  if (!btn || !pop || btn.dataset.lpMenuBound === '1') return;
  btn.dataset.lpMenuBound = '1';

  function closeMenu() {
    pop.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
  }

  function openMenu() {
    pop.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
  }

  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    if (pop.hidden) openMenu();
    else closeMenu();
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.acad-profile-wrap')) closeMenu();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });
};

window.renderAcadTopbar = function (profile) {
  profile = profile || getPaceUser();
  var displayName = String(profile.name || 'PACE Student').trim() || 'PACE Student';
  var initials =
    displayName
      .split(' ')
      .filter(Boolean)
      .map(function (n) {
        return n[0];
      })
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'PS';
  return (
    '<header class="acad-topbar" id="acad-topbar">' +
    '<button type="button" class="pace-menu-btn acad-menu-btn" id="pace-menu-btn" aria-label="Open menu">☰</button>' +
    '<div class="acad-topbar-spacer"></div>' +
    '<div class="acad-topbar-actions">' +
    '<button type="button" class="acad-about-btn" id="acad-about-btn">About</button>' +
    '<div class="acad-profile-wrap">' +
    '<button type="button" class="acad-profile-btn" id="acad-profile-btn" aria-label="Student profile" aria-expanded="false" aria-controls="acad-profile-popover">' +
    '<span class="acad-avatar" id="acad-avatar">' +
    initials +
    '</span>' +
    '<span class="acad-profile-btn-name" data-pace-name>' +
    displayName.replace(/&/g, '&amp;').replace(/</g, '&lt;') +
    '</span></button>' +
    renderAcadProfilePopover(profile) +
    '</div></div></header>'
  );
};

window.getPaceFaqs = function () {
  return [
    {
      q: 'Who is PACE 2027 for?',
      a: 'PACE is exclusively for eligible 2027 graduates preparing for placements through NxtWave.',
    },
    {
      q: 'What is a competency?',
      a: 'A competency is a verified skill that companies evaluate during hiring — such as DSA, Frontend, Backend, Aptitude, System Design, and more. Each competency has levels (Aware → Mastery) verified through assessments.',
    },
    {
      q: 'How do I get verified for a competency?',
      a: 'Book and clear the competency assessment for that skill area. Once verified, the competency unlocks your eligibility for matching packages and companies in Hiring Intelligence.',
    },
    {
      q: 'How do I become eligible for more placement opportunities?',
      a: 'Improve your competencies, complete assessments, verify your skills, build your portfolio, and strengthen your placement readiness through PACE.',
    },
    {
      q: 'What is the Fastrack Sheet?',
      a: 'Structured week-wise roadmaps and practice sheets designed to help you master each competency faster — with targeted practice, prioritised topics, and a faster path from learning to verification.',
    },
    {
      q: 'What is Hiring Intelligence?',
      a: 'Hiring Intelligence shows which companies and package bands match your verified competencies. Use it to pick a target package and understand which skills matter most for your goal.',
    },
    {
      q: 'Will I still get placement opportunities if I don\'t join PACE?',
      a: [
        'Yes. However, PACE provides additional support through competency verification, assessments, fast-track preparation sheets, hiring intelligence, personalized feedback, and mentorship sessions.',
        'PACE helps improve your chances of succeeding in hiring processes and being recommended for relevant opportunities.',
        'Without PACE, you\'ll continue learning and applying for opportunities without the additional structure and verification.',
      ],
    },
    {
      q: 'What are Mentorship Sessions?',
      a: 'Live guidance meets with NxtWave leadership to stay aligned on placement prep, hiring insights, and next steps every week.',
    },
    {
      q: 'How does My Portfolio help me?',
      a: 'Your portfolio showcases what you built beyond NxtWave — coding profiles, resumes, open source contributions, projects, and work experience that recruiters look for during hiring.',
    },
  ];
};

window.getPaceAboutSections = function () {
  return [
    {
      title: 'Competencies',
      href: '/competencies',
      text: 'A competency is a job-ready skill area (like DSA, Frontend, or System Design) that you build from Aware to Mastery. Each level is verified through assessments and mapped to the roles and packages you are targeting. You do not need every competency. Focus on what Hiring Intelligence shows for your target package.',
    },
    {
      title: 'Fastrack Sheet',
      href: '/competencies?c=problem-solving-dsa&tab=fastrack',
      text: 'Structured week-wise roadmaps and practice sheets designed to help you master every competency faster.',
      bullets: [
        'Targeted practice for each gap',
        'Prioritised topics for upcoming opportunities',
        'Faster path from learning to verification',
      ],
    },
    {
      title: 'Hiring Intelligence',
      href: '/hiring-intelligence',
      text: 'See which companies and package bands match verified competencies. Use it to pick a target package and know which skills matter most for your goal.',
    },
    {
      title: 'My Portfolio',
      href: '/your-profile',
      text: 'Show what you built beyond NxtWave: coding profiles, resumes, projects, open source, and work experience that recruiters look for.',
    },
    {
      title: 'Competency Assessments Calendar',
      href: '/assessments',
      text: 'Clear assessments to verify each competency. Verified skills unlock eligibility for packages and companies in Hiring Intelligence.',
    },
    {
      title: 'Mentorship Sessions',
      href: '/placement-assistance',
      text: 'Live guidance meets with NxtWave leadership to stay aligned on placement prep, hiring insights, and next steps every week.',
    },
  ];
};

window.getPaceAboutSteps = function () {
  return [
    {
      n: '01',
      title: 'Learn',
      text: 'Build skills inside each competency through courses and Fastrack Sheet.',
    },
    {
      n: '02',
      title: 'Verify',
      text: 'Clear the competency assessment to prove the skill at that level.',
    },
    {
      n: '03',
      title: 'Be Eligible',
      text: 'Verified competencies unlock target packages and companies you can aim for.',
    },
  ];
};

window.renderPaceAboutPageHtml = function () {
  var steps = getPaceAboutSteps()
    .map(function (s) {
      return (
        '<li class="pace-about-step">' +
        '<span class="pace-about-step-n">' +
        s.n +
        '</span>' +
        '<strong>' +
        s.title +
        '</strong>' +
        '<p>' +
        s.text +
        '</p>' +
        '</li>'
      );
    })
    .join('');
  var features = getPaceAboutSections()
    .map(function (s) {
      var linkHtml = s.href
        ? '<a href="' +
          s.href +
          '" target="_top" class="pace-about-item-link" aria-label="Open ' +
          String(s.title).replace(/"/g, '&quot;') +
          '">' +
          '<svg class="pace-about-item-arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 3.5H3.5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-3"/><path d="M9.5 2.5h4v4M13.5 2.5 7.5 8.5"/></svg>' +
          '</a>'
        : '';
      var bulletsHtml =
        s.bullets && s.bullets.length
          ? '<ul class="pace-about-item-bullets">' +
            s.bullets
              .map(function (b) {
                return '<li>' + b + '</li>';
              })
              .join('') +
            '</ul>'
          : '';
      return (
        '<article class="pace-about-item">' +
        '<div class="pace-about-item-title">' +
        '<strong>' +
        s.title +
        '</strong>' +
        linkHtml +
        '</div>' +
        '<p>' +
        s.text +
        '</p>' +
        bulletsHtml +
        '</article>'
      );
    })
    .join('');
  var faqs = getPaceFaqs()
    .map(function (f, i) {
      var body = Array.isArray(f.a)
        ? f.a.map(function (p) { return '<p>' + p + '</p>'; }).join('')
        : '<p>' + f.a + '</p>';
      return (
        '<details class="pace-faq-item"' + (i === 0 ? ' open' : '') + '>' +
        '<summary class="pace-faq-q">' + f.q + '</summary>' +
        '<div class="pace-faq-a">' + body + '</div>' +
        '</details>'
      );
    })
    .join('');

  return (
    '<div class="pace-about-block">' +
    '<h2 class="pace-about-block-title">How PACE works for you</h2>' +
    '<p class="pace-about-block-copy">After you log in, use competencies and the path below to move from learning to verified eligibility.</p>' +
    '<ol class="pace-about-steps">' +
    steps +
    '</ol></div>' +
    '<div class="pace-about-block">' +
    '<h2 class="pace-about-block-title">What each section is for</h2>' +
    '<div class="pace-about-features">' +
    features +
    '</div></div>' +
    '<div class="pace-about-block">' +
    '<h2 class="pace-about-block-title">Frequently Asked Questions</h2>' +
    '<div class="pace-faq-list">' +
    faqs +
    '</div></div>'
  );
};

window.renderPaceAboutModal = function () {
  return '';
};

window.initPaceAboutModal = function () {
  /* About is a normal sidebar page at /about — no popup. */
  var existing = document.getElementById('pace-about-overlay');
  if (existing) existing.remove();
  document.body.classList.remove('pace-about-open');
};

/** Payment pending gate — blur shell + non-dismissible modal */
window.PACE_PAYMENT_LINK =
  window.PACE_PAYMENT_LINK || 'https://forms.ccbp.in/form/acad-payment-concerns/?source=pace';

window.hasPaceDashboardAccess = function () {
  try {
    var user = getPaceUser();
    return !!(user && user.hasDashboardAccess);
  } catch (e) {
    return false;
  }
};

window.renderPacePaymentPendingModal = function () {
  var paymentHref = window.PACE_PAYMENT_LINK || '#';
  return (
    '<div class="pace-paywall-overlay" id="pace-paywall-overlay" role="dialog" aria-modal="true" aria-labelledby="pace-paywall-title">' +
    '<div class="pace-paywall-card">' +
    '<p class="pace-paywall-kicker">PACE 2027</p>' +
    '<h2 id="pace-paywall-title">Payment Pending</h2>' +
    '<div class="pace-paywall-msg">' +
    '<p>We\'ve noticed that there may be pending payment dues associated with your account.</p>' +
    '<p>To unlock the PACE Dashboard, assessments, mentorship sessions, competency tracking, and other placement readiness resources, please complete any pending payments.</p>' +
    '<p>Complete any pending payments to continue your placement preparation journey and gain access to the PACE.</p>' +
    '<p>If you\'ve recently completed your payment, please log out and log back in to refresh your dashboard access — or open PACE in an Incognito / Private window and sign in again.</p>' +
    '<p>If you have already made the payment or need assistance, please contact our team.</p>' +
    '</div>' +
    '<a class="pace-paywall-cta" id="pace-paywall-cta" href="' +
    paymentHref +
    '" target="_blank" rel="noopener noreferrer">Contact Us</a>' +
    '<button type="button" class="pace-paywall-logout" onclick="paceSignOut();return false;">Logout</button>' +
    '</div></div>'
  );
};

window.initPacePaymentLock = function () {
  // pace-dashboard-gate.js already redirects unpaid users to /payment before
  // this runs. This is a defense-in-depth fallback in case the gate script
  // failed to load or the session became unpaid mid-visit.
  if (hasPaceDashboardAccess()) {
    document.body.classList.remove('pace-payment-locked');
    var existing = document.getElementById('pace-paywall-overlay');
    if (existing) existing.remove();
    return;
  }
  window.top.location.replace('/payment');
};

window.ensureAcadBody = function () {
  var main = document.querySelector('.pace-main');
  if (!main) return null;
  if (main.parentElement && main.parentElement.classList.contains('acad-body')) {
    return main.parentElement;
  }
  var bodyWrap = document.createElement('div');
  bodyWrap.className = 'acad-body';
  main.parentElement.insertBefore(bodyWrap, main);
  bodyWrap.appendChild(main);
  main.classList.add('acad-main');
  return bodyWrap;
};

window.initAcadTopbar = function () {
  /* Header removed — About lives in the sidebar; keep a mobile menu control only. */
  var existing = document.getElementById('acad-topbar');
  if (existing) existing.remove();

  if (document.getElementById('pace-menu-btn')) return;
  var bodyWrap = ensureAcadBody();
  if (!bodyWrap) return;
  bodyWrap.insertAdjacentHTML(
    'afterbegin',
    '<button type="button" class="pace-menu-btn acad-menu-btn pace-menu-float" id="pace-menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="pace-sidebar">☰</button>'
  );
};

window.applyPaceBranding = function () {
  if (typeof renderPaceLogo !== 'function') return;
  document.querySelectorAll('.pace-brand[data-logo], .pace-brand:not(:has(.pace-logo))').forEach(function (el) {
    if (el.querySelector('.pace-logo')) return;
    var compact = el.closest('.pace-topbar') != null || el.closest('.acad-topbar') != null;
    var dark = el.closest('.pace-sidebar') != null || el.closest('.acad-sidebar') != null;
    el.innerHTML = renderPaceLogo({ compact: compact, href: '/', dark: dark });
  });
};

window.closeAllPaceSelects = function () {
  document.querySelectorAll(".pace-dd.is-open").forEach(function (dd) {
    dd.classList.remove("is-open");
    var trigger = dd.querySelector(".pace-dd-trigger");
    if (trigger) trigger.setAttribute("aria-expanded", "false");
  });
};

window.rebuildPaceSelectMenu = function (select, menu, query) {
  if (!select || !menu) return;
  var q = String(query || "")
    .trim()
    .toLowerCase();
  var optionsHost = menu.querySelector(".pace-dd-options");
  if (!optionsHost) {
    optionsHost = document.createElement("div");
    optionsHost.className = "pace-dd-options";
    menu.appendChild(optionsHost);
  }
  optionsHost.innerHTML = "";
  Array.prototype.forEach.call(select.options, function (opt, idx) {
    if (opt.hidden) return;
    if (q && String(opt.textContent || "").toLowerCase().indexOf(q) < 0) {
      return;
    }
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className =
      "pace-dd-option" +
      (opt.disabled ? " is-disabled" : "") +
      (opt.selected ? " is-active" : "");
    btn.textContent = opt.textContent;
    btn.disabled = !!opt.disabled;
    btn.setAttribute("role", "option");
    btn.setAttribute("data-index", String(idx));
    if (opt.selected) btn.setAttribute("aria-selected", "true");
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (opt.disabled) return;
      select.selectedIndex = idx;
      select.dispatchEvent(new Event("change", { bubbles: true }));
      var wrap = select.closest(".pace-dd");
      if (wrap) {
        var trigger = wrap.querySelector(".pace-dd-trigger");
        if (trigger) {
          trigger.textContent = opt.textContent;
          trigger.setAttribute("aria-expanded", "false");
        }
        wrap.classList.remove("is-open");
      }
    });
    optionsHost.appendChild(btn);
  });
  if (!optionsHost.children.length) {
    var empty = document.createElement("div");
    empty.className = "pace-dd-empty";
    empty.textContent = "No matches";
    optionsHost.appendChild(empty);
  }
};

window.enhancePaceSelect = function (select) {
  if (
    !select ||
    select.tagName !== "SELECT" ||
    select.dataset.paceDd === "1" ||
    select.multiple ||
    (select.size && Number(select.size) > 1)
  ) {
    return;
  }
  select.dataset.paceDd = "1";
  select.classList.add("pace-dd-native");

  var wrap = document.createElement("div");
  wrap.className = "pace-dd";
  select.parentNode.insertBefore(wrap, select);
  wrap.appendChild(select);

  var searchable =
    select.getAttribute("data-pace-search") === "1" ||
    !!select.getAttribute("data-ft-filter");

  var trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "pace-dd-trigger";
  trigger.setAttribute("aria-haspopup", "listbox");
  trigger.setAttribute("aria-expanded", "false");
  if (select.id) trigger.setAttribute("aria-controls", select.id + "-pace-dd-menu");
  trigger.disabled = select.disabled;
  var selected = select.options[select.selectedIndex];
  trigger.textContent = selected ? selected.textContent : "";

  var menu = document.createElement("div");
  menu.className = "pace-dd-menu";
  menu.setAttribute("role", "listbox");
  if (select.id) menu.id = select.id + "-pace-dd-menu";

  var searchInput = null;
  if (searchable) {
    searchInput = document.createElement("input");
    searchInput.type = "search";
    searchInput.className = "pace-dd-search";
    searchInput.placeholder = "Type to filter";
    searchInput.setAttribute("aria-label", "Filter options");
    menu.appendChild(searchInput);
  }

  wrap.appendChild(trigger);
  wrap.appendChild(menu);
  rebuildPaceSelectMenu(select, menu);

  menu.addEventListener("click", function (e) {
    e.stopPropagation();
  });

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      rebuildPaceSelectMenu(select, menu, searchInput.value);
    });
    searchInput.addEventListener("keydown", function (e) {
      e.stopPropagation();
    });
  }

  trigger.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    if (select.disabled) return;
    var open = !wrap.classList.contains("is-open");
    closeAllPaceSelects();
    if (open) {
      if (searchInput) searchInput.value = "";
      rebuildPaceSelectMenu(select, menu);
      wrap.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      if (searchInput) {
        setTimeout(function () {
          searchInput.focus();
        }, 0);
      }
    }
  });

  select.addEventListener("change", function () {
    var opt = select.options[select.selectedIndex];
    trigger.textContent = opt ? opt.textContent : "";
    rebuildPaceSelectMenu(select, menu, searchInput ? searchInput.value : "");
  });
};

window.enhancePaceSelects = function (root) {
  root = root || document;
  root.querySelectorAll("select").forEach(enhancePaceSelect);
};

window.initPaceCustomSelects = function () {
  enhancePaceSelects(document);
  if (window.__paceDdDocBound) return;
  window.__paceDdDocBound = true;

  document.addEventListener("click", function () {
    closeAllPaceSelects();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAllPaceSelects();
  });

  if (typeof MutationObserver !== "undefined") {
    var obs = new MutationObserver(function (mutations) {
      var needs = false;
      mutations.forEach(function (m) {
        m.addedNodes.forEach(function (node) {
          if (node.nodeType !== 1) return;
          if (node.tagName === "SELECT" || (node.querySelector && node.querySelector("select"))) {
            needs = true;
          }
        });
      });
      if (needs) enhancePaceSelects(document);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }
};

window.initPaceShell = function (activeKey) {
  paceAuthGate();
  syncPaceSession();
  if (typeof recordAdminUserVisit === "function") recordAdminUserVisit();
  applyPaceBranding();
  initAcadTopbar();
  window.PACE_ACTIVE_NAV_KEY = activeKey;
  window.PACE_ACTIVE_COMP_ID = getPaceCompIdFromUrl();
  renderPaceNav(activeKey, document.getElementById('pace-nav') || document.getElementById('rise-nav'), window.PACE_ACTIVE_COMP_ID);
  if (typeof initBadgeFeatureAccessFromBackend === 'function') {
    initBadgeFeatureAccessFromBackend().then(function () {
      renderPaceNav(
        window.PACE_ACTIVE_NAV_KEY,
        document.getElementById('pace-nav') || document.getElementById('rise-nav'),
        window.PACE_ACTIVE_COMP_ID,
      );
    });
  }
  applyPaceProfile();
  initAcadProfileMenu();
  initPaceAboutModal();
  initPaceCustomSelects();
  if (typeof initPacePaymentLock === 'function') initPacePaymentLock();
  if (typeof initPaceAnalytics === "function") {
    initPaceAnalytics(activeKey || "app");
  } else {
    var s = document.createElement("script");
    s.src = "/pace-analytics.js";
    s.onload = function () {
      if (typeof initPaceAnalytics === "function") initPaceAnalytics(activeKey || "app");
    };
    document.head.appendChild(s);
  }

  if (typeof initPaceFeedback === "function") {
    initPaceFeedback();
  } else {
    var fb = document.createElement("script");
    fb.src = "/pace-feedback.js";
    fb.onload = function () {
      if (typeof initPaceFeedback === "function") initPaceFeedback();
    };
    document.head.appendChild(fb);
  }

  if (typeof initPaceWhatsapp === "function") {
    initPaceWhatsapp();
  } else {
    var wa = document.createElement("script");
    wa.src = "/pace-whatsapp.js";
    wa.onload = function () {
      if (typeof initPaceWhatsapp === "function") initPaceWhatsapp();
    };
    document.head.appendChild(wa);
  }

  var menuBtn = document.getElementById('pace-menu-btn');
  var sidebar = document.getElementById('pace-sidebar');
  var overlay = document.getElementById('pace-overlay');
  if (menuBtn && sidebar && overlay) {
    function setMobileNavOpen(open) {
      sidebar.classList.toggle('open', open);
      overlay.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      overlay.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.classList.toggle('pace-nav-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    }

    setMobileNavOpen(false);
    menuBtn.addEventListener('click', function () {
      setMobileNavOpen(!sidebar.classList.contains('open'));
    });
    overlay.addEventListener('click', function () {
      setMobileNavOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sidebar.classList.contains('open')) {
        setMobileNavOpen(false);
      }
    });
    sidebar.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.matchMedia('(max-width: 900px)').matches) {
          setMobileNavOpen(false);
        }
      });
    });
  }
  initPacePartialNavigation();
};

window.initPaceReveal = function (selector) {
  var sel = selector || '.pace-reveal';
  var obs = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );
  document.querySelectorAll(sel).forEach(function (el) {
    obs.observe(el);
  });
};

window.paceCountUp = function (el, to, dur, suffix) {
  if (!el) return;
  var start = performance.now();
  suffix = suffix || '';
  function step(now) {
    var t = Math.min((now - start) / (dur || 1000), 1);
    var ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    el.textContent = Math.round(to * ease).toLocaleString() + suffix;
    if (t < 1) requestAnimationFrame(step);
    else el.textContent = to.toLocaleString() + suffix;
  }
  requestAnimationFrame(step);
};

window.renderPaceRing = function (pct, size, color, label) {
  size = size || 96;
  color = color || '#002EFF';
  var sw = 7;
  var r = (size - sw) / 2;
  var circ = 2 * Math.PI * r;
  var offset = circ - (Math.min(100, Math.max(0, pct)) / 100) * circ;
  var text = label != null ? label : pct + '%';
  return (
    '<div class="pace-ring" data-pct="' +
    pct +
    '">' +
    '<svg width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 ' +
    size +
    ' ' +
    size +
    '">' +
    '<circle class="pace-ring-bg" cx="' +
    size / 2 +
    '" cy="' +
    size / 2 +
    '" r="' +
    r +
    '" fill="none" stroke-width="' +
    sw +
    '"/>' +
    '<circle class="pace-ring-fill" cx="' +
    size / 2 +
    '" cy="' +
    size / 2 +
    '" r="' +
    r +
    '" fill="none" stroke="' +
    color +
    '" stroke-width="' +
    sw +
    '" stroke-linecap="round" stroke-dasharray="' +
    circ +
    '" stroke-dashoffset="' +
    circ +
    '" data-offset="' +
    offset +
    '" transform="rotate(-90 ' +
    size / 2 +
    ' ' +
    size / 2 +
    ')"/>' +
    '<text x="' +
    size / 2 +
    '" y="' +
    size / 2 +
    '" text-anchor="middle" dominant-baseline="central" fill="#1a1f4b" font-size="' +
    (size > 80 ? 15 : 12) +
    '" font-weight="800" font-family="Inter,sans-serif">' +
    text +
    '</text></svg></div>'
  );
};

window.animatePaceRings = function () {
  document.querySelectorAll('.pace-ring-fill').forEach(function (c) {
    var off = c.getAttribute('data-offset');
    if (off != null) c.style.strokeDashoffset = off;
  });
};
