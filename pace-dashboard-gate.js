/*
 * Route guard for every PACE 2027 dashboard-family page (dashboard,
 * competencies, assessments, leaderboard, your-profile, etc.).
 *
 * Include this as the FIRST <script> tag in <head>, before any stylesheet
 * or body content, so it runs before anything paints — no flash of
 * dashboard content for unauthenticated/unpaid visitors.
 *
 * This is a UX convenience only. The real security boundary is the
 * backend's requireDashboardAccess check on every dashboard API route —
 * this script can be bypassed by disabling JS, so it must never be the
 * only thing protecting real data.
 */
(function () {
  try {
    // ── Dev bypass: auto-inject a mock session on localhost ─────────────────
    // Supports ?devUser=<userId> to preview any specific user locally.
    // Example: http://localhost:21754/dashboard.html?devUser=c4712734-8f61-...
    var isLocal =
      location.hostname === 'localhost' ||
      location.hostname === '127.0.0.1' ||
      location.hostname.endsWith('.replit.dev') ||
      location.hostname.endsWith('.pike.replit.dev');
    if (isLocal) {
      try {
        var params = new URLSearchParams(location.search);
        // Local preview user — override with ?devUser=<uuid> when needed.
        var DEFAULT_DEV_USER = '9fa7795c-47c4-4e27-bb85-390d83ec1991';
        var existingRaw = sessionStorage.getItem('pace_user');
        var existing = null;
        try {
          existing = existingRaw ? JSON.parse(existingRaw) : null;
        } catch (eParseExisting) {
          existing = null;
        }
        var devUserId = params.get('devUser') || DEFAULT_DEV_USER;
        // Always grant access on local so an old unpaid/SSO session cannot
        // bounce you to /no-access while developing.
        var photoFromQuery = params.get('photoUrl') || params.get('photo_url') || '';
        var DEFAULT_DEV_PHOTO = '/assets/preview-profile.jpg';
        var photoUrl =
          photoFromQuery ||
          (existing &&
            String(existing.userId || existing.user_id) === String(devUserId) &&
            (existing.photoUrl ||
              existing.photo_url ||
              existing.profilePhotoUrl ||
              existing.avatarUrl)) ||
          DEFAULT_DEV_PHOTO;
        sessionStorage.setItem(
          'pace_user',
          JSON.stringify({
            userId: String(devUserId),
            user_id: String(devUserId),
            email:
              (existing &&
                String(existing.userId || existing.user_id) === String(devUserId) &&
                existing.email) ||
              'dev@pace2027.com',
            name:
              (existing &&
                String(existing.userId || existing.user_id) === String(devUserId) &&
                existing.name) ||
              'Dev Preview',
            photoUrl: String(photoUrl || ''),
            photo_url: String(photoUrl || ''),
            hasDashboardAccess: true,
            userExists: true,
            paid: true,
            yog: 2027,
          }),
        );
      } catch (eDevBypass) {}
      return; // skip gate entirely on localhost
    }
    // ────────────────────────────────────────────────────────────────────────

    var raw = null;
    try {
      raw = sessionStorage.getItem('pace_user') || sessionStorage.getItem('rise_user');
    } catch (eStorage) {}

    if (!raw) {
      window.top.location.replace('/');
      return;
    }

    var user = null;
    try {
      user = JSON.parse(raw);
    } catch (eParse) {}

    if (!user || !user.hasDashboardAccess) {
      var dest = (user && user.wrongCohort)
        ? '/payment?reason=wrong-cohort'
        : (user && user.userExists)
          ? '/payment'
          : '/no-access';
      window.top.location.replace(dest);
    }
  } catch (eGate) {}
})();
