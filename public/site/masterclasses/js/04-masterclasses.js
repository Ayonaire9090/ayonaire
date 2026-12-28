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
    { kind: "masterclass", status: "upcoming", date: "2027-01-09T19:00", length: "Live & Hands-On", topic: "data", level: "Beginner",
      title: "Learn to Think Like a Data Analyst & Build Your Own AI Analyst Agents.",
      instructor: "Muhammad Jamilu", role: "Instructor, Data Analytics & AI", register: "/data-analytics-masterclass" },
    { kind: "masterclass", status: "upcoming", date: null, length: "Live session", topic: "ai", level: "Beginner",
      title: "How to Become the Kind of AI/ML Engineer Companies Actually Want to Hire in 2027.",
      instructor: "", role: "AI/ML Engineering", register: "/ai-ml-engineering-masterclass" },
    { kind: "masterclass", status: "upcoming", date: null, length: "Live session", topic: "product", level: "Beginner",
      title: "What an AI Product Manager Actually Does, and How to Become One in 2027.",
      instructor: "", role: "AI Product Management", register: "/ai-product-management-masterclass" },
    { kind: "masterclass", status: "upcoming", date: null, length: "Live session", topic: "ai", level: "Intermediate",
      title: "Breaking Into AI Forward Deployed Engineering: From Client Problem to Production AI.",
      instructor: "", role: "AI Forward Deployed Engineering", register: "/ai-forward-deployed-engineering-masterclass" },
    { kind: "masterclass", status: "upcoming", date: null, length: "1 hour", topic: "ai", level: "Beginner",
      title: "No-Code & Vibe Coding: Build a Working AI Agent in One Hour.", instructor: "", role: "AI Engineering", register: "" },
    { kind: "masterclass", status: "upcoming", date: null, length: "1 hour", topic: "data", level: "Beginner",
      title: "From Messy Spreadsheet to Business Dashboard: A Live Power BI Walkthrough.", instructor: "", role: "Data Analytics", register: "" },
    { kind: "masterclass", status: "upcoming", date: null, length: "1 hour", topic: "data", level: "Intermediate",
      title: "Inside a Modern Data Pipeline: How Data Engineers Move and Prepare Data for AI.", instructor: "", role: "Data Engineering", register: "" },
    { kind: "masterclass", status: "upcoming", date: null, length: "1 hour", topic: "ai", level: "Intermediate",
      title: "From Notebook to Production: Deploying Your First Machine Learning Model.", instructor: "", role: "AI/ML Engineering", register: "" },
    { kind: "masterclass", status: "upcoming", date: null, length: "1 hour", topic: "software", level: "Beginner",
      title: "How Software Engineers Use AI Coding Agents to Ship Faster.", instructor: "", role: "Software Engineering", register: "" },
    { kind: "masterclass", status: "upcoming", date: null, length: "1 hour", topic: "engineering", level: "Beginner",
      title: "Cybersecurity in the Age of AI: Where to Start and What Employers Look For.", instructor: "", role: "Cybersecurity", register: "" },
    { kind: "masterclass", status: "upcoming", date: null, length: "1 hour", topic: "engineering", level: "Intermediate",
      title: "Cloud & DevOps for AI Applications: CI/CD, Containers and Monitoring Explained.", instructor: "", role: "Cloud & DevOps", register: "" },
    { kind: "masterclass", status: "upcoming", date: null, length: "1 hour", topic: "product", level: "Beginner",
      title: "Designing AI-Native Products: UX for Chatbots, Copilots and Agents.", instructor: "", role: "UI/UX & Product Design", register: "" },
    { kind: "masterclass", status: "upcoming", date: null, length: "1 hour", topic: "ai", level: "Beginner",
      title: "Generative AI for Professionals & Business Leaders: Automate Real Workflows.", instructor: "", role: "Generative AI", register: "" },
    { kind: "masterclass", status: "upcoming", date: null, length: "1 hour", topic: "career", level: "Beginner",
      title: "Your Tech Career Questions, Answered: Roles, Roadmaps and Getting Hired.", instructor: "", role: "Career Advisory", register: "" },

    { kind: "workshop", status: "upcoming", date: null, length: "Half day", topic: "data", level: "Beginner",
      title: "Build Lab: Create Your Own AI Analyst Agent From Scratch.", instructor: "", role: "Data Analytics & AI", register: "" },
    { kind: "workshop", status: "upcoming", date: null, length: "1 day", topic: "ai", level: "Intermediate",
      title: "Build Lab: Build and Deploy a RAG Knowledge Assistant.", instructor: "", role: "AI Engineering", register: "" },
    { kind: "workshop", status: "upcoming", date: null, length: "1 day", topic: "engineering", level: "Intermediate",
      title: "Build Lab: Deploy an LLM Application to the Cloud With CI/CD.", instructor: "", role: "Cloud & DevOps", register: "" },
    { kind: "workshop", status: "upcoming", date: null, length: "Half day", topic: "product", level: "Beginner",
      title: "Build Lab: Turn an AI Idea Into a Working Prototype Without Writing Code.", instructor: "", role: "AI Product Management", register: "" },
    { kind: "workshop", status: "upcoming", date: null, length: "Half day", topic: "software", level: "Beginner",
      title: "Build Lab: Ship a Full-Stack Web App With an AI Coding Agent.", instructor: "", role: "Software Engineering", register: "" }
  ];

  /* Instructor cards. sessions is counted from SESSIONS automatically. */
  var INSTRUCTORS = [
    { name: "Muhammad Jamilu", title: "Financial Data Analyst & Analytics Engineering Professional", org: "Ayonaire Academy",
      photo: "/images/masterclass/muhammad-jamilu.webp", profile: "" }
  ];

  var WA = "https://wa.me/2349067835701?text=";
  var TABS = [["masterclass", "Free Masterclasses"], ["workshop", "Hands-On Workshops"]];
  var PAGE = 6;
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
  SESSIONS.forEach(function (s, i) { s.i = i; s.p = s.date ? parts(s.date) : null; });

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
    var label = (s.kind === "workshop" ? "Hands-On · " : "Online · ") + (s.status === "past" ? "Past" : "Upcoming");
    return '<article class="mc-card mc-t-' + s.topic + '">' +
      '<div class="mc-top"><span class="mc-badge' + (s.status === "past" ? " past" : "") + '"><i></i>' + label + '</span><span class="mc-lvl">' + esc(s.level) + "</span></div>" +
      "<h3>" + esc(s.title) + "</h3>" +
      '<p class="mc-when">' + ic("cal") + "<span>" + esc(s.length) + " · " + (s.p ? esc(s.p.day) : "Date to be announced") + "</span></p>" +
      (s.p ? '<p class="mc-time">' + ic("clock") + "<b>" + esc(s.p.time) + "</b></p>" : "") +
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
