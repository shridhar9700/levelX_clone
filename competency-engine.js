/* Competency Engine — primary progression model for PACE 2027 */
window.COMPETENCY_PORTAL = "https://learning.ccbp.in";

window.COMPETENCY_ENGINE = {
  /** Verified competency unlocks base eligible package */
  verifiedPackage: "3.6 LPA",
  portalBase: window.COMPETENCY_PORTAL,

  eligiblePackages: [
    { id: "t1", lpa: "3.6 LPA", label: "Starter" },
    { id: "t2", lpa: "3–8 LPA", label: "Foundation" },
    { id: "t3", lpa: "8–12 LPA", label: "Professional" },
    { id: "t4", lpa: "12+ LPA", label: "Legend" },
  ],

  competencies: [
    {
      id: "prog-fundamentals",
      name: "Software Engineering Fundamentals",
      levelPrefix: "Programming",
      icon: "</>",
      iconTheme: "blue",
      coursesTotal: 6,
      rolesCount: 480,
      packageRange: "3.6 LPA",
      companies: [
        { name: "TCS", logo: "T", bg: "#0066B3" },
        { name: "Infosys", logo: "I", bg: "#007CC3" },
        { name: "Wipro", logo: "W", bg: "#0066B3" },
        { name: "Cognizant", logo: "Cg", bg: "#1A4F8B" },
      ],
      salaryBands: [],
      footer: "Essential for every role",
      footerIcon: "✓",
      trackHref: "/track/dev",
      verificationPoints: 300,
      unlockAfter: null,
      levels: [
        {
          n: 1,
          name: "Programming Essentials",
          shortName: "Essentials",
          points: 100,
          courses: [
            { title: "Introduction to Programming", portalPath: "/course?c_id=INTRO_TO_PROGRAMMING" },
            { title: "Variables & Data Types", portalPath: "/course?c_id=VARIABLES_DATATYPES" },
          ],
          resources: [
            { title: "Python basics cheat sheet", portalPath: "/resources?r_id=PY_BASICS_CHEATSHEET" },
            { title: "Code playground", portalPath: "/playground" },
          ],
        },
        {
          n: 2,
          name: "Programming Fundamentals",
          shortName: "Fundamentals",
          points: 200,
          courses: [
            { title: "Control Flow & Loops", portalPath: "/course?c_id=CONTROL_FLOW" },
            { title: "Functions & Scope", portalPath: "/course?c_id=FUNCTIONS_SCOPE" },
          ],
          resources: [
            { title: "Debugging guide", portalPath: "/resources?r_id=DEBUG_GUIDE" },
            { title: "Practice problem set", portalPath: "/question-bank?topic=programming" },
          ],
        },
        {
          n: 3,
          name: "Programming Advanced",
          shortName: "Advanced",
          points: 300,
          courses: [
            { title: "OOP & Classes", portalPath: "/course?c_id=OOP_CLASSES" },
            { title: "Error Handling & Files", portalPath: "/course?c_id=ERROR_FILES" },
          ],
          resources: [
            { title: "Interview prep kit", portalPath: "/resources?r_id=PROG_INTERVIEW_KIT" },
            { title: "Mock assessment", portalPath: "/assessment?a_id=PROG_FUNDAMENTALS" },
          ],
        },
      ],
    },
    {
      id: "dsa",
      name: "Programming with Problem Solving (DSA)",
      levelPrefix: "DSA",
      icon: "◎",
      iconTheme: "indigo",
      coursesTotal: 9,
      rolesCount: 620,
      packageRange: "8–12 LPA",
      companies: [
        { name: "Amazon", logo: "A", bg: "#FF9900" },
        { name: "Flipkart", logo: "F", bg: "#2874F0" },
        { name: "Goldman Sachs", logo: "GS", bg: "#003087" },
        { name: "PhonePe", logo: "P", bg: "#5F259F" },
      ],
      salaryBands: ["8–12L", "12L+"],
      focus: true,
      footer: "Core for product & tech roles",
      footerIcon: "◎",
      trackHref: "/track/dsa",
      verificationPoints: 300,
      unlockAfter: "prog-fundamentals",
      levels: [
        {
          n: 1,
          name: "DSA Essentials",
          shortName: "Essentials",
          points: 100,
          courses: [
            { title: "Arrays & Strings", portalPath: "/course?c_id=DSA_ARRAYS" },
            { title: "Time & Space Complexity", portalPath: "/course?c_id=DSA_COMPLEXITY" },
          ],
          resources: [
            { title: "Big-O reference", portalPath: "/resources?r_id=BIG_O_REF" },
            { title: "Daily challenge", portalPath: "/cp-ladder" },
          ],
        },
        {
          n: 2,
          name: "DSA Fundamentals",
          shortName: "Fundamentals",
          points: 200,
          courses: [
            { title: "Trees & Graphs", portalPath: "/course?c_id=DSA_TREES_GRAPHS" },
            { title: "Sorting & Searching", portalPath: "/course?c_id=DSA_SORT_SEARCH" },
          ],
          resources: [
            { title: "Pattern library", portalPath: "/resources?r_id=DSA_PATTERNS" },
            { title: "Question bank", portalPath: "/question-bank?topic=dsa" },
          ],
        },
        {
          n: 3,
          name: "DSA Advanced",
          shortName: "Advanced",
          points: 300,
          courses: [
            { title: "Dynamic Programming", portalPath: "/course?c_id=DSA_DP" },
            { title: "Interview problem sets", portalPath: "/course?c_id=DSA_INTERVIEW" },
          ],
          resources: [
            { title: "Company-wise sets", portalPath: "/resources?r_id=DSA_COMPANY_SETS" },
            { title: "Online assessment", portalPath: "/assessment?a_id=DSA_ONLINE" },
          ],
        },
      ],
    },
    {
      id: "frontend",
      name: "Frontend Development",
      levelPrefix: "Frontend",
      icon: "▣",
      iconTheme: "purple",
      coursesTotal: 8,
      rolesCount: 390,
      packageRange: "3–8 LPA",
      companies: [
        { name: "Razorpay", logo: "R", bg: "#0C2451" },
        { name: "Freshworks", logo: "Fw", bg: "#1DB954" },
        { name: "Zoho", logo: "Z", bg: "#E42527" },
        { name: "Swiggy", logo: "S", bg: "#FC8019" },
      ],
      salaryBands: ["3–8L", "8–12L", "12L+"],
      footer: "Ship production-grade UIs",
      footerIcon: "▣",
      trackHref: "/track/dev",
      verificationPoints: 300,
      unlockAfter: "prog-fundamentals",
      levels: [
        {
          n: 1,
          name: "Frontend Essentials",
          shortName: "Essentials",
          points: 100,
          courses: [
            { title: "HTML & Semantic Markup", portalPath: "/course?c_id=FE_HTML" },
            { title: "CSS Flexbox & Grid", portalPath: "/course?c_id=FE_CSS" },
          ],
          resources: [
            { title: "Layout cheat sheet", portalPath: "/resources?r_id=CSS_CHEATSHEET" },
            { title: "Design references", portalPath: "/resources?r_id=FE_DESIGN_REF" },
          ],
        },
        {
          n: 2,
          name: "Frontend Fundamentals",
          shortName: "Fundamentals",
          points: 200,
          courses: [
            { title: "JavaScript DOM", portalPath: "/course?c_id=FE_JS_DOM" },
            { title: "React Components", portalPath: "/course?c_id=FE_REACT_BASICS" },
          ],
          resources: [
            { title: "Component patterns", portalPath: "/resources?r_id=REACT_PATTERNS" },
            { title: "Code snippets", portalPath: "/code-snippets?topic=react" },
          ],
        },
        {
          n: 3,
          name: "Frontend Advanced",
          shortName: "Advanced",
          points: 300,
          courses: [
            { title: "State Management", portalPath: "/course?c_id=FE_STATE" },
            { title: "Production React Apps", portalPath: "/course?c_id=FE_PRODUCTION" },
          ],
          resources: [
            { title: "Performance checklist", portalPath: "/resources?r_id=FE_PERF" },
            { title: "Portfolio project brief", portalPath: "/resources?r_id=FE_PORTFOLIO" },
          ],
        },
      ],
    },
    {
      id: "backend",
      name: "Backend Development",
      levelPrefix: "Backend",
      icon: "⚙",
      iconTheme: "green",
      coursesTotal: 7,
      rolesCount: 410,
      packageRange: "3–8 LPA",
      companies: [
        { name: "Razorpay", logo: "R", bg: "#0C2451" },
        { name: "Atlassian", logo: "At", bg: "#0052CC" },
        { name: "Uber", logo: "U", bg: "#000000" },
        { name: "Zoho", logo: "Z", bg: "#E42527" },
      ],
      salaryBands: ["3–8L", "8–12L", "12L+"],
      footer: "Build scalable backend systems",
      footerIcon: "⚙",
      trackHref: "/track/dev",
      verificationPoints: 300,
      unlockAfter: "prog-fundamentals",
      levels: [
        {
          n: 1,
          name: "Backend Essentials",
          shortName: "Essentials",
          points: 100,
          courses: [
            { title: "HTTP & REST APIs", portalPath: "/course?c_id=BE_REST" },
            { title: "Node.js Basics", portalPath: "/course?c_id=BE_NODE_BASICS" },
          ],
          resources: [
            { title: "API design guide", portalPath: "/resources?r_id=API_DESIGN" },
            { title: "Postman collection", portalPath: "/resources?r_id=POSTMAN_KIT" },
          ],
        },
        {
          n: 2,
          name: "Backend Fundamentals",
          shortName: "Fundamentals",
          points: 200,
          courses: [
            { title: "SQL & Databases", portalPath: "/course?c_id=BE_SQL" },
            { title: "Authentication", portalPath: "/course?c_id=BE_AUTH" },
          ],
          resources: [
            { title: "Schema templates", portalPath: "/resources?r_id=DB_SCHEMAS" },
            { title: "Security checklist", portalPath: "/resources?r_id=BE_SECURITY" },
          ],
        },
        {
          n: 3,
          name: "Backend Advanced",
          shortName: "Advanced",
          points: 300,
          courses: [
            { title: "Caching & Queues", portalPath: "/course?c_id=BE_SCALE" },
            { title: "Deploy to Cloud", portalPath: "/course?c_id=BE_DEPLOY" },
          ],
          resources: [
            { title: "System design primer", portalPath: "/resources?r_id=BE_SYSDESIGN" },
            { title: "Capstone project", portalPath: "/resources?r_id=BE_CAPSTONE" },
          ],
        },
      ],
    },
    {
      id: "gen-ai",
      name: "Generative AI Engineering",
      levelPrefix: "Generative AI",
      icon: "🤖",
      iconTheme: "pink",
      coursesTotal: 6,
      rolesCount: 280,
      packageRange: "8–12 LPA",
      companies: [
        { name: "Google", logo: "G", bg: "#4285F4" },
        { name: "Microsoft", logo: "M", bg: "#0078D4" },
        { name: "Amazon", logo: "A", bg: "#FF9900" },
        { name: "Flipkart", logo: "F", bg: "#2874F0" },
      ],
      salaryBands: [],
      trending: true,
      footer: "Adds an edge to any role",
      footerIcon: "⚡",
      trackHref: "/track/ai",
      verificationPoints: 300,
      unlockAfter: "prog-fundamentals",
      levels: [
        {
          n: 1,
          name: "Generative AI Essentials",
          shortName: "Essentials",
          points: 100,
          courses: [
            { title: "LLM Basics", portalPath: "/course?c_id=AI_LLM_BASICS" },
            { title: "Prompt Engineering 101", portalPath: "/course?c_id=AI_PROMPTS" },
          ],
          resources: [
            { title: "Prompt templates", portalPath: "/resources?r_id=AI_PROMPT_TEMPLATES" },
            { title: "Model comparison", portalPath: "/resources?r_id=AI_MODELS" },
          ],
        },
        {
          n: 2,
          name: "Generative AI Fundamentals",
          shortName: "Fundamentals",
          points: 200,
          courses: [
            { title: "RAG Pipelines", portalPath: "/course?c_id=AI_RAG" },
            { title: "Embeddings & Vector DB", portalPath: "/course?c_id=AI_EMBEDDINGS" },
          ],
          resources: [
            { title: "RAG architecture", portalPath: "/resources?r_id=AI_RAG_ARCH" },
            { title: "n8n workflow kit", portalPath: "/resources?r_id=AI_N8N_KIT" },
          ],
        },
        {
          n: 3,
          name: "Generative AI Advanced",
          shortName: "Advanced",
          points: 300,
          courses: [
            { title: "AI Agents", portalPath: "/course?c_id=AI_AGENTS" },
            { title: "Ship an AI Product", portalPath: "/course?c_id=AI_PRODUCT" },
          ],
          resources: [
            { title: "Agent patterns", portalPath: "/resources?r_id=AI_AGENT_PATTERNS" },
            { title: "Project rubric", portalPath: "/resources?r_id=AI_PROJECT_RUBRIC" },
          ],
        },
      ],
    },
    {
      id: "system-design",
      name: "System Design",
      levelPrefix: "System Design",
      icon: "◈",
      iconTheme: "amber",
      coursesTotal: 5,
      rolesCount: 190,
      packageRange: "12+ LPA",
      companies: [
        { name: "Uber", logo: "U", bg: "#000000" },
        { name: "Atlassian", logo: "At", bg: "#0052CC" },
        { name: "Goldman Sachs", logo: "GS", bg: "#003087" },
        { name: "Amazon", logo: "A", bg: "#FF9900" },
      ],
      salaryBands: ["8–12L", "12L+"],
      footer: "Senior engineering & architect roles",
      footerIcon: "◈",
      trackHref: "/track/dev",
      verificationPoints: 300,
      unlockAfter: null,
      unlockAtLevel: { competency: "dsa", level: 2 },
      levels: [
        {
          n: 1,
          name: "System Design Essentials",
          shortName: "Essentials",
          points: 100,
          courses: [
            { title: "Scalability Basics", portalPath: "/course?c_id=SD_BASICS" },
            { title: "Load Balancing", portalPath: "/course?c_id=SD_LOAD_BALANCE" },
          ],
          resources: [
            { title: "Architecture diagrams", portalPath: "/resources?r_id=SD_DIAGRAMS" },
            { title: "Glossary", portalPath: "/resources?r_id=SD_GLOSSARY" },
          ],
        },
        {
          n: 2,
          name: "System Design Fundamentals",
          shortName: "Fundamentals",
          points: 200,
          courses: [
            { title: "Databases at Scale", portalPath: "/course?c_id=SD_DB_SCALE" },
            { title: "Caching Strategies", portalPath: "/course?c_id=SD_CACHING" },
          ],
          resources: [
            { title: "Case study library", portalPath: "/resources?r_id=SD_CASES" },
            { title: "Trade-off matrix", portalPath: "/resources?r_id=SD_TRADEOFFS" },
          ],
        },
        {
          n: 3,
          name: "System Design Advanced",
          shortName: "Advanced",
          points: 300,
          courses: [
            { title: "Microservices", portalPath: "/course?c_id=SD_MICROSERVICES" },
            { title: "Interview Case Walkthroughs", portalPath: "/course?c_id=SD_INTERVIEW" },
          ],
          resources: [
            { title: "Mock interview slots", portalPath: "/live-classes?topic=system-design" },
            { title: "Offline assessment", portalPath: "/assessment?a_id=SD_OFFLINE" },
          ],
        },
      ],
    },
  ],

  student: {
    progress: {
      "prog-fundamentals": {
        points: 0,
        coursesCompleted: 0,
        onlineStatus: "locked",
        offlineStatus: "locked",
        verified: false,
      },
      dsa: {
        points: 0,
        coursesCompleted: 0,
        onlineStatus: "locked",
        offlineStatus: "locked",
        verified: false,
      },
      frontend: {
        points: 0,
        coursesCompleted: 0,
        onlineStatus: "locked",
        offlineStatus: "locked",
        verified: false,
      },
      backend: {
        points: 0,
        coursesCompleted: 0,
        onlineStatus: "locked",
        offlineStatus: "locked",
        verified: false,
      },
      "gen-ai": {
        points: 0,
        coursesCompleted: 0,
        onlineStatus: "locked",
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
    },
  },
};

window.getCompetencyDef = function (id) {
  if (window.COMPETENCY_ID_ALIASES && COMPETENCY_ID_ALIASES[id]) {
    id = COMPETENCY_ID_ALIASES[id];
  }
  return COMPETENCY_ENGINE.competencies.find(function (c) {
    return c.id === id;
  });
};

window.getPortalUrl = function (portalPath) {
  var base = COMPETENCY_ENGINE.portalBase || COMPETENCY_PORTAL;
  if (!portalPath) return base;
  if (portalPath.indexOf("http") === 0) return portalPath;
  return base.replace(/\/$/, "") + (portalPath.indexOf("/") === 0 ? portalPath : "/" + portalPath);
};

window.COMP_CHECKLIST_STORE = "pace_comp_checklist_v1";

window.COMPETENCY_CHECKLIST_MAP = {
  "prog-fundamentals": {
    "Introduction to Programming": [
      { topic: "Input Output", isHeader: true, subtopic: "Basics", level: "Easy" },
      { topic: "Input Output — Practice Set", subtopic: "Basics", level: "Easy", duration: "30 min", portalPath: "/question-bank?topic=io" },
      { topic: "Language Syntax", isHeader: true, subtopic: "Basics", level: "Easy" },
      { topic: "Hello World & First Program", subtopic: "Basics", level: "Easy", duration: "25 min", portalPath: "/course?c_id=INTRO_TO_PROGRAMMING" },
    ],
    "Variables & Data Types": [
      { topic: "Variables", isHeader: true, subtopic: "Basics", level: "Easy" },
      { topic: "Variable Declaration & Types", subtopic: "Basics", level: "Easy", duration: "40 min", portalPath: "/course?c_id=VARIABLES_DATATYPES" },
      { topic: "Type Conversion", subtopic: "Basics", level: "Easy", duration: "35 min", portalPath: "/question-bank?topic=type-conversion" },
    ],
    "Control Flow & Loops": [
      { topic: "Conditionals", isHeader: true, subtopic: "Control flow", level: "Medium" },
      { topic: "If-Else & Switch Case", subtopic: "Control flow", level: "Medium", duration: "45 min", portalPath: "/course?c_id=CONTROL_FLOW" },
      { topic: "Loops", isHeader: true, subtopic: "Control flow", level: "Medium" },
      { topic: "For & While Loops", subtopic: "Control flow", level: "Medium", duration: "50 min", portalPath: "/question-bank?topic=loops" },
    ],
    "Functions & Scope": [
      { topic: "Functions", isHeader: true, subtopic: "Functions", level: "Medium" },
      { topic: "Function Declaration & Calls", subtopic: "Functions", level: "Medium", duration: "45 min", portalPath: "/course?c_id=FUNCTIONS_SCOPE" },
      { topic: "Scope & Parameters", subtopic: "Functions", level: "Medium", duration: "40 min", portalPath: "/question-bank?topic=scope" },
    ],
    "OOP & Classes": [
      { topic: "Object Oriented Programming", isHeader: true, subtopic: "OOP", level: "Hard" },
      { topic: "Classes & Objects", subtopic: "OOP", level: "Hard", duration: "1 hr", portalPath: "/course?c_id=OOP_CLASSES" },
      { topic: "Inheritance Basics", subtopic: "OOP", level: "Hard", duration: "50 min", portalPath: "/question-bank?topic=inheritance" },
    ],
    "Error Handling & Files": [
      { topic: "Error Handling", isHeader: true, subtopic: "Advanced", level: "Hard" },
      { topic: "Try-Catch & Exceptions", subtopic: "Advanced", level: "Hard", duration: "40 min", portalPath: "/course?c_id=ERROR_FILES" },
      { topic: "File I/O", subtopic: "Advanced", level: "Hard", duration: "45 min", portalPath: "/question-bank?topic=file-io" },
    ],
  },
  dsa: {
    "Arrays & Strings": [
      { topic: "Arrays", isHeader: true, subtopic: "Arrays", level: "Easy" },
      { topic: "Two Sum", subtopic: "Arrays", level: "Easy", duration: "30 min", portalPath: "/question-bank?p=two-sum" },
      { topic: "Best Time to Buy and Sell Stock", subtopic: "Arrays", level: "Easy", duration: "35 min", portalPath: "/question-bank?p=best-time-stock" },
      { topic: "Strings", isHeader: true, subtopic: "Strings", level: "Easy" },
      { topic: "Reverse a String", subtopic: "Strings", level: "Easy", duration: "25 min", portalPath: "/course?c_id=DSA_ARRAYS" },
    ],
    "Time & Space Complexity": [
      { topic: "Big-O Notation", isHeader: true, subtopic: "Complexity", level: "Easy" },
      { topic: "Time Complexity Analysis", subtopic: "Complexity", level: "Easy", duration: "40 min", portalPath: "/course?c_id=DSA_COMPLEXITY" },
      { topic: "Space Complexity Analysis", subtopic: "Complexity", level: "Easy", duration: "35 min", portalPath: "/resources?r_id=BIG_O_REF" },
    ],
    "Trees & Graphs": [
      { topic: "Trees", isHeader: true, subtopic: "Trees", level: "Medium" },
      { topic: "Binary Tree Traversals", subtopic: "Trees", level: "Medium", duration: "45 min", portalPath: "/course?c_id=DSA_TREES_GRAPHS" },
      { topic: "Graphs", isHeader: true, subtopic: "Graphs", level: "Medium" },
      { topic: "BFS & DFS on Graphs", subtopic: "Graphs", level: "Medium", duration: "50 min", portalPath: "/question-bank?topic=graphs" },
    ],
    "Sorting & Searching": [
      { topic: "Merge Sort", isHeader: true, subtopic: "Sorting", level: "Medium" },
      { topic: "Merge Sort of Array", subtopic: "Sorting", level: "Medium", duration: "45 min", portalPath: "/question-bank?p=merge-sort-array" },
      { topic: "Merge Sort of Linked List", subtopic: "Sorting", level: "Medium", duration: "45 min", portalPath: "/question-bank?p=merge-sort-ll" },
      { topic: "Quick Sort", isHeader: true, subtopic: "Sorting", level: "Medium" },
      { topic: "Quick Sort — Partition", subtopic: "Sorting", level: "Medium", duration: "40 min", portalPath: "/course?c_id=DSA_SORT_SEARCH" },
      { topic: "Binary Search", isHeader: true, subtopic: "Searching", level: "Medium" },
      { topic: "Binary Search on Array", subtopic: "Searching", level: "Medium", duration: "35 min", portalPath: "/question-bank?p=binary-search" },
    ],
    "Dynamic Programming": [
      { topic: "DP Foundations", isHeader: true, subtopic: "DP", level: "Hard" },
      { topic: "Fibonacci & Memoization", subtopic: "DP", level: "Hard", duration: "45 min", portalPath: "/course?c_id=DSA_DP" },
      { topic: "0/1 Knapsack", subtopic: "DP", level: "Hard", duration: "50 min", portalPath: "/question-bank?p=knapsack" },
    ],
    "Interview problem sets": [
      { topic: "Company Patterns", isHeader: true, subtopic: "Interview", level: "Hard" },
      { topic: "Amazon OA Set", subtopic: "Interview", level: "Hard", duration: "2 hrs", portalPath: "/course?c_id=DSA_INTERVIEW" },
      { topic: "Flipkart DSA Set", subtopic: "Interview", level: "Hard", duration: "2 hrs", portalPath: "/resources?r_id=DSA_COMPANY_SETS" },
    ],
  },
  frontend: {
    "HTML & Semantic Markup": [
      { topic: "HTML Structure", isHeader: true, subtopic: "HTML", level: "Easy" },
      { topic: "Semantic Tags & Layout", subtopic: "HTML", level: "Easy", duration: "40 min", portalPath: "/course?c_id=FE_HTML" },
      { topic: "Forms & Accessibility", subtopic: "HTML", level: "Easy", duration: "35 min", portalPath: "/question-bank?topic=html-forms" },
    ],
    "CSS Flexbox & Grid": [
      { topic: "Flexbox", isHeader: true, subtopic: "CSS", level: "Easy" },
      { topic: "Flex Layout Patterns", subtopic: "CSS", level: "Easy", duration: "45 min", portalPath: "/course?c_id=FE_CSS" },
      { topic: "CSS Grid", isHeader: true, subtopic: "CSS", level: "Easy" },
      { topic: "Grid Dashboard Layout", subtopic: "CSS", level: "Easy", duration: "50 min", portalPath: "/resources?r_id=CSS_CHEATSHEET" },
    ],
    "JavaScript DOM": [
      { topic: "DOM Manipulation", isHeader: true, subtopic: "JavaScript", level: "Medium" },
      { topic: "Select & Modify Elements", subtopic: "JavaScript", level: "Medium", duration: "45 min", portalPath: "/course?c_id=FE_JS_DOM" },
      { topic: "Event Handling", subtopic: "JavaScript", level: "Medium", duration: "40 min", portalPath: "/question-bank?topic=dom-events" },
    ],
    "React Components": [
      { topic: "React Basics", isHeader: true, subtopic: "React", level: "Medium" },
      { topic: "Components & Props", subtopic: "React", level: "Medium", duration: "1 hr", portalPath: "/course?c_id=FE_REACT_BASICS" },
      { topic: "Lists & Keys", subtopic: "React", level: "Medium", duration: "35 min", portalPath: "/resources?r_id=REACT_PATTERNS" },
    ],
    "State Management": [
      { topic: "React State", isHeader: true, subtopic: "State", level: "Hard" },
      { topic: "useState & useEffect", subtopic: "State", level: "Hard", duration: "50 min", portalPath: "/course?c_id=FE_STATE" },
      { topic: "Context API", subtopic: "State", level: "Hard", duration: "45 min", portalPath: "/question-bank?topic=react-context" },
    ],
    "Production React Apps": [
      { topic: "Production Build", isHeader: true, subtopic: "Production", level: "Hard" },
      { topic: "Routing & Code Split", subtopic: "Production", level: "Hard", duration: "1 hr", portalPath: "/course?c_id=FE_PRODUCTION" },
      { topic: "Deploy to Vercel", subtopic: "Production", level: "Hard", duration: "40 min", portalPath: "/resources?r_id=FE_PORTFOLIO" },
    ],
  },
  backend: {
    "HTTP & REST APIs": [
      { topic: "HTTP Basics", isHeader: true, subtopic: "APIs", level: "Easy" },
      { topic: "REST Endpoints Design", subtopic: "APIs", level: "Easy", duration: "45 min", portalPath: "/course?c_id=BE_REST" },
      { topic: "Status Codes & Methods", subtopic: "APIs", level: "Easy", duration: "30 min", portalPath: "/resources?r_id=API_DESIGN" },
    ],
    "Node.js Basics": [
      { topic: "Node.js Runtime", isHeader: true, subtopic: "Node", level: "Easy" },
      { topic: "Modules & npm", subtopic: "Node", level: "Easy", duration: "40 min", portalPath: "/course?c_id=BE_NODE_BASICS" },
      { topic: "Express Hello API", subtopic: "Node", level: "Easy", duration: "35 min", portalPath: "/question-bank?topic=express" },
    ],
    "SQL & Databases": [
      { topic: "SQL Queries", isHeader: true, subtopic: "Database", level: "Medium" },
      { topic: "SELECT, JOIN & GROUP BY", subtopic: "Database", level: "Medium", duration: "50 min", portalPath: "/course?c_id=BE_SQL" },
      { topic: "Schema Design", subtopic: "Database", level: "Medium", duration: "45 min", portalPath: "/resources?r_id=DB_SCHEMAS" },
    ],
    Authentication: [
      { topic: "Auth Patterns", isHeader: true, subtopic: "Security", level: "Medium" },
      { topic: "JWT & Sessions", subtopic: "Security", level: "Medium", duration: "45 min", portalPath: "/course?c_id=BE_AUTH" },
      { topic: "OAuth Basics", subtopic: "Security", level: "Medium", duration: "40 min", portalPath: "/resources?r_id=BE_SECURITY" },
    ],
    "Caching & Queues": [
      { topic: "Caching", isHeader: true, subtopic: "Scale", level: "Hard" },
      { topic: "Redis Cache Layer", subtopic: "Scale", level: "Hard", duration: "50 min", portalPath: "/course?c_id=BE_SCALE" },
      { topic: "Message Queues", isHeader: true, subtopic: "Scale", level: "Hard" },
      { topic: "Queue Workers", subtopic: "Scale", level: "Hard", duration: "45 min", portalPath: "/question-bank?topic=queues" },
    ],
    "Deploy to Cloud": [
      { topic: "Cloud Deploy", isHeader: true, subtopic: "DevOps", level: "Hard" },
      { topic: "Dockerize API", subtopic: "DevOps", level: "Hard", duration: "1 hr", portalPath: "/course?c_id=BE_DEPLOY" },
      { topic: "CI/CD Pipeline", subtopic: "DevOps", level: "Hard", duration: "50 min", portalPath: "/resources?r_id=BE_CAPSTONE" },
    ],
  },
  "gen-ai": {
    "LLM Basics": [
      { topic: "Large Language Models", isHeader: true, subtopic: "LLM", level: "Easy" },
      { topic: "How LLMs Work", subtopic: "LLM", level: "Easy", duration: "40 min", portalPath: "/course?c_id=AI_LLM_BASICS" },
      { topic: "Tokenization & Context", subtopic: "LLM", level: "Easy", duration: "35 min", portalPath: "/resources?r_id=AI_MODELS" },
    ],
    "Prompt Engineering 101": [
      { topic: "Prompt Design", isHeader: true, subtopic: "Prompts", level: "Easy" },
      { topic: "Zero-shot & Few-shot", subtopic: "Prompts", level: "Easy", duration: "45 min", portalPath: "/course?c_id=AI_PROMPTS" },
      { topic: "Chain-of-Thought", subtopic: "Prompts", level: "Easy", duration: "40 min", portalPath: "/resources?r_id=AI_PROMPT_TEMPLATES" },
    ],
    "RAG Pipelines": [
      { topic: "Retrieval Augmented Generation", isHeader: true, subtopic: "RAG", level: "Medium" },
      { topic: "Build a RAG Pipeline", subtopic: "RAG", level: "Medium", duration: "1 hr", portalPath: "/course?c_id=AI_RAG" },
      { topic: "Chunking Strategies", subtopic: "RAG", level: "Medium", duration: "45 min", portalPath: "/resources?r_id=AI_RAG_ARCH" },
    ],
    "Embeddings & Vector DB": [
      { topic: "Embeddings", isHeader: true, subtopic: "Vectors", level: "Medium" },
      { topic: "Vector Similarity Search", subtopic: "Vectors", level: "Medium", duration: "50 min", portalPath: "/course?c_id=AI_EMBEDDINGS" },
      { topic: "Pinecone / FAISS Setup", subtopic: "Vectors", level: "Medium", duration: "40 min", portalPath: "/resources?r_id=AI_N8N_KIT" },
    ],
    "AI Agents": [
      { topic: "Agentic AI", isHeader: true, subtopic: "Agents", level: "Hard" },
      { topic: "Tool-Calling Agents", subtopic: "Agents", level: "Hard", duration: "1 hr", portalPath: "/course?c_id=AI_AGENTS" },
      { topic: "Multi-Agent Workflows", subtopic: "Agents", level: "Hard", duration: "50 min", portalPath: "/resources?r_id=AI_AGENT_PATTERNS" },
    ],
    "Ship an AI Product": [
      { topic: "AI Product", isHeader: true, subtopic: "Product", level: "Hard" },
      { topic: "End-to-End AI App", subtopic: "Product", level: "Hard", duration: "2 hrs", portalPath: "/course?c_id=AI_PRODUCT" },
      { topic: "Evaluation & Guardrails", subtopic: "Product", level: "Hard", duration: "45 min", portalPath: "/resources?r_id=AI_PROJECT_RUBRIC" },
    ],
  },
  "system-design": {
    "Scalability Basics": [
      { topic: "Scalability", isHeader: true, subtopic: "Basics", level: "Easy" },
      { topic: "Vertical vs Horizontal Scale", subtopic: "Basics", level: "Easy", duration: "35 min", portalPath: "/course?c_id=SD_BASICS" },
      { topic: "CAP Theorem", subtopic: "Basics", level: "Easy", duration: "30 min", portalPath: "/resources?r_id=SD_GLOSSARY" },
    ],
    "Load Balancing": [
      { topic: "Load Balancers", isHeader: true, subtopic: "Traffic", level: "Easy" },
      { topic: "Round Robin & Sticky Sessions", subtopic: "Traffic", level: "Easy", duration: "40 min", portalPath: "/course?c_id=SD_LOAD_BALANCE" },
      { topic: "CDN Basics", subtopic: "Traffic", level: "Easy", duration: "35 min", portalPath: "/resources?r_id=SD_DIAGRAMS" },
    ],
    "Databases at Scale": [
      { topic: "Database Scaling", isHeader: true, subtopic: "Data", level: "Medium" },
      { topic: "Sharding & Replication", subtopic: "Data", level: "Medium", duration: "50 min", portalPath: "/course?c_id=SD_DB_SCALE" },
      { topic: "SQL vs NoSQL Trade-offs", subtopic: "Data", level: "Medium", duration: "45 min", portalPath: "/resources?r_id=SD_TRADEOFFS" },
    ],
    "Caching Strategies": [
      { topic: "Caching", isHeader: true, subtopic: "Cache", level: "Medium" },
      { topic: "Cache-Aside Pattern", subtopic: "Cache", level: "Medium", duration: "40 min", portalPath: "/course?c_id=SD_CACHING" },
      { topic: "Redis in System Design", subtopic: "Cache", level: "Medium", duration: "35 min", portalPath: "/resources?r_id=SD_CASES" },
    ],
    Microservices: [
      { topic: "Microservices", isHeader: true, subtopic: "Architecture", level: "Hard" },
      { topic: "Service Decomposition", subtopic: "Architecture", level: "Hard", duration: "50 min", portalPath: "/course?c_id=SD_MICROSERVICES" },
      { topic: "API Gateway Pattern", subtopic: "Architecture", level: "Hard", duration: "45 min", portalPath: "/question-bank?topic=microservices" },
    ],
    "Interview Case Walkthroughs": [
      { topic: "Design Interviews", isHeader: true, subtopic: "Interview", level: "Hard" },
      { topic: "Design URL Shortener", subtopic: "Interview", level: "Hard", duration: "1 hr", portalPath: "/course?c_id=SD_INTERVIEW" },
      { topic: "Design Chat Application", subtopic: "Interview", level: "Hard", duration: "1 hr", portalPath: "/live-classes?topic=system-design" },
    ],
  },
};

window.slugChecklistId = function (s) {
  return String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
};

window.getCompChecklistState = function () {
  if (typeof readUserScopedProgress === "function") {
    return readUserScopedProgress(COMP_CHECKLIST_STORE);
  }
  try {
    return JSON.parse(localStorage.getItem(COMP_CHECKLIST_STORE) || "{}");
  } catch (e) {
    return {};
  }
};

window.isCompChecklistDone = function (rowId) {
  return !!getCompChecklistState()[rowId];
};

window.saveCompChecklistState = function (state) {
  try {
    if (typeof writeUserScopedProgress === "function") {
      writeUserScopedProgress(COMP_CHECKLIST_STORE, state);
    } else {
      localStorage.setItem(COMP_CHECKLIST_STORE, JSON.stringify(state));
    }
    if (typeof recordAdminUserProgress === "function") recordAdminUserProgress();
    window.dispatchEvent(new CustomEvent("pace-checklist-updated"));
  } catch (e) {}
};

window.getCompetencyLevelLabel = function (lv) {
  return lv.n === 1 ? "Easy" : lv.n === 2 ? "Medium" : "Hard";
};

window.getCourseChecklistRows = function (def, lv, course) {
  var map = (COMPETENCY_CHECKLIST_MAP[def.id] || {})[course.title];
  var levelLabel = getCompetencyLevelLabel(lv);
  var rows = map || [
    { topic: course.title, isHeader: true, subtopic: lv.shortName, level: levelLabel },
    {
      topic: course.title + " — Complete module",
      portalPath: course.portalPath,
      subtopic: lv.shortName,
      level: levelLabel,
      duration: "2 hrs",
    },
  ];
  return rows.map(function (row, i) {
    var id = def.id + "-" + slugChecklistId(lv.shortName) + "-" + slugChecklistId(course.title) + "-" + i;
    return Object.assign(
      {
        id: id,
        subtopic: row.subtopic || lv.shortName,
        level: row.level || levelLabel,
        duration: row.duration || "",
        portalPath: row.portalPath || course.portalPath,
      },
      row
    );
  });
};

window.getResourceChecklistRow = function (def, lv, resource) {
  var levelLabel = getCompetencyLevelLabel(lv);
  return {
    id: def.id + "-res-" + slugChecklistId(lv.shortName) + "-" + slugChecklistId(resource.title),
    topic: resource.title,
    portalPath: resource.portalPath,
    subtopic: lv.shortName,
    level: levelLabel,
    duration: "30 min",
    linkLabel: "Resource",
  };
};

window.getCompetencyChecklistSections = function (def) {
  return def.levels.map(function (lv) {
    var rows = [];
    (lv.courses || []).forEach(function (course) {
      getCourseChecklistRows(def, lv, course).forEach(function (row) {
        rows.push(row);
      });
    });
    (lv.resources || []).forEach(function (resource) {
      rows.push(getResourceChecklistRow(def, lv, resource));
    });
    return { title: lv.name, shortName: lv.shortName, rows: rows };
  });
};

window.countChecklistSectionProgress = function (rows) {
  var total = 0;
  var done = 0;
  rows.forEach(function (row) {
    if (row.isHeader) return;
    total++;
    if (isCompChecklistDone(row.id)) done++;
  });
  return { done: done, total: total };
};

window.splitChecklistSectionGroups = function (rows) {
  var groups = [];
  var current = null;
  rows.forEach(function (row) {
    if (row.isHeader) {
      current = { title: row.topic, items: [] };
      groups.push(current);
      return;
    }
    if (!current) {
      current = { title: "Topics", items: [] };
      groups.push(current);
    }
    current.items.push(row);
  });
  if (!groups.length && rows.length) {
    groups.push({ title: "Topics", items: rows.filter(function (r) { return !r.isHeader; }) });
  }
  return groups;
};

window.computeChecklistStats = function (sections) {
  var stats = {
    total: 0,
    done: 0,
    easy: { total: 0, done: 0 },
    medium: { total: 0, done: 0 },
    hard: { total: 0, done: 0 },
  };
  sections.forEach(function (section) {
    section.rows.forEach(function (row) {
      if (row.isHeader) return;
      stats.total++;
      var isDone = isCompChecklistDone(row.id);
      if (isDone) stats.done++;
      var lv = String(row.difficulty || row.level || "").toLowerCase();
      if (lv === "easy") {
        stats.easy.total++;
        if (isDone) stats.easy.done++;
      } else if (lv === "medium") {
        stats.medium.total++;
        if (isDone) stats.medium.done++;
      } else if (lv === "hard") {
        stats.hard.total++;
        if (isDone) stats.hard.done++;
      }
    });
  });
  return stats;
};

window.getAllLearningTrackChecklistSections = function () {
  var sections = [];
  if (!window.COMPETENCY_ENGINE || !COMPETENCY_ENGINE.competencies) return sections;
  COMPETENCY_ENGINE.competencies.forEach(function (c) {
    var def = getCompetencyDef(c.id);
    if (!def) return;
    getCompetencyChecklistSections(def).forEach(function (section) {
      sections.push(section);
    });
  });
  return sections;
};

window.getLearningTrackChecklistStats = function () {
  return computeChecklistStats(getAllLearningTrackChecklistSections());
};

window.getCompetencyCompletionStats = function () {
  var total = COMPETENCY_ENGINE.competencies.length;
  var verified = getVerifiedCompetencyCount();
  var inProgress = 0;
  COMPETENCY_ENGINE.competencies.forEach(function (c) {
    var status = getCompetencyStatus(c.id);
    if (status !== "verified" && status !== "locked") inProgress++;
  });
  return {
    total: total,
    verified: verified,
    inProgress: inProgress,
    yetToDo: total - verified,
  };
};

window.renderCompChecklistSummaryRing = function (pct) {
  var size = 76;
  var sw = 7;
  var r = (size - sw) / 2;
  var circ = 2 * Math.PI * r;
  var offset = circ - (Math.min(100, Math.max(0, pct)) / 100) * circ;
  return (
    '<div class="comp-cl-summary-ring" data-pct="' +
    pct +
    '">' +
    '<svg width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 ' +
    size +
    " " +
    size +
    '" aria-hidden="true">' +
    '<circle class="comp-cl-ring-bg" cx="' +
    size / 2 +
    '" cy="' +
    size / 2 +
    '" r="' +
    r +
    '" fill="none" stroke-width="' +
    sw +
    '"/>' +
    '<circle class="comp-cl-ring-fill" cx="' +
    size / 2 +
    '" cy="' +
    size / 2 +
    '" r="' +
    r +
    '" fill="none" stroke-width="' +
    sw +
    '" stroke-linecap="round" stroke-dasharray="' +
    circ +
    '" stroke-dashoffset="' +
    offset +
    '" transform="rotate(-90 ' +
    size / 2 +
    " " +
    size / 2 +
    ')"/>' +
    '<text x="' +
    size / 2 +
    '" y="' +
    size / 2 +
    '" text-anchor="middle" dominant-baseline="central" class="comp-cl-ring-text">' +
    pct +
    "%</text></svg></div>"
  );
};

window.renderCompChecklistLevelStat = function (label, key, stats) {
  var block = stats[key] || { done: 0, total: 0 };
  return (
    '<div class="comp-cl-level-stat is-' +
    key +
    '">' +
    '<span class="comp-cl-level-dot" aria-hidden="true"></span>' +
    "<span>" +
    label +
    ' <strong class="comp-cl-level-count" data-cl-level="' +
    key +
    '">' +
    block.done +
    " / " +
    block.total +
    "</strong></span></div>"
  );
};

window.renderCompChecklistSummary = function (sections) {
  var stats = computeChecklistStats(sections);
  var pct = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;
  return (
    '<div class="comp-checklist-summary" data-cl-summary>' +
    '<div class="comp-cl-summary-main">' +
    renderCompChecklistSummaryRing(pct) +
    '<div class="comp-cl-summary-overall">' +
    '<span class="comp-cl-summary-label">Overall Progress</span>' +
    '<span class="comp-cl-summary-count" data-cl-overall-count>' +
    stats.done +
    " / " +
    stats.total +
    "</span></div></div>" +
    '<div class="comp-cl-summary-levels">' +
    renderCompChecklistLevelStat("Easy", "easy", stats) +
    renderCompChecklistLevelStat("Medium", "medium", stats) +
    renderCompChecklistLevelStat("Hard", "hard", stats) +
    "</div></div>"
  );
};

window.renderCompChecklistRow = function (row) {
  if (row.meta && row.meta.num && typeof renderDsaFastTrackRow === "function") {
    return renderDsaFastTrackRow(row);
  }
  var checked = isCompChecklistDone(row.id);
  var linkHtml = row.portalPath
    ? '<a href="' +
      getPortalUrl(row.portalPath) +
      '" target="_blank" rel="noopener noreferrer" class="comp-cl-link">' +
      (row.linkLabel || "Solve") +
      " ↗</a>"
    : '<span class="comp-cl-empty">—</span>';
  return (
    '<tr class="comp-cl-row' +
    (checked ? " is-done" : "") +
    '" data-cl-id="' +
    row.id +
    '">' +
    '<td class="comp-cl-check"><input type="checkbox" class="comp-cl-checkbox" data-cl-id="' +
    row.id +
    '" ' +
    (checked ? "checked" : "") +
    ' aria-label="Mark complete: ' +
    row.topic.replace(/"/g, "&quot;") +
    '" /></td>' +
    '<td class="comp-cl-topic">' +
    row.topic +
    "</td>" +
    '<td class="comp-cl-resource">' +
    linkHtml +
    "</td>" +
    '<td class="comp-cl-subtopic">' +
    (row.subtopic || "—") +
    "</td>" +
    '<td class="comp-cl-level">' +
    (row.level || "—") +
    "</td>" +
    '<td class="comp-cl-duration">' +
    (row.duration || "—") +
    "</td></tr>"
  );
};

window.renderCompChecklistGroup = function (group, sectionIdx, groupIdx) {
  var progress = countChecklistSectionProgress(group.items);
  var pct = progress.total ? Math.round((progress.done / progress.total) * 100) : 0;
  var rowsHtml = group.items.map(renderCompChecklistRow).join("");
  return (
    '<div class="comp-checklist-group" data-cl-group="' +
    sectionIdx +
    "-" +
    groupIdx +
    '">' +
    '<button type="button" class="comp-checklist-group-head" aria-expanded="false" data-cl-group-toggle="' +
    sectionIdx +
    "-" +
    groupIdx +
    '">' +
    '<span class="comp-checklist-chevron comp-checklist-chevron-sub" aria-hidden="true">▶</span>' +
    '<span class="comp-checklist-group-title">' +
    group.title +
    "</span>" +
    '<span class="comp-checklist-group-meta">' +
    '<span class="comp-checklist-group-progress">' +
    progress.done +
    " / " +
    progress.total +
    "</span>" +
    '<span class="comp-checklist-group-bar"><span class="comp-checklist-group-fill" style="width:' +
    pct +
    '%"></span></span>' +
    "</span></button>" +
    '<div class="comp-checklist-table-wrap" hidden>' +
    '<table class="comp-checklist-table">' +
    "<thead><tr>" +
    '<th class="comp-cl-check">Status</th>' +
    "<th>Topic / Problem</th>" +
    "<th>Resource</th>" +
    "<th>Subtopic</th>" +
    "<th>Level</th>" +
    "<th>Duration</th>" +
    "</tr></thead>" +
    "<tbody>" +
    (rowsHtml || '<tr><td colspan="6" class="comp-cl-empty-row">No items yet.</td></tr>') +
    "</tbody></table></div></div>"
  );
};

window.renderCompChecklistSection = function (section, sectionIdx) {
  var progress = countChecklistSectionProgress(section.rows);
  var pct = progress.total ? Math.round((progress.done / progress.total) * 100) : 0;
  var groups = splitChecklistSectionGroups(section.rows);
  var groupsHtml = groups
    .map(function (group, groupIdx) {
      return renderCompChecklistGroup(group, sectionIdx, groupIdx);
    })
    .join("");
  return (
    '<div class="comp-checklist-section" data-cl-section="' +
    sectionIdx +
    '">' +
    '<button type="button" class="comp-checklist-section-head" aria-expanded="true" data-cl-toggle="' +
    sectionIdx +
    '">' +
    '<span class="comp-checklist-chevron comp-checklist-chevron-main" aria-hidden="true">▼</span>' +
    '<span class="comp-checklist-section-title">' +
    section.title +
    "</span>" +
    '<span class="comp-checklist-section-meta">' +
    '<span class="comp-checklist-section-progress">' +
    progress.done +
    " / " +
    progress.total +
    "</span>" +
    '<span class="comp-checklist-section-bar"><span class="comp-checklist-section-fill" style="width:' +
    pct +
    '%"></span></span>' +
    "</span></button>" +
    '<div class="comp-checklist-section-body">' +
    groupsHtml +
    "</div></div>"
  );
};

window.getCompetencySubtabFromUrl = function () {
  try {
    var search = window.location.search;
    if ((!search || search === "?") && window.top && window.top !== window) {
      search = window.top.location.search;
    }
    return new URLSearchParams(search).get("sub");
  } catch (e) {
    return null;
  }
};

window.getDefaultCompetencySubtab = function (def) {
  if (!def || !def.subtabs || !def.subtabs.length) return null;
  return def.subtabs[0].id;
};

window.getCompetencySubtabMap = function (compId, subtabId) {
  if (!window.COMPETENCY_SUBTAB_CHECKLIST) return null;
  var map = COMPETENCY_SUBTAB_CHECKLIST[compId];
  if (!map) return null;
  return map[subtabId] || null;
};

window.buildChecklistSectionsFromTopicMap = function (compId, topicMap) {
  if (!topicMap) return [];
  return Object.keys(topicMap).map(function (title) {
    var rows = (topicMap[title] || []).map(function (row, i) {
      var id =
        compId +
        "-" +
        slugChecklistId(title) +
        "-" +
        slugChecklistId(row.topic || "row") +
        "-" +
        i;
      return Object.assign({ id: id }, row);
    });
    return { title: title, rows: rows };
  });
};

window.renderCompChecklist = function (def, subtabId) {
  var sections;
  var subMap = getCompetencySubtabMap(def.id, subtabId);
  if (subMap) {
    sections = buildChecklistSectionsFromTopicMap(def.id, subMap);
  } else {
    sections = getCompetencyChecklistSections(def);
  }
  return (
    '<div class="comp-checklist-wrap" data-comp-checklist="' +
    def.id +
    '" data-comp-subtab="' +
    (subtabId || "") +
    '">' +
    renderCompChecklistSummary(sections) +
    '<p class="comp-tab-intro">Track topic completion by level — check off each topic as you clear it. Fastrack Sheet items will be linked soon.</p>' +
    '<div class="comp-checklist-accordion">' +
    sections.map(renderCompChecklistSection).join("") +
    "</div></div>"
  );
};

window.countDomChecklistRows = function (root, selector) {
  var total = 0;
  var done = 0;
  root.querySelectorAll(selector).forEach(function (tr) {
    if (tr.classList.contains("is-ft-filter-hidden")) return;
    total++;
    if (tr.classList.contains("is-done")) done++;
  });
  return { done: done, total: total };
};

window.getDomChecklistRowDifficulty = function (tr) {
  if (!tr) return "";
  var attr = tr.getAttribute("data-cl-difficulty");
  if (attr) return String(attr).trim().toLowerCase();
  var diffCell = tr.querySelector(".comp-cl-diff");
  if (diffCell) {
    var diff = String(diffCell.textContent || "").trim().toLowerCase();
    if (diff === "easy" || diff === "medium" || diff === "hard") return diff;
  }
  var lvCell = tr.querySelector(".comp-cl-level");
  if (lvCell) {
    var lv = String(lvCell.textContent || "").trim().toLowerCase();
    if (lv === "easy" || lv === "medium" || lv === "hard") return lv;
  }
  return "";
};

window.updateCompChecklistGroupProgress = function (group) {
  if (!group) return;
  var progress = countDomChecklistRows(group, ".comp-cl-row");
  var pct = progress.total ? Math.round((progress.done / progress.total) * 100) : 0;
  var progEl = group.querySelector(".comp-checklist-group-progress");
  var fillEl = group.querySelector(".comp-checklist-group-fill");
  if (progEl) progEl.textContent = progress.done + " / " + progress.total;
  if (fillEl) fillEl.style.width = pct + "%";
};

window.updateCompChecklistSectionProgress = function (wrap, rowId) {
  if (!wrap) return;
  wrap.querySelectorAll(".comp-checklist-section").forEach(function (section) {
    var hasRow = !rowId || section.querySelector('[data-cl-id="' + rowId + '"]');
    if (rowId && !hasRow) return;
    var progress = countDomChecklistRows(section, ".comp-cl-row");
    var pct = progress.total ? Math.round((progress.done / progress.total) * 100) : 0;
    var progEl = section.querySelector(".comp-checklist-section-progress");
    var fillEl = section.querySelector(".comp-checklist-section-fill");
    if (progEl) progEl.textContent = progress.done + " / " + progress.total;
    if (fillEl) fillEl.style.width = pct + "%";
    section.querySelectorAll(".comp-checklist-group").forEach(function (group) {
      if (!rowId || group.querySelector('[data-cl-id="' + rowId + '"]')) {
        updateCompChecklistGroupProgress(group);
      }
    });
  });

  var summary = wrap.querySelector("[data-cl-summary]");
  if (!summary) return;
  var allProgress = countDomChecklistRows(wrap, ".comp-cl-row");
  var allPct = allProgress.total
    ? Math.round((allProgress.done / allProgress.total) * 100)
    : 0;
  if (allProgress.done > 0 && allPct === 0) allPct = 1;
  var overallEl = summary.querySelector("[data-cl-overall-count]");
  if (overallEl) overallEl.textContent = allProgress.done + " / " + allProgress.total;
  var ringText = summary.querySelector(".comp-cl-ring-text");
  if (ringText) ringText.textContent = allPct + "%";
  var ringFill = summary.querySelector(".comp-cl-ring-fill");
  if (ringFill) {
    var size = 76;
    var sw = 7;
    var r = (size - sw) / 2;
    var circ = 2 * Math.PI * r;
    ringFill.setAttribute("stroke-dashoffset", String(circ - (allPct / 100) * circ));
  }
  var heroBar = summary.querySelector(".comp-ft-hero-bar-fill");
  if (heroBar) heroBar.style.width = allPct + "%";
  var heroBarWrap = summary.querySelector(".comp-ft-hero-bar");
  if (heroBarWrap) heroBarWrap.setAttribute("aria-valuenow", String(allPct));
  ["easy", "medium", "hard"].forEach(function (key) {
    var done = 0;
    var total = 0;
    wrap.querySelectorAll(".comp-cl-row").forEach(function (tr) {
      if (tr.classList.contains("is-ft-filter-hidden")) return;
      if (getDomChecklistRowDifficulty(tr) !== key) return;
      total++;
      if (tr.classList.contains("is-done")) done++;
    });
    var countEl = summary.querySelector('[data-cl-level="' + key + '"]');
    if (countEl) countEl.textContent = done + " / " + total;
  });
};

window.initCompChecklistWrap = function (wrap) {
  if (!wrap || wrap.getAttribute("data-cl-init") === "true") return;
  wrap.setAttribute("data-cl-init", "true");

  wrap.querySelectorAll(".comp-checklist-section-head").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var section = btn.closest(".comp-checklist-section");
      var body = section && section.querySelector(".comp-checklist-section-body");
      if (!body) return;
      var open = body.hidden;
      body.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (section) section.classList.toggle("is-open", open);
      var chev = btn.querySelector(".comp-checklist-chevron-main");
      if (chev) chev.textContent = open ? "▼" : "▶";
    });
  });

  wrap.querySelectorAll(".comp-checklist-group-head").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var group = btn.closest(".comp-checklist-group");
      var body = group && group.querySelector(".comp-checklist-table-wrap");
      if (!body) return;
      var open = body.hidden;
      body.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      var chev = btn.querySelector(".comp-checklist-chevron-sub");
      if (chev) chev.textContent = open ? "▼" : "▶";
    });
  });

  wrap.querySelectorAll(".comp-cl-checkbox").forEach(function (cb) {
    cb.addEventListener("change", function () {
      var rowId = cb.getAttribute("data-cl-id");
      var state = getCompChecklistState();
      if (cb.checked) state[rowId] = true;
      else delete state[rowId];
      saveCompChecklistState(state);
      var tr = cb.closest(".comp-cl-row");
      if (tr) tr.classList.toggle("is-done", cb.checked);
      updateCompChecklistSectionProgress(wrap, rowId);
    });
  });

  if (
    typeof initDsaFastTrackFilters === "function" &&
    wrap.querySelector(".comp-ft-filters")
  ) {
    initDsaFastTrackFilters(wrap);
    if (typeof enhancePaceSelects === "function") enhancePaceSelects(wrap);
  } else {
    updateCompChecklistSectionProgress(wrap);
  }
};

