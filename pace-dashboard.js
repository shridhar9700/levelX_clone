/* PACE Dashboard — journey stages, assessments, stepper */
window.buildJourneyAssessments = function (cfg) {
  cfg = cfg || {};
  return [
    {
      key: 'coding',
      title: 'Coding',
      pct: cfg.codingPct != null ? cfg.codingPct : 50,
      color: '#002EFF',
      meta: [
        { label: 'Score', value: cfg.codingScore || '60 / 120' },
        { label: 'Progress', value: (cfg.codingPct != null ? cfg.codingPct : 50) + '%' },
        { label: 'Status', value: cfg.status || 'Completed' },
      ],
    },
    {
      key: 'aptitude',
      title: 'Aptitude & Reasoning',
      pct: cfg.aptPct != null ? cfg.aptPct : 70,
      color: '#002EFF',
      meta: [
        { label: 'Score', value: cfg.aptScore || '21 / 30' },
        { label: 'Accuracy', value: (cfg.aptPct != null ? cfg.aptPct : 70) + '%' },
        { label: 'Rank', value: cfg.rank || '#18' },
      ],
    },
    {
      key: 'mcq',
      title: 'Technical MCQs',
      pct: cfg.mcqPct != null ? cfg.mcqPct : 55,
      color: '#002EFF',
      meta: [
        { label: 'Score', value: cfg.mcqScore || '16 / 30' },
        { label: 'Attempts', value: cfg.attempts || '1' },
        { label: 'Progress', value: (cfg.mcqPct != null ? cfg.mcqPct : 55) + '%' },
      ],
    },
  ];
};

window.PACE_JOURNEY = {
  stages: [
    {
      id: 'profile',
      name: 'Profile Registration',
      state: 'completed',
      assessments: null,
    },
    {
      id: 'poa',
      name: 'Placement Online Assessment',
      state: 'completed',
      assessments: buildJourneyAssessments({
        codingPct: 42,
        codingScore: '50 / 120',
        aptPct: 70,
        aptScore: '21 / 30',
        rank: '#18',
        mcqPct: 53,
        mcqScore: '16 / 30',
        attempts: '1',
        status: 'Completed',
      }),
    },
    {
      id: 'offline-exam',
      name: 'Offline Placement Exam',
      state: 'completed',
      assessments: buildJourneyAssessments({
        codingPct: 58,
        codingScore: '70 / 120',
        aptPct: 76,
        aptScore: '23 / 30',
        rank: '#14',
        mcqPct: 62,
        mcqScore: '19 / 30',
        attempts: '2',
        status: 'Cleared',
      }),
    },
    {
      id: 'tech-int-1',
      name: 'Technical Interview 1',
      state: 'unlocked',
      assessments: null,
    },
    {
      id: 'tech-int-2',
      name: 'Technical Interview 2',
      state: 'unlocked',
      assessments: null,
    },
    {
      id: 'eligibility',
      name: 'Placement Eligibility',
      state: 'unlocked',
      assessments: null,
    },
  ],
};

window.getPaceJourneyStages = function () {
  return PACE_JOURNEY.stages;
};

window.getCurrentJourneyStage = function () {
  var stages = getPaceJourneyStages();
  var i;
  for (i = 0; i < stages.length; i++) {
    if (stages[i].state === 'current') return stages[i];
  }
  for (i = 0; i < stages.length; i++) {
    if (stages[i].state === 'unlocked') return stages[i];
  }
  return stages[stages.length - 1];
};

window.getDefaultAssessmentStageId = function () {
  var stages = getPaceJourneyStages();
  var lastWithData = null;
  var i;
  for (i = 0; i < stages.length; i++) {
    if (stages[i].assessments) lastWithData = stages[i];
  }
  return lastWithData ? lastWithData.id : getCurrentJourneyStage().id;
};

window.getJourneyStageById = function (id) {
  return getPaceJourneyStages().find(function (s) {
    return s.id === id;
  });
};

