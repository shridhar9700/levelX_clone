/*
 * Category-wise banner tracking: Eligible → Visible → Viewed → Clicked.
 *
 *   PaceBannerTrack.track(element, categoryId, {
 *     cta: 'a[href], button',      // what counts as a CTA click inside the element
 *     exclude: '.nb-arw',          // clicks to ignore (scroll arrows, close buttons)
 *     target: '#inner',            // element to measure for visible / viewed (default: element)
 *     meta: { state: 'pd' }        // extra context stored with every event
 *   })
 *
 * eligible  the page decided this student should get the category
 * visible   it is rendered on the page with a real size and not hidden (scrolled to or not)
 * viewed    at least half of it (or half the screen, for tall sections) stayed on screen for 1 second
 * clicked   the student clicked its CTA
 *
 * Each event is sent at most once per student, category and browser tab session
 * (sessionStorage), and the server drops repeats for the same session. Reloads,
 * re-renders and repeated clicks therefore never add to the counts.
 *
 * Preview links (?devUser=, ?nasscom=) and visitors without an authenticated
 * student session are not tracked.
 */
(function () {
  if (window.PaceBannerTrack) return;

  var SID_KEY = 'pace_banner_sid_v1';
  var SENT_PREFIX = 'pace_bt_v1:';
  var PENDING_KEY = 'pace_bt_pending_v1';
  var VIEW_RATIO = 0.5;
  var VIEW_MS = 1000;

  function store() {
    try { return window.sessionStorage; } catch (e) { return null; }
  }

  function authToken() {
    try { return (store() && store().getItem('pace_auth_token')) || ''; } catch (e) { return ''; }
  }

  function sessionId() {
    var s = store();
    var id = s && s.getItem(SID_KEY);
    if (id) return id;
    id = 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
    try { s && s.setItem(SID_KEY, id); } catch (e) {}
    return id;
  }

  function isPreview() {
    var q = new URLSearchParams(location.search);
    return q.has('devUser') || q.has('nasscom') || q.has('nasscomDevRows');
  }

  function studentId() {
    try {
      var u = typeof getPaceUser === 'function' ? getPaceUser() : JSON.parse((store() && store().getItem('pace_user')) || 'null');
      var id = u ? String(u.userId || u.user_id || '').trim() : '';
      if (!id || id === 'anonymous' || id.indexOf('anon-') === 0) return '';
      return id;
    } catch (e) {
      return '';
    }
  }

  // ── Sending (batched, retried from sessionStorage on the next page) ──────
  var queue = [];
  var timer = null;

  function readPending() {
    try { return JSON.parse((store() && store().getItem(PENDING_KEY)) || '[]') || []; } catch (e) { return []; }
  }
  function writePending(list) {
    try { store() && store().setItem(PENDING_KEY, JSON.stringify(list.slice(-50))); } catch (e) {}
  }

  function flush() {
    timer = null;
    var batch = readPending().concat(queue);
    queue = [];
    if (!batch.length || typeof fetch !== 'function') return;
    var token = authToken();
    var uid = studentId();
    if (!token || !uid) {
      writePending(batch);
      return;
    }
    // Never submit a previous student's queued events under a new session.
    batch = batch.filter(function (event) { return String(event.userId || '') === uid; });
    if (!batch.length) {
      writePending([]);
      return;
    }
    writePending(batch);
    var base = window.PACE_API_BASE || location.origin;
    var chunk = batch.slice(0, 25);
    fetch(base + '/api/banner-events', {
      method: 'POST',
      keepalive: true,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: 'Bearer ' + token,
      },
      body: JSON.stringify({ events: chunk }),
    })
      .then(function (res) {
        // 4xx means the server will never accept these: drop them instead of retrying forever.
        if (res.ok || (res.status >= 400 && res.status < 500)) {
          var done = {};
          chunk.forEach(function (c) { done[c.key] = true; });
          var rest = readPending().filter(function (e) { return !done[e.key]; });
          writePending(rest);
          if (rest.length) schedule();
        }
      })
      .catch(function () {});
  }

  function schedule(delay) {
    if (timer) return;
    timer = setTimeout(flush, delay == null ? 400 : delay);
  }

  function send(categoryId, eventName, meta) {
    if (isPreview()) return;
    var uid = studentId();
    if (!uid || !categoryId || !authToken()) return;
    var key = SENT_PREFIX + uid + ':' + categoryId + ':' + eventName;
    var s = store();
    if (s && s.getItem(key)) return;
    try { s && s.setItem(key, '1'); } catch (e) {}
    queue.push({
      key: key,
      categoryId: categoryId,
      userId: uid,
      eventName: eventName,
      sessionId: sessionId(),
      timestamp: new Date().toISOString(),
      pagePath: location.pathname + location.search,
      meta: meta || {},
    });
    // Clicks often navigate away: send them straight away.
    schedule(eventName === 'clicked' ? 0 : 400);
  }

  // ── Visibility ───────────────────────────────────────────────────────────
  function isRendered(el) {
    if (!el || !el.isConnected) return false;
    if (!el.getClientRects().length) return false;
    var r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    for (var n = el; n && n.nodeType === 1; n = n.parentElement) {
      var cs = getComputedStyle(n);
      // Opacity is not checked: scroll-reveal sections start at opacity 0 until scrolled to.
      if (cs.display === 'none' || cs.visibility === 'hidden') return false;
      if (n.hidden) return false;
    }
    return true;
  }

  var entries = typeof WeakMap === 'function' ? new WeakMap() : null;
  var observer = null;

  function enoughOnScreen(entry) {
    if (!entry.isIntersecting) return false;
    if (entry.intersectionRatio >= VIEW_RATIO) return true;
    // Sections taller than the screen can never be half visible: half the screen is enough.
    var vh = window.innerHeight || document.documentElement.clientHeight || 0;
    return vh > 0 && entry.intersectionRect.height >= vh * VIEW_RATIO;
  }

  function onIntersect(list) {
    list.forEach(function (io) {
      var st = entries && entries.get(io.target);
      if (!st) return;
      if (enoughOnScreen(io) && document.visibilityState !== 'hidden') {
        markVisible(st);
        if (!st.viewTimer && !st.viewed[st.category]) {
          var cat = st.category;
          st.viewTimer = setTimeout(function () {
            st.viewTimer = null;
            if (st.category !== cat) return;
            st.viewed[cat] = true;
            send(cat, 'viewed', st.meta);
          }, VIEW_MS);
        }
      } else if (st.viewTimer) {
        clearTimeout(st.viewTimer);
        st.viewTimer = null;
      }
    });
  }

  function markVisible(st) {
    if (st.visible[st.category]) return;
    if (!isRendered(st.target)) return;
    st.visible[st.category] = true;
    send(st.category, 'visible', st.meta);
  }

  function observe(st) {
    if (!('IntersectionObserver' in window)) return;
    if (!observer) {
      observer = new IntersectionObserver(onIntersect, { threshold: [0, 0.25, VIEW_RATIO, 0.75, 1] });
    }
    observer.observe(st.target);
  }

  // ── Public API ───────────────────────────────────────────────────────────
  function track(el, categoryId, opts) {
    if (!el || !categoryId || !entries) return;
    opts = opts || {};
    var target = (opts.target && el.querySelector(opts.target)) || el;
    var st = entries.get(el);
    if (!st) {
      st = { el: el, visible: {}, viewed: {}, viewTimer: null };
      entries.set(el, st);
      // One delegated listener per element survives re-renders of its contents.
      el.addEventListener('click', function (e) {
        var t = e.target;
        if (!t || !t.closest) return;
        if (st.exclude && t.closest(st.exclude)) return;
        var hit = t.closest(st.cta);
        if (!hit || !el.contains(hit)) return;
        send(st.category, 'clicked', Object.assign({}, st.meta, {
          cta: String(hit.getAttribute('aria-label') || hit.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80),
        }));
      }, true);
    }
    if (st.viewTimer && st.category !== categoryId) {
      clearTimeout(st.viewTimer);
      st.viewTimer = null;
    }
    st.category = categoryId;
    st.cta = opts.cta || 'a[href], button';
    st.exclude = opts.exclude || '';
    st.meta = opts.meta || {};
    if (st.target !== target) {
      if (st.target && observer) observer.unobserve(st.target);
      st.target = target;
      entries.set(target, st);
      observe(st);
    } else if (observer) {
      // Same node, maybe new category: re-observe so the current on-screen state is re-evaluated.
      observer.unobserve(target);
      observer.observe(target);
    }

    send(categoryId, 'eligible', st.meta);
    // Layout settles after fonts and images load: check a few times.
    [0, 600, 2000].forEach(function (ms) { setTimeout(function () { markVisible(st); }, ms); });
  }

  window.PaceBannerTrack = {
    track: track,
    eligible: function (categoryId, meta) { send(categoryId, 'eligible', meta); },
    flush: flush,
  };

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') flush();
  });
  if (readPending().length) schedule(1500);

  // Run calls queued before this script loaded.
  var waiting = window.PaceBannerTrackQ || [];
  window.PaceBannerTrackQ = { push: function (fn) { try { fn(window.PaceBannerTrack); } catch (e) {} } };
  waiting.forEach(function (fn) { try { fn(window.PaceBannerTrack); } catch (e) {} });
})();

/** Run fn(PaceBannerTrack) now, or once the tracker script has loaded. */
window.withPaceBannerTrack = window.withPaceBannerTrack || function (fn) {
  if (window.PaceBannerTrack) return fn(window.PaceBannerTrack);
  (window.PaceBannerTrackQ = window.PaceBannerTrackQ || []).push(fn);
};