window.initCompChecklist = function (root, compId) {
  root = root || document;
  var wraps = root.querySelectorAll('[data-comp-checklist="' + compId + '"]');
  if (!wraps.length) return;
  wraps.forEach(function (wrap) {
    initCompChecklistWrap(wrap);
  });
};

window.getCurrentSubLevel = function (id) {
  var def = getCompetencyDef(id);
  var prog = getCompetencyProgress(id);
  if (!def) return null;
  for (var i = 0; i < def.levels.length; i++) {
    if (prog.points < def.levels[i].points) return def.levels[i];
  }
  return def.levels[def.levels.length - 1];
};

window.getCurrentSubLevelName = function (id) {
  var sub = getCurrentSubLevel(id);
  return sub ? sub.name : "—";
};

window.getCompetencyProgress = function (id) {
  if (window.COMPETENCY_ID_ALIASES && COMPETENCY_ID_ALIASES[id]) {
    id = COMPETENCY_ID_ALIASES[id];
  }
  return (
    COMPETENCY_ENGINE.student.progress[id] || {
      points: 0,
      coursesCompleted: 0,
      onlineStatus: "locked",
      offlineStatus: "locked",
      verified: false,
    }
  );
};

window.getCompetencyLevel = function (id) {
  var def = getCompetencyDef(id);
  var prog = getCompetencyProgress(id);
  if (!def) return 0;
  var completed = 0;
  def.levels.forEach(function (lv) {
    if (prog.points >= lv.points) completed = lv.n;
  });
  return completed;
};

