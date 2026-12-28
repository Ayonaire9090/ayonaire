/* Free Masterclasses & Build Labs listing.
   ─ The sessions live in /site/masterclasses/sessions.json (shared with each session's own page).
     To add a session, copy an entry there and edit it. Each entry: ─
   kind:    "masterclass" or "workshop"
   status:  "upcoming" or "past"
   date:    "2027-01-09T19:00" (WAT, 24-hour) or null when the date isn't announced yet
   topic:   ai | data | software | engineering | product | career
   level:   Beginner | Intermediate | Advanced
   length:  shown on the card, e.g. "1 hour", "Live & Hands-On", "Half day"
   register: link to the registration page (leave "" to show "Get Notified" via WhatsApp)
   replay:  link to the recording for past sessions (shows "Watch Replay")
   instructor / role: leave instructor "" while it's being confirmed
   slug:    the session page address, /masterclasses/<slug>
   learn:   optional list of "What you'll learn" points for the session page */
(function () {
  fetch("/site/masterclasses/sessions.json").then(function (r) { return r.json(); }).then(function (D) { run(D.sessions, D.instructors); });
  function run(SESSIONS, INSTRUCTORS) {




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
  function page(s) { return s.register || "/masterclasses/" + s.slug; }
  function cta(s) {
    if (s.status === "past") return s.replay ? '<a class="mc-cta mc-cta-s" href="' + esc(s.replay) + '">Watch Replay' + ic("play") + "</a>" : '<span class="mc-cta mc-cta-off">Replay coming soon</span>';
    return '<a class="mc-cta' + (s.p ? "" : " mc-cta-s") + '" href="' + esc(page(s)) + '">' + (s.p ? "Register Free" : "Register Interest") + ic("arrow") + "</a>";
  }
  function card(s) {
    var label = (s.kind === "workshop" ? "Build Lab · " : "Online · ") + (s.status === "past" ? "Past" : "Upcoming");
    return '<article class="mc-card mc-t-' + s.topic + '">' +
      '<div class="mc-img"><img src="' + esc(s.img) + '" alt="" loading="lazy" decoding="async"></div>' +
      '<div class="mc-top"><span class="mc-badge' + (s.status === "past" ? " past" : "") + '"><i></i>' + label + '</span><span class="mc-lvl">' + esc(s.level) + "</span></div>" +
      '<h3 title="' + esc(s.title) + '"><a class="mc-tl" href="' + esc(page(s)) + '">' + esc(s.title) + "</a></h3>" +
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
        '<a class="btn btn-p" href="' + esc(page(next)) + '">Register Free' + ic("arrow") + "</a>";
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
}
})();
