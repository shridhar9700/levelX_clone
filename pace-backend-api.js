/* PACE backend API client */
// Backend is served same-origin behind the /api path (see artifacts/api-server).
window.PACE_API_BASE = window.PACE_API_BASE || location.origin;

window.fetchUserDashboard = async function (userId) {
  var id = String(userId || '').trim();
  if (!id) throw new Error('userId is required');

  var res = await fetch(
    window.PACE_API_BASE + '/api/users/' + encodeURIComponent(id) + '/dashboard',
    { headers: { Accept: 'application/json' } },
  );

  var data = await res.json().catch(function () {
    return {};
  });

  if (!res.ok) {
    throw new Error(data.message || 'Failed to load dashboard data');
  }

  return data;
};

/** Lookup academy_users_basic_details_for_pocs by UID. */
window.fetchUserBasicDetails = async function (userId) {
  var id = String(userId || '').trim();
  if (!id) throw new Error('userId is required');

  var res = await fetch(
    window.PACE_API_BASE +
      '/api/users/' +
      encodeURIComponent(id) +
      '/basic-details',
    { headers: { Accept: 'application/json' } },
  );

  var data = await res.json().catch(function () {
    return {};
  });

  if (!res.ok) {
    throw new Error(data.message || 'Failed to load basic details');
  }

  return data;
};

/** Placement Journey clears from admin-imported badge qualifications CSV. */
window.fetchUserBadgeQualifications = async function (userId) {
  var id = String(userId || '').trim();
  if (!id) throw new Error('userId is required');

  var res = await fetch(
    window.PACE_API_BASE +
      '/api/users/' +
      encodeURIComponent(id) +
      '/badge-qualifications',
    {
      cache: 'no-store',
      headers: {
        Accept: 'application/json',
        'Cache-Control': 'no-cache',
      },
    },
  );

  var data = await res.json().catch(function () {
    return {};
  });

  if (!res.ok) {
    throw new Error(data.message || 'Failed to load badge qualifications');
  }

  return (data && data.qualifications) || [];
};

/** Placement Journey + My Badges feature rollout access for this user. */
window.fetchUserBadgeFeatureAccess = async function (userId) {
  var id = String(userId || '').trim();
  if (!id) throw new Error('userId is required');

  var res = await fetch(
    window.PACE_API_BASE +
      '/api/users/' +
      encodeURIComponent(id) +
      '/badge-feature-access',
    { headers: { Accept: 'application/json' } },
  );

  var data = await res.json().catch(function () {
    return {};
  });

  if (!res.ok) {
    throw new Error(data.message || 'Failed to load badge feature access');
  }

  return {
    enabled: !!(data && data.enabled),
    mode: (data && data.mode) || 'allowlist',
  };
};

window.fetchStudentPortfolio = async function (userId) {
  var id = String(userId || '').trim();
  if (!id) throw new Error('userId is required');

  var res = await fetch(
    window.PACE_API_BASE + '/api/users/' + encodeURIComponent(id) + '/portfolio',
    { headers: { Accept: 'application/json' } },
  );

  var data = await res.json().catch(function () {
    return {};
  });

  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(data.message || 'Failed to load portfolio');
  }
  return data.portfolio || null;
};

window.saveStudentPortfolioRemote = async function (userId, portfolio) {
  var id = String(userId || '').trim();
  if (!id) throw new Error('userId is required');

  var res = await fetch(
    window.PACE_API_BASE + '/api/users/' + encodeURIComponent(id) + '/portfolio',
    {
      method: 'PUT',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(portfolio || {}),
    },
  );

  var data = await res.json().catch(function () {
    return {};
  });

  if (!res.ok) {
    throw new Error(data.message || 'Failed to save portfolio');
  }
  return data;
};

window.fetchPortalAccess = async function (userId) {
  var id = String(userId || '').trim();
  if (!id) throw new Error('userId is required');

  var res = await fetch(
    window.PACE_API_BASE + '/api/access/' + encodeURIComponent(id),
    { headers: { Accept: 'application/json' } },
  );
  var data = await res.json().catch(function () {
    return {};
  });
  if (!res.ok) {
    throw new Error(data.message || 'Access lookup failed');
  }
  return data;
};

window.fetchMyBookedAssessments = async function (userId) {
  var id = String(userId || '').trim();
  if (!id) return [];

  var res = await fetch(
    window.PACE_API_BASE + '/api/assessments/my-bookings?userId=' + encodeURIComponent(id),
    { headers: { Accept: 'application/json' } },
  );

  var data = await res.json().catch(function () {
    return {};
  });

  if (!res.ok) {
    throw new Error(data.message || 'Failed to load bookings');
  }

  return data.assessments || [];
};

window.fetchEligibleAssessmentsDashboard = async function (userId) {
  var id = String(userId || '').trim();
  if (!id) return { upcoming: [], completed: [] };

  var res = await fetch(
    window.PACE_API_BASE +
      '/api/assessments/eligible-dashboard?userId=' +
      encodeURIComponent(id) +
      '&limit=3&includeCompleted=false',
    { headers: { Accept: 'application/json' } },
  );

  var data = await res.json().catch(function () {
    return {};
  });

  if (!res.ok) {
    throw new Error(data.message || 'Failed to load assessments');
  }

  return {
    upcoming: data.upcoming || [],
    completed: data.completed || [],
  };
};

window.cancelBookedAssessment = async function (assessmentId) {
  var authToken = sessionStorage.getItem('pace_auth_token') || '';
  if (!authToken) throw new Error('Session token not found — please log in again');

  var res = await fetch(
    window.PACE_API_BASE + '/api/assessments/' + encodeURIComponent(assessmentId) + '/book',
    {
      method: 'DELETE',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + authToken,
      },
      body: JSON.stringify({}),
    },
  );

  var data = await res.json().catch(function () {
    return {};
  });

  if (!res.ok) {
    throw new Error(data.message || 'Failed to cancel booking');
  }

  return data;
};

window.loginPortalAccess = async function (payload) {
  var body = payload || {};
  var res = await fetch(window.PACE_API_BASE + '/api/access/login', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  var data = await res.json().catch(function () {
    return {};
  });
  if (!res.ok) {
    var err = new Error(data.message || 'Login access denied');
    err.status = res.status;
    err.payload = data;
    throw err;
  }
  return data;
};

window.fetchGuidanceSessions = async function (userId) {
  var id = String(userId || '').trim();
  var res = await fetch(
    window.PACE_API_BASE +
      '/api/guidance-sessions?userId=' +
      encodeURIComponent(id),
    { headers: { Accept: 'application/json' } },
  );
  var data = await res.json().catch(function () {
    return {};
  });
  if (!res.ok) {
    throw new Error(data.message || 'Failed to load mentorship sessions');
  }
  return data;
};