window.isCompetencyUnlocked = function (id) {
  return !!getCompetencyDef(id);
};

/**
 * Status: locked | in_progress | assessment_ready | online_pending | offline_pending | reattempt | verified
 */
window.getCompetencyStatus = function (id) {
  var prog = getCompetencyProgress(id);
  if (prog.verified) return "verified";
  if (!isCompetencyUnlocked(id)) return "locked";
  if (prog.onlineStatus === "failed" || prog.onlineStatus === "reattempt") return "reattempt";
  if (prog.onlineStatus === "ready") return "assessment_ready";
  if (prog.onlineStatus === "cleared" && prog.offlineStatus !== "qualified") return "offline_pending";
  if (prog.onlineStatus === "pending") return "online_pending";
  return "in_progress";
};

window.isCompetencyLearningComplete = function (def, prog) {
  if (!def) return false;
  if (typeof getCompetencyCourseLearningPct === "function") {
    var coursePct = getCompetencyCourseLearningPct(def.id);
    if (coursePct !== null && coursePct !== undefined) {
      return coursePct >= 100;
    }
  }
  prog = prog || getCompetencyProgress(def.id);
  if (def.coursesTotal && prog.coursesCompleted >= def.coursesTotal) return true;
  if (def.verificationPoints && prog.points >= def.verificationPoints) return true;
  return false;
};

