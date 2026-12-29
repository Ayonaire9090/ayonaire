/* Learner video testimonials: pop-up YouTube player and rail arrows (course pages and sales pages) */
(function () {
  if (window.__aySV) return; window.__aySV = 1;
  var ov, last;
  function close() {
    if (!ov || ov.hidden) return;
    ov.hidden = true; ov.querySelector(".vs-frame").innerHTML = "";
    document.documentElement.style.overflow = "";
    if (last) last.focus();
  }
  function open(id, title, from) {
    last = from;
    if (!ov) {
      ov = document.createElement("div"); ov.className = "vs-ov"; ov.hidden = true;
      ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
      ov.innerHTML = '<div class="vs-box"><button type="button" class="vs-x" aria-label="Close video">&times;</button><div class="vs-frame"></div><p class="vs-cap2"></p></div>';
      document.body.appendChild(ov);
      ov.addEventListener("click", function (e) { if (e.target === ov || e.target.closest(".vs-x")) close(); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    }
    ov.querySelector(".vs-frame").innerHTML = '<iframe src="https://www.youtube.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&playsinline=1" title="' + (title || "Learner video").replace(/"/g, "&quot;") + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
    ov.querySelector(".vs-cap2").textContent = title || "";
    ov.setAttribute("aria-label", title || "Learner video");
    ov.hidden = false; document.documentElement.style.overflow = "hidden";
    ov.querySelector(".vs-x").focus();
  }
  /* Sales-page testimonial decks capture the pointer for swiping, which would swallow the click on a video */
  document.addEventListener("pointerdown", function (e) {
    if (e.target.closest && e.target.closest(".tc [data-vs-yt]")) e.stopPropagation();
  }, true);
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-vs-yt]");
    if (b) { e.preventDefault(); open(b.getAttribute("data-vs-yt"), b.getAttribute("data-vs-title"), b); return; }
    var a = e.target.closest && e.target.closest(".vs-ctl button");
    if (a) {
      var rail = a.closest(".vs").querySelector(".vs-rail"), c = rail.querySelector(".vs-c");
      var step = c ? c.getBoundingClientRect().width + 20 : rail.clientWidth;
      rail.scrollBy({ left: step * +a.getAttribute("data-d"), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  });
})();
