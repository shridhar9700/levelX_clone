/* Apply synced BigQuery user data to competency progress only — course-progress section removed */
(function () {
  var SAMPLE_PHOTO =
    'https://media-content.ccbp.in/ccbp_prod/media/profile_pic/07f7d3d0-8bad-456e-83c2-bcf470938513.jpeg';

  /** Local-only seed for academy_users_basic_details_for_pocs when API/DB is unavailable. */
  var LOCAL_BASIC_BY_UID = {
    'dev-preview-user': {
      user_id: 'dev-preview-user',
      first_name: 'Raga',
      last_name: 'Rehanshi Subarajula',
      name_on_certificate: 'Raga Rehanshi Subarajula',
      yog: 2027,
      payment_status: 'PAID',
      payment_plan: 'FULL',
      irp_eligible_status: 'ELIGIBLE',
      profile_pic_url: '/assets/preview-profile.jpg',
      lpoad: '2025-06-01T00:00:00',
    },
    '07f7d3d0-8bad-456e-83c2-bcf470938513': {
      user_id: '07f7d3d0-8bad-456e-83c2-bcf470938513',
      first_name: 'Raga',
      last_name: 'Rehanshi Subarajula',
      name_on_certificate: 'Raga Rehanshi Subarajula',
      yog: 2027,
      payment_status: 'PAID',
      payment_plan: 'FULL',
      irp_eligible_status: 'ELIGIBLE',
      profile_pic_url: '/assets/preview-profile.jpg',
      lpoad: '2025-06-01T00:00:00',
    },
    // Default local preview UID (pace-dashboard-gate DEFAULT_DEV_USER)
    '9fa7795c-47c4-4e27-bb85-390d83ec1991': {
      user_id: '9fa7795c-47c4-4e27-bb85-390d83ec1991',
      first_name: 'Raga',
      last_name: 'Rehanshi Subarajula',
      name_on_certificate: 'Raga Rehanshi Subarajula',
      yog: 2027,
      payment_status: 'PAID',
      payment_plan: 'FULL',
      irp_eligible_status: 'ELIGIBLE',
      profile_pic_url: '/assets/preview-profile.jpg',
      lpoad: '2025-06-01T00:00:00',
    },
  };

  function isLocalHost() {
    var h = (location.hostname || '').toLowerCase();
    return h === 'localhost' || h === '127.0.0.1' || h === '[::1]';
  }

  function profileFromBasicRow(userId, row) {
    if (!row) {
      return {
        userId: userId,
        userName: null,
        nameOnCertificate: null,
        firstName: null,
        lastName: null,
        photoUrl: null,
        yog: null,
        paymentStatus: null,
        paymentPlan: null,
        irpEligibleStatus: null,
        paceEligibleStatus: null,
        basicDetailsFound: false,
        lpoad: null,
      };
    }
    var first = String(row.first_name || '').trim() || null;
    var last = String(row.last_name || '').trim() || null;
    var cert = String(row.name_on_certificate || '').trim() || null;
    var combined = [first, last].filter(Boolean).join(' ') || null;
    var photo =
      String(row.profile_pic_url || row.profile_pic || row.photo_url || '').trim() ||
      null;
    return {
      userId: userId,
      userName: cert || combined,
      nameOnCertificate: cert,
      firstName: first,
      lastName: last,
      photoUrl: photo,
      yog: row.yog != null ? Number(row.yog) : null,
      paymentStatus: row.payment_status || null,
      paymentPlan: row.payment_plan || null,
      irpEligibleStatus: row.irp_eligible_status || null,
      paceEligibleStatus: row.pace_eligible_status || null,
      basicDetailsFound: true,
      lpoad: row.lpoad != null ? String(row.lpoad) : null,
      _source: 'local-mock',
    };
  }

  window.getLocalBasicDetailsForUser = function (userId) {
    var id = String(userId || '').trim();
    if (!id) return null;
    return LOCAL_BASIC_BY_UID[id] || null;
  };

  window.buildLocalDashboardFromBasicDetails = function (userId) {
    var id = String(userId || '').trim();
    var row = getLocalBasicDetailsForUser(id);
    var profile = profileFromBasicRow(id, row);
    return {
      ok: true,
      userId: id,
      profile: profile,
      summary: {
        totalCourses: 0,
        avgCompletionPct: 0,
        competenciesStarted: 0,
        verifiedCompetencies: 0,
        inProgressCompetencies: 0,
        readinessScore: 0,
        highestEligibleBand: '—',
      },
      competencies: [],
      paceCourses: [],
      irpCourses: [],
      _localFallback: true,
    };
  };

  function normalizeCourseKey(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function pctToProgress(avgPct, coursesTotal, verified) {
    var avg = Number(avgPct) || 0;
    var total = Math.max(1, Number(coursesTotal) || 1);
    var completed = Math.max(0, Math.round((avg / 100) * total));
    var onlineStatus = 'locked';

    if (verified) {
      onlineStatus = 'cleared';
    } else if (avg >= 80) {
      onlineStatus = 'ready';
    } else if (avg > 0) {
      onlineStatus = 'pending';
    }

    return {
      points: Math.round(avg * 3),
      coursesCompleted: completed,
      onlineStatus: onlineStatus,
      offlineStatus: verified ? 'qualified' : 'locked',
      verified: !!verified,
      avgCompletionPct: avg,
    };
  }

  function buildBqCoursePctMap(paceCourses) {
    var byId = {};
    var byTitle = {};
    (paceCourses || []).forEach(function (c) {
      var p = Number(c.completion_percentage) || 0;
      var cid = String(c.course_id || '')
        .toLowerCase()
        .trim();
      var vid = String(c.version_id || '')
        .toLowerCase()
        .trim();
      if (cid) byId[cid] = p;
      if (vid) byId[vid] = p;
      var title = normalizeCourseKey(c.course_title);
      if (title) byTitle[title] = p;
    });
    return { byId: byId, byTitle: byTitle };
  }

  window.applyUserDashboardData = function (dashboard) {
    if (!dashboard || !window.COMPETENCY_ENGINE) return;

    window.PACE_USER_DASHBOARD = dashboard;

    if (!COMPETENCY_ENGINE.student) COMPETENCY_ENGINE.student = {};
    if (!COMPETENCY_ENGINE.student.progress) COMPETENCY_ENGINE.student.progress = {};

    var bqMap = buildBqCoursePctMap(dashboard.paceCourses);
    COMPETENCY_ENGINE.student.bqCoursePct = bqMap;
    window.PACE_BQ_COURSE_PCT = bqMap;

    (dashboard.competencies || []).forEach(function (comp) {
      if (!comp.paceId) return;
      COMPETENCY_ENGINE.student.progress[comp.paceId] = pctToProgress(
        comp.avgCompletionPct,
        comp.coursesTotal,
        comp.verified,
      );
    });

    if (typeof refreshDashProgressTrackers === 'function') {
      refreshDashProgressTrackers();
    }
  };

  window.updateDashboardFromSync = function (dashboard) {
    applyUserDashboardData(dashboard);

    if (dashboard && dashboard.profile && typeof paceUpdateSessionIdentity === 'function') {
      var p = dashboard.profile;
      var patch = {};
      var certName = p.nameOnCertificate || p.name_on_certificate || p.userName;
      if (certName) patch.name = String(certName).trim();
      if (dashboard.userId) patch.userId = dashboard.userId;
      var photo =
        p.photoUrl ||
        p.photo_url ||
        p.profilePicUrl ||
        p.profile_pic_url ||
        '';
      if (photo) {
        patch.photoUrl = String(photo).trim();
        patch.photo_url = String(photo).trim();
      }
      if (p.yog != null && p.yog !== '') patch.yog = p.yog;
      if (Object.keys(patch).length) paceUpdateSessionIdentity(patch);
    }

    var badge = document.getElementById('pace-profile-badge');
    if (badge && dashboard.summary) {
      var s = dashboard.summary;
      badge.textContent =
        (s.verifiedCompetencies ? s.verifiedCompetencies + ' verified · ' : '') +
        (s.highestEligibleBand || 'Getting started');
    }

    if (typeof refreshPlacementProfileStrip === 'function') {
      refreshPlacementProfileStrip();
    }
  };

  window.initUserDashboardFromBackend = async function () {
    var user =
      typeof getPaceUser === 'function' ? getPaceUser() : null;
    var userId = user && (user.userId || user.user_id);
    if (!userId) return null;

    try {
      if (typeof fetchUserDashboard === 'function') {
        var dashboard = await fetchUserDashboard(userId);
        if (dashboard) {
          if (
            dashboard.profile &&
            dashboard.profile.basicDetailsFound === undefined &&
            (dashboard.profile.nameOnCertificate || dashboard.profile.photoUrl)
          ) {
            dashboard.profile.basicDetailsFound = true;
          }
          updateDashboardFromSync(dashboard);
          return dashboard;
        }
      }
    } catch (e) {
      console.warn('[pace-user-dashboard]', e instanceof Error ? e.message : e);
    }

    // Localhost: fall back to seeded basic-details row keyed by UID
    if (isLocalHost()) {
      var localDash = buildLocalDashboardFromBasicDetails(userId);
      updateDashboardFromSync(localDash);
      console.info(
        '[pace-user-dashboard] local basic-details',
        localDash.profile.basicDetailsFound ? 'FOUND' : 'NOT FOUND',
        'for uid=',
        userId,
      );
      return localDash;
    }

    return null;
  };
})();