window.isCompetencyReattempt = function (prog) {
  return prog.onlineStatus === "failed" || prog.onlineStatus === "reattempt";
};

window.isCompetencyLiveCatalog = function (compId) {
  return (
    compId === "problem-solving-dsa" ||
    compId === "frontend" ||
    compId === "programming-oops" ||
    compId === "backend"
  );
};

window.isCompetencyComingSoon = function (compId) {
  var def = typeof getCompetencyDef === "function" ? getCompetencyDef(compId) : null;
  return !!(def && def.comingSoon === true);
};

window.isCompetencyNotStarted = function (def, prog) {
  prog = prog || getCompetencyProgress(def.id);
  if (prog.verified) return false;
  if (typeof getCompetencyCourseLearningPct === "function") {
    var coursePct = getCompetencyCourseLearningPct(def.id);
    if (coursePct != null && coursePct > 0) return false;
  }
  return (prog.coursesCompleted || 0) === 0 && (prog.points || 0) === 0;
};

window.getCompCardStatusBadgeClass = function (kind) {
  var map = {
    verified: "verified",
    progress: "progress",
    coming_soon: "coming-soon",
  };
  return map[kind] || map.progress;
};

window.getCompCardStatusLabel = function (def, status, prog) {
  prog = prog || getCompetencyProgress(def.id);
  if (def.comingSoon) {
    return { kind: "coming_soon", text: "Coming Soon" };
  }
  if (status === "locked" || !isCompetencyLiveCatalog(def.id)) {
    return null;
  }
  if (status === "verified" || prog.verified) {
    return { kind: "verified", text: "Verified" };
  }

  var coursePct = null;
  if (typeof getCompetencyCourseLearningPct === "function") {
    coursePct = getCompetencyCourseLearningPct(def.id);
  }

  if (
    (coursePct !== null && coursePct >= 100) ||
    isCompetencyLearningComplete(def, prog)
  ) {
    return { kind: "verified", text: "Verified" };
  }

  // No "In progress" / "Retry" badges on competency cards
  return null;
};

window.getCompCardSalaryKey = function (def) {
  return def.salaryKey || def.packageRange || "";
};

window.getCompCardRolesCount = function (def) {
  return def.rolesCount || 400;
};

window.getCompCardRolesLine = function (def) {
  if (def.rolesLine) return def.rolesLine;
  if (def.id === "gen-ai") return "Essentials for most roles";
  return getCompCardRolesCount(def) + " roles in last 3 months";
};

window.formatCompPackageTag = function (band) {
  if (!band) return "";
  if (/LPA/i.test(band)) return band;
  return band
    .replace(/L\+$/i, "+ LPA")
    .replace(/L$/i, " LPA");
};

window.getCompCardPackageTags = function (def) {
  if (def.packageTags && def.packageTags.length) {
    return def.packageTags.slice(0, 3);
  }
  var tags = (def.salaryBands || []).map(formatCompPackageTag).filter(Boolean);
  var defaults = ["8–12 LPA", "12–15 LPA", "15+ LPA"];
  while (tags.length < 3) {
    tags.push(defaults[tags.length]);
  }
  return tags.slice(0, 3);
};

window.renderCompCardRolesHighlight = function (def) {
  var line = getCompCardRolesLine(def);
  if (def.id === "gen-ai") {
    return '<p class="comp-card-roles-highlight is-special">' + line + "</p>";
  }
  var match = line.match(/^(\d+)\s+roles(.*)$/i);
  if (match) {
    return (
      '<p class="comp-card-roles-highlight">' +
      '<span class="comp-card-roles-num">' +
      match[1] +
      " roles</span>" +
      '<span class="comp-card-roles-rest">' +
      match[2] +
      "</span></p>"
    );
  }
  return '<p class="comp-card-roles-highlight">' + line + "</p>";
};

window.renderCompCardV2Stats = function (def, prog, rolesLine) {
  prog = prog || getCompetencyProgress(def.id);
  var coursesCompleted = prog.coursesCompleted || 0;
  var coursesTotal = def.coursesTotal || 0;
  if (typeof getCompetencyCourseLearningProgress === "function") {
    var courseProgress = getCompetencyCourseLearningProgress(def.id);
    if (courseProgress) {
      coursesCompleted = courseProgress.coursesCompleted;
      coursesTotal = courseProgress.coursesTotal;
    }
  }
  var coursesText = coursesCompleted + " of " + coursesTotal + " courses";
  rolesLine = rolesLine || getCompCardRolesCount(def) + " roles unlocked";
  var rolesText =
    def.id === "gen-ai" || def.rolesLine
      ? rolesLine
      : (function () {
          var match = String(rolesLine).match(/^(\d+)\s+roles/i);
          return match ? match[1] + " roles unlocked" : rolesLine;
        })();
  var bookIco =
    '<svg class="comp-card-v2-stat-svg" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2.5 2h4a2 2 0 012 2v8H4.5A2 2 0 012.5 10V2z" stroke="currentColor" stroke-width="1.2"/><path d="M6.5 2h4A2 2 0 0112.5 4v6a2 2 0 01-2 2H6.5V2z" stroke="currentColor" stroke-width="1.2"/></svg>';
  var rolesIco =
    '<svg class="comp-card-v2-stat-svg" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><rect x="2" y="5" width="10" height="7" rx="1.2" stroke="currentColor" stroke-width="1.2"/><path d="M5 5V4a2 2 0 014 0v1" stroke="currentColor" stroke-width="1.2"/></svg>';
  return (
    '<div class="comp-card-v2-stats">' +
    '<span class="comp-card-v2-stat">' +
    bookIco +
    coursesText +
    "</span>" +
    '<span class="comp-card-v2-stat">' +
    rolesIco +
    rolesText +
    "</span></div>"
  );
};

window.renderCompCardV2StatusBadge = function (label, badgeCls) {
  if (!label) return "";
  var text = label.text;
  var icon = "";
  if (label.kind === "verified") {
    icon =
      '<span class="comp-card-v2-status-ico comp-card-v2-status-ico--sparkle" aria-hidden="true">' +
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">' +
      '<path d="M12 2l2.2 6.8H21l-5.5 4.2 2.1 6.8L12 17.1 6.4 19.8 8.5 13 3 9.8h6.8L12 2z"/>' +
      "</svg></span>";
  }
  return (
    '<span class="comp-card-v2-status is-' +
    badgeCls +
    '">' +
    icon +
    text +
    "</span>"
  );
};

