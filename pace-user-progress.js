/* Per-user learning progress + admin registry (local demo store) */
window.PACE_ADMIN_PROGRESS_STORE = "pace_admin_user_progress_v1";
window.PACE_CHECKLIST_BASE_KEY = "pace_comp_checklist_v1";
window.PACE_TOPICS_BASE_KEY = "pace_course_topics_v1";

window.normalizePaceLoginEmail = function (value) {
  var em = String(value || "")
    .trim()
    .toLowerCase();
  if (!em) return "";
  if (em.indexOf("@") >= 0) return em;
  return em + "@pace2027.com";
};

window.getPaceUserKey = function () {
  try {
    if (typeof getPaceUser === "function") {
      var user = getPaceUser();
      if (user && (user.userId || user.user_id)) {
        return String(user.userId || user.user_id).trim();
      }
      if (user && user.email) return normalizePaceLoginEmail(user.email);
    }
    if (typeof getPaceSessionRaw === "function") {
      var raw = getPaceSessionRaw();
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && (parsed.userId || parsed.user_id)) {
          return String(parsed.userId || parsed.user_id).trim();
        }
        if (parsed && parsed.email) return normalizePaceLoginEmail(parsed.email);
      }
    }
  } catch (e) {}
  return "anonymous";
};

window.getUserProgressStorageKey = function (baseKey) {
  return baseKey + "::" + getPaceUserKey();
};

window.isUserProgressStorageKey = function (storageKey, baseKey) {
  if (!storageKey || !baseKey) return false;
  return storageKey === getUserProgressStorageKey(baseKey);
};

window.countProgressDone = function (state) {
  var n = 0;
  Object.keys(state || {}).forEach(function (k) {
    if (state[k]) n++;
  });
  return n;
};

window.readUserScopedProgress = function (baseKey) {
  var scopedKey = getUserProgressStorageKey(baseKey);
  try {
    var raw = localStorage.getItem(scopedKey);
    if (raw) return JSON.parse(raw);
    var legacy = localStorage.getItem(baseKey);
    if (legacy) {
      var state = JSON.parse(legacy);
      localStorage.setItem(scopedKey, JSON.stringify(state));
      return state;
    }
  } catch (e) {}
  return {};
};

window.writeUserScopedProgress = function (baseKey, state) {
  var scopedKey = getUserProgressStorageKey(baseKey);
  try {
    localStorage.setItem(scopedKey, JSON.stringify(state || {}));
  } catch (e) {}
  return scopedKey;
};

window.getAdminProgressRegistry = function () {
  try {
    return JSON.parse(localStorage.getItem(PACE_ADMIN_PROGRESS_STORE) || "{}");
  } catch (e) {
    return {};
  }
};

window.saveAdminProgressRegistry = function (registry) {
  try {
    localStorage.setItem(PACE_ADMIN_PROGRESS_STORE, JSON.stringify(registry || {}));
  } catch (e) {}
};

window.recordAdminUserProgress = function () {
  var userKey = getPaceUserKey();
  if (!userKey || userKey === "anonymous") return;

  var user = typeof getPaceUser === "function" ? getPaceUser() : {};
  var checklist = readUserScopedProgress(PACE_CHECKLIST_BASE_KEY);
  var topics = readUserScopedProgress(PACE_TOPICS_BASE_KEY);
  var registry = getAdminProgressRegistry();
  var prev = registry[userKey] || {};
  var now = new Date().toISOString();

  registry[userKey] = {
    userId: user.userId || userKey,
    name: user.name || prev.name || userKey,
    email: normalizePaceLoginEmail(user.email || userKey),
    checklistDone: countProgressDone(checklist),
    topicsDone: countProgressDone(topics),
    lastUpdated: now,
    lastLogin: prev.lastLogin || now,
  };

  saveAdminProgressRegistry(registry);
};

window.recordAdminUserVisit = function () {
  var userKey = getPaceUserKey();
  if (!userKey || userKey === "anonymous") return;

  var user = typeof getPaceUser === "function" ? getPaceUser() : {};
  var registry = getAdminProgressRegistry();
  var prev = registry[userKey] || {};
  var now = new Date().toISOString();

  registry[userKey] = Object.assign({}, prev, {
    userId: user.userId || userKey,
    name: user.name || prev.name || userKey,
    email: normalizePaceLoginEmail(user.email || userKey),
    lastLogin: now,
    checklistDone:
      prev.checklistDone != null
        ? prev.checklistDone
        : countProgressDone(readUserScopedProgress(PACE_CHECKLIST_BASE_KEY)),
    topicsDone:
      prev.topicsDone != null
        ? prev.topicsDone
        : countProgressDone(readUserScopedProgress(PACE_TOPICS_BASE_KEY)),
    lastUpdated: prev.lastUpdated || now,
  });

  saveAdminProgressRegistry(registry);
  recordAdminUserProgress();
};

window.getAdminProgressRows = function () {
  var registry = getAdminProgressRegistry();
  return Object.keys(registry)
    .map(function (key) {
      return registry[key];
    })
    .sort(function (a, b) {
      return String(b.lastUpdated || "").localeCompare(String(a.lastUpdated || ""));
    });
};

window.formatAdminProgressDate = function (iso) {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  } catch (e) {
    return iso;
  }
};
