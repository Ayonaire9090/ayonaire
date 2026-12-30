/* One session page: /masterclasses/<slug>. Reads /site/masterclasses/sessions.json.
   Registrations are saved through /api/register (the same Supabase table as the masterclass sign-up pages). */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var main = $("evMain"); if (!main) return;
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var ic = function (n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-' + n + '"></use></svg>'; };
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function parts(d) {
    var m = /^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/.exec(d || ""); if (!m) return null;
    var y = +m[1], mo = +m[2] - 1, da = +m[3], h = +m[4], mi = +m[5], h12 = h % 12 || 12;
    return { day: DAYS[new Date(Date.UTC(y, mo, da)).getUTCDay()] + ", " + da + " " + MON[mo] + " " + y, time: h12 + ":" + (mi < 10 ? "0" : "") + mi + " " + (h < 12 ? "AM" : "PM") + " WAT", ms: Date.UTC(y, mo, da, h - 1, mi) };
  }
  var TOPIC = { ai: "AI", data: "Data", software: "Software", engineering: "Engineering", product: "Product", career: "Careers" };
  /* Default "What you'll learn" points, used when a session has no "learn" list of its own. */
  var LEARN = {
    ai: ["How the idea behind this session works, explained in plain language", "A live build from an empty screen to a working AI solution", "The decisions, trade-offs and mistakes to avoid when you build it yourself", "Where this skill shows up in real AI jobs and projects"],
    data: ["How a data professional approaches this kind of business problem", "A live walkthrough with real-world data, from raw to result", "The tools, shortcuts and checks that make the work reliable", "How to turn what you learn into a portfolio-ready project"],
    product: ["How AI product teams think about this problem", "A live walkthrough from idea to something you can show", "The frameworks and questions that keep AI products useful and measurable", "How to talk about this work in AI product interviews"],
    software: ["The engineering idea behind this session, explained simply", "A live build you can follow on your own machine", "Good practices for structure, testing and shipping", "How to use AI coding tools without losing control of the code"],
    engineering: ["The core concepts behind this topic, without the jargon", "A live demonstration on real tools", "Common problems in production and how engineers solve them", "The skills employers look for in this area"],
    career: ["Where the opportunities are right now and what employers look for", "Practical steps you can take this month", "Real examples, reviews and answers to your questions", "How Ayonaire learners prepare for and land new roles"]
  };
  var slug = decodeURIComponent(location.pathname.replace(/\/+$/, "").split("/").pop());

  fetch("/site/masterclasses/sessions.json").then(function (r) { return r.json(); }).then(function (D) {
    var S = D.sessions, s = S.filter(function (x) { return x.slug === slug; })[0];
    if (!s) { main.innerHTML = '<div class="ev-miss"><h1>Session not found.</h1><p>This session may have moved or ended.</p><a class="btn btn-p" href="/masterclasses">See all sessions' + ic("arrow") + "</a></div>"; $("evReg").hidden = true; return; }
    var ins = (D.instructors || []).filter(function (p) { return p.name && p.name === s.instructor; })[0];
    var p = parts(s.date), lab = s.kind === "workshop", kind = lab ? "Build Lab" : "Free Masterclass";
    var past = s.status === "past", now = Date.now();
    document.title = s.title.replace(/\.$/, "") + " | " + kind + " | Ayonaire Academy";
    var short = s.title.replace(/\.$/, ""); $("evCrumb").textContent = short.length > 42 ? short.slice(0, 40).replace(/\s+\S*$/, "") + "…" : short; $("evCrumbList").textContent = lab ? "Build Labs" : "Free Masterclasses";
    if (lab) $("evCrumbList").href = "/masterclasses?tab=workshops";

    var learn = (s.learn && s.learn.length ? s.learn : LEARN[s.topic] || LEARN.ai);
    var url = location.origin + location.pathname, share = encodeURIComponent(url), st = encodeURIComponent(s.title + " | Ayonaire Academy");
    main.innerHTML =
      '<div class="ev-hero">' +
        '<div class="ev-tags"><span class="mc-badge' + (past ? " past" : "") + '"><i></i>' + (lab ? "Build Lab" : "Live event") + " · " + esc(s.length) + "</span>" + '<span class="ev-tag">' + esc(TOPIC[s.topic] || "") + '</span><span class="ev-tag">' + esc(s.level) + "</span></div>" +
        "<h1>" + esc(s.title) + "</h1>" +
        '<div class="ev-who">' + (ins && ins.photo ? '<img src="' + esc(ins.photo) + '" alt="" width="52" height="52">' : '<span class="ev-av">' + ic("users") + "</span>") +
          "<div><b>" + esc(s.instructor || "Instructor to be announced") + "</b><span>" + esc(ins ? ins.title : s.role) + "</span></div></div>" +
        '<ul class="ev-facts">' +
          "<li>" + ic("cal") + "<div><small>Date</small><b>" + (p ? esc(p.day) : "To be announced") + "</b></div></li>" +
          "<li>" + ic("clock") + "<div><small>Time</small><b>" + (p ? esc(p.time) + " · " + esc(s.length) : esc(s.length)) + "</b></div></li>" +
          "<li>" + ic("globe") + "<div><small>Location</small><b>Online · Live on Zoom</b></div></li>" +
          "<li>" + ic("award") + "<div><small>Investment</small><b>Free</b></div></li>" +
        "</ul>" +
      "</div>" +
      '<div class="ev-img"><img src="' + esc(s.img) + '" alt="" loading="eager"></div>' +
      '<div class="ev-block"><h2>What You’ll Learn.</h2><ul class="ev-learn">' + learn.map(function (x) { return "<li>" + ic("check") + "<span>" + esc(x) + "</span></li>"; }).join("") + "</ul></div>" +
      (lab ? '<div class="ev-block ev-lab"><h2>How a Build Lab Works.</h2><ol><li><b>Get ready.</b> Your setup guide arrives a few days before the lab.</li><li><b>Build live.</b> Follow the expert step by step on your own machine.</li><li><b>Check your work.</b> Review your build against a checklist and a short quiz.</li><li><b>Keep the project.</b> Leave with a portfolio-ready project and a certificate.</li></ol></div>' : "") +
      '<div class="ev-block"><h2>You’ll Learn From.</h2><div class="ev-ins">' + (ins && ins.photo ? '<img src="' + esc(ins.photo) + '" alt="' + esc(ins.name) + '" width="88" height="88">' : '<span class="ev-av lg">' + ic("users") + "</span>") +
        "<div><h3>" + esc(s.instructor || "Instructor to be announced") + "</h3><p>" + esc(ins ? ins.title + " · " + ins.org : "An Ayonaire instructor working in " + (s.role || "tech") + ". Details will be shared before the session.") + "</p>" +
        (ins && ins.profile ? '<a class="tlink" href="' + esc(ins.profile) + '" target="_blank" rel="noopener">View profile' + ic("arrow") + "</a>" : "") + "</div></div></div>" +
      '<div class="ev-share"><span>Share this session</span>' +
        '<a href="https://www.linkedin.com/sharing/share-offsite/?url=' + share + '" target="_blank" rel="noopener" aria-label="Share on LinkedIn">in</a>' +
        '<a href="https://wa.me/?text=' + st + "%20" + share + '" target="_blank" rel="noopener" aria-label="Share on WhatsApp">WA</a>' +
        '<a href="https://twitter.com/intent/tweet?url=' + share + "&text=" + st + '" target="_blank" rel="noopener" aria-label="Share on X">X</a>' +
        '<a href="https://www.facebook.com/sharer/sharer.php?u=' + share + '" target="_blank" rel="noopener" aria-label="Share on Facebook">f</a>' +
        '<button type="button" id="evCopy">' + ic("link") + "<span>Copy link</span></button></div>";
    var cp = $("evCopy");
    cp && cp.addEventListener("click", function () { (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { cp.querySelector("span").textContent = "Link copied"; }, function () { cp.querySelector("span").textContent = url; }); });

    /* registration panel wording */
    if (past) {
      $("evRegK").textContent = "Session ended"; $("evRegH").textContent = s.replay ? "Watch the Replay." : "This Session Has Ended.";
      $("evRegSub").textContent = s.replay ? "Missed it live? The recording is available." : "Register for an upcoming session instead.";
      $("evForm").innerHTML = '<a class="ev-submit" href="' + esc(s.replay || "/masterclasses") + '">' + (s.replay ? "Watch Replay" : "See Upcoming Sessions") + ic("arrow") + "</a>";
    } else if (!p) {
      $("evRegK").textContent = "Date coming soon"; $("evRegH").textContent = "Register Your Interest.";
      $("evRegSub").textContent = "We’ll send you the date and joining details as soon as this session is scheduled.";
      $("evSubmitT").textContent = "Register Interest";
    }

    /* related sessions */
    var rel = S.filter(function (x) { return x !== s && x.kind === s.kind && x.topic === s.topic && x.status !== "past"; }).slice(0, 3);
    if (rel.length < 3) rel = rel.concat(S.filter(function (x) { return x !== s && rel.indexOf(x) < 0 && x.status !== "past"; }).slice(0, 3 - rel.length));
    $("evRel").innerHTML = rel.map(function (x) {
      var q = parts(x.date), href = x.register || "/masterclasses/" + x.slug;
      return '<article class="mc-card mc-t-' + x.topic + '"><div class="mc-img"><img src="' + esc(x.img) + '" alt="" loading="lazy"></div>' +
        '<div class="mc-top"><span class="mc-badge"><i></i>' + (x.kind === "workshop" ? "Build Lab" : "Online") + ' · Upcoming</span><span class="mc-lvl">' + esc(x.level) + "</span></div>" +
        '<h3 title="' + esc(x.title) + '"><a class="mc-tl" href="' + esc(href) + '">' + esc(x.title) + "</a></h3>" +
        '<p class="mc-when">' + ic("cal") + "<span>" + esc(x.length) + " · " + (q ? esc(q.day) : "Date to be announced") + "</span></p>" +
        '<p class="mc-time">' + ic("clock") + (q ? "<b>" + esc(q.time) + "</b>" : "<span>Time to be announced</span>") + "</p>" +
        '<div class="mc-by">' + ic("users") + "<span><b>" + esc(x.instructor || "Instructor to be announced") + "</b>" + (x.role ? " · " + esc(x.role) : "") + "</span></div>" +
        '<a class="mc-cta' + (q ? "" : " mc-cta-s") + '" href="' + esc(href) + '">' + (q ? "Register Free" : "Register Interest") + ic("arrow") + "</a></article>";
    }).join("");

    /* form */
    var f = $("evForm");
    if (!f || past) return;
    var rules = {
      fullName: function (v) { return v.trim().length >= 2 ? "" : "Please enter your full name."; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Please enter a valid email address."; },
      phoneNumber: function (v) { return v.replace(/\D/g, "").length >= 10 ? "" : "Please enter your WhatsApp number with country code."; },
      consent: function (v, el) { return el.checked ? "" : "Please tick to receive the joining details."; }
    };
    function check(el) {
      var r = rules[el.name]; if (!r) return true;
      var msg = r(el.value, el), em = el.closest("label").querySelector("em");
      em.textContent = msg; el.setAttribute("aria-invalid", msg ? "true" : "false");
      return !msg;
    }
    [].forEach.call(f.elements, function (el) { if (rules[el.name]) el.addEventListener("blur", function () { if (el.value || el.type === "checkbox") check(el); }); });
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true, first = null;
      [].forEach.call(f.elements, function (el) { if (rules[el.name] && !check(el)) { ok = false; first = first || el; } });
      if (!ok) { first.focus(); return; }
      var btn = $("evSubmit"), err = $("evErr"); btn.disabled = true; btn.classList.add("busy"); err.hidden = true;
      var v = { fullName: f.fullName.value.trim(), email: f.email.value.trim(), phoneNumber: f.phoneNumber.value.trim() };
      fetch("/api/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.assign({ session: s.title, sessionSlug: s.slug, sessionKind: s.kind }, v)) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { if (!r.ok) throw new Error(d.error || "failed"); }); })
        .then(function () {
          f.hidden = true; $("evRegSub").hidden = true; $("evRegK").hidden = true; $("evRegH").hidden = true;
          var first = v.fullName.split(/\s+/)[0];
          $("evDoneH").textContent = "You’re registered, " + first + "!";
          $("evDoneP").textContent = p ? "We’ve saved your seat for " + p.day + " at " + p.time + ". The joining link will be sent to " + v.email + " and your WhatsApp." : "We’ll send the date and joining details to " + v.email + " and your WhatsApp as soon as it’s scheduled.";
          $("evDone").hidden = false;
          try { window.dataLayer && window.dataLayer.push({ event: "masterclass_register", session: s.slug }); } catch (x) {}
        })
        .catch(function () { err.textContent = "We couldn’t save your registration. Check your connection and try again."; err.hidden = false; })
        .then(function () { btn.disabled = false; btn.classList.remove("busy"); });
    });
  });
})();