window.renderCompCardV2AssessTag = function (assess) {
  return (
    '<span class="comp-card-v2-assess ' +
    assess.cls +
    '">' +
    '<span class="comp-card-v2-assess-lbl">Assessment</span>' +
    '<span class="comp-card-v2-assess-val">' +
    assess.text +
    "</span></span>"
  );
};

window.renderCompCardV2Footnote = function (text) {
  if (!text) return "";
  var safe = String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return '<p class="comp-card-v2-desc">' + safe + "</p>";
};

window.getCompPackageTagTierClass = function (index) {
  var tiers = ["is-pkg-entry", "is-pkg-mid", "is-pkg-high"];
  return tiers[index] || tiers[tiers.length - 1];
};

window.renderCompPackageTagSpan = function (tag, index) {
  var label = formatCompPackageTag(tag);
  var safe = String(label)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return (
    '<span class="comp-card-pkg-tag ' +
    getCompPackageTagTierClass(index) +
    '">' +
    safe +
    "</span>"
  );
};

window.renderCompCardPackageTags = function (def) {
  var tags = getCompCardPackageTags(def);
  return (
    '<div class="comp-card-pkg-tags">' +
    tags
      .map(function (tag, index) {
        return renderCompPackageTagSpan(tag, index);
      })
      .join("") +
    "</div>"
  );
};

window.getCompetencyPct = function (id) {
  var def = getCompetencyDef(id);
  var prog = getCompetencyProgress(id);
  if (!def) return 0;
  if (prog.verified) return 100;
  if (
    Object.prototype.hasOwnProperty.call(prog, "avgCompletionPct") &&
    prog.avgCompletionPct != null
  ) {
    return Math.min(100, Math.round(Number(prog.avgCompletionPct) || 0));
  }
  if (typeof getCompetencyCourseLearningProgress === "function") {
    var courseProgress = getCompetencyCourseLearningProgress(id);
    if (courseProgress) {
      return Math.min(100, courseProgress.pct);
    }
    if (
      typeof hasStructuredCourseCatalog === "function" &&
      hasStructuredCourseCatalog(id)
    ) {
      return 0;
    }
  }
  return Math.min(100, Math.round((prog.points / def.verificationPoints) * 100));
};

window.getVerifiedCompetencyCount = function () {
  return COMPETENCY_ENGINE.competencies.filter(function (c) {
    return getCompetencyProgress(c.id).verified;
  }).length;
};

window.getVerifiedCompetencyIds = function () {
  return COMPETENCY_ENGINE.competencies
    .filter(function (c) {
      return getCompetencyProgress(c.id).verified;
    })
    .map(function (c) {
      return c.id;
    });
};

window.getCompetencyTagName = function (id) {
  var def = getCompetencyDef(id);
  if (!def) return id;
  if (def.tagName) return def.tagName;
  if (def.id === "gen-ai") return "Generative AI Engineering";
  return def.levelPrefix || def.name;
};

window.getTierProgress = function (pkg, verifiedIds) {
  var cleared = [];
  var pending = [];
  var allIds = COMPETENCY_ENGINE.competencies.map(function (c) {
    return c.id;
  });
  var unverified = allIds.filter(function (id) {
    return verifiedIds.indexOf(id) < 0;
  });

  if (pkg.id === "t1") {
    cleared = verifiedIds.slice();
    if (verifiedIds.length < 1) pending = unverified.slice();
  } else if (pkg.id === "t2") {
    cleared = verifiedIds.slice();
    if (verifiedIds.length < 2) pending = unverified.slice();
  } else if (pkg.id === "t3") {
    var stackIds = ["frontend", "backend", "gen-ai"];
    var hasDsa =
      verifiedIds.indexOf("problem-solving-dsa") >= 0 ||
      verifiedIds.indexOf("programming-dsa") >= 0 ||
      verifiedIds.indexOf("dsa") >= 0;
    if (hasDsa) cleared.push("problem-solving-dsa");
    stackIds.forEach(function (id) {
      if (verifiedIds.indexOf(id) >= 0) cleared.push(id);
    });
    if (!hasDsa) pending.push("problem-solving-dsa");
    if (hasDsa) {
      stackIds.forEach(function (id) {
        if (verifiedIds.indexOf(id) < 0) pending.push(id);
      });
    } else {
      stackIds.forEach(function (id) {
        if (pending.indexOf(id) < 0) pending.push(id);
      });
    }
  } else if (pkg.id === "t4") {
    cleared = verifiedIds.slice();
    var eligible = verifiedIds.length >= 4 && verifiedIds.indexOf("system-design") >= 0;
    if (!eligible) pending = unverified.slice();
  }

  return { cleared: cleared, pending: pending };
};

window.isTierEligible = function (pkg, verifiedIds) {
  if (pkg.id === "t1") return verifiedIds.length >= 1;
  if (pkg.id === "t2") return verifiedIds.length >= 2;
  if (pkg.id === "t3") {
    var stackIds = ["frontend", "backend", "gen-ai"];
    return (
      verifiedIds.indexOf("problem-solving-dsa") >= 0 ||
      verifiedIds.indexOf("programming-dsa") >= 0 ||
      verifiedIds.indexOf("dsa") >= 0
    ) && stackIds.some(function (id) {
      return verifiedIds.indexOf(id) >= 0;
    });
  }
  if (pkg.id === "t4") {
    return verifiedIds.length >= 4 && verifiedIds.indexOf("system-design") >= 0;
  }
  return false;
};

window.getRoadmapState = function () {
  var verifiedIds = getVerifiedCompetencyIds();
  var tiers = COMPETENCY_ENGINE.eligiblePackages.map(function (pkg) {
    var progress = getTierProgress(pkg, verifiedIds);
    return Object.assign({}, pkg, {
      eligible: isTierEligible(pkg, verifiedIds),
      cleared: progress.cleared,
      pending: progress.pending,
    });
  });

  var currentIdx = -1;
  for (var i = tiers.length - 1; i >= 0; i--) {
    if (tiers[i].eligible) {
      currentIdx = i;
      break;
    }
  }
  var nextIdx = currentIdx < tiers.length - 1 ? currentIdx + 1 : -1;

  return {
    tiers: tiers,
    currentIdx: currentIdx,
    nextIdx: nextIdx,
    currentTier: currentIdx >= 0 ? tiers[currentIdx] : null,
    nextTier: nextIdx >= 0 ? tiers[nextIdx] : null,
    verifiedIds: verifiedIds,
  };
};

window.getEligiblePackages = function () {
  var verifiedIds = getVerifiedCompetencyIds();
  return COMPETENCY_ENGINE.eligiblePackages.map(function (pkg) {
    return Object.assign({}, pkg, { eligible: isTierEligible(pkg, verifiedIds) });
  });
};

window.getStudentCompetencyPoints = function () {
  var total = 0;
  Object.keys(COMPETENCY_ENGINE.student.progress).forEach(function (id) {
    total += getCompetencyProgress(id).points;
  });
  return total;
};

window.getStatusBadgeHtml = function (status, opts) {
  opts = opts || {};
  if (opts.def && typeof getCompCardStatusLabel === "function") {
    var label = getCompCardStatusLabel(opts.def, status);
    if (!label) return "";
    var badgeCls = label.kind === "verified" ? "verified" : "progress";
    return '<span class="comp-badge ' + badgeCls + '">' + label.text + "</span>";
  }
  var map = {
    verified: { cls: "comp-badge verified", text: "✓ Verified" },
    assessment_ready: { cls: "comp-badge progress", text: "" },
    reattempt: { cls: "comp-badge reattempt", text: "" },
    in_progress: { cls: "comp-badge progress", text: "" },
    online_pending: { cls: "comp-badge ready", text: "" },
    offline_pending: { cls: "comp-badge ready", text: "" },
    locked: { cls: "comp-badge locked", text: "" },
  };
  var b = map[status] || map.in_progress;
  if (!b.text) return "";
  if (status === "verified" && opts.corner) {
    return '<span class="comp-badge-verified-corner" aria-label="Verified competency">' + b.text + "</span>";
  }
  return '<span class="' + b.cls + '">' + b.text + '</span>';
};

window.renderCompetencyExplainer = function () {
  return (
    '<div class="comp-explainer comp-explainer-hire" id="comp-explainer">' +
    '<div class="comp-explainer-head">' +
    '<span class="comp-explainer-ico" aria-hidden="true">💡</span>' +
    '<div><strong>What does &ldquo;competency&rdquo; mean here?</strong>' +
    '<p>A competency is a core skill area that recruiters actually hire for — not a single course. Each one bundles the courses, practice and a NxtWave assessment that proves you can do the job.</p></div></div>' +
    '<div class="comp-steps">' +
    '<div class="comp-step"><span class="comp-step-n">1</span><span class="comp-step-ico" aria-hidden="true">📖</span><strong>Learn</strong><p>Work through the courses inside it, at your own pace.</p></div>' +
    '<div class="comp-step"><span class="comp-step-n">2</span><span class="comp-step-ico" aria-hidden="true">✓</span><strong>Verify</strong><p>Clear its NxtWave assessment to earn a badge that proves the skill.</p></div>' +
    '<div class="comp-step"><span class="comp-step-n">3</span><span class="comp-step-ico" aria-hidden="true">💼</span><strong>Get matched</strong><p>Recruiters filter by verified competencies. Each one unlocks a salary band.</p></div>' +
    "</div>" +
    '<p class="comp-explainer-note">ℹ You don&rsquo;t need all of them — verify the few that match your target roles.</p>' +
    '<button type="button" class="comp-explainer-close" id="comp-explainer-close">Close</button></div>'
  );
};

window.COMP_JOURNEY_ICONS = {
  check:
    '<svg class="comp-journey-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5 6.5 11.5 12.5 4.5"/></svg>',
  book:
    '<svg class="comp-journey-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 2.5h4.5a1.5 1.5 0 0 1 1.5 1.5V13"/><path d="M3 2.5v10.5a1.5 1.5 0 0 0 1.5 1.5H11"/><path d="M11 2.5H9.5A1.5 1.5 0 0 0 8 4v9"/></svg>',
  trophy:
    '<svg class="comp-journey-icon comp-journey-icon-trophy" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4.5 2.5h7v3a3.5 3.5 0 0 1-7 0v-3Z"/><path d="M5.5 2.5V2a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v.5"/><path d="M8 9v2.5"/><path d="M5.5 13h5"/><path d="M4 2.5H2.5v1a2 2 0 0 0 2 2"/><path d="M12 2.5h1.5v1a2 2 0 0 1-2 2"/></svg>',
  lock:
    '<svg class="comp-journey-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="4" y="7" width="8" height="6" rx="1.2"/><path d="M5.5 7V5.5a2.5 2.5 0 0 1 5 0V7"/></svg>',
};

window.getCompetencyJourneyState = function (def, prog, status) {
  prog = prog || getCompetencyProgress(def.id);
  status = status || getCompetencyStatus(def.id);
  var learningDone = isCompetencyLearningComplete(def, prog);
  var competencyLocked = status === "locked";
  var onlineDone = prog.onlineStatus === "cleared";
  var offlineDone = prog.offlineStatus === "qualified";
  var interviewDone = prog.verified;
  var verified = prog.verified;

  var steps = [
    {
      id: "online",
      name: "Online Assessment",
      done: onlineDone,
      locked: competencyLocked || !learningDone,
    },
    {
      id: "offline",
      name: "Offline Assessment",
      done: offlineDone,
      locked: competencyLocked || !onlineDone,
    },
    {
      id: "interview",
      name: "Project / Technical Interviews",
      done: interviewDone,
      locked: competencyLocked || !offlineDone,
    },
  ];

  var activeStepIdx = -1;
  steps.forEach(function (step, i) {
    if (!step.done && !step.locked && activeStepIdx < 0) activeStepIdx = i;
  });

  return {
    learningDone: learningDone,
    learningLocked: competencyLocked,
    learningActive: !competencyLocked && !learningDone,
    steps: steps,
    activeStepIdx: activeStepIdx,
    verified: verified,
  };
};

window.getCompetencyNextJourneyLabel = function (def, prog, status) {
  prog = prog || getCompetencyProgress(def.id);
  status = status || getCompetencyStatus(def.id);
  if (prog.verified) return "Verified badge earned";
  if (status === "locked") return "Complete prerequisites to unlock";
  if (!isCompetencyLearningComplete(def, prog)) return "Learning";
  if (prog.onlineStatus !== "cleared") return "Online Assessment";
  if (prog.offlineStatus !== "qualified") return "Offline Assessment";
  return "Project / Technical Interviews";
};

window.renderCompJourneyConnector = function () {
  return (
    '<div class="comp-journey-connector" aria-hidden="true">' +
    '<span class="comp-journey-dash"></span>' +
    '<span class="comp-journey-chev">›</span>' +
    '<span class="comp-journey-dash"></span></div>'
  );
};

window.renderCompJourneyStepCircle = function (step, index, activeStepIdx) {
  var circleState = "is-locked";
  var icon = COMP_JOURNEY_ICONS.lock;

  if (step.done) {
    circleState = "is-done";
    icon = COMP_JOURNEY_ICONS.check;
  } else if (!step.locked && index === activeStepIdx) {
    circleState = "is-active";
    icon = '<span class="comp-journey-unlocked-mark" aria-hidden="true"></span>';
  } else if (!step.locked) {
    circleState = "is-unlocked";
    icon = '<span class="comp-journey-unlocked-mark" aria-hidden="true"></span>';
  }

  return (
    '<div class="comp-journey-step">' +
    '<div class="comp-journey-node-wrap">' +
    '<span class="comp-journey-num">' +
    (index + 1) +
    "</span>" +
    '<div class="comp-journey-circle ' +
    circleState +
    '">' +
    icon +
    "</div>" +
    '<span class="comp-journey-label">' +
    step.name +
    "</span></div></div>"
  );
};

window.renderCompetencyJourneyStepper = function (def, prog, status) {
  prog = prog || getCompetencyProgress(def.id);
  status = status || getCompetencyStatus(def.id);
  var journey = getCompetencyJourneyState(def, prog, status);
  var nextLabel = getCompetencyNextJourneyLabel(def, prog, status);

  var learningCls = "comp-journey-anchor comp-journey-learning";
  if (journey.learningDone) learningCls += " is-done";
  else if (journey.learningActive) learningCls += " is-active";
  else learningCls += " is-locked";

  var learningCircleCls = "comp-journey-anchor-circle";
  if (journey.learningDone) learningCircleCls += " is-done";
  else if (journey.learningActive) learningCircleCls += " is-active";
  else learningCircleCls += " is-locked";

  var verifiedCls = "comp-journey-anchor comp-journey-verified";
  verifiedCls += journey.verified ? " is-earned" : " is-locked";

  var rewardCircleCls = "comp-journey-reward-circle";
  rewardCircleCls += journey.verified ? " is-earned" : " is-locked";

  var html =
    '<div class="comp-journey-stepper-card">' +
    '<div class="comp-journey-stepper comp-journey-stepper--roadmap" role="list" aria-label="Competency verification journey">' +
    '<div class="' +
    learningCls +
    '" role="listitem">' +
    '<div class="' +
    learningCircleCls +
    '">' +
    (journey.learningDone ? COMP_JOURNEY_ICONS.check : COMP_JOURNEY_ICONS.book) +
    "</div>" +
    '<span class="comp-journey-anchor-label">Learning</span></div>' +
    renderCompJourneyConnector();

  journey.steps.forEach(function (step, i) {
    html += renderCompJourneyStepCircle(step, i, journey.activeStepIdx);
    html += renderCompJourneyConnector();
  });

  html +=
    '<div class="' +
    verifiedCls +
    '" role="listitem">' +
    '<div class="' +
    rewardCircleCls +
    '">' +
    COMP_JOURNEY_ICONS.trophy +
    "</div>" +
    '<span class="comp-journey-anchor-label">Verified</span></div></div>' +
    '<p class="comp-journey-status">Next: <strong>' +
    nextLabel +
    "</strong></p></div>";

  return html;
};

/** Static journey map for landing page — assessments coming soon */
window.renderLandingCompetencyJourneyStepper = function () {
  return renderAssessmentsComingSoon();
};

