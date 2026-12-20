/* Client-side usage analytics (no portfolio payloads) */
window.PACE_ANALYTICS_QUEUE_KEY = 'pace_analytics_queue_v1'

window.getPaceAnalyticsIdentity = function () {
  var userId = ''
  var email = ''
  var name = ''
  try {
    if (typeof getPaceUser === 'function') {
      var user = getPaceUser()
      if (user) {
        userId = String(user.userId || '').trim()
        email = String(user.email || '').trim().toLowerCase()
        name = String(user.name || '').trim()
      }
    }
    if (!userId && typeof getPaceUserKey === 'function') {
      userId = String(getPaceUserKey() || '').trim()
    }
    if (!email && userId.indexOf('@') >= 0) email = userId
  } catch (e) {}
  if (!userId || userId === 'anonymous') return null
  return { userId: userId, email: email, name: name }
}

window.queuePaceAnalyticsEvent = function (event) {
  try {
    var raw = localStorage.getItem(PACE_ANALYTICS_QUEUE_KEY)
    var list = raw ? JSON.parse(raw) : []
    if (!Array.isArray(list)) list = []
    list.push(event)
    if (list.length > 80) list = list.slice(-80)
    localStorage.setItem(PACE_ANALYTICS_QUEUE_KEY, JSON.stringify(list))
  } catch (e) {}
}

window.flushPaceAnalyticsQueue = async function () {
  if (typeof fetch !== 'function') return
  // Backend is served same-origin behind the /api path (see artifacts/api-server).
  var base = window.PACE_API_BASE || location.origin
  var raw = ''
  try {
    raw = localStorage.getItem(PACE_ANALYTICS_QUEUE_KEY) || '[]'
  } catch (e) {
    return
  }
  var list = []
  try {
    list = JSON.parse(raw)
  } catch (e) {
    return
  }
  if (!Array.isArray(list) || !list.length) return

  var remaining = []
  for (var i = 0; i < list.length; i++) {
    var event = list[i]
    try {
      var res = await fetch(base + '/api/analytics/event', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(event),
      })
      if (!res.ok) remaining.push(event)
    } catch (e) {
      remaining.push(event)
    }
  }
  try {
    localStorage.setItem(PACE_ANALYTICS_QUEUE_KEY, JSON.stringify(remaining))
  } catch (e) {}
}

window.trackPaceEvent = function (eventType, opts) {
  opts = opts || {}
  var identity = getPaceAnalyticsIdentity()
  if (!identity) return

  var payload = {
    userId: identity.userId,
    email: identity.email || null,
    name: identity.name || null,
    eventType: eventType,
    section: opts.section || '',
    tabKey: opts.tabKey || '',
    pagePath: opts.pagePath || location.pathname + location.search,
    meta: opts.meta || {},
  }

  queuePaceAnalyticsEvent(payload)
  flushPaceAnalyticsQueue()
}

window.trackPaceLogin = function () {
  trackPaceEvent('login', { section: 'auth', tabKey: 'login' })
}

window.trackPacePageView = function (section) {
  trackPaceEvent('page_view', {
    section: section || document.body.getAttribute('data-pace-section') || 'app',
    tabKey: '',
  })
  trackPaceEvent('section_view', {
    section: section || document.body.getAttribute('data-pace-section') || 'app',
    tabKey: '',
  })
}

window.trackPaceTabClick = function (section, tabKey) {
  trackPaceEvent('tab_click', {
    section: section || 'unknown',
    tabKey: tabKey || 'unknown',
  })
}

/** Dedicated tracking for Competencies Hub → NxtWave Learning Portal exits. */
window.trackPaceLearningPortalClick = function (opts) {
  opts = opts || {}
  trackPaceEvent('learning_portal_click', {
    section: 'learning_portal',
    tabKey: opts.tabKey || 'competencies_hub',
    pagePath: opts.pagePath || location.pathname + location.search,
    meta: Object.assign(
      {
        href: opts.href || '',
        fromSection: opts.fromSection || '',
      },
      opts.meta || {},
    ),
  })
}

window.isPaceLearningPortalHref = function (href) {
  var url = String(href || '')
  return (
    url.indexOf('learning.ccbp.in') >= 0 ||
    url.indexOf('learning.nxtwave') >= 0
  )
}

window.bindPaceLearningPortalTracking = function () {
  if (window.__paceLearningPortalBound) return
  window.__paceLearningPortalBound = true
  document.addEventListener(
    'click',
    function (e) {
      var target = e.target
      if (!target || !target.closest) return
      var anchor = target.closest('a[href]')
      if (!anchor) return
      if (!isPaceLearningPortalHref(anchor.href)) return
      var path = String(location.pathname || '').toLowerCase()
      var fromCompetencies =
        path.indexOf('competenc') >= 0 ||
        path.indexOf('fastrack') >= 0 ||
        path.indexOf('dsa-fast') >= 0 ||
        path.indexOf('frontend-fast') >= 0 ||
        document.body.getAttribute('data-pace-section') === 'competencies'
      if (!fromCompetencies) return
      trackPaceLearningPortalClick({
        href: anchor.href,
        fromSection: document.body.getAttribute('data-pace-section') || 'competencies',
      })
    },
    true,
  )
}

window.initPaceAnalytics = function (section) {
  trackPacePageView(section)
  bindPaceLearningPortalTracking()
  setTimeout(flushPaceAnalyticsQueue, 1200)
}