window.PJ_ROADMAP_ICONS = {
  check:
    '<svg class="pj-roadmap-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5 6.5 11.5 12.5 4.5"/></svg>',
  lock:
    '<svg class="pj-roadmap-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="4" y="7" width="8" height="6" rx="1.2"/><path d="M5.5 7V5.5a2.5 2.5 0 0 1 5 0V7"/></svg>',
};

window.renderPaceJourneyStepper = function () {
  var steps = getPaceJourneyStages();

  var html = '<div class="pj-stepper pj-stepper--roadmap">';
  steps.forEach(function (step, i) {
    var isLast = i === steps.length - 1;
    var circleState = 'is-locked';
    var icon = PJ_ROADMAP_ICONS.lock;

    if (step.state === 'completed') {
      circleState = 'is-done';
      icon = PJ_ROADMAP_ICONS.check;
    } else if (step.state === 'current') {
      circleState = 'is-active';
      icon = PJ_ROADMAP_ICONS.check;
    } else if (step.state === 'unlocked') {
      circleState = 'is-unlocked';
      icon = '<span class="pj-roadmap-unlocked-mark" aria-hidden="true"></span>';
    }

    html +=
      '<div class="pj-roadmap-step ' +
      step.state +
      '">' +
      '<div class="pj-roadmap-node-wrap">' +
      '<span class="pj-roadmap-num">' +
      (i + 1) +
      '</span>' +
      '<div class="pj-roadmap-circle ' +
      circleState +
      '">' +
      icon +
      '</div>' +
      '<span class="pj-roadmap-label">' +
      step.name +
      '</span>' +
      '</div></div>';

    if (!isLast) {
      html +=
        '<div class="pj-roadmap-connector" aria-hidden="true">' +
        '<span class="pj-roadmap-dash"></span>' +
        '<span class="pj-roadmap-chev">›</span>' +
        '<span class="pj-roadmap-dash"></span>' +
        '</div>';
    }
  });
  html += '</div>';
  return html;
};

window.renderAssessmentStageDropdown = function (selectedId) {
  selectedId = selectedId || getDefaultAssessmentStageId();
  if (selectedId === 'profile') selectedId = getDefaultAssessmentStageId();
  var stages = getPaceJourneyStages().filter(function (s) {
    return s.id !== 'profile';
  });
  var current = getCurrentJourneyStage();

  var options = stages
    .map(function (s) {
      if (s.state === 'locked') {
        return (
          '<option value="' +
          s.id +
          '" disabled>🔒 ' +
          s.name +
          ' — Not attempted</option>'
        );
      }
      var sel = s.id === selectedId ? ' selected' : '';
      var label = s.name;
      if (s.state === 'unlocked' && s.id === current.id) label += ' (Next)';
      else if (s.id === current.id && s.state !== 'unlocked') label += ' (Current)';
      else if (s.state === 'unlocked') label = '○ ' + label;
      return '<option value="' + s.id + '"' + sel + '>' + label + '</option>';
    })
    .join('');

  return (
    '<div class="pace-assess-select-wrap">' +
    '<label class="pace-assess-select-label" for="assess-stage-select">Journey stage</label>' +
    '<select id="assess-stage-select" class="pace-assess-select" aria-label="Select placement journey stage">' +
    options +
    '</select></div>'
  );
};

window.renderPaceAssessments = function () {
  return typeof renderAssessmentsComingSoon === "function"
    ? renderAssessmentsComingSoon({ compact: true, wrapped: false })
    : '<div class="comp-ca-coming-soon comp-ca-coming-soon--compact"><h2 class="comp-ca-coming-soon-title">Coming Soon!</h2></div>';
};

window.initAssessmentStageSelector = function () {};

