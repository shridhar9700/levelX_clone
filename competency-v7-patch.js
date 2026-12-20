/* PACE 2027 — 7 competency model (aligns with Hiring Intelligence) */
(function () {
  if (!window.COMPETENCY_ENGINE) return;

  var engine = window.COMPETENCY_ENGINE;
  var byId = function (id) {
    return engine.competencies.find(function (c) {
      return c.id === id;
    });
  };

  var prog = byId("prog-fundamentals");
  var dsa = byId("dsa");
  var fe = byId("frontend");
  var be = byId("backend");
  var gen = byId("gen-ai");
  var sd = byId("system-design");

  function pick(src, keys) {
    var o = {};
    keys.forEach(function (k) {
      if (src[k] !== undefined) o[k] = src[k];
    });
    return o;
  }

  engine.competencies = [
    Object.assign({}, dsa, {
      id: "problem-solving-dsa",
      name: "Programming with Problem Solving (DSA)",
      cardNameLines: ["Programming with", "Problem Solving (DSA)"],
      subtitle: null,
      levelPrefix: "DSA",
      iconKey: "code",
      iconTheme: "indigo",
      coursesTotal: 4,
      rolesCount:
        window.DSA_HIRING_COMPANIES && window.DSA_HIRING_COMPANIES.length
          ? window.DSA_HIRING_COMPANIES.length * 12
          : dsa.rolesCount || 620,
      salaryKey: "8–12 LPA",
      packageTags: ["8–12 LPA", "12–15 LPA", "15+ LPA"],
      packageRange: dsa.packageRange || "8–12 LPA",
      companies:
        window.DSA_HIRING_COMPANIES && window.DSA_HIRING_COMPANIES.length
          ? window.DSA_HIRING_COMPANIES
          : dsa.companies,
      salaryBands: dsa.salaryBands,
      focus: true,
      footer: "Core problem solving for product and tech roles",
      footerIcon: "◎",
      description:
        "Solve coding problems efficiently using data structures, algorithms and optimal complexity.",
      unlockAfter: null,
      unlockAtLevel: null,
      subtabs: [{ id: "topics", label: "Topics" }],
      levels: dsa.levels,
    }),
    Object.assign({}, fe, {
      name: "Frontend Development",
      salaryKey: "3–5 LPA",
      packageTags: ["3–5 LPA", "5–8 LPA", "8–15 LPA"],
      packageRange: "3–15 LPA",
      salaryBands: ["3–5L", "5–8L", "8–15L"],
      iconKey: "frontend",
      subtitle: null,
      coursesTotal: 7,
      footer: "Ship production-grade frontends",
      footerIcon: "▣",
      description:
        "Build responsive, accessible web interfaces with HTML, CSS, JavaScript and React.",
      subtabs: [{ id: "topics", label: "Topics" }],
    }),
    Object.assign({}, prog, {
      id: "programming-oops",
      name: "Software Engineering Fundamentals",
      subtitle: null,
      levelPrefix: "Software Eng.",
      iconKey: "code",
      iconTheme: "blue",
      coursesTotal: 4,
      rolesCount: prog.rolesCount || 480,
      packageRange: prog.packageRange || "8–12 LPA",
      salaryKey: "8–12 LPA",
      companies: prog.companies,
      footer: "Programming foundations with OOPs for every role",
      footerIcon: "✓",
      description:
        "Write clean, structured code with strong programming and object-oriented fundamentals.",
      unlockAfter: null,
      subtabs: [{ id: "topics", label: "Topics" }],
      levels: prog.levels,
    }),
    Object.assign({}, be, {
      name: "Backend Development",
      salaryKey: "5–8 LPA",
      packageTags: ["5–8 LPA", "8–15 LPA", "15+ LPA"],
      packageRange: "5–15+ LPA",
      salaryBands: ["5–8L", "8–15L", "15L+"],
      iconKey: "backend",
      subtitle: null,
      coursesTotal: 4,
      footer: "Build scalable APIs and services",
      footerIcon: "⚙",
      description:
        "Design REST APIs, work with databases and ship reliable server-side applications.",
      unlockAfter: null,
      unlockAtLevel: null,
      subtabs: [{ id: "topics", label: "Topics" }],
    }),
    Object.assign({}, sd, {
      name: "System Design",
      salaryKey: "12–15 LPA",
      packageTags: ["12–15 LPA", "15–20 LPA", "20+ LPA"],
      iconKey: "system",
      subtitle: null,
      coursesTotal: 3,
      description:
        "Design scalable systems with the right trade-offs for senior engineering interviews.",
      footer: "Required for 12+ LPA roles",
      footerIcon: "◈",
      unlockAfter: null,
      unlockAtLevel: null,
      subtabs: [{ id: "topics", label: "Topics" }],
    }),
    {
      id: "apti-verbal",
      name: "Aptitude & Professional Skills",
      subtitle: null,
      levelPrefix: "Aptitude",
      iconKey: "apti",
      iconTheme: "green",
      coursesTotal: 6,
      rolesCount: 420,
      salaryKey: "8–12 LPA",
      packageTags: ["8–12 LPA", "12–15 LPA", "15+ LPA"],
      packageRange: "8–12 LPA",
      companies: [
        { name: "TCS", logo: "T", bg: "#0066B3" },
        { name: "Infosys", logo: "I", bg: "#007CC3" },
        { name: "Accenture", logo: "Ac", bg: "#A100FF" },
        { name: "Capgemini", logo: "Cp", bg: "#0070AD" },
      ],
      footer: "Aptitude and verbal rounds for service and product drives",
      description:
        "Clear quantitative aptitude and verbal ability rounds in placement assessments.",
      trackHref: "/track/aptitude",
      verificationPoints: 200,
      unlockAfter: null,
      subtabs: [{ id: "topics", label: "Topics" }],
      levels: [
        {
          n: 1,
          name: "Aptitude Essentials",
          shortName: "Essentials",
          points: 70,
          courses: [
            { title: "Quantitative Aptitude", portalPath: "/course?c_id=APTI_QUANT" },
            { title: "Logical Reasoning", portalPath: "/course?c_id=APTI_LOGIC" },
          ],
          resources: [
            { title: "Formula sheet", portalPath: "/resources?r_id=APTI_FORMULAS" },
            { title: "Daily drills", portalPath: "/question-bank?topic=aptitude" },
          ],
        },
        {
          n: 2,
          name: "Verbal Essentials",
          shortName: "Verbal",
          points: 140,
          courses: [
            { title: "Reading Comprehension", portalPath: "/course?c_id=VERBAL_RC" },
            { title: "Grammar & Vocabulary", portalPath: "/course?c_id=VERBAL_GRAMMAR" },
          ],
          resources: [
            { title: "RC practice set", portalPath: "/resources?r_id=VERBAL_RC_SET" },
            { title: "Error spotting bank", portalPath: "/question-bank?topic=verbal" },
          ],
        },
        {
          n: 3,
          name: "Placement Mocks",
          shortName: "Mocks",
          points: 200,
          courses: [
            { title: "Full-length Aptitude Mock", portalPath: "/assessment?a_id=APTI_MOCK" },
            { title: "Verbal Ability Mock", portalPath: "/assessment?a_id=VERBAL_MOCK" },
          ],
          resources: [
            { title: "Company-wise apti patterns", portalPath: "/resources?r_id=APTI_COMPANY" },
            { title: "Group discussion tips", portalPath: "/resources?r_id=VERBAL_GD" },
          ],
        },
      ],
    },
    Object.assign({}, gen, {
      name: "Generative AI Engineering",
      salaryKey: "8–12 LPA",
      packageTags: ["8–12 LPA", "12–15 LPA", "15+ LPA"],
      rolesLine: "Essentials for most roles",
      iconKey: "genai",
      subtitle: null,
      trending: true,
      coursesTotal: 4,
      footer: "Adds an edge to any role",
      footerIcon: "⚡",
      description:
        "Use LLMs, prompts, RAG and agents to build modern AI-powered product features.",
      unlockAfter: null,
      subtabs: [{ id: "topics", label: "Topics" }],
    }),
    {
      id: "data-science-ml",
      name: "Data Science & Machine Learning",
      cardNameLines: ["Data Science &", "Machine Learning"],
      subtitle: null,
      levelPrefix: "DS/ML",
      iconKey: "code",
      iconTheme: "purple",
      coursesTotal: 0,
      rolesCount: 380,
      salaryKey: "8–12 LPA",
      packageTags: ["8–12 LPA", "12–15 LPA", "15+ LPA"],
      packageRange: "8–12 LPA",
      companies: [
        { name: "Google", logo: "G", bg: "#4285F4" },
        { name: "Amazon", logo: "A", bg: "#FF9900" },
        { name: "Microsoft", logo: "M", bg: "#00A4EF" },
        { name: "Flipkart", logo: "F", bg: "#FFE11B" },
      ],
      footer: "Build ML models and data-driven products",
      footerIcon: "◎",
      description:
        "Analyze data, train machine learning models, and ship applied AI solutions.",
      comingSoon: true,
      unlockAfter: null,
      unlockAtLevel: null,
      verificationPoints: 300,
      subtabs: [{ id: "topics", label: "Topics" }],
      levels: [],
    },
    {
      id: "cloud-devops",
      name: "Cloud and DevOps",
      cardNameLines: ["Cloud and", "DevOps"],
      subtitle: null,
      levelPrefix: "Cloud",
      iconKey: "system",
      iconTheme: "green",
      coursesTotal: 0,
      rolesCount: 350,
      salaryKey: "8–12 LPA",
      packageTags: ["8–12 LPA", "12–15 LPA", "15+ LPA"],
      packageRange: "8–12 LPA",
      companies: [
        { name: "AWS", logo: "A", bg: "#FF9900" },
        { name: "Azure", logo: "Az", bg: "#0078D4" },
        { name: "Google Cloud", logo: "G", bg: "#4285F4" },
        { name: "Atlassian", logo: "At", bg: "#0052CC" },
      ],
      footer: "Ship and operate cloud-native systems",
      footerIcon: "⚙",
      description:
        "Deploy, monitor, and scale applications with cloud platforms and DevOps practices.",
      comingSoon: true,
      unlockAfter: null,
      unlockAtLevel: null,
      verificationPoints: 300,
      subtabs: [{ id: "topics", label: "Topics" }],
      levels: [],
    },
  ];

  var zeroProgress = {
    points: 0,
    coursesCompleted: 0,
    onlineStatus: "locked",
    offlineStatus: "locked",
    verified: false,
  };

  engine.student.progress = {
    "programming-oops": {
      points: 300,
      coursesCompleted: 4,
      onlineStatus: "cleared",
      offlineStatus: "qualified",
      verified: true,
    },
    "problem-solving-dsa": {
      points: 300,
      coursesCompleted: 4,
      onlineStatus: "cleared",
      offlineStatus: "qualified",
      /* Demo: Online + Offline cleared, Technical Interview not yet */
      verified: false,
    },
    frontend: {
      points: 135,
      coursesCompleted: 3,
      onlineStatus: "pending",
      offlineStatus: "locked",
      verified: false,
    },
    backend: {
      points: 66,
      coursesCompleted: 1,
      onlineStatus: "pending",
      offlineStatus: "locked",
      verified: false,
    },
    "system-design": {
      points: 0,
      coursesCompleted: 0,
      onlineStatus: "locked",
      offlineStatus: "locked",
      verified: false,
    },
    "apti-verbal": {
      points: 60,
      coursesCompleted: 2,
      onlineStatus: "pending",
      offlineStatus: "locked",
      verified: false,
    },
    "gen-ai": {
      points: 36,
      coursesCompleted: 1,
      onlineStatus: "pending",
      offlineStatus: "locked",
      verified: false,
    },
    "data-science-ml": {
      points: 0,
      coursesCompleted: 0,
      onlineStatus: "locked",
      offlineStatus: "locked",
      verified: false,
    },
    "cloud-devops": {
      points: 0,
      coursesCompleted: 0,
      onlineStatus: "locked",
      offlineStatus: "locked",
      verified: false,
    },
  };

  window.COMPETENCY_ID_ALIASES = {
    "prog-fundamentals": "programming-oops",
    dsa: "problem-solving-dsa",
    "programming-dsa": "problem-solving-dsa",
  };

  window.COMPETENCY_SUBTAB_CHECKLIST = {
    "problem-solving-dsa": {
      "problem-solving": COMPETENCY_CHECKLIST_MAP.dsa,
    },
    frontend: {
      "html-css": pick(COMPETENCY_CHECKLIST_MAP.frontend, ["HTML & Semantic Markup", "CSS Flexbox & Grid"]),
      javascript: pick(COMPETENCY_CHECKLIST_MAP.frontend, ["JavaScript DOM"]),
      react: pick(COMPETENCY_CHECKLIST_MAP.frontend, [
        "React Components",
        "State Management",
        "Production React Apps",
      ]),
    },
    backend: {
      apis: pick(COMPETENCY_CHECKLIST_MAP.backend, ["HTTP & REST APIs", "Node.js Basics"]),
      data: pick(COMPETENCY_CHECKLIST_MAP.backend, ["SQL & Databases", "Authentication"]),
      scale: pick(COMPETENCY_CHECKLIST_MAP.backend, ["Caching & Queues", "Deploy to Cloud"]),
    },
    "system-design": {
      basics: pick(COMPETENCY_CHECKLIST_MAP["system-design"], ["Scalability Basics", "Load Balancing"]),
      scale: pick(COMPETENCY_CHECKLIST_MAP["system-design"], ["Databases at Scale", "Caching Strategies"]),
      interview: pick(COMPETENCY_CHECKLIST_MAP["system-design"], ["Microservices", "Interview Case Walkthroughs"]),
    },
    "gen-ai": {
      llm: pick(COMPETENCY_CHECKLIST_MAP["gen-ai"], ["LLM Basics", "Prompt Engineering 101"]),
      rag: pick(COMPETENCY_CHECKLIST_MAP["gen-ai"], ["RAG Pipelines", "Embeddings & Vector DB"]),
      agents: pick(COMPETENCY_CHECKLIST_MAP["gen-ai"], ["AI Agents", "Ship an AI Product"]),
    },
    "programming-oops": {
      programming: COMPETENCY_CHECKLIST_MAP["prog-fundamentals"],
    },
    "apti-verbal": {
      aptitude: {
        "Quantitative Aptitude": [
          { topic: "Percentages & Ratios", isHeader: true, subtopic: "Quant", level: "Easy" },
          {
            topic: "Time & Work",
            subtopic: "Quant",
            level: "Easy",
            duration: "30 min",
            portalPath: "/course?c_id=APTI_QUANT",
          },
          {
            topic: "Profit & Loss",
            subtopic: "Quant",
            level: "Easy",
            duration: "30 min",
            portalPath: "/question-bank?topic=aptitude-quant",
          },
        ],
        "Logical Reasoning": [
          { topic: "Puzzles", isHeader: true, subtopic: "Logic", level: "Medium" },
          {
            topic: "Seating Arrangement",
            subtopic: "Logic",
            level: "Medium",
            duration: "35 min",
            portalPath: "/course?c_id=APTI_LOGIC",
          },
        ],
      },
      verbal: {
        "Reading Comprehension": [
          { topic: "RC Passages", isHeader: true, subtopic: "Verbal", level: "Easy" },
          {
            topic: "Inference Questions",
            subtopic: "Verbal",
            level: "Medium",
            duration: "40 min",
            portalPath: "/course?c_id=VERBAL_RC",
          },
        ],
        "Grammar & Vocabulary": [
          { topic: "Error Spotting", isHeader: true, subtopic: "Grammar", level: "Easy" },
          {
            topic: "Sentence Correction",
            subtopic: "Grammar",
            level: "Medium",
            duration: "35 min",
            portalPath: "/course?c_id=VERBAL_GRAMMAR",
          },
        ],
      },
    },
  };

  COMPETENCY_CHECKLIST_MAP["problem-solving-dsa"] =
    COMPETENCY_SUBTAB_CHECKLIST["problem-solving-dsa"]["problem-solving"];
  COMPETENCY_CHECKLIST_MAP["programming-oops"] =
    COMPETENCY_SUBTAB_CHECKLIST["programming-oops"].programming;
  COMPETENCY_CHECKLIST_MAP["apti-verbal"] = Object.assign(
    {},
    COMPETENCY_SUBTAB_CHECKLIST["apti-verbal"].aptitude,
    COMPETENCY_SUBTAB_CHECKLIST["apti-verbal"].verbal
  );

  if (window.COMPETENCY_LEVEL_CHECKLIST) {
    Object.keys(COMPETENCY_LEVEL_CHECKLIST).forEach(function (compId) {
      COMPETENCY_SUBTAB_CHECKLIST[compId] = {
        topics: COMPETENCY_LEVEL_CHECKLIST[compId],
      };
      COMPETENCY_CHECKLIST_MAP[compId] = COMPETENCY_LEVEL_CHECKLIST[compId];
    });
  }
})();