window.renderCompetencyPipeline = function (def, prog) {
  return renderCompetencyJourneyStepper(def, prog, getCompetencyStatus(def.id));
};

window.renderCompetencyVerifyBlock = function (def, prog, status) {
  var verified = (prog && prog.verified) || status === "verified";
  if (!verified) return "";

  var banner =
    '<div class="comp-verified-banner">✓ Verified — eligible for <strong>' +
    COMPETENCY_ENGINE.verifiedPackage +
    "</strong> and higher packages.</div>";

  var cert =
    typeof renderVerifiedCompetencyCertificate === "function"
      ? renderVerifiedCompetencyCertificate(def)
      : "";

  return banner + cert;
};

window.renderCompCardLevelLinks = function (lv) {
  var items = (lv.courses || []).concat(lv.resources || []);
  if (!items.length) return '<span class="comp-lv-link-empty">No links yet</span>';
  return items
    .map(function (item) {
      return (
        '<a href="' +
        getPortalUrl(item.portalPath) +
        '" target="_blank" rel="noopener noreferrer" class="comp-lv-link">' +
        item.title +
        '<span aria-hidden="true">↗</span></a>'
      );
    })
    .join("");
};

window.renderCompCardLevelRow = function (lv, prog, def) {
  var done = prog.points >= lv.points;
  var prevPoints = lv.n > 1 ? def.levels[lv.n - 2].points : 0;
  var isCurrent = !done && prog.points < lv.points && prog.points >= prevPoints;
  var cls = done ? "done" : isCurrent ? "current" : "locked";
  var levelPct = done ? 100 : isCurrent ? Math.min(100, Math.round(((prog.points - prevPoints) / (lv.points - prevPoints)) * 100)) : 0;

  return (
    '<div class="comp-level-slide comp-level-slide-' +
    cls +
    '">' +
    '<span class="comp-level-slide-n">Level ' +
    lv.n +
    "</span>" +
    '<div class="comp-level-slide-main">' +
    '<h4 class="comp-level-slide-title">' +
    lv.name +
    "</h4>" +
    '<div class="comp-level-slide-links">' +
    renderCompCardLevelLinks(lv) +
    "</div>" +
    '<div class="comp-progress-row comp-level-slide-progress">' +
    '<div class="comp-progress-bar"><div class="comp-progress-fill" style="width:' +
    levelPct +
    '%"></div></div>' +
    '<span class="comp-pct">' +
    (done ? "100" : levelPct) +
    "%</span></div></div></div>"
  );
};

window.renderCompetencyExpandPanel = function (def) {
  var prog = getCompetencyProgress(def.id);
  var levelsHtml = def.levels
    .map(function (lv) {
      return renderCompCardLevelRow(lv, prog, def);
    })
    .join("");

  return (
    '<div class="comp-card-slide" id="comp-expand-' +
    def.id +
    '" hidden>' +
    '<div class="comp-level-slide-list">' +
    levelsHtml +
    "</div></div>"
  );
};

window.renderCompCardCompanies = function (companies) {
  if (!companies || !companies.length) return "";
  var shown = companies.slice(0, 4);
  var avatars = shown
    .map(function (c, i) {
      return (
        '<span class="comp-co-avatar" style="background:' +
        c.bg +
        ";z-index:" +
        (shown.length - i) +
        '" title="' +
        c.name +
        '">' +
        c.logo +
        "</span>"
      );
    })
    .join("");
  return (
    '<div class="comp-card-companies">' +
    '<div class="comp-co-avatars">' +
    avatars +
    "</div>" +
    '<span class="comp-co-hiring">Hiring</span>' +
    "</div>"
  );
};

window.renderCompCardOffer = function (def, status) {
  return renderCompCardBottom(def, status);
};

window.renderCompCardCornerBadge = function (def, status, pct) {
  return renderCompCardTopBadge(def, status);
};

window.renderCompCardTopBadge = function (def, status) {
  var label = getCompCardStatusLabel(def, status);
  if (!label) return "";
  var badgeCls = getCompCardStatusBadgeClass(label.kind);
  var dot =
    label.kind === "verified"
      ? '<span class="comp-card-top-badge-dot" aria-hidden="true"></span>'
      : "";
  return (
    '<span class="comp-card-top-badge is-' +
    badgeCls +
    '">' +
    dot +
    label.text +
    "</span>"
  );
};

window.renderCompCardIcon = function (def) {
  var isSoon =
    (def && def.comingSoon) ||
    (typeof isCompetencyComingSoon === "function" &&
      isCompetencyComingSoon(def && def.id));
  if (isSoon) {
    var soonSvg =
      typeof PACE_GLYPHS !== "undefined" && PACE_GLYPHS.assessments
        ? PACE_GLYPHS.assessments
        : "◎";
    return (
      '<span class="pace-glyph pace-glyph-card comp-card-icon comp-card-icon-soon" aria-hidden="true" title="Coming Soon">' +
      soonSvg +
      "</span>"
    );
  }
  return typeof renderCompetencyIcon === "function"
    ? renderCompetencyIcon(def, "card")
    : "";
};

window.renderCompCardFooterNote = function (def) {
  if (!def.footer) return "";
  var icon = def.footerIcon
    ? '<span class="comp-card-footnote-ico" aria-hidden="true">' + def.footerIcon + "</span>"
    : "";
  return (
    '<p class="comp-card-footnote">' + icon + "<span>" + def.footer + "</span></p>"
  );
};

window.getCompCardAssessDisplay = function (status) {
  if (status === "verified") return { cls: "is-qualified", text: "Qualified" };
  return { cls: "is-pending", text: "Yet to Attempt" };
};

window.getCompCardContinueHref = function (def, status) {
  if (def && def.moreUrl) {
    return String(def.moreUrl);
  }
  var base = "/competencies?c=" + encodeURIComponent(def.id);
  if (status === "assessment_ready" || status === "reattempt" || status === "offline_pending") {
    return base + "&tab=overview";
  }
  return base;
};

window.getCompCardContinueLabel = function () {
  return "More";
};

window.renderCompCardStatusBadge = function (def, status) {
  var label = getCompCardStatusLabel(def, status);
  if (!label) return "";
  return (
    '<div class="comp-card-status-row">' +
    '<span class="comp-card-status-badge is-' +
    getCompCardStatusBadgeClass(label.kind) +
    '">' +
    label.text +
    "</span></div>"
  );
};

window.renderCompCardRolesRow = function (def) {
  if (def.id === "gen-ai" || def.rolesLine) {
    return (
      '<p class="comp-card-roles-row is-special">' +
      '<span class="comp-card-roles-ico" aria-hidden="true">💼</span>' +
      '<span class="comp-card-roles-text">' +
      getCompCardRolesLine(def) +
      "</span></p>"
    );
  }
  var count = getCompCardRolesCount(def);
  return (
    '<p class="comp-card-roles-row">' +
    '<span class="comp-card-roles-ico" aria-hidden="true">💼</span>' +
    '<span class="comp-card-roles-text">' +
    '<span class="comp-card-roles-num">' +
    count +
    " roles</span>" +
    '<span class="comp-card-roles-rest"> in last 3 months</span>' +
    "</span></p>"
  );
};

window.renderCompCardKeyFor = function (def) {
  return (
    '<div class="comp-card-keyfor">' +
    '<span class="comp-card-keyfor-lbl">Key for</span>' +
    renderCompCardPackageTags(def) +
    "</div>"
  );
};

window.renderCompCardContinueBtn = function (def, status) {
  var label = getCompCardContinueLabel(status);
  return (
    '<a href="' +
    getCompCardContinueHref(def, status) +
    '" target="_top" class="comp-card-continue">' +
    label +
    '<span class="comp-card-continue-arrow" aria-hidden="true">→</span></a>'
  );
};

window.renderCompCardAssessmentFoot = function (def, status) {
  var qualified = status === "verified";
  var footCls =
    "comp-card-foot comp-card-foot--assess" +
    (qualified ? " is-qualified" : " is-pending");
  var statusHtml = qualified
    ? '<span class="comp-card-assess-word">Assessment</span><span class="comp-card-assess-status is-green">Qualified</span>'
    : '<span class="comp-card-assess-word">Assessment</span><span class="comp-card-assess-status is-muted">Yet to Attempt</span>';

  return (
    '<div class="' +
    footCls +
    '">' +
    '<div class="comp-card-assess-row">' +
    '<p class="comp-card-assess-copy">' +
    statusHtml +
    "</p>" +
    '<a href="/competencies?c=' +
    encodeURIComponent(def.id) +
    '" target="_top" class="comp-card-more-btn">More</a>' +
    "</div></div>"
  );
};

window.renderCompCardBottom = function (def, status) {
  return (
    '<div class="comp-card-mid">' +
    renderCompCardRolesRow(def) +
    renderCompCardKeyFor(def) +
    renderCompCardFooterNote(def) +
    "</div>" +
    renderCompCardAssessmentFoot(def, status)
  );
};

window.renderCompCardTitle = function (def) {
  var text =
    def.cardNameLines && def.cardNameLines.length
      ? def.cardNameLines.join(" ")
      : def.name || "";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
};

window.formatCompHirePackageTag = function (band) {
  if (!band) return "";
  var text = String(band)
    .replace(/\s*LPA/gi, "L")
    .replace(/[–—]/g, "-")
    .replace(/\s+/g, "")
    .replace(/\+L$/i, "L+")
    .trim();
  if (/^₹/.test(text)) return text;
  if (/L/i.test(text)) return "₹" + text;
  return "₹" + text + "L";
};

window.getCompCardCoursesLine = function (def, prog) {
  if (
    def.comingSoon ||
    (typeof isCompetencyComingSoon === "function" && isCompetencyComingSoon(def.id))
  ) {
    return "Coming Soon";
  }
  prog = prog || getCompetencyProgress(def.id);
  var coursesTotal = def.coursesTotal || 0;
  if (typeof getCompetencyCourseLearningProgress === "function") {
    var courseProgress = getCompetencyCourseLearningProgress(def.id);
    if (courseProgress) {
      coursesTotal = courseProgress.coursesTotal;
    }
  }
  var total = coursesTotal || 0;
  return total + (total === 1 ? " course" : " courses");
};

window.getCompCardUnlockHint = function (def) {
  if (!def) return "Locked";
  if (def.unlockAtLevel) {
    var req = getCompetencyDef(def.unlockAtLevel.competency);
    var prefix = req ? req.levelPrefix || req.name : "Prerequisite";
    if (prefix.length > 12) prefix = req.levelPrefix || "DSA";
    return "Unlocks at " + prefix + " L" + def.unlockAtLevel.level;
  }
  if (def.unlockAfter) {
    var prior = getCompetencyDef(def.unlockAfter);
    if (prior) return "Unlocks after " + prior.name;
    return "Complete prerequisite to unlock";
  }
  return "Locked";
};

window.renderCompCardHireBadge = function (label, badgeCls) {
  if (!label) return "";
  var dot = '<span class="comp-card-hire-badge-dot" aria-hidden="true"></span>';
  var sparkle =
    label.kind === "verified"
      ? '<span class="comp-card-hire-badge-spark" aria-hidden="true">✓</span>'
      : "";
  return (
    '<span class="comp-card-hire-badge is-' +
    badgeCls +
    '">' +
    (sparkle || dot) +
    label.text +
    "</span>"
  );
};

window.renderCompCardHireRoles = function (def) {
  var line = getCompCardRolesLine(def);
  var ico =
    '<span class="comp-card-hire-roles-ico" aria-hidden="true">💼</span>';
  var match = String(line).match(/^(\d+)\s+roles(.*)$/i);
  if (match) {
    var rest = String(match[2] || "")
      .replace(/^\s*in\s+last/i, " in the last")
      .trim();
    if (rest && rest.charAt(0) !== " ") rest = " " + rest;
    return (
      '<p class="comp-card-hire-roles">' +
      ico +
      "<span><strong>" +
      match[1] +
      " roles</strong>" +
      rest +
      "</span></p>"
    );
  }
  return (
    '<p class="comp-card-hire-roles">' + ico + "<span>" + line + "</span></p>"
  );
};

window.renderCompCardHireAction = function (def, status) {
  var href = getCompCardContinueHref(def, status);
  return (
    '<a href="' +
    href +
    '" target="_top" class="comp-card-hire-btn is-primary">More</a>'
  );
};

window.renderCompetencyCard = function (def, opts) {
  opts = opts || {};
  var prog = getCompetencyProgress(def.id);
  var status = getCompetencyStatus(def.id);
  var href =
    def.moreUrl || "/competencies?c=" + encodeURIComponent(def.id);
  var theme = def.iconTheme || "blue";
  var pkgTags = getCompCardPackageTags(def);
  var title = renderCompCardTitle(def);
  var coursesLine = getCompCardCoursesLine(def, prog);
  var isSoon =
    def.comingSoon ||
    (typeof isCompetencyComingSoon === "function" && isCompetencyComingSoon(def.id));
  var footer = def.footer || def.shortDescription || "";

  var cardCls = "comp-card comp-card-hire comp-theme-" + theme;
  if (status === "verified") cardCls += " is-verified";
  if (isSoon) cardCls += " is-coming-soon";

  var footerHtml = footer
    ? '<p class="comp-card-hire-note">' +
      (def.footerIcon
        ? '<span class="comp-card-hire-note-ico" aria-hidden="true">' +
          def.footerIcon +
          "</span>"
        : '<span class="comp-card-hire-note-ico" aria-hidden="true">◎</span>') +
      '<span class="comp-card-hire-note-txt">' +
      String(footer)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;") +
      "</span></p>"
    : "";

  var pkgHtml = pkgTags.length
    ? '<div class="comp-card-hire-keyfor">' +
      '<span class="comp-card-hire-keyfor-lbl">Key for</span>' +
      pkgTags
        .map(function (tag, index) {
          return (
            '<span class="comp-card-hire-pkg ' +
            getCompPackageTagTierClass(index) +
            '">' +
            formatCompHirePackageTag(tag) +
            "</span>"
          );
        })
        .join("") +
      "</div>"
    : "";

  return (
    '<article class="' +
    cardCls +
    '" data-comp-id="' +
    def.id +
    '">' +
    '<div class="comp-card-hire-top">' +
    '<a class="comp-card-hire-icon comp-theme-' +
    theme +
    '" href="' +
    href +
    '" target="_top" aria-hidden="true" tabindex="-1">' +
    renderCompCardIcon(def) +
    "</a>" +
    '<div class="comp-card-hire-head">' +
    '<div class="comp-card-hire-title-row">' +
    '<h3 class="comp-card-hire-title"><a href="' +
    href +
    '" target="_top">' +
    title +
    "</a></h3></div>" +
    '<p class="comp-card-hire-courses' +
    (isSoon ? " is-soon" : "") +
    '">' +
    coursesLine +
    "</p></div></div>" +
    pkgHtml +
    '<div class="comp-card-hire-foot">' +
    '<div class="comp-card-hire-foot-left">' +
    footerHtml +
    "</div>" +
    '<div class="comp-card-hire-action">' +
    renderCompCardHireAction(def, status) +
    "</div></div></article>"
  );
};

window.initCompetencyCards = function (root) {
  root = root || document;
  root.querySelectorAll(".comp-lv-link").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.stopPropagation();
    });
  });
  if (!window.__compCardProgressBound) {
    window.__compCardProgressBound = true;
    window.addEventListener("pace-course-topics-updated", function () {
      refreshCompetencyCardProgress();
    });
    window.addEventListener("pace-checklist-updated", function () {
      refreshCompetencyCardProgress();
    });
    window.addEventListener("storage", function (e) {
      if (
        (typeof isUserProgressStorageKey === "function" &&
          (isUserProgressStorageKey(e.key, COMP_CHECKLIST_STORE) ||
            (typeof COMP_COURSE_TOPIC_STORE !== "undefined" &&
              isUserProgressStorageKey(e.key, COMP_COURSE_TOPIC_STORE)))) ||
        e.key === COMP_CHECKLIST_STORE ||
        (typeof COMP_COURSE_TOPIC_STORE !== "undefined" &&
          e.key === COMP_COURSE_TOPIC_STORE)
      ) {
        refreshCompetencyCardProgress();
      }
    });
  }
};