/* ── Upcoming eligible assessments ── */
window.renderDashAssessListSection = function (opts) {
  opts = opts || {};
  var assessments = opts.assessments || [];
  var title = opts.title || 'Assessments';
  var titleId = opts.titleId || 'dash-assess-title';
  var emptyText = opts.emptyText || '';
  var showEmpty = !!opts.showEmpty;

  function formatDate(dateStr) {
    if (!dateStr) return 'Date TBD';
    var d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function assessDetailsHref(a) {
    if (a && a.competency) {
      return '/competencies?c=' + encodeURIComponent(a.competency) + '&tab=assessments';
    }
    return '/assessments';
  }

  if (!assessments.length) {
    if (!showEmpty) return '';
    return (
      '<section class="dash-upcoming-assess" aria-labelledby="' + titleId + '">' +
      '<div class="acad-section-head">' +
      '<h2 class="acad-section-title" id="' + titleId + '">' + title + '</h2>' +
      '<a href="/assessments" target="_top" class="acad-section-link">View all →</a>' +
      '</div>' +
      '<p class="dash-upcoming-assess-empty">' + (emptyText || 'No assessments.') + '</p>' +
      '</section>'
    );
  }

  var rows = assessments.map(function (a) {
    var dateLabel = formatDate(a.assessmentDate);
    return (
      '<li class="dash-upcoming-assess-item" data-assessment-id="' + a.id + '">' +
      '<span class="dash-upcoming-assess-name">' + a.name + '</span>' +
      '<span class="dash-upcoming-assess-date">' + dateLabel + '</span>' +
      '<a class="dash-upcoming-assess-details" href="' + assessDetailsHref(a) + '" target="_top">View Details</a>' +
      '</li>'
    );
  }).join('');

  return (
    '<section class="dash-upcoming-assess" aria-labelledby="' + titleId + '">' +
    '<div class="acad-section-head">' +
    '<h2 class="acad-section-title" id="' + titleId + '">' + title + '</h2>' +
    '<a href="/assessments" target="_top" class="acad-section-link">View all →</a>' +
    '</div>' +
    '<ul class="dash-upcoming-assess-list">' + rows + '</ul>' +
    '</section>'
  );
};

window.renderUpcomingAssessmentsSection = function (assessments) {
  return renderDashAssessListSection({
    assessments: assessments,
    title: 'Upcoming Assessments',
    titleId: 'dash-upcoming-assess-title',
  });
};

window.initDashUpcomingAssessments = async function () {
  var slot = document.getElementById('dash-upcoming-assess-slot');
  if (!slot) return;
  try {
    var user = typeof getPaceUser === 'function' ? getPaceUser() : null;
    var userId = user && (user.userId || user.user_id);
    if (!userId) {
      slot.innerHTML = '';
      return;
    }

    var data =
      typeof fetchEligibleAssessmentsDashboard === 'function'
        ? await fetchEligibleAssessmentsDashboard(userId)
        : { upcoming: [], completed: [] };

    var upcoming = (data.upcoming || []).slice(0, 3);

    // Hide the block entirely when there is nothing to show — avoids a blank
    // gap between the banner and Your planner for all candidates.
    slot.innerHTML = renderDashAssessListSection({
      assessments: upcoming,
      title: 'Upcoming Assessments',
      titleId: 'dash-upcoming-assess-title',
      showEmpty: false,
    });
  } catch (e) {
    console.warn('[dash-upcoming-assess]', e instanceof Error ? e.message : e);
    slot.innerHTML = '';
  }
};

/* ── Dashboard progress trackers ── */
window.DASH_COMP_CYAN = '#43B1D2';
window.DASH_COMP_TRACK = '#E8EBF2';

window.DASH_DIFF_COLORS = {
  easy: { fill: '#43B1D2', track: '#B8E4EF' },
  medium: { fill: '#F5B942', track: '#FDE8A8' },
  hard: { fill: '#F06B6B', track: '#FACACA' },
};

window.renderDashSimpleRing = function (pct, color, trackColor, centerText, size) {
  size = size || 120;
  var sw = 10;
  var r = (size - sw) / 2;
  var circ = 2 * Math.PI * r;
  var cx = size / 2;
  var cy = size / 2;
  var offset = circ - (Math.min(100, Math.max(0, pct)) / 100) * circ;

  var svg =
    '<svg width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 ' +
    size +
    ' ' +
    size +
    '" class="dash-simple-ring" aria-hidden="true">' +
    '<circle cx="' +
    cx +
    '" cy="' +
    cy +
    '" r="' +
    r +
    '" fill="none" stroke="' +
    trackColor +
    '" stroke-width="' +
    sw +
    '"/>' +
    '<circle cx="' +
    cx +
    '" cy="' +
    cy +
    '" r="' +
    r +
    '" fill="none" stroke="' +
    color +
    '" stroke-width="' +
    sw +
    '" stroke-linecap="round" stroke-dasharray="' +
    circ +
    '" stroke-dashoffset="' +
    offset +
    '" transform="rotate(-90 ' +
    cx +
    ' ' +
    cy +
    ')"/>' +
    '<text x="' +
    cx +
    '" y="' +
    cy +
    '" text-anchor="middle" dominant-baseline="central" class="dash-ring-combined">' +
    centerText +
    '</text></svg>';

  return '<div class="dash-multi-ring-wrap">' + svg + '</div>';
};

window.renderDashMultiRing = function (segments, centerTop, centerBottom, opts) {
  opts = opts || {};
  var size = opts.size || 120;
  var sw = 10;
  var r = (size - sw) / 2;
  var circ = 2 * Math.PI * r;
  var cx = size / 2;
  var cy = size / 2;
  var totalWeight = segments.reduce(function (sum, seg) {
    return sum + (seg.weight || 0);
  }, 0);
  if (!totalWeight) totalWeight = 1;

  var svg =
    '<svg width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 ' +
    size +
    ' ' +
    size +
    '" class="dash-multi-ring" aria-hidden="true">';
  svg +=
    '<circle cx="' +
    cx +
    '" cy="' +
    cy +
    '" r="' +
    r +
    '" fill="none" stroke="#E8EBF2" stroke-width="' +
    sw +
    '"/>';

  var rotation = -90;
  segments.forEach(function (seg) {
    var weight = seg.weight || 0;
    if (!weight) return;
    var segLen = (weight / totalWeight) * circ;
    var fillLen = seg.done != null && weight ? (seg.done / weight) * segLen : 0;
    var trackColor = seg.trackColor || '#E8EBF2';

    svg +=
      '<circle cx="' +
      cx +
      '" cy="' +
      cy +
      '" r="' +
      r +
      '" fill="none" stroke="' +
      trackColor +
      '" stroke-width="' +
      sw +
      '" stroke-linecap="round" stroke-dasharray="' +
      segLen +
      ' ' +
      (circ - segLen) +
      '" transform="rotate(' +
      rotation +
      ' ' +
      cx +
      ' ' +
      cy +
      ')"/>';

    if (fillLen > 0.5) {
      svg +=
        '<circle cx="' +
        cx +
        '" cy="' +
        cy +
        '" r="' +
        r +
        '" fill="none" stroke="' +
        seg.color +
        '" stroke-width="' +
        sw +
        '" stroke-linecap="round" stroke-dasharray="' +
        fillLen +
        ' ' +
        (circ - fillLen) +
        '" transform="rotate(' +
        rotation +
        ' ' +
        cx +
        ' ' +
        cy +
        ')"/>';
    }

    rotation += (segLen / circ) * 360;
  });

  if (opts.combinedCenter) {
    svg +=
      '<text x="' +
      cx +
      '" y="' +
      (cy - 4) +
      '" text-anchor="middle" class="dash-ring-combined">' +
      centerTop +
      '/' +
      centerBottom +
      '</text>';
    if (opts.centerSub) {
      svg +=
        '<text x="' +
        cx +
        '" y="' +
        (cy + 14) +
        '" text-anchor="middle" class="dash-ring-sub">' +
        opts.centerSub +
        '</text>';
    }
  } else if (centerTop != null) {
    svg +=
      '<text x="' +
      cx +
      '" y="' +
      (cy - 8) +
      '" text-anchor="middle" class="dash-ring-num">' +
      centerTop +
      '</text>';
    svg +=
      '<line x1="' +
      (cx - 20) +
      '" y1="' +
      cy +
      '" x2="' +
      (cx + 20) +
      '" y2="' +
      cy +
      '" stroke="#9aa3c7" stroke-width="1.5"/>';
    svg +=
      '<text x="' +
      cx +
      '" y="' +
      (cy + 18) +
      '" text-anchor="middle" class="dash-ring-total">' +
      centerBottom +
      '</text>';
  }

  svg += '</svg>';
  return '<div class="dash-multi-ring-wrap">' + svg + '</div>';
};

window.renderDashDifficultyCard = function (key, label, done, total) {
  return (
    '<div class="dash-diff-card is-' +
    key +
    '">' +
    '<span class="dash-diff-label">' +
    label +
    '</span>' +
    '<span class="dash-diff-count">' +
    done +
    '/' +
    total +
    '</span></div>'
  );
};

window.renderDashLegendItem = function (key, label, done, total) {
  return (
    '<div class="dash-legend-item is-' +
    key +
    '">' +
    '<span class="dash-legend-dot" aria-hidden="true"></span>' +
    '<span class="dash-legend-label">' +
    label +
    '</span>' +
    '<strong class="dash-legend-count">' +
    done +
    ' / ' +
    total +
    '</strong></div>'
  );
};

window.renderDashDonutChart = function (slices, opts) {
  opts = opts || {};
  var size = opts.size || 110;
  var sw = opts.strokeWidth || 14;
  var r = (size - sw) / 2;
  var circ = 2 * Math.PI * r;
  var cx = size / 2;
  var cy = size / 2;
  var total = slices.reduce(function (sum, sl) {
    return sum + (sl.value || 0);
  }, 0);
  if (!total) total = 1;

  var svg =
    '<svg width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 ' +
    size +
    ' ' +
    size +
    '" class="dash-donut-chart" role="img" aria-hidden="true">' +
    '<circle cx="' +
    cx +
    '" cy="' +
    cy +
    '" r="' +
    r +
    '" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="' +
    sw +
    '"/>';

  var rotation = -90;
  slices.forEach(function (sl) {
    var val = sl.value || 0;
    if (!val) return;
    var len = (val / total) * circ;
    var gap = slices.filter(function (s) {
      return s.value > 0;
    }).length > 1
      ? 3
      : 0;
    var drawLen = Math.max(0, len - gap);
    svg +=
      '<circle cx="' +
      cx +
      '" cy="' +
      cy +
      '" r="' +
      r +
      '" fill="none" stroke="' +
      sl.color +
      '" stroke-width="' +
      sw +
      '" stroke-linecap="round" stroke-dasharray="' +
      drawLen +
      ' ' +
      (circ - drawLen) +
      '" transform="rotate(' +
      rotation +
      ' ' +
      cx +
      ' ' +
      cy +
      ')"/>';
    rotation += (len / circ) * 360;
  });

  if (opts.centerText != null) {
    svg +=
      '<text x="' +
      cx +
      '" y="' +
      (opts.centerSub ? cy - 5 : cy) +
      '" text-anchor="middle" dominant-baseline="central" class="dash-donut-center">' +
      opts.centerText +
      '</text>';
    if (opts.centerSub) {
      svg +=
        '<text x="' +
        cx +
        '" y="' +
        (cy + 14) +
        '" text-anchor="middle" class="dash-donut-center-sub">' +
        opts.centerSub +
        '</text>';
    }
  }

  svg += '</svg>';
  return svg;
};

window.DASH_COMP_STAT_ICONS = {
  verified:
    '<svg class="dash-comp-stat-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  progress:
    '<svg class="dash-comp-stat-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
};

window.renderDashCompSummary = function () {
  // Static assessment card removed — dates were hardcoded and stale.
  return '';
};

window.DASH_PLANNER_COMPETENCY_IDS = ['problem-solving-dsa', 'frontend'];

window.getDashWeeklyTargetCompetencies = function (limit) {
  limit = limit || DASH_PLANNER_COMPETENCY_IDS.length;
  return DASH_PLANNER_COMPETENCY_IDS.map(function (id) {
    return getCompetencyDef(id);
  })
    .filter(Boolean)
    .slice(0, limit);
};

window.getDashWeeklyTargetCompetency = function () {
  var targets = getDashWeeklyTargetCompetencies(1);
  return targets.length ? targets[0] : null;
};

window.renderDashPlannerTargetCard = function (def) {
  return (
    '<a href="/competencies?c=' +
    encodeURIComponent(def.id) +
    '" target="_top" class="dash-planner-target">' +
    renderDashStripIcon(def) +
    '<div class="dash-planner-copy">' +
    '<strong class="dash-planner-name">' +
    def.name +
    '</strong>' +
    '<span class="dash-planner-meta">' +
    (def.footer || getCompCardRolesLine(def)) +
    '</span></div>' +
    '<span class="acad-strip-arrow" aria-hidden="true">›</span></a>'
  );
};

window.renderDashPlannerSection = function () {
  var targets = getDashWeeklyTargetCompetencies();
  var html =
    '<div class="acad-section-head">' +
    '<h2 class="acad-section-title">Your planner</h2>' +
    '<a href="/competencies" target="_top" class="acad-section-link">View all →</a></div>';

  if (targets.length) {
    html +=
      '<p class="dash-planner-kicker">Your target Competencies to get verified in upcoming Competency Assessments</p>' +
      '<div class="dash-planner-list">' +
      targets.map(renderDashPlannerTargetCard).join('') +
      '</div>';
  }

  return html;
};

window.renderDashStripIcon = function (def) {
  if (typeof renderCompetencyIcon === 'function') {
    return renderCompetencyIcon(def, 'card');
  }
  return '<span class="acad-strip-icon" aria-hidden="true">📘</span>';
};

window.renderDashStripCard = function (def) {
  var label = getCompCardStatusLabel(def, getCompetencyStatus(def.id));
  var meta = def.footer || def.subtitle || getCompCardRolesLine(def);
  var badgeHtml = label
    ? '<span class="dash-ip-badge dash-ip-badge--' +
      label.kind +
      '">' +
      label.text +
      '</span>'
    : '';
  return (
    '<a href="/competencies?c=' +
    encodeURIComponent(def.id) +
    '" target="_top" class="acad-strip-card">' +
    renderDashStripIcon(def) +
    '<div class="acad-strip-text">' +
    '<div class="acad-strip-name">' +
    def.name +
    '</div>' +
    '<div class="acad-strip-meta">' +
    meta +
    '</div></div>' +
    badgeHtml +
    '<span class="acad-strip-arrow" aria-hidden="true">›</span></a>'
  );
};

window.renderDashProblemsTracker = function () {
  var stats = getLearningTrackChecklistStats();
  var segments = [
    {
      weight: stats.easy.total,
      done: stats.easy.done,
      color: DASH_DIFF_COLORS.easy.fill,
      trackColor: DASH_DIFF_COLORS.easy.track,
    },
    {
      weight: stats.medium.total,
      done: stats.medium.done,
      color: DASH_DIFF_COLORS.medium.fill,
      trackColor: DASH_DIFF_COLORS.medium.track,
    },
    {
      weight: stats.hard.total,
      done: stats.hard.done,
      color: DASH_DIFF_COLORS.hard.fill,
      trackColor: DASH_DIFF_COLORS.hard.track,
    },
  ];

  return (
    '<div class="dash-tracker-card">' +
    '<div class="dash-tracker-head">' +
    '<h3 class="dash-tracker-title">Problems Solved</h3>' +
    '<p class="dash-tracker-sub">Synced from learning track checklists</p>' +
    '</div>' +
    '<div class="dash-tracker-body dash-tracker-body--split">' +
    renderDashMultiRing(segments, stats.done, stats.total, {
      combinedCenter: true,
      centerSub: 'Solved',
      size: 128,
    }) +
    '<div class="dash-diff-stack">' +
    renderDashDifficultyCard('easy', 'Easy', stats.easy.done, stats.easy.total) +
    renderDashDifficultyCard('medium', 'Med.', stats.medium.done, stats.medium.total) +
    renderDashDifficultyCard('hard', 'Hard', stats.hard.done, stats.hard.total) +
    '</div></div></div>'
  );
};

window.renderDashCompetencyTracker = function () {
  var stats = getCompetencyCompletionStats();
  var pct = stats.total ? Math.round((stats.verified / stats.total) * 100) : 0;

  return (
    '<div class="dash-tracker-card">' +
    '<div class="dash-tracker-head">' +
    '<h3 class="dash-tracker-title">Competencies</h3>' +
    '<p class="dash-tracker-sub">Verified vs in progress</p>' +
    '</div>' +
    '<div class="dash-tracker-body dash-tracker-body--split">' +
    renderDashSimpleRing(
      pct,
      DASH_COMP_CYAN,
      DASH_COMP_TRACK,
      stats.verified + '/' + stats.total,
      128
    ) +
    '<div class="dash-diff-stack dash-diff-stack--two">' +
    renderDashDifficultyCard('verified', 'Verified', stats.verified, stats.total) +
    renderDashDifficultyCard('progress', 'In progress', stats.inProgress, stats.total) +
    '</div></div></div>'
  );
};

window.renderDashAssessmentResultsBlock = function () {
  return (
    '<div class="dash-assess-block">' +
    '<div class="acad-section-head dash-section-head-assess">' +
    '<h2 class="acad-section-title">Assessment Results</h2>' +
    '</div>' +
    '<div class="pace-analytics-grid" id="pace-assess-root">' +
    renderPaceAssessments() +
    '</div></div>'
  );
};

window.renderDashJourneySection = function (includeResults) {
  var current = getCurrentJourneyStage();
  var html =
    '<div class="dash-journey-wrap">' +
    '<div class="dash-journey-stepper-card">' +
    renderPaceJourneyStepper() +
    '<div class="dash-journey-foot">' +
    '<p class="dash-journey-status">Next stage: <strong>' +
    current.name +
    '</strong></p>';

  if (!includeResults) {
    html +=
      '<a href="/assessments" target="_top" class="dash-journey-results-link">Assessments — Coming Soon →</a>';
  }

  html += '</div></div>';

  if (includeResults) {
    html += renderDashAssessmentResultsBlock();
  }

  html += '</div>';
  return html;
};

window.refreshDashProgressTrackers = function () {
  var summary = document.getElementById('dash-comp-summary');
  var planner = document.getElementById('dash-planner-slot');
  if (summary) summary.innerHTML = renderDashCompSummary();
  if (planner) planner.innerHTML = renderDashPlannerSection();
};

window.initDashProgressTrackers = function () {
  refreshDashProgressTrackers();
  window.addEventListener('pace-checklist-updated', refreshDashProgressTrackers);
  window.addEventListener('pace-course-topics-updated', refreshDashProgressTrackers);
  window.addEventListener('storage', function (e) {
    if (
      (typeof isUserProgressStorageKey === 'function' &&
        (isUserProgressStorageKey(e.key, COMP_CHECKLIST_STORE) ||
          (typeof COMP_COURSE_TOPIC_STORE !== 'undefined' &&
            isUserProgressStorageKey(e.key, COMP_COURSE_TOPIC_STORE)))) ||
      e.key === COMP_CHECKLIST_STORE ||
      (typeof COMP_COURSE_TOPIC_STORE !== 'undefined' && e.key === COMP_COURSE_TOPIC_STORE)
    ) {
      refreshDashProgressTrackers();
    }
  });
};

window.initDashJourneyWidgets = function () {
  initAssessmentStageSelector();
  animatePaceRings();
};

/* Legacy alias */
window.renderPaceTimeline = function () {
  return renderPaceJourneyStepper();
};
