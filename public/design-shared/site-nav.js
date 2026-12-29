/* Shared main menu for every design page that has the standard header (header.hd).
   - Same links, in the same order, on every page (edit ITEMS below to change them everywhere).
   - A highlight pill that slides to whichever item you hover, and rests on the current page.
   - The same links in the phone menu, and the "Talk to an advisor" button where a page had none. */
(function () {
  var ITEMS = [
    ["Programmes", "/programmes"],
    ["Our Process", "/our-process"],
    ["Industry Projects", "/industry-projects"],
    ["Hackathons", "/hackathons"],
    ["Corporate Training", "/corporate-training"],
    ["About", "/about"],
  ];
  // Pages that live "under" a menu item light that item up too.
  var UNDER = { "/programmes": ["/programmes/"], "/corporate-training": ["/business-professionals"], "/about": ["/our-story", "/the-nucleus", "/become-an-instructor", "/contact"] };
  var ADVISOR =
    "https://wa.me/2349067835701?text=Hello%20Ayonaire%2C%20I%27d%20like%20to%20speak%20with%20a%20career%20advisor.";

  var root = document.querySelector("[data-design-root]");
  if (!root) return;
  /* Course and fellowship pages keep their own in-page menu, but must never be a dead end:
     the logo goes home, and course pages get an "All Programmes" link. */
  var brand = root.querySelector('nav .brand[href="#top"], header.nav > a[href="#top"]');
  if (brand) {
    brand.setAttribute("href", "/");
    brand.setAttribute("aria-label", "Ayonaire Academy home");
    var links = root.querySelector("nav .links");
    if (links && !links.querySelector(".ay-back")) {
      var back = document.createElement("a");
      back.className = "ay-back";
      back.href = "/programmes";
      back.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>All Programmes';
      links.insertBefore(back, links.firstChild);
    }
  }

  /* Footer (every design page): "Free masterclasses" at the top of the resources column */
  function footerLink() {
    var fx = root.querySelector("#fxF");
    if (!fx || fx.querySelector('a[href="/masterclasses"]')) return !!fx;
    var anchor = [].find.call(fx.querySelectorAll("a"), function (a) { return /refer|learner stories/i.test(a.textContent); });
    if (!anchor) return false;
    var li = document.createElement("li");
    li.innerHTML = '<a href="/masterclasses">Free masterclasses</a>';
    var ul = anchor.closest("ul");
    ul.insertBefore(li, ul.firstChild);
    var bl = document.createElement("li");
    bl.innerHTML = '<a href="/masterclasses?tab=workshops">Build Lab</a>';
    ul.insertBefore(bl, li.nextSibling);
    return true;
  }
  if (!footerLink()) {
    var fxo = new MutationObserver(function () { if (footerLink()) fxo.disconnect(); });
    fxo.observe(root, { childList: true, subtree: true });
    setTimeout(function () { fxo.disconnect(); }, 10000);
  }

  var header = root.querySelector("header.hd");
  var nav = header && header.querySelector("nav.nav");
  if (!nav) return;

  var here = location.pathname.replace(/\/+$/, "") || "/";
  function isCurrent(href) {
    if (here === href) return true;
    return (UNDER[href] || []).some(function (p) {
      return p.endsWith("/") ? here.indexOf(p) === 0 : here === p;
    });
  }

  /* 1. Desktop links */
  nav.innerHTML = ITEMS.map(function (it) {
    return '<a href="' + it[1] + '"' + (isCurrent(it[1]) ? ' aria-current="page"' : "") + ">" + it[0] + "</a>";
  }).join("");
  nav.classList.add("ay-gn");
  var pill = document.createElement("span");
  pill.className = "ay-gn-pill";
  pill.setAttribute("aria-hidden", "true");
  nav.insertBefore(pill, nav.firstChild);

  function moveTo(a, instant) {
    if (!a) { pill.style.opacity = "0"; return; }
    if (instant) pill.style.transition = "none";
    pill.style.width = a.offsetWidth + "px";
    pill.style.height = a.offsetHeight + "px";
    pill.style.transform = "translate(" + a.offsetLeft + "px," + a.offsetTop + "px)";
    pill.style.opacity = "1";
    if (instant) { void pill.offsetWidth; pill.style.transition = ""; }
  }
  function current() { return nav.querySelector('a[aria-current="page"]'); }
  nav.addEventListener("mouseover", function (e) {
    var a = e.target.closest && e.target.closest("a");
    if (a && nav.contains(a)) { nav.classList.add("ay-gn-hover"); moveTo(a); }
  });
  nav.addEventListener("focusin", function (e) { if (e.target.tagName === "A") moveTo(e.target); });
  function rest() { nav.classList.remove("ay-gn-hover"); moveTo(current()); }
  nav.addEventListener("mouseleave", rest);
  nav.addEventListener("focusout", function () { setTimeout(function () { if (!nav.contains(document.activeElement)) rest(); }, 0); });
  function place() { moveTo(current(), true); }
  window.addEventListener("resize", place);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  window.addEventListener("load", place);
  place();

  /* 2. "Talk to an advisor" button on pages that had none */
  var wrap = header.querySelector(".wrap") || header;
  if (!wrap.querySelector("a.btn, a.ay-gn-btn")) {
    var b = document.createElement("a");
    b.className = "ay-gn-btn";
    b.href = ADVISOR; b.target = "_blank"; b.rel = "noopener";
    b.innerHTML = 'Talk to an advisor<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    var burger = wrap.querySelector(".burger, .menu");
    wrap.insertBefore(b, burger || null);
    var syncBtn = function () { b.style.display = getComputedStyle(nav).display === "none" ? "none" : ""; };
    window.addEventListener("resize", syncBtn); syncBtn();
  }

  /* 3. Phone menu: same main links */
  root.querySelectorAll(".mlist").forEach(function (list) {
    var tpl = list.querySelector("a.mi");
    if (!tpl) return;
    var main = ITEMS.map(function (it) { return it[1]; });
    var phoneItems = ITEMS;
    list.innerHTML = "";
    phoneItems.forEach(function (it, i) {
      var a = tpl.cloneNode(true);
      a.removeAttribute("data-route"); a.removeAttribute("target");
      a.href = it[1];
      a.style.setProperty("--i", i);
      if (isCurrent(it[1])) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
      var n = a.querySelector("small"); if (n) n.textContent = String(i + 1).padStart(2, "0");
      var t = a.querySelector("span"); if (t) t.textContent = it[0];
      list.appendChild(a);
    });
    // Secondary links: drop ones now in the main list, make sure Our Story is there.
    var sub = list.parentNode && list.parentNode.querySelector(".msub");
    if (sub) {
      sub.querySelectorAll("a").forEach(function (a) {
        var r = a.getAttribute("data-route") || a.getAttribute("href");
        if (main.indexOf(r) >= 0) a.remove();
      });
      var hasStory = [].some.call(sub.querySelectorAll("a"), function (a) { return /our-story/.test(a.getAttribute("data-route") || a.getAttribute("href") || ""); });
      if (!hasStory && here !== "/our-story") {
        var s = document.createElement("a"); s.href = "/our-story"; s.textContent = "Our Story";
        sub.insertBefore(s, sub.children[1] || null);
      }
      if (here !== "/masterclasses" && !sub.querySelector('a[href="/masterclasses"]')) {
        var m = document.createElement("a"); m.href = "/masterclasses"; m.textContent = "Free Masterclasses";
        sub.insertBefore(m, sub.children[1] || null);
        var mb = document.createElement("a"); mb.href = "/masterclasses?tab=workshops"; mb.textContent = "Build Lab";
        sub.insertBefore(mb, m.nextSibling);
      }
      [].forEach.call(sub.querySelectorAll("a"), function (a, i) { a.style.setProperty("--i", ITEMS.length + i); });
    } else {
      // Phone menus without a secondary list: a "Free Masterclasses" link above the advisor button
      var foot = list.parentNode && list.parentNode.querySelector(".mfoot");
      if (foot && here !== "/masterclasses" && !foot.querySelector(".ay-gn-mlink")) {
        var ml = document.createElement("a"); ml.className = "ay-gn-mlink"; ml.href = "/masterclasses";
        ml.innerHTML = '<span class="ay-gn-dot"></span>Free Masterclasses<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
        var mlb = document.createElement("a"); mlb.className = "ay-gn-mlink"; mlb.href = "/masterclasses?tab=workshops";
        mlb.innerHTML = '<span class="ay-gn-dot"></span>Build Lab<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
        var row = document.createElement("div"); row.className = "ay-gn-mrow";
        row.appendChild(ml); row.appendChild(mlb);
        foot.insertBefore(row, foot.firstChild);
      }
    }
  });
})();