window.refreshCompetencyCardProgress = function (root) {
  root = root || document;
  root.querySelectorAll(".comp-card[data-comp-id]").forEach(function (card) {
    var id = card.getAttribute("data-comp-id");
    var def = getCompetencyDef(id);
    if (!def) return;
    var prog = getCompetencyProgress(id);
    var coursesEl = card.querySelector(".comp-card-hire-courses");
    if (coursesEl) {
      coursesEl.textContent = getCompCardCoursesLine(def, prog);
      var isSoon =
        def.comingSoon ||
        (typeof isCompetencyComingSoon === "function" &&
          isCompetencyComingSoon(def.id));
      coursesEl.classList.toggle("is-soon", !!isSoon);
    }
    var badgeEl = card.querySelector(".comp-card-hire-badge, .comp-card-v2-status");
    if (badgeEl) badgeEl.remove();
    var rolesEl = card.querySelector(".comp-card-hire-roles");
    if (rolesEl) rolesEl.remove();
    var progressEl = card.querySelector(".comp-card-hire-progress");
    if (progressEl) progressEl.remove();
    var ribbonEl = card.querySelector(".comp-card-hire-ribbon");
    if (ribbonEl) ribbonEl.remove();
    card.classList.remove("is-focus");
  });
};

window.COMPETENCY_TAB_SLUGS = {
  overview: "Courses",
  fastrack: "Fastrack Sheet",
  assessments: "Assessments",
  placement: "Placement Journey",
  courses: "Topics Checklist",
};

window.getCompetencyTabLabel = function (def, key) {
  return COMPETENCY_TAB_SLUGS[key] || key;
};

window.getCompetencyTabKeys = function (def) {
  return COMPETENCY_TAB_KEYS.filter(function (key) {
    if (key === "assessments") return false;
    if (key === "placement") {
      if (
        typeof canSeePaceBadgeFeatures === "function" &&
        !canSeePaceBadgeFeatures()
      ) {
        return false;
      }
      if (typeof isPacePlacementJourneyCompetency === "function") {
        return isPacePlacementJourneyCompetency(def && def.id);
      }
      // Fallback until pace-placement-badges.js loads — only the badge tracks
      var id = def && def.id;
      return (
        id === "frontend" ||
        id === "backend" ||
        id === "programming-oops" ||
        id === "problem-solving-dsa" ||
        id === "gen-ai"
      );
    }
    if (key !== "courses") return true;
    if (!def) return false;
    if (def.comingSoon) return false;
    if (def.id === "data-science-ml" || def.id === "cloud-devops") return false;
    if (typeof isCatalogCompetency === "function" && isCatalogCompetency(def.id)) {
      return false;
    }
    return true;
  });
};

window.COMPETENCY_TAB_KEYS = [
  "overview",
  "fastrack",
  "assessments",
  "placement",
  "courses",
];

window.renderCompOverviewPanel = function (def) {
  if (def && def.comingSoon) {
    return (
      '<div class="comp-ov-wrap">' +
      '<div class="comp-ca-coming-soon">' +
      '<h2 class="comp-ca-coming-soon-title">Coming Soon!</h2>' +
      '<p class="comp-ca-coming-soon-copy">Courses for this competency will be available soon.</p>' +
      "</div></div>"
    );
  }
  var grid =
    typeof renderCompOverviewCourseGrid === "function"
      ? renderCompOverviewCourseGrid(def)
      : "";
  return (
    '<div class="comp-ov-wrap">' +
    '<section class="comp-detail-courses-section">' +
    '<h2 class="comp-detail-section-title">Levels &amp; Courses</h2>' +
    grid +
    "</section>" +
    "</div>"
  );
};

window.PACE_HI_PAGE_TITLE = "Find Companies That Match Your Skills";

window.PACE_ASSESSMENTS_SOON_COPY = [
  "Assessments to verify your competency levels are expected to launch - Launching Soon !",
  'Verified competencies unlock your target package. <a href="/hiring-intelligence" target="_top" class="comp-ca-coming-soon-link">see who\u2019s hiring</a>.',
];

window.renderAssessmentsSoonCopyHtml = function (copy) {
  copy = copy || window.PACE_ASSESSMENTS_SOON_COPY;
  if (Array.isArray(copy)) {
    return copy
      .map(function (line) {
        return '<p class="comp-ca-coming-soon-copy">' + line + "</p>";
      })
      .join("");
  }
  return '<p class="comp-ca-coming-soon-copy">' + copy + "</p>";
};

window.renderAssessmentsComingSoon = function (opts) {
  opts = opts || {};
  var extraClass = "";
  if (opts.compact) extraClass += " comp-ca-coming-soon--compact";
  if (opts.inline) extraClass += " comp-ca-coming-soon--inline";
  var useDark = opts.dark === true;
  if (useDark) extraClass += " comp-ca-coming-soon--dark";
  var copyHtml = renderAssessmentsSoonCopyHtml(opts.copy);
  var tagHtml = useDark
    ? '<span class="comp-ca-coming-soon-tag">Launching Soon !</span>'
    : '<div class="comp-ca-coming-soon-icon" aria-hidden="true">🚧</div>';
  var inner =
    '<div class="comp-ca-coming-soon' +
    extraClass +
    (opts.cardClass ? " " + opts.cardClass : "") +
    '">' +
    tagHtml +
    '<h2 class="comp-ca-coming-soon-title">Coming Soon!</h2>' +
    copyHtml +
    "</div>";
  if (opts.wrapped === false) return inner;
  return (
    '<section class="comp-ca-page comp-ca-page--soon">' + inner + "</section>"
  );
};

window.renderCompAssessmentsPanel = function () {
  return (
    '<div class="comp-assess-panel comp-assess-panel--soon">' +
    '<div class="pa-assess-soon-wrap">' +
    renderAssessmentsComingSoon({ wrapped: false, cardClass: "pa-coming-soon" }) +
    "</div></div>"
  );
};

window.getCompetencyDescription = function (def) {
  if (!def) return "";
  if (def.description) return def.description;
  if (def.footer) return def.footer;
  if (def.subtitle) return def.subtitle;
  return "";
};

window.renderCompDetailHeroStrip = function (def, status) {
  var meta =
    typeof renderCompOverviewMetaStrip === "function"
      ? renderCompOverviewMetaStrip(def)
      : "";
  var stats =
    typeof renderCompOverviewHeroStats === "function"
      ? renderCompOverviewHeroStats(def)
      : "";
  var desc = getCompetencyDescription(def);

  return (
    '<header class="comp-detail-hero">' +
    '<div class="comp-detail-hero-inner">' +
    '<div class="comp-detail-hero-top">' +
    '<div class="comp-detail-hero-copy">' +
    "<h1 class=\"comp-detail-hero-title\">" +
    def.name +
    "</h1>" +
    (desc ? '<p class="comp-detail-hero-sub">' + desc + "</p>" : "") +
    "</div>" +
    stats +
    "</div>" +
    meta +
    "</div></header>"
  );
};

window.renderCompCoursesPanel = function (def, subtabId) {
  if (typeof isCatalogCompetency === "function" && isCatalogCompetency(def.id)) {
    return (
      '<div class="comp-tab-card">' +
      "<h3>Fastrack Sheet</h3>" +
      '<p class="comp-tab-muted">Open the <strong>Fastrack Sheet</strong> tab for the curated question track.</p></div>'
    );
  }
  var checklist =
    typeof renderCompChecklist === "function"
      ? renderCompChecklist(def, subtabId)
      : "";
  return (
    '<div class="comp-ov-dual-col comp-ov-dual-col--track">' +
    '<div class="comp-assess-head">' +
    '<h2 class="comp-detail-section-title">Topics Checklist</h2>' +
    '<p class="comp-tab-muted">Track topic completion by level.</p>' +
    "</div>" +
    checklist +
    "</div>"
  );
};

window.renderCompCompaniesPanel = function (def, status) {
  var eligible = status === "verified";
  var companies = def.companies || [];

  var cards = companies
    .map(function (c) {
      return (
        '<div class="comp-co-card">' +
        '<div class="comp-co-head">' +
        '<div class="comp-co-logo" style="background:' +
        c.bg +
        '">' +
        c.logo +
        "</div>" +
        "<div><div class=\"comp-co-name\">" +
        c.name +
        '</div><div class="comp-co-pkg">' +
        def.packageRange +
        "</div></div></div>" +
        '<span class="comp-co-eligible ' +
        (eligible ? "is-unlocked" : "") +
        '">' +
        (eligible ? "✓ Eligible now" : "🔒 Verify competency to unlock") +
        "</span></div>"
      );
    })
    .join("");

  return (
    '<div class="comp-tab-card">' +
    "<h3>Companies you can unlock</h3>" +
    '<p class="comp-tab-muted">Based on verifying <strong>' +
    def.name +
    "</strong>. Package range <strong>" +
    def.packageRange +
    "</strong> · " +
    def.rolesCount +
    " open roles.</p></div>" +
    '<div class="comp-co-grid">' +
    (cards || '<p class="comp-tab-muted">No companies listed yet.</p>') +
    "</div>"
  );
};

window.renderCompetencyTabPage = function (id, tabSlug, subtabSlug) {
  var def = getCompetencyDef(id);
  if (!def) return "<p>Competency not found.</p>";
  tabSlug = tabSlug || "overview";
  if (tabSlug === "assessments") tabSlug = "overview";
  if (tabSlug === "companies" || COMPETENCY_TAB_KEYS.indexOf(tabSlug) < 0) tabSlug = "overview";
  if (
    typeof isCatalogCompetency === "function" &&
    isCatalogCompetency(def.id) &&
    tabSlug === "courses"
  ) {
    tabSlug = "overview";
  }
  // Placement Journey only for Frontend / Backend / SE / DSA badge tracks
  if (
    tabSlug === "placement" &&
    typeof getCompetencyTabKeys === "function" &&
    getCompetencyTabKeys(def).indexOf("placement") < 0
  ) {
    tabSlug = "overview";
  }

  var activeSub =
    subtabSlug ||
    (tabSlug === "courses" ? getCompetencySubtabFromUrl() : null) ||
    getDefaultCompetencySubtab(def);

  var panels = {
    overview: renderCompOverviewPanel(def),
    fastrack: def.comingSoon
      ? '<div class="comp-ca-coming-soon"><h2 class="comp-ca-coming-soon-title">Coming Soon!</h2><p class="comp-ca-coming-soon-copy">Fastrack Sheet for this competency will be available soon.</p></div>'
      : typeof renderCompFastrackPanel === "function"
        ? renderCompFastrackPanel(def)
        : '<p class="comp-tab-muted">Fastrack Sheet coming soon.</p>',
    placement:
      typeof renderCompPlacementPanel === "function"
        ? renderCompPlacementPanel(def)
        : '<p class="comp-tab-muted">Placement Journey coming soon.</p>',
    courses: def.comingSoon
      ? '<div class="comp-ca-coming-soon"><h2 class="comp-ca-coming-soon-title">Coming Soon!</h2><p class="comp-ca-coming-soon-copy">Courses for this competency will be available soon.</p></div>'
      : renderCompCoursesPanel(def, activeSub),
  };

  var tabKeys = getCompetencyTabKeys(def);

  var tabsHtml = tabKeys
    .map(function (key) {
      return (
        '<button type="button" class="comp-tab' +
        (key === tabSlug ? " active" : "") +
        '" role="tab" aria-selected="' +
        (key === tabSlug ? "true" : "false") +
        '" data-comp-tab="' +
        key +
        '">' +
        getCompetencyTabLabel(def, key) +
        "</button>"
      );
    })
    .join("");

  var subtabsHtml = "";
  if (
    def.subtabs &&
    def.subtabs.length &&
    tabSlug === "courses" &&
    typeof isCatalogCompetency === "function" &&
    !isCatalogCompetency(def.id)
  ) {
    subtabsHtml =
      '<div class="comp-subtabs" role="tablist" aria-label="Competency areas">' +
      def.subtabs
        .map(function (st) {
          return (
            '<button type="button" class="comp-subtab' +
            (st.id === activeSub ? " active" : "") +
            '" role="tab" aria-selected="' +
            (st.id === activeSub ? "true" : "false") +
            '" data-comp-subtab="' +
            st.id +
            '">' +
            st.label +
            "</button>"
          );
        })
        .join("") +
      "</div>";
  }

  var panelsHtml = tabKeys
    .map(function (key) {
      return (
        '<div class="comp-tab-panel' +
        (key === tabSlug ? " active" : "") +
        '" role="tabpanel" data-comp-panel="' +
        key +
        '">' +
        (key === "courses" ? subtabsHtml : "") +
        panels[key] +
        "</div>"
      );
    })
    .join("");

  return (
    '<div class="comp-detail-page" data-comp-page="' +
    id +
    '">' +
    '<a href="/competencies" target="_top" class="comp-back">← All competencies</a>' +
    renderCompDetailHeroStrip(def, status) +
    '<div class="comp-tabs" role="tablist">' +
    tabsHtml +
    "</div>" +
    panelsHtml +
    "</div>"
  );
};

window.setCompetencyTabRoute = function (compId, tabSlug, subtabSlug, focusSlug) {
  tabSlug = tabSlug || "overview";
  var qs = "?c=" + encodeURIComponent(compId);
  if (tabSlug !== "overview") qs += "&tab=" + encodeURIComponent(tabSlug);
  if (subtabSlug && tabSlug === "courses") qs += "&sub=" + encodeURIComponent(subtabSlug);
  if (focusSlug && tabSlug === "courses") qs += "&focus=" + encodeURIComponent(focusSlug);
  try {
    if (window.location.pathname.indexOf("competencies") >= 0) {
      var htmlPath = window.location.pathname.indexOf(".html") >= 0 ? window.location.pathname : "/competencies.html";
      window.history.replaceState(null, "", htmlPath + qs);
    }
    if (window.top && window.top !== window && String(window.top.location.pathname).indexOf("competencies") >= 0) {
      window.top.history.replaceState(null, "", "/competencies" + qs);
    }
  } catch (e) {}
  if (typeof setCompetencyNavRoute === "function") setCompetencyNavRoute(compId);
};

window.initCompetencyTabPage = function (compId, tabSlug, subtabSlug) {
  var root = document.getElementById("comp-root");
  if (!root) return;
  var def = getCompetencyDef(compId);
  var focusSlug = typeof getCompFocusFromUrl === "function" ? getCompFocusFromUrl() : null;

  function applyChecklistFocus() {
    if (focusSlug && typeof focusCompChecklistGroup === "function") {
      focusCompChecklistGroup(root, focusSlug);
    }
  }

  function activateTab(tab) {
    root.querySelectorAll(".comp-tab").forEach(function (b) {
      var active = b.getAttribute("data-comp-tab") === tab;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    root.querySelectorAll(".comp-tab-panel").forEach(function (panel) {
      panel.classList.toggle("active", panel.getAttribute("data-comp-panel") === tab);
    });
    setCompetencyTabRoute(
      compId,
      tab,
      tab === "courses" ? subtabSlug || getDefaultCompetencySubtab(def) : null,
      tab === "courses" ? focusSlug : null
    );
    if (typeof trackPaceTabClick === "function") {
      trackPaceTabClick("competency:" + compId, tab);
    }
    if (tab === "courses") {
      setTimeout(applyChecklistFocus, 60);
    }
    if (tab === "fastrack") {
      initCompChecklist(root, compId);
    }
  }

  function activateSubtab(sub) {
    subtabSlug = sub;
    var coursesPanel = root.querySelector('[data-comp-panel="courses"]');
    if (coursesPanel && def) {
      var subBar = coursesPanel.querySelector(".comp-subtabs");
      var checklistHost = coursesPanel.querySelector(".comp-checklist-wrap");
      if (checklistHost) {
        checklistHost.outerHTML = renderCompChecklist(def, sub);
        initCompChecklist(root, compId);
      } else if (subBar) {
        coursesPanel.insertAdjacentHTML(
          "beforeend",
          renderCompChecklist(def, sub)
        );
        initCompChecklist(root, compId);
      }
      coursesPanel.querySelectorAll(".comp-subtab").forEach(function (btn) {
        var active = btn.getAttribute("data-comp-subtab") === sub;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
    }
    setCompetencyTabRoute(compId, "courses", sub, focusSlug);
    setTimeout(applyChecklistFocus, 60);
  }

  root.querySelectorAll(".comp-tab").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var tab = btn.getAttribute("data-comp-tab");
      activateTab(tab);
    });
  });

  root.querySelectorAll(".comp-subtab").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activateSubtab(btn.getAttribute("data-comp-subtab"));
    });
  });

  initCompChecklist(root, compId);
  if (typeof initCompOverviewCourses === "function") initCompOverviewCourses(root);
  if (typeof wireCompetencyCertificateCards === "function") {
    wireCompetencyCertificateCards(root);
  }
  if (typeof wirePlacementJourneyPanel === "function") {
    wirePlacementJourneyPanel(root);
  }
  if (tabSlug === "courses") {
    setTimeout(applyChecklistFocus, 60);
  }
  if (typeof setCompetencyNavRoute === "function") setCompetencyNavRoute(compId);
};

