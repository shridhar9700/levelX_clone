/*
 * NASSCOM certification banner for the dashboard.
 * Data: window.PACE_NASSCOM_ROW (an object keyed by the sheet column names below) when set by the backend.
 * Preview: ?nasscom=no|ok|pd|rf picks a sample student (default "no" = not registered).
 * Analytics: each render records the state's category (nasscom_register, nasscom_prepare,
 * nasscom_registration_failed, nasscom_certifications). When the student's row is loaded
 * asynchronously, call renderNasscomBanner only once it has arrived, or the placeholder
 * "no" render is counted as nasscom_register.
 */
(function () {
  var DOC = 'https://docs.google.com/document/d/1ztilpXwa5NC6pX3COJ_FXBNFVdXHv6MeOAe9fh6XgMc/edit?tab=t.0#heading=h.5dszg2dgw3qk';
  var BADGE = '/nasscom-badge.png';
  var H = ['Registration Status', 'Assessment Unlocked Status', 'Assessment Unlocked Courses', 'Unlocked Count',
    'Assessment Attempted Courses', 'Attempted Count', 'Assessment Passed Courses', 'Passed Count',
    'Assessment Failed Courses', 'Failed Count'];
  var N = ['Foundational Programming', 'Web Development Fundamentals', 'Software Engineering Basics', 'Data Structures Essentials'];
  var SHARE = '🎉 I\'ve cleared my NASSCOM {{assessment}} certification!\n\n'
    + 'I took the assessment on FutureSkills Prime, an initiative of MeitY and NASSCOM, through NxtWave Academy. It\'s a Government of India certificate, verified on DigiLocker. 🇮🇳\n\n'
    + 'Grateful to NxtWave Academy for this opportunity. This is just the beginning, and I\'m already preparing for my next certification! 🚀\n\n'
    + '#NxtWaveAcademy #NASSCOM #GovtCertified #MeitY #FutureSkillsPrime #DigiLocker #SkillIndia #CareerGrowth';

  function row(reg, unl, un, at, pa, fa) {
    var o = {};
    o[H[0]] = reg; o[H[1]] = unl; o[H[2]] = un.join(', '); o[H[3]] = un.length || '';
    o[H[4]] = at.join(', '); o[H[5]] = at.length || ''; o[H[6]] = pa.join(', '); o[H[7]] = pa.length || '';
    o[H[8]] = fa.join(', '); o[H[9]] = fa.length || '';
    return o;
  }
  var SAMPLES = {
    no: row('Not Registered', '', [], [], [], []),
    ok: row('Registered', 'Unlocked', N, N.slice(0, 3), N.slice(0, 2), [N[2]]),
    pd: row('Registered', 'Not Unlocked', [], [], [], []),
    rf: row('Registration Failed', '', [], [], [], [])
  };

  function Z(v) { v = (v == null ? '' : String(v)).trim(); return /^(#n\/a|n\/a|na|null|undefined|-|--|#ref!|#value!|#error!)$/i.test(v) ? '' : v; }
  function L(v) { return Z(v).split(/,|;|\n|\|/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function C(r, cn, ln) { var v = parseInt(Z(r[cn]), 10); return isNaN(v) ? L(r[ln]).length : v; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  // Courses hidden from the banner for every student (removed from names and counts).
  var EXCLUDE = ['ccbp 4.0 intensive'];
  function isExcluded(x) { return EXCLUDE.indexOf(String(x).trim().toLowerCase()) > -1; }
  // List without excluded courses, and the count reduced by however many were removed.
  function LC(r, cn, ln) {
    var all = L(r[ln]), kept = all.filter(function (x) { return !isExcluded(x); });
    return { list: kept, n: Math.max(0, C(r, cn, ln) - (all.length - kept.length)) };
  }
  function parse(r) {
    var un = LC(r, H[3], H[2]), at = LC(r, H[5], H[4]), pa = LC(r, H[7], H[6]), fa = LC(r, H[9], H[8]);
    var reg = Z(r[H[0]]).toLowerCase(), u = Z(r[H[1]]).toLowerCase(), U = un.n, k;
    // Sheet rules:
    //  - Registration Status "FALSE" (or blank / anything other than "Registered") = not registered.
    //  - Only when it is "Registered" are the other columns checked.
    //  - Unlocked Status "Not Unlocked - Check" = registration failed.
    if (/fail|unsuccess|reject|error/.test(reg)) k = 'rf';
    else if (reg !== 'registered') k = 'no';
    else if (/not.?unlock.*check/.test(u)) k = 'rf';
    else if (!u || /not.?unlock|pending|^locked|^no\b/.test(u) || U === 0) k = 'pd';
    else k = 'ok';
    return { k: k, un: un.list, U: U, A: at.n, P: pa.n, at: at.list, pa: pa.list, fa: fa.list };
  }
  /*
   * Duplicate UIDs. Sheet rows are grouped by UID (trimmed, case-insensitive).
   * - A UID with one row is used exactly as it is.
   * - A UID with 2+ rows keeps the single best row by banner state:
   *     1) Registered, unlocked  2) Registered, not unlocked  3) Registration unsuccessful  4) Not registered
   *   If several rows share the best state, the last one in sheet order (latest submission) wins.
   */
  var RANK = { ok: 1, pd: 2, rf: 3, no: 4 };
  function uidOf(r) { return Z(r['UID'] != null ? r['UID'] : r['UID (do not edit)']).toLowerCase(); }
  function pickBest(rows) {
    if (rows.length === 1) return rows[0];
    var best = null, bestRank = 99;
    rows.forEach(function (r) {
      var rank = RANK[parse(r).k];
      if (rank <= bestRank) { best = r; bestRank = rank; }
    });
    return best;
  }
  // rows: array of objects keyed by sheet header. Returns { uid: row } with one row per UID.
  function groupRows(rows) {
    var groups = {}, order = [];
    (rows || []).forEach(function (r) {
      var id = uidOf(r);
      if (!id || id === '-') return;
      if (!groups[id]) { groups[id] = []; order.push(id); }
      groups[id].push(r);
    });
    var out = {};
    order.forEach(function (id) { out[id] = pickBest(groups[id]); });
    return out;
  }
  window.pickNasscomRow = function (rowsForOneUid) { return Array.isArray(rowsForOneUid) ? pickBest(rowsForOneUid) : rowsForOneUid; };
  window.groupNasscomRows = groupRows;

  function ring(p, col) {
    var r = 24, c = 2 * Math.PI * r;
    return '<svg viewBox="0 0 58 58" aria-hidden="true"><circle cx="29" cy="29" r="' + r + '" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="6"/><circle cx="29" cy="29" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + (c * Math.min(p, 1)) + ' ' + c + '"/></svg>';
  }
  function ico(lab, inner) { return '<span class="nb-ico" role="img" aria-label="' + lab + '"><svg viewBox="0 0 64 64" aria-hidden="true">' + inner + '</svg></span>'; }

  function html(p) {
    if (p.k === 'no') {
      return '<div class="nb-ban"><div class="nb-top nb-reg"><img class="nb-badge" src="' + BADGE + '" alt="NASSCOM certification: 4 certifications, free, verified on DigiLocker"><div class="nb-mid"><h3 class="nb-caps">Get certified by NASSCOM: 4 certifications</h3><p class="nb-sub">You pay ₹0. NxtWave sponsors your fees!</p></div><div class="nb-act"><a class="nb-cta" href="' + DOC + '" target="_blank" rel="noopener">Register now <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a><div class="nb-dl"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>30th Dec 2026</div></div></div></div>';
    }
    if (p.k === 'pd') {
      return '<div class="nb-ban"><div class="nb-top"><div class="nb-rfl">' + ico('Registered', '<circle cx="32" cy="32" r="25" fill="none" stroke="#4ade80" stroke-width="5"/><path d="M21 33 L29 41 L44 24" fill="none" stroke="#4ade80" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>') + '<div><h3>Registration Complete!</h3><p class="nb-sub">NASSCOM will update you on assessments in 2–3 days. We’ll notify you here and by email.</p></div></div><div class="nb-act"><a class="nb-cta" href="' + DOC + '" target="_blank" rel="noopener">Prepare now</a></div></div></div>';
    }
    if (p.k === 'rf') {
      return '<div class="nb-ban"><div class="nb-top"><div class="nb-rfl">' + ico('Error', '<path d="M32 9 L58 54 H6 Z" fill="none" stroke="#ef4444" stroke-width="5" stroke-linejoin="round"/><path d="M32 25 V39" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="47" r="3" fill="#ef4444"/>') + '<div><h3>Registration Failed</h3><p class="nb-sub">Your registration steps weren’t completed. Check that you’ve finished every step in the guide, then try again.</p></div></div><div class="nb-act"><a class="nb-cta nb-guide" href="' + DOC + '" target="_blank" rel="noopener">Check this guide</a></div></div></div>';
    }
    var nm = p.un.length ? p.un : p.at.concat(p.pa).filter(function (x, i, a) { return a.indexOf(x) === i; });
    var n = p.U || nm.length || 1;
    return '<div class="nb-ban"><div class="nb-top"><div><span class="nb-chip">✓ You’re registered! · ' + n + ' unlocked</span><h3>Your NASSCOM certifications</h3></div>'
      + '<div class="nb-stats"><div class="nb-st">' + ring(p.A / n, '#93b4ff') + '<div><b>' + p.A + '/' + n + '</b><span>Assessments attempted</span></div></div>'
      + '<div class="nb-st">' + ring(p.P / n, '#4ade80') + '<div><b>' + p.P + '/' + n + '</b><span>Certified</span></div></div></div></div>'
      + '<div class="nb-rail' + (nm.length > 4 ? ' nb-more' : '') + '">'
      + (nm.length > 4
        ? '<button type="button" class="nb-arw nb-prev" aria-label="Previous courses" hidden><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>'
        + '<button type="button" class="nb-arw nb-next" aria-label="More courses"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>'
        : '')
      + '<div class="nb-tiles">'
      + nm.map(function (x) {
        var s = p.pa.indexOf(x) > -1 ? 'c' : p.fa.indexOf(x) > -1 ? 'f' : p.at.indexOf(x) > -1 ? 'a' : 'p';
        var l = { c: 'Certified', f: 'Not cleared', a: 'Attempted', p: 'Not attempted' }[s];
        return '<div class="nb-tile ' + s + '"><div class="nb-n">' + esc(x) + '</div><div class="nb-foot"><span class="nb-s"><i></i>' + l + '</span>'
          + (s === 'c' ? '<button type="button" class="nb-li" data-n="' + esc(x) + '" aria-label="Share ' + esc(x) + ' on LinkedIn"><b>in</b>Share</button>' : '') + '</div></div>';
      }).join('') + '</div></div></div>';
  }

  // Horizontal scroll for more than 4 courses: arrows show only when there is more to see in that direction.
  function wireRail(el) {
    var rail = el.querySelector('.nb-rail.nb-more');
    if (!rail) return;
    var track = rail.querySelector('.nb-tiles'), prev = rail.querySelector('.nb-prev'), next = rail.querySelector('.nb-next');
    function step() { var t = track.querySelector('.nb-tile'); return t ? t.getBoundingClientRect().width + 12 : 200; }
    function update() {
      var max = track.scrollWidth - track.clientWidth - 2;
      prev.hidden = track.scrollLeft <= 2;
      next.hidden = track.scrollLeft >= max;
      rail.classList.toggle('nb-end', track.scrollLeft >= max);
    }
    prev.onclick = function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); };
    next.onclick = function () { track.scrollBy({ left: step(), behavior: 'smooth' }); };
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  var mask;
  function ensureModal() {
    if (mask) return;
    mask = document.createElement('div');
    mask.className = 'nb-mask';
    mask.innerHTML = '<div class="nb-modal" role="dialog" aria-modal="true" aria-labelledby="nb-mt"><div class="nb-surf"><h4 id="nb-mt"></h4><div style="color:#5b6082;font-size:14px">Share your win. You can edit the post on LinkedIn before publishing.</div><div class="nb-msg" id="nb-msg"></div><div class="nb-acts"><a class="nb-cta" id="nb-go" target="_blank" rel="noopener">Post on LinkedIn</a><button type="button" class="nb-cta nb-g" id="nb-cp">Copy text</button></div></div><button type="button" class="nb-x" id="nb-cl" aria-label="Close dialog">✕</button></div>';
    document.body.appendChild(mask);
    var close = function () { mask.classList.remove('on'); };
    mask.querySelector('#nb-cl').onclick = close;
    mask.onclick = function (e) { if (e.target === mask) close(); };
    document.addEventListener('keydown', function (e) {
      if (!mask.classList.contains('on')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {
        var f = [].slice.call(mask.querySelectorAll('a[href],button')), i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { f[f.length - 1].focus(); e.preventDefault(); }
        else if (!e.shiftKey && i === f.length - 1) { f[0].focus(); e.preventDefault(); }
      }
    });
    mask.querySelector('#nb-cp').onclick = function () {
      var b = this;
      try { navigator.clipboard.writeText(mask.querySelector('#nb-msg').textContent).then(function () { b.textContent = 'Copied'; }); }
      catch (x) { b.textContent = 'Select and copy'; }
    };
  }
  function openShare(name) {
    ensureModal();
    var m = SHARE.replace('{{assessment}}', name);
    mask.querySelector('#nb-mt').textContent = 'You cleared ' + name + '!';
    mask.querySelector('#nb-msg').textContent = m;
    mask.querySelector('#nb-cp').textContent = 'Copy text';
    var go = mask.querySelector('#nb-go');
    go.href = 'https://www.linkedin.com/feed/?shareActive=true&text=' + encodeURIComponent(m);
    mask.classList.add('on');
    go.focus();
  }

  function currentUid() {
    var q = new URLSearchParams(location.search).get('devUser');
    if (q) return q.toLowerCase();
    try {
      var u = typeof getPaceUser === 'function' ? getPaceUser() : JSON.parse(sessionStorage.getItem('pace_user') || 'null');
      return u ? String(u.userId || u.user_id || '').toLowerCase() : '';
    } catch (e) { return ''; }
  }
  // Engagement analytics category per banner state (see pace-banner-tracking.js).
  var CATEGORY = { no: 'nasscom_register', pd: 'nasscom_prepare', rf: 'nasscom_registration_failed', ok: 'nasscom_certifications' };
  var CTA = { no: '.nb-cta', pd: '.nb-cta', rf: '.nb-cta', ok: '.nb-li' };
  var trackState = { el: null, k: null, waiting: false };
  // Record the category only once the student's data is final, so a placeholder
  // render that is immediately replaced is never counted.
  function trackNow() {
    if (trackState.waiting || !trackState.el || !trackState.k) return;
    var k = trackState.k, el = trackState.el;
    if (typeof window.withPaceBannerTrack !== 'function') return;
    window.withPaceBannerTrack(function (t) {
      t.track(el, CATEGORY[k], { cta: CTA[k], exclude: '.nb-arw', target: '.nb-ban', meta: { state: k } });
    });
  }

  function draw(el, r) {
    if (Array.isArray(r)) r = r.length ? pickBest(r) : {};
    var p = parse(r);
    el.innerHTML = html(p);
    [].forEach.call(el.querySelectorAll('.nb-li'), function (b) { b.onclick = function () { openShare(b.getAttribute('data-n')); }; });
    wireRail(el);
    trackState.el = el;
    trackState.k = p.k;
    trackNow();
  }

  window.renderNasscomBanner = function (slotId, data) {
    var el = document.getElementById(slotId || 'dash-nasscom-banner');
    if (!el) return;
    var r = data || window.PACE_NASSCOM_ROW;
    if (r) return draw(el, r);
    var q = (new URLSearchParams(location.search).get('nasscom') || 'no').toLowerCase();
    var sample = SAMPLES[q] || SAMPLES.no;
    // Local dev only: opt in to the ignored student-data fixture explicitly,
    // so ordinary previews do not request a missing public JSON file.
    var useDevRows =
      /^(localhost|127\.0\.0\.1)$/.test(location.hostname) &&
      new URLSearchParams(location.search).get('nasscomDevRows') === '1';
    if (!useDevRows) {
      draw(el, sample);
      return;
    }

    var uid = currentUid();
    if (!uid) {
      draw(el, sample);
      return;
    }
    // Do not count the placeholder state before the local student row loads.
    trackState.waiting = true;
    draw(el, sample);
    fetch('/nasscom-dev-rows.json', { cache: 'no-store' })
      .then(function (res) { return res.ok ? res.json() : {}; })
      .then(function (rows) { if (rows && rows[uid]) draw(el, rows[uid]); })
      .catch(function () {})
      .then(function () {
        trackState.waiting = false;
        trackNow();
      });
  };

  window.loadNasscomBanner = async function (slotId) {
    var params = new URLSearchParams(location.search);
    var authToken = '';
    try { authToken = sessionStorage.getItem('pace_auth_token') || ''; } catch (e) {}

    // Keep the banner's sample states available for local previews, but never
    // reuse another session's student row when the dashboard user changes.
    if (params.has('nasscom') || !authToken) {
      window.renderNasscomBanner(slotId);
      return;
    }

    try { delete window.PACE_NASSCOM_ROW; } catch (e) { window.PACE_NASSCOM_ROW = undefined; }
    try {
      var response = await fetch(window.PACE_API_BASE + '/api/nasscom/me', {
        cache: 'no-store',
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + authToken
        }
      });
      if (!response.ok) throw new Error('NASSCOM details unavailable');
      var result = await response.json();
      if (result && result.found && result.row && typeof result.row === 'object') {
        window.PACE_NASSCOM_ROW = result.row;
      }
    } catch (e) {
      // A failed lookup intentionally falls back to the existing not-registered
      // banner instead of blocking the rest of the dashboard.
    }
    window.renderNasscomBanner(slotId);
  };
})();