/* Line up the parts of side-by-side cards (headings, name rows, before/after boxes)
   so every card in a row reads at the same height. Re-runs when cards re-render or the window resizes. */
(function () {
  var GROUPS = [
    { card: ".vs-c", parts: [".vs-tag", ".vs-who", ".vs-q"] },
    { card: ".vc", parts: [".vc-body h3", ".vc-who", ".vc-move"] },
    { card: ".rvc", parts: [".rvc-tag", ".rvc-who, .rvc-b > .rvc-n", ".rvc-q", ".rvc-s", ".rvc-o > div:first-child", ".rvc-ft"] },
    { card: ".pc", parts: [".pc-lab", ".pc-b h3", ".pc-dur"] },
    { card: ".csd", parts: [".csd-top", ".csd-jr", ".csd-pg"] },
    { card: ".ab-c", parts: [".ab-h", ".ab-ba"] },
    { card: ".ctab", parts: ["h3", ".body .hl", ".body"] },
    { card: ".ocs-st", parts: ["h3", ".ocs-q"] },
    { card: ".ac", parts: [".ahd"] },
    { card: ".win", parts: [".wh", ".wb > p"] },
    { card: ".price", parts: [".pk2"] },
    { card: ".c-tab", parts: ["h3", ".st"] },
    { card: ".c-line", parts: ["h3", ".st"] },
    { card: ".area", parts: [".as"] }
  ];
  function rows(cards) {
    var out = [];
    cards.forEach(function (c) {
      if (!c.offsetWidth) return;
      var t = Math.round(c.getBoundingClientRect().top + window.scrollY);
      var r = out.find(function (x) { return Math.abs(x.t - t) < 6; });
      if (r) r.cards.push(c); else out.push({ t: t, cards: [c] });
    });
    return out.filter(function (r) { return r.cards.length > 1; });
  }
  function run() {
    GROUPS.forEach(function (g) {
      var parents = new Set();
      document.querySelectorAll("[data-design-root] " + g.card).forEach(function (c) { parents.add(c.parentElement); });
      parents.forEach(function (p) {
        var cards = [].filter.call(p.children, function (c) { return c.matches(g.card); });
        g.parts.forEach(function (sel) {
          cards.forEach(function (c) { var e = c.querySelector(sel); if (e) e.style.minHeight = ""; });
        });
        rows(cards).forEach(function (r) {
          g.parts.forEach(function (sel) {
            var els = r.cards.map(function (c) { return c.querySelector(sel); }).filter(Boolean);
            if (els.length < 2) return;
            var max = Math.max.apply(null, els.map(function (e) { return e.getBoundingClientRect().height; }));
            els.forEach(function (e) { e.style.minHeight = Math.ceil(max) + "px"; });
          });
        });
      });
    });
  }
  var timer;
  function soon() { clearTimeout(timer); timer = setTimeout(run, 120); }
  window.addEventListener("resize", soon);
  window.addEventListener("load", soon);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(soon);
  var root = document.querySelector("[data-design-root]");
  if (root) new MutationObserver(function (m) {
    if (m.some(function (x) { return x.type === "childList" && x.target.nodeType === 1 && !x.target.closest(".vc-ov"); })) soon();
  }).observe(root, { childList: true, subtree: true });
  soon(); setTimeout(run, 1500);
})();

/* Course and sales pages with learner videos: load the shared player */
(function () {
  if (!document.querySelector("[data-vs-yt]")) return;
  var l = document.createElement("link"); l.rel = "stylesheet"; l.href = "/design-shared/video-stories.css"; document.head.appendChild(l);
  var s = document.createElement("script"); s.src = "/design-shared/video-stories.js"; s.async = true; document.head.appendChild(s);
})();