window.getPortalCardEmoji = function (type, title) {
  if (type === "resource") return "📎";
  var t = (title || "").toLowerCase();
  if (t.indexOf("react") >= 0 || t.indexOf("javascript") >= 0) return "⚛";
  if (t.indexOf("html") >= 0 || t.indexOf("css") >= 0) return "🎨";
  if (t.indexOf("assessment") >= 0 || t.indexOf("mock") >= 0) return "✓";
  if (t.indexOf("array") >= 0 || t.indexOf("dsa") >= 0 || t.indexOf("tree") >= 0) return "◎";
  if (t.indexOf("api") >= 0 || t.indexOf("node") >= 0) return "⚙";
  if (t.indexOf("ai") >= 0 || t.indexOf("llm") >= 0) return "✦";
  return type === "course" ? "📘" : "📎";
};

window.renderPortalItemCard = function (item, type, theme) {
  var emoji = getPortalCardEmoji(type, item.title);
  var lbl = type === "course" ? "Course" : "Resource";
  return (
    '<a href="' +
    getPortalUrl(item.portalPath) +
    '" target="_blank" rel="noopener noreferrer" class="comp-mini-card comp-mini-' +
    type +
    " comp-mini-theme-" +
    theme +
    '" title="Opens in new tab">' +
    '<div class="comp-mini-visual"><span class="comp-mini-lbl">' +
    lbl +
    "</span><span class=\"comp-mini-ico\">" +
    emoji +
    "</span></div>" +
    '<div class="comp-mini-body">' +
    '<h4 class="comp-mini-title">' +
    item.title +
    "</h4>" +
    '<span class="comp-mini-open">Open in portal <span aria-hidden="true">↗</span></span>' +
    "</div></a>"
  );
};

window.renderPortalCardGrid = function (items, type, theme) {
  if (!items || !items.length) {
    return '<p class="comp-mini-empty">Nothing here yet.</p>';
  }
  return (
    '<div class="comp-mini-grid">' +
    items
      .map(function (item) {
        return renderPortalItemCard(item, type, theme);
      })
      .join("") +
    "</div>"
  );
};

window.renderSubLevelTabs = function (lv, def) {
  var tabId = def.id + "-lv" + lv.n;
  return (
    '<div class="comp-sl-tabs" role="tablist" aria-label="' +
    lv.name +
    ' content">' +
    '<button type="button" class="comp-sl-tab is-active" role="tab" aria-selected="true" data-sl-tab="courses" data-sl-for="' +
    tabId +
    '">Courses <span class="comp-sl-count">' +
    (lv.courses ? lv.courses.length : 0) +
    "</span></button>" +
    '<button type="button" class="comp-sl-tab" role="tab" aria-selected="false" data-sl-tab="resources" data-sl-for="' +
    tabId +
    '">Resources <span class="comp-sl-count">' +
    (lv.resources ? lv.resources.length : 0) +
    "</span></button></div>" +
    '<div class="comp-sl-panel is-active" role="tabpanel" data-sl-panel="courses" data-sl-for="' +
    tabId +
    '">' +
    renderPortalCardGrid(lv.courses, "course", def.iconTheme) +
    "</div>" +
    '<div class="comp-sl-panel" role="tabpanel" data-sl-panel="resources" data-sl-for="' +
    tabId +
    '" hidden>' +
    renderPortalCardGrid(lv.resources, "resource", def.iconTheme) +
    "</div>"
  );
};

window.initSubLevelTabs = function (root) {
  root = root || document;
  root.querySelectorAll(".comp-sl-tab").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var tab = btn.getAttribute("data-sl-tab");
      var forId = btn.getAttribute("data-sl-for");
      var sublevel = btn.closest(".comp-sublevel");
      if (!sublevel || !tab) return;
      sublevel.querySelectorAll('.comp-sl-tab[data-sl-for="' + forId + '"]').forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      sublevel.querySelectorAll('.comp-sl-panel[data-sl-for="' + forId + '"]').forEach(function (panel) {
        var show = panel.getAttribute("data-sl-panel") === tab;
        panel.hidden = !show;
        panel.classList.toggle("is-active", show);
      });
    });
  });
};

window.renderCompetencyGrid = function () {
  var list =
    window.__PACE_ADMIN_COMPETENCY_CARDS &&
    window.__PACE_ADMIN_COMPETENCY_CARDS.length
      ? window.__PACE_ADMIN_COMPETENCY_CARDS
      : COMPETENCY_ENGINE.competencies;
  return list.map(renderCompetencyCard).join("");
};

/** Apply published admin competency cards onto the student hub grid. */
window.applyAdminCompetencyCards = function (cards) {
  cards = cards || [];
  if (!cards.length) {
    window.__PACE_ADMIN_COMPETENCY_CARDS = null;
    return;
  }
  var byId = {};
  (COMPETENCY_ENGINE.competencies || []).forEach(function (c) {
    byId[c.id] = c;
  });
  window.__PACE_ADMIN_COMPETENCY_CARDS = cards.map(function (card) {
    var base = byId[card.id] ? Object.assign({}, byId[card.id]) : { id: card.id, levels: [] };
    base.id = card.id;
    base.name = card.title || base.name;
    base.iconKey = card.iconKey || base.iconKey;
    base.iconTheme = card.iconTheme || base.iconTheme || 'blue';
    base.coursesTotal = card.coursesCount != null ? card.coursesCount : base.coursesTotal;
    base.packageTags = card.packageTags || base.packageTags || [];
    base.footer = card.shortDescription || base.footer || '';
    base.shortDescription = card.shortDescription || '';
    base.moreUrl = card.moreUrl || base.moreUrl || ('/competencies?c=' + encodeURIComponent(card.id));
    base.comingSoon = !!card.comingSoon;
    return base;
  });
};

window.fetchAndApplyCompetencyCards = async function () {
  try {
    var base = window.PACE_API_BASE || location.origin;
    var res = await fetch(base + '/api/competency-cards', {
      headers: { Accept: 'application/json' },
    });
    var data = await res.json().catch(function () {
      return {};
    });
    if (!res.ok) return;
    applyAdminCompetencyCards((data && data.cards) || []);
  } catch (e) {}
};

window.renderPortalLinks = function (items, type) {
  if (!items || !items.length) return "";
  var icon = type === "course" ? "📘" : "📎";
  var label = type === "course" ? "Courses" : "Resources";
  return (
    '<div class="comp-portal-group">' +
    '<div class="comp-portal-label">' +
    icon +
    " " +
    label +
    "</div>" +
    '<ul class="comp-portal-list">' +
    items
      .map(function (item) {
        return (
          '<li><a href="' +
          getPortalUrl(item.portalPath) +
          '" target="_blank" rel="noopener noreferrer" class="comp-portal-link">' +
          item.title +
          '<span class="comp-portal-ext" aria-hidden="true">↗</span></a></li>'
        );
      })
      .join("") +
    "</ul></div>"
  );
};

window.renderSubLevelBlock = function (lv, prog, currentLevel, def) {
  var done = prog.points >= lv.points;
  var prevPoints = lv.n > 1 ? def.levels[lv.n - 2].points : 0;
  var isCurrent = !done && prog.points < lv.points && prog.points >= prevPoints;
  var cls = done ? "done" : isCurrent ? "current" : "locked";
  var levelPct = done ? 100 : isCurrent ? Math.min(100, Math.round(((prog.points - prevPoints) / (lv.points - prevPoints)) * 100)) : 0;

  return (
    '<div class="comp-sublevel comp-sublevel-' +
    cls +
    '">' +
    '<div class="comp-sublevel-head">' +
    '<span class="comp-sublevel-badge">' +
    lv.shortName +
    "</span>" +
    "<div class=\"comp-sublevel-title-wrap\"><h3 class=\"comp-sublevel-title\">" +
    lv.name +
    '</h3><span class="comp-sublevel-pts">' +
    lv.points +
    " pts to complete</span></div>" +
    (done ? '<span class="comp-lv-check">✓ Done</span>' : isCurrent ? '<span class="comp-sublevel-now">In progress</span>' : "") +
    "</div>" +
    '<div class="comp-progress-row"><div class="comp-progress-bar"><div class="comp-progress-fill" style="width:' +
    levelPct +
    '%"></div></div><span class="comp-pct">' +
    (done ? "100" : levelPct) +
    "%</span></div>" +
    '<div class="comp-sublevel-content">' +
    renderSubLevelTabs(lv, def) +
    "</div></div>"
  );
};

window.renderCompetencyDetail = function (id) {
  var def = getCompetencyDef(id);
  if (!def) return "<p>Competency not found.</p>";
  var prog = getCompetencyProgress(id);
  var status = getCompetencyStatus(id);
  var level = getCompetencyLevel(id);

  var levelsHtml = def.levels
    .map(function (lv) {
      return renderSubLevelBlock(lv, prog, level, def);
    })
    .join("");

  return (
    '<div class="comp-detail">' +
    '<a href="/competencies" target="_top" class="comp-back">← All competencies</a>' +
    '<div class="comp-detail-head">' +
    (typeof renderCompetencyIcon === "function"
      ? renderCompetencyIcon(def, "detail")
      : '<span class="comp-card-icon comp-detail-icon">' +
        String(def.icon || "")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;") +
        "</span>") +
    "<div><h1>" +
    def.name +
    "</h1>" +
    getStatusBadgeHtml(status, { def: def }) +
    '<p class="comp-detail-pts"><strong>' +
    prog.points +
    "</strong> points · " +
    getCurrentSubLevelName(id) +
    " · " +
    level +
    " / " +
    def.levels.length +
    " sub-levels</p></div></div>" +
    '<p class="comp-portal-note">Opens in a <strong>new portal tab</strong> — <a href="' +
    getPortalUrl("/") +
    '" target="_blank" rel="noopener noreferrer">NxtWave learning portal ↗</a></p>' +
    '<h2 class="comp-subhead">Sub-levels: Essentials → Fundamentals → Advanced</h2>' +
    '<p class="comp-subcopy">Complete courses in the portal to earn points. Each sub-level has courses and resources — open them in the NxtWave portal to continue learning.</p>' +
    '<div class="comp-sublevels-list">' +
    levelsHtml +
    "</div>" +
    '<div class="comp-detail-actions">' +
    '<a href="' +
    getPortalUrl("/course-library") +
    '" target="_blank" rel="noopener noreferrer" class="comp-btn-primary">Open course library in portal ↗</a>' +
    '<a href="' +
    def.trackHref +
    '" target="_top" class="comp-btn-outline">PACE track view →</a>' +
    "</div></div>"
  );
};

window.renderCompRoadTag = function (id, state) {
  var name = getCompetencyTagName(id);
  var icon = state === "cleared" ? "✓ " : "";
  return (
    '<span class="comp-road-tag comp-road-tag-' +
    state +
    '" title="' +
    (getCompetencyDef(id) || {}).name +
    '">' +
    icon +
    name +
    "</span>"
  );
};

window.renderRoadTagList = function (ids, state) {
  if (!ids || !ids.length) {
    return '<span class="comp-road-empty">—</span>';
  }
  return ids.map(function (id) {
    return renderCompRoadTag(id, state);
  }).join("");
};

window.renderPlacementRoadmap = function () {
  var state = getRoadmapState();
  var current = state.currentTier;
  var next = state.nextTier;
  var focusCleared = current ? current.cleared : state.verifiedIds;
  var focusPending = next ? next.pending : [];

  var trackHtml = state.tiers
    .map(function (tier, i) {
      var nodeCls = "comp-road-node";
      if (tier.eligible) nodeCls += " done";
      if (i === state.currentIdx) nodeCls += " current";
      if (i === state.nextIdx) nodeCls += " next";
      var dot = tier.eligible ? "✓" : i + 1;
      var you =
        i === state.currentIdx
          ? '<span class="comp-road-you">You are here</span>'
          : i === state.nextIdx
            ? '<span class="comp-road-next-lbl">Next</span>'
            : "";
      var connector =
        i < state.tiers.length - 1
          ? '<div class="comp-road-connector' +
            (tier.eligible ? " done" : "") +
            '"></div>'
          : "";
      return (
        '<div class="' +
        nodeCls +
        '">' +
        '<div class="comp-road-dot">' +
        dot +
        "</div>" +
        '<div class="comp-road-lpa">' +
        tier.lpa +
        "</div>" +
        '<div class="comp-road-tier-lbl">' +
        tier.label +
        "</div>" +
        you +
        "</div>" +
        connector
      );
    })
    .join("");

  var headline = current
    ? 'Eligible for <strong>' + current.lpa + "</strong>"
  : "Start verifying competencies";
  var subline = next
    ? 'Next tier · <strong>' + next.lpa + "</strong>"
    : current
      ? "Highest tier unlocked 🎉"
      : "Verify any competency to unlock your first package";

  return (
    '<div class="comp-roadmap">' +
    '<div class="comp-roadmap-head">' +
    "<div>" +
    '<p class="comp-roadmap-kicker">Placement roadmap</p>' +
    '<p class="comp-roadmap-now">' +
    headline +
    "</p>" +
    '<p class="comp-roadmap-sub">' +
    subline +
    "</p></div>" +
    '<div class="comp-road-legend">' +
    '<span class="comp-road-tag comp-road-tag-cleared">✓ Cleared</span>' +
    '<span class="comp-road-tag comp-road-tag-pending">To verify</span>' +
    "</div></div>" +
    '<div class="comp-road-track">' +
    trackHtml +
    "</div>" +
    '<div class="comp-road-focus">' +
    '<div class="comp-road-panel">' +
    '<span class="comp-road-panel-lbl">Cleared</span>' +
    '<div class="comp-road-tags">' +
    renderRoadTagList(focusCleared, "cleared") +
    "</div></div>" +
    (next
      ? '<div class="comp-road-panel comp-road-panel-next">' +
        '<span class="comp-road-panel-lbl">Still to verify for ' +
        next.lpa +
        "</span>" +
        '<div class="comp-road-tags">' +
        renderRoadTagList(focusPending, "pending") +
        "</div></div>"
      : "") +
    "</div></div>"
  );
};

window.renderEligiblePackages = function () {
  return renderPlacementRoadmap();
};

window.renderDashboardCompetencySummary = function () {
  var verified = getVerifiedCompetencyCount();
  var focus = COMPETENCY_ENGINE.competencies.find(function (c) {
    return c.focus;
  });
  var focusProg = focus ? getCompetencyProgress(focus.id) : null;
  var pkgs = getEligiblePackages().filter(function (p) {
    return p.eligible;
  });
  return (
    '<div class="comp-dash-summary">' +
    '<div class="comp-dash-stat"><span class="comp-dash-val">' +
    verified +
    '</span><span class="comp-dash-lbl">Verified</span></div>' +
    '<div class="comp-dash-stat"><span class="comp-dash-val">' +
    getStudentCompetencyPoints() +
    '</span><span class="comp-dash-lbl">Competency pts</span></div>' +
    '<div class="comp-dash-stat"><span class="comp-dash-val">' +
    (pkgs.length ? pkgs[pkgs.length - 1].lpa : "—") +
    '</span><span class="comp-dash-lbl">Top eligible pkg</span></div>' +
    (focus && focusProg
      ? '<a href="/competencies?c=' +
        focus.id +
        '" target="_top" class="comp-dash-focus">Focus: ' +
        focus.name +
        " →</a>"
      : "") +
    "</div>"
  );
};

if (typeof refreshPaceNav === "function") refreshPaceNav();
