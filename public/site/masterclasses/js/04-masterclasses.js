/* Free Masterclasses & Hands-On Workshops listing.
   ─ To add a session, copy an entry in SESSIONS and edit it. ─
   kind:    "masterclass" or "workshop"
   status:  "upcoming" or "past"
   date:    "2027-01-09T19:00" (WAT, 24-hour) or null when the date isn't announced yet
   topic:   ai | data | software | engineering | product | career
   level:   Beginner | Intermediate | Advanced
   length:  shown on the card, e.g. "1 hour", "Live & Hands-On", "Half day"
   register: link to the registration page (leave "" to show "Get Notified" via WhatsApp)
   replay:  link to the recording for past sessions (shows "Watch Replay")
   instructor / role: leave instructor "" while it's being confirmed */
(function () {
  var SESSIONS = [
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": "2027-01-09T19:00",
    "length": "Live & Hands-On",
    "topic": "data",
    "level": "Beginner",
    "title": "Learn to Think Like a Data Analyst & Build Your Own AI Analyst Agents.",
    "instructor": "Muhammad Jamilu",
    "role": "Instructor, Data Analytics & AI",
    "register": "/data-analytics-masterclass"
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "Live session",
    "topic": "ai",
    "level": "Beginner",
    "title": "How to Become the Kind of AI/ML Engineer Companies Actually Want to Hire in 2027.",
    "instructor": "",
    "role": "AI/ML Engineering",
    "register": "/ai-ml-engineering-masterclass"
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "Live session",
    "topic": "product",
    "level": "Beginner",
    "title": "What an AI Product Manager Actually Does, and How to Become One in 2027.",
    "instructor": "",
    "role": "AI Product Management",
    "register": "/ai-product-management-masterclass"
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "Live session",
    "topic": "ai",
    "level": "Intermediate",
    "title": "Breaking Into AI Forward Deployed Engineering: From Client Problem to Production AI.",
    "instructor": "",
    "role": "AI Forward Deployed Engineering",
    "register": "/ai-forward-deployed-engineering-masterclass"
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "product",
    "level": "Beginner",
    "title": "What’s Inside Our AI-First Product Management Fellowship? Ask the Ayonaire Team",
    "instructor": "",
    "role": "AI Product Management",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "data",
    "level": "Beginner",
    "title": "What’s Inside Our AI-Native Data Engineering Fellowship? Ask the Ayonaire Team",
    "instructor": "",
    "role": "Data Analytics",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "ai",
    "level": "Beginner",
    "title": "Build Your AI Job-Hunting Agent with Vibe Coding in 1 Hour",
    "instructor": "",
    "role": "AI Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "3 hours",
    "topic": "ai",
    "level": "Intermediate",
    "title": "Create Your Own Claude Skills and Turn Them into AI Agents",
    "instructor": "",
    "role": "AI Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "product",
    "level": "Beginner",
    "title": "Build, Vibe Code or Mock: What to Do and When in Your Startup Journey",
    "instructor": "",
    "role": "AI Product Management",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "ai",
    "level": "Beginner",
    "title": "Beyond the Chat: Create, Collaborate, Present and Visualise Using Claude",
    "instructor": "",
    "role": "AI Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "data",
    "level": "Intermediate",
    "title": "RAG for Analytics: Ask Questions of Your Own Dataset Using AI",
    "instructor": "",
    "role": "Data Analytics",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "ai",
    "level": "Beginner",
    "title": "No-Code + Vibe Coding: Build Real AI Agents & Software in 1 Hour",
    "instructor": "",
    "role": "AI Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "career",
    "level": "Beginner",
    "title": "Learn Better, Read Better, Think Better: Meta-Skills for the AI Era",
    "instructor": "",
    "role": "Career Advisory",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "90 minutes",
    "topic": "ai",
    "level": "Intermediate",
    "title": "Agent Skills + MCP: Don’t Build Agents, Build Skills",
    "instructor": "",
    "role": "AI Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "career",
    "level": "Beginner",
    "title": "Build Your Portfolio Website Live in 1 Hour (No Coding)",
    "instructor": "",
    "role": "Career Advisory",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "ai",
    "level": "Intermediate",
    "title": "Build Your Browser AI Agent: Persona, Memory & Tool Calling",
    "instructor": "",
    "role": "AI Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "career",
    "level": "Beginner",
    "title": "How a Community of AI and Data Professionals Lands Jobs Together",
    "instructor": "",
    "role": "Career Advisory",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "software",
    "level": "Beginner",
    "title": "Build Your Own Invoicing App: VAT, Multi-Company Billing and Payment Tracking",
    "instructor": "",
    "role": "Software Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "ai",
    "level": "Advanced",
    "title": "Beyond LLMs: Build a Hybrid AI Agent with Generative and Decision Models",
    "instructor": "",
    "role": "AI Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "ai",
    "level": "Advanced",
    "title": "RAG That Hallucinates: Diagnosing and Fixing a Retrieval System Live",
    "instructor": "",
    "role": "AI Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "career",
    "level": "Beginner",
    "title": "Live Portfolio Reviews for AI & Data Roles",
    "instructor": "",
    "role": "Career Advisory",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "data",
    "level": "Intermediate",
    "title": "MCP Explained: Connect an LLM to Your SQL Database and Power BI, Live",
    "instructor": "",
    "role": "Data Analytics",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "ai",
    "level": "Advanced",
    "title": "Cutting Your LLM Bill by 70%: Caching, Routing, Smaller Models and When Not to Bother",
    "instructor": "",
    "role": "AI Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "ai",
    "level": "Intermediate",
    "title": "Consulting Skills for Engineers: How AI FDEs Talk to Clients, Scope Work and Say No",
    "instructor": "",
    "role": "AI Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "ai",
    "level": "Advanced",
    "title": "Connect Your AI Agent to a Messy Enterprise App",
    "instructor": "",
    "role": "AI Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "data",
    "level": "Beginner",
    "title": "Presenting Numbers to Non-Tech Executives: The 10-Minute Analytics Story That Gets a Yes",
    "instructor": "",
    "role": "Data Analytics",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "data",
    "level": "Intermediate",
    "title": "Using AI vs Building With AI: How Data Analysts Move Up a Level",
    "instructor": "",
    "role": "Data Analytics",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "ai",
    "level": "Beginner",
    "title": "Build Your Own Claude Skills to Automate Recurring Creative Tasks",
    "instructor": "",
    "role": "AI Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "product",
    "level": "Beginner",
    "title": "The Ultimate AI Product Management Toolkit Every Product Manager Must Know in 2027",
    "instructor": "",
    "role": "AI Product Management",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "data",
    "level": "Intermediate",
    "title": "Build a Production Pipeline Live: Raw Files to a Medallion Lakehouse in 60 Minutes",
    "instructor": "",
    "role": "Data Analytics",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "product",
    "level": "Beginner",
    "title": "Responsible AI & UX Design",
    "instructor": "",
    "role": "AI Product Management",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "software",
    "level": "Advanced",
    "title": "Understanding Harness Engineering by Dissecting Claude Code’s Architecture",
    "instructor": "",
    "role": "Software Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "ai",
    "level": "Beginner",
    "title": "Physical AI Explained Simply: Robots, Sensors and the Future",
    "instructor": "",
    "role": "AI Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "ai",
    "level": "Beginner",
    "title": "AI Forward Deployed Engineer: The Fastest-Growing AI Role and How to Prepare for It",
    "instructor": "",
    "role": "AI Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "career",
    "level": "Beginner",
    "title": "Building a Personal Brand on LinkedIn",
    "instructor": "",
    "role": "Career Advisory",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "data",
    "level": "Beginner",
    "title": "The AI-Era Data Analyst: Career Guidance for Your Career Upgrade",
    "instructor": "",
    "role": "Data Analytics",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "ai",
    "level": "Advanced",
    "title": "Agentic AI System Design: Evals, Guardrails and Cost",
    "instructor": "",
    "role": "AI Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "data",
    "level": "Beginner",
    "title": "Your Next 90 Days in Data: What to Learn, What to Ship, Who to Talk To",
    "instructor": "",
    "role": "Data Analytics",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "product",
    "level": "Beginner",
    "title": "8 Skills Every AI Product Manager Needs to Get Hired in 2027",
    "instructor": "",
    "role": "AI Product Management",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "career",
    "level": "Beginner",
    "title": "Live CV & LinkedIn Reviews for AI & Data Roles",
    "instructor": "",
    "role": "Career Advisory",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "data",
    "level": "Beginner",
    "title": "Data Engineer Roadmap 2027: Databricks vs Snowflake vs Fabric, Which to Learn First",
    "instructor": "",
    "role": "Data Analytics",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "90 minutes",
    "topic": "product",
    "level": "Intermediate",
    "title": "Prototype Like an AI Product Manager: 90-Minute AI Agent Build",
    "instructor": "",
    "role": "AI Product Management",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "product",
    "level": "Beginner",
    "title": "Is AI Product Management the Right Career Track for You?",
    "instructor": "",
    "role": "AI Product Management",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "data",
    "level": "Beginner",
    "title": "Excel vs Power BI vs Python, with AI: One Messy Dataset, Same Report, Live",
    "instructor": "",
    "role": "Data Analytics",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "data",
    "level": "Beginner",
    "title": "3 Automations a Data Analyst Can Do to Save Time",
    "instructor": "",
    "role": "Data Analytics",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "ai",
    "level": "Beginner",
    "title": "Build Your First AI Agent in 60 Minutes, No Framework Hype",
    "instructor": "",
    "role": "AI Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "career",
    "level": "Beginner",
    "title": "Career Guidance for AI Engineers in 2027",
    "instructor": "",
    "role": "Career Advisory",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "career",
    "level": "Beginner",
    "title": "Career Guidance for Data Professionals in 2027",
    "instructor": "",
    "role": "Career Advisory",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "career",
    "level": "Beginner",
    "title": "Practical Career Tips for Women in Tech & AI",
    "instructor": "",
    "role": "Career Advisory",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "ai",
    "level": "Beginner",
    "title": "Learn Claude in 60 Minutes with Business Use Cases",
    "instructor": "",
    "role": "AI Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "data",
    "level": "Intermediate",
    "title": "Build Your First ETL in 60 Minutes with Databricks & AI",
    "instructor": "",
    "role": "Data Analytics",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "product",
    "level": "Beginner",
    "title": "AI Prototyping in 60 Minutes for Product Managers",
    "instructor": "",
    "role": "AI Product Management",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "90 minutes",
    "topic": "software",
    "level": "Advanced",
    "title": "Build a Production-Ready MCP Server in 90 Minutes",
    "instructor": "",
    "role": "Software Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "90 minutes",
    "topic": "data",
    "level": "Intermediate",
    "title": "Build Your First ETL in 60 Minutes with Microsoft Fabric & AI",
    "instructor": "",
    "role": "Data Analytics",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "90 minutes",
    "topic": "software",
    "level": "Beginner",
    "title": "Vibe Code a Chrome Extension Using Claude Code (No Coding Needed)",
    "instructor": "",
    "role": "Software Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "data",
    "level": "Beginner",
    "title": "Data Engineering: A Competitive Advantage for Data Analysts",
    "instructor": "",
    "role": "Data Analytics",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "ai",
    "level": "Beginner",
    "title": "Understanding Agentic AI by Building Agents",
    "instructor": "",
    "role": "AI Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "2 hours",
    "topic": "data",
    "level": "Beginner",
    "title": "The Art of User-Centric Power BI Dashboards",
    "instructor": "",
    "role": "Data Analytics",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "90 minutes",
    "topic": "ai",
    "level": "Beginner",
    "title": "Meet Your First AI Agent: A Gentle Introduction to AI Agents",
    "instructor": "",
    "role": "AI Engineering",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "career",
    "level": "Beginner",
    "title": "Improving Your Communication Skills for a Tech Career",
    "instructor": "",
    "role": "Career Advisory",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "90 minutes",
    "topic": "data",
    "level": "Beginner",
    "title": "Make Your Dashboard Look Unique",
    "instructor": "",
    "role": "Data Analytics",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "1 hour",
    "topic": "data",
    "level": "Beginner",
    "title": "Free Guidance for Taking Part in Data Challenges",
    "instructor": "",
    "role": "Data Analytics",
    "register": ""
    },
    {
    "kind": "masterclass",
    "status": "upcoming",
    "date": null,
    "length": "2 hours",
    "topic": "data",
    "level": "Beginner",
    "title": "Clear Your Confusions: Free Guidance by Data Analysts for Future Data Analysts",
    "instructor": "",
    "role": "Data Analytics",
    "register": ""
    },
    {
    "kind": "workshop",
    "status": "upcoming",
    "date": null,
    "length": "2 days",
    "topic": "data",
    "level": "Intermediate",
    "title": "Master Microsoft Fabric with AI in 2 Days (With Certificate)",
    "instructor": "",
    "role": "Data Analytics & Engineering",
    "register": ""
    },
    {
    "kind": "workshop",
    "status": "upcoming",
    "date": null,
    "length": "2 days",
    "topic": "ai",
    "level": "Advanced",
    "title": "Build a Multi-Agent System with MCP Tools and Agent Handoffs",
    "instructor": "",
    "role": "AI Engineering",
    "register": ""
    },
    {
    "kind": "workshop",
    "status": "upcoming",
    "date": null,
    "length": "2 hours",
    "topic": "ai",
    "level": "Intermediate",
    "title": "Build a Data Entry Agent with a Local LLM and an Accounting API",
    "instructor": "",
    "role": "AI Engineering",
    "register": ""
    },
    {
    "kind": "workshop",
    "status": "upcoming",
    "date": null,
    "length": "2 hours",
    "topic": "software",
    "level": "Beginner",
    "title": "LangChain 101: For Software Engineers",
    "instructor": "",
    "role": "Software Engineering",
    "register": ""
    },
    {
    "kind": "workshop",
    "status": "upcoming",
    "date": null,
    "length": "Half day",
    "topic": "data",
    "level": "Beginner",
    "title": "Create Your Own AI Analyst Agent From Scratch",
    "instructor": "",
    "role": "Data Analytics & AI",
    "register": ""
    }
    ];

  /* Instructor cards. sessions is counted from SESSIONS automatically. */
  var INSTRUCTORS = [
    { name: "Muhammad Jamilu", title: "Financial Data Analyst & Analytics Engineering Professional", org: "Ayonaire Academy",
      photo: "/images/masterclass/muhammad-jamilu.webp", profile: "" }
  ];

  /* Card photos by topic (the programme photos). They rotate so neighbouring cards differ. */
  var PHOTOS = { ai: ["fs-aiml", "agentic", "adv-prod-ai", "swe-to-ai", "genai-cloud", "ai-sysdesign", "ai-to-aifde", "aifde"], data: ["data-analytics", "data-eng"],
    product: ["ai-pm", "uiux-pm"], software: ["swe", "devops"], engineering: ["devops", "cyber"], career: ["genai-leaders", "aifde", "swe-to-ai"] };
  var WA = "https://wa.me/2349067835701?text=";
  var TABS = [["workshop", "Build Lab"], ["masterclass", "Free Masterclass"]];
  var PAGE = 9;
  var $ = function (id) { return document.getElementById(id); };
  var grid = $("mcGrid"); if (!grid) return;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var ic = function (n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-' + n + '"></use></svg>'; };
  var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function parts(d) { // date strings are WAT wall-clock times
    var m = /^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/.exec(d); if (!m) return null;
    var y = +m[1], mo = +m[2] - 1, da = +m[3], h = +m[4], mi = +m[5];
    var dow = new Date(Date.UTC(y, mo, da)).getUTCDay();
    var h12 = h % 12 || 12;
    return { day: DAYS[dow] + " " + da + " " + MON[mo] + " " + y, time: h12 + (mi ? ":" + (mi < 10 ? "0" : "") + mi : ":00") + " " + (h < 12 ? "AM" : "PM") + " WAT",
      ms: Date.UTC(y, mo, da, h - 1, mi) };
  }
  var now = Date.now();
  var seen = {};
  SESSIONS.forEach(function (s, i) {
    s.i = i; s.p = s.date ? parts(s.date) : null;
    var L = PHOTOS[s.topic] || PHOTOS.ai, k = seen[s.topic] = (seen[s.topic] || 0) + 1;
    s.img = s.img || "/site/assets/photos/programmes/" + L[(k - 1) % L.length] + ".jpg";
  });

  var wantLab = /workshop|lab/i.test(location.search + location.hash);
  var st = { tab: wantLab ? "workshop" : "masterclass", q: "", topic: "", avail: "", level: "", date: "", shown: PAGE };
  var TOPIC = { ai: "AI", data: "Data", software: "Software", engineering: "Engineering", product: "Product", career: "Careers" };

  $("mcTabs").innerHTML = TABS.map(function (t) {
    var n = SESSIONS.filter(function (s) { return s.kind === t[0]; }).length;
    return '<button type="button" role="tab" data-k="' + t[0] + '" aria-selected="' + (t[0] === st.tab) + '">' + t[1] + "<small>" + n + "</small></button>";
  }).join("");

  function match(s) {
    if (s.kind !== st.tab) return false;
    if (st.topic && s.topic !== st.topic) return false;
    if (st.avail && s.status !== st.avail) return false;
    if (st.level && s.level !== st.level) return false;
    if (st.date === "tba" && s.p) return false;
    if (st.date === "30" && !(s.p && s.p.ms - now < 30 * 864e5)) return false;
    if (st.date === "later" && !(s.p && s.p.ms - now >= 30 * 864e5)) return false;
    var q = st.q.trim().toLowerCase();
    if (q && [s.title, s.instructor, s.role, TOPIC[s.topic], s.level].join(" ").toLowerCase().indexOf(q) < 0) return false;
    return true;
  }
  function order(a, b) { // dated upcoming first (soonest), then date TBA, then past
    var r = function (s) { return s.status === "past" ? 2 : s.p ? 0 : 1; };
    return r(a) - r(b) || (a.p && b.p ? a.p.ms - b.p.ms : 0) || a.i - b.i;
  }
  function cta(s) {
    if (s.status === "past") return s.replay ? '<a class="mc-cta mc-cta-s" href="' + esc(s.replay) + '">Watch Replay' + ic("play") + "</a>" : '<span class="mc-cta mc-cta-off">Replay coming soon</span>';
    if (s.register) return '<a class="mc-cta" href="' + esc(s.register) + '">Register Free' + ic("arrow") + "</a>";
    return '<a class="mc-cta mc-cta-s" href="' + WA + encodeURIComponent("Hello Ayonaire, please notify me when this session is scheduled: " + s.title) + '" target="_blank" rel="noopener">Get Notified' + ic("arrow") + "</a>";
  }
  function card(s) {
    var label = (s.kind === "workshop" ? "Build Lab · " : "Online · ") + (s.status === "past" ? "Past" : "Upcoming");
    return '<article class="mc-card mc-t-' + s.topic + '">' +
      '<div class="mc-img"><img src="' + esc(s.img) + '" alt="" loading="lazy" decoding="async"></div>' +
      '<div class="mc-top"><span class="mc-badge' + (s.status === "past" ? " past" : "") + '"><i></i>' + label + '</span><span class="mc-lvl">' + esc(s.level) + "</span></div>" +
      '<h3 title="' + esc(s.title) + '">' + esc(s.title) + "</h3>" +
      '<p class="mc-when">' + ic("cal") + "<span>" + esc(s.length) + " · " + (s.p ? esc(s.p.day) : "Date to be announced") + "</span></p>" +
      '<p class="mc-time">' + ic("clock") + (s.p ? "<b>" + esc(s.p.time) + "</b>" : "<span>Time to be announced</span>") + "</p>" +
      '<div class="mc-by">' + ic("users") + "<span><b>" + (s.instructor ? esc(s.instructor) : "Instructor to be announced") + "</b>" + (s.role ? " · " + esc(s.role) : "") + "</span></div>" +
      cta(s) + "</article>";
  }
  function render() {
    var L = SESSIONS.filter(match).sort(order), V = L.slice(0, st.shown);
    grid.innerHTML = V.map(card).join("");
    $("mcEmpty").hidden = L.length > 0;
    $("mcMoreW").hidden = L.length <= st.shown;
    $("mcCount").innerHTML = "<b>" + L.length + "</b> " + (L.length === 1 ? "session" : "sessions");
    [].forEach.call($("mcTabs").children, function (b) { b.setAttribute("aria-selected", b.dataset.k === st.tab); });
  }
  function upd() { st.shown = PAGE; render(); }
  $("mcTabs").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return; st.tab = b.dataset.k; upd();
    // keep the address shareable: /masterclasses?tab=workshops opens the labs tab
    try { history.replaceState(null, "", location.pathname + (st.tab === "workshop" ? "?tab=workshops" : "") + location.hash); } catch (err) {}
  });
  if (wantLab) setTimeout(function () { var el = $("sessions"); el && el.scrollIntoView({ block: "start" }); }, 60);
  $("mcQ").addEventListener("input", function (e) { st.q = e.target.value; upd(); });
  [["mcTopic", "topic"], ["mcAvail", "avail"], ["mcLevel", "level"], ["mcDate", "date"]].forEach(function (x) {
    $(x[0]).addEventListener("change", function (e) { st[x[1]] = e.target.value; upd(); });
  });
  $("mcReset").addEventListener("click", function () {
    st.q = st.topic = st.avail = st.level = st.date = ""; $("mcQ").value = "";
    ["mcTopic", "mcAvail", "mcLevel", "mcDate"].forEach(function (id) { $(id).value = ""; }); upd();
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-mc-tab]"); if (!a) return;
    e.preventDefault(); var b = $("mcTabs").querySelector('[data-k="' + a.getAttribute("data-mc-tab") + '"]'); if (b) b.click();
    var el = $("sessions"); el && el.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("mcMore").addEventListener("click", function () { st.shown += PAGE; render(); });
  render();

  /* Hero: next dated session */
  var next = SESSIONS.filter(function (s) { return s.status === "upcoming" && s.p && s.p.ms > now - 3 * 36e5; }).sort(order)[0];
  var nx = $("mcNext");
  if (nx) {
    if (next) {
      nx.innerHTML = '<span class="mc-next-k"><i></i>Next live masterclass</span><h2>' + esc(next.title) + '</h2>' +
        '<ul><li>' + ic("cal") + esc(next.p.day) + "</li><li>" + ic("clock") + esc(next.p.time) + "</li><li>" + ic("users") + esc(next.instructor || "Instructor to be announced") + "</li></ul>" +
        (next.register ? '<a class="btn btn-p" href="' + esc(next.register) + '">Register Free' + ic("arrow") + "</a>" : "");
    } else nx.remove();
  }

  /* Instructors */
  var ins = $("mcIns");
  if (ins) {
    ins.innerHTML = INSTRUCTORS.map(function (p) {
      var n = SESSIONS.filter(function (s) { return s.instructor === p.name; }).length;
      return '<article class="mc-in rv in"><img src="' + esc(p.photo) + '" alt="' + esc(p.name) + '" width="96" height="96" loading="lazy"><div><h3>' + esc(p.name) + "</h3><p>" + esc(p.title) + " · " + esc(p.org) + '</p><span class="mc-in-n">' + n + (n === 1 ? " session" : " sessions") + "</span>" +
        (p.profile ? '<a class="tlink" href="' + esc(p.profile) + '" target="_blank" rel="noopener">View Profile' + ic("arrow") + "</a>" : "") + "</div></article>";
    }).join("") +
      '<article class="mc-in mc-in-join rv in"><span class="mc-in-plus">' + ic("plus") + '</span><div><h3>Share What You Know.</h3><p>We’re adding <strong>more instructors</strong>. If you work in tech and love teaching, we’d like to hear from you.</p><a class="tlink" href="/become-an-instructor">Become an Instructor' + ic("arrow") + "</a></div></article>";
  }
})();
