
{
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
requestAnimationFrame(() => setTimeout(() => document.body.classList.add('loaded'), 60));

// staggered reveals
const io = new IntersectionObserver(es => {
  for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
document.querySelectorAll('.rv').forEach(el => {
  const sib = el.parentElement ? [...el.parentElement.children].filter(c => c.classList.contains('rv')) : [];
  const i = sib.indexOf(el);
  if (i > 0 && i < 8 && !el.style.transitionDelay) el.style.transitionDelay = (i % 4) * 70 + 'ms';
  io.observe(el);
});

// progress, nav hide, horizontal reel
const bar = document.querySelector('.prog i'), nav = document.querySelector('.nav');
const hs = document.querySelector('.hs'), track = hs && hs.querySelector('.hs-track'), hsBar = hs && hs.querySelector('.hs-bar i');
const wide = matchMedia('(min-width: 99999px)');
let lastY = scrollY, ticking = false;
function sizeReel() { if (hs && wide.matches) hs.style.setProperty('--hs', Math.max(0, track.scrollWidth - innerWidth) + 'px'); }
function frame() {
  ticking = false;
  const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
  nav.classList.remove('hide');
  lastY = y;
  if (hs && wide.matches) {
    const r = hs.getBoundingClientRect(), dist = hs.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / dist));
    track.style.transform = 'translate3d(' + (-p * (track.scrollWidth - innerWidth)) + 'px,0,0)';
    hsBar.style.transform = 'scaleX(' + p + ')';
  }
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
addEventListener('resize', () => { sizeReel(); frame(); });
document.fonts && document.fonts.ready.then(() => { sizeReel(); frame(); });
sizeReel(); frame();

// hero mark parallax
const mark = document.querySelector('.hero-mark');
if (false) {
  const hero = document.querySelector('.hero');
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    mark.style.setProperty('--mx', x.toFixed(3)); mark.style.setProperty('--my', y.toFixed(3));
    const m = mark.querySelector('.mark'); m.style.setProperty('--ry', (-14 + x * 18) + 'deg'); m.style.setProperty('--rx', (8 - y * 12) + 'deg');
  });
}

// magnetic buttons
if (false) {
  document.querySelectorAll('.btn').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * .14) + 'px'); b.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * .22) + 'px'); });
    b.addEventListener('pointerleave', () => { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
  });
}

// price count-up
const pn = document.querySelector('.pr-n .pr-num');
if (pn && !reduce) {
  const po = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; po.disconnect();
    const end = 600, t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 1600), v = Math.round(end * (1 - Math.pow(1 - k, 4))); pn.textContent = v + 'k'; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }, { threshold: .6 });
  po.observe(pn);
}

// menu
const mbtn = document.querySelector('.menu'), mnu = document.getElementById('mnu');
function setMenu(open) {
  mbtn.setAttribute('aria-expanded', open); mbtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  if (open) { mnu.hidden = false; requestAnimationFrame(() => mnu.classList.add('open')); document.body.style.overflow = 'hidden'; }
  else { mnu.classList.remove('open'); document.body.style.overflow = ''; setTimeout(() => { if (!mnu.classList.contains('open')) mnu.hidden = true; }, 800); }
}
mbtn.addEventListener('click', () => setMenu(mbtn.getAttribute('aria-expanded') !== 'true'));
mnu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && mnu.classList.contains('open')) setMenu(false); });

// CTAs: scroll targets and modals
document.addEventListener('click', e => {
  const go = e.target.closest('[data-go]');
  if (go) { const t = document.querySelector(go.dataset.go); if (t) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); return; }
  const op = e.target.closest('[data-modal]');
  if (op) {
    const d = document.getElementById(op.dataset.modal); if (!d) return;
    const f = d.querySelector('form'); f.querySelector('.md-ok').hidden = true;
    if (op.dataset.plan) { const r = f.querySelector('input[name=plan][value="' + op.dataset.plan + '"]'); if (r) r.checked = true; }
    try { d.showModal(); } catch (_) { d.setAttribute('open', ''); }
    return;
  }
  if (e.target.closest('[data-close]')) { e.preventDefault(); e.target.closest('dialog').close(); }
});
document.querySelectorAll('dialog.md').forEach(d => {
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  const f = d.querySelector('form');
  f.addEventListener('submit', e => {
    e.preventDefault();
    const bad = [...f.querySelectorAll('input[required]')].find(i => !i.checkValidity());
    if (bad) { bad.reportValidity(); bad.focus(); return; }
    const ok = f.querySelector('.md-ok'); ok.hidden = false; ok.scrollIntoView({ block: 'nearest' });
  });
});

// FAQ search
const q = document.getElementById('fqs'), qn = document.getElementById('fqn'), fqs = [...document.querySelectorAll('.fq')];
q && q.addEventListener('input', () => {
  const s = q.value.trim().toLowerCase(); let n = 0;
  for (const d of fqs) { const hit = !s || d.textContent.toLowerCase().includes(s); d.hidden = !hit; if (hit) n++; if (s && hit) d.open = true; }
  qn.textContent = s ? (n ? n + ' of ' + fqs.length + ' questions match' : 'No questions match. Try another word, or contact admissions below.') : '';
});

// card spotlight + team tilt
if (matchMedia('(pointer: fine)').matches) {
  document.addEventListener('pointermove', e => {
    const c = e.target.closest && e.target.closest('.sp'); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--x', (e.clientX - r.left) + 'px'); c.style.setProperty('--y', (e.clientY - r.top) + 'px');
    if (false) {
      c.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 8).toFixed(2) + 'deg');
      c.style.setProperty('--rx', (-((e.clientY - r.top) / r.height - .5) * 8).toFixed(2) + 'deg');
    }
  }, { passive: true });
  document.querySelectorAll('.tm').forEach(c => c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); }));
}

// bonus deck
const deck = document.getElementById('deck');
if (deck) {
  const cards = [...deck.querySelectorAll('.dk')], chips = [...document.querySelectorAll('.dc')];
  const nEl = document.getElementById('dkn'), vEl = document.getElementById('dkv'), bEl = document.getElementById('dkb');
  const prev = document.getElementById('dkp'), next = document.getElementById('dkx');
  const total = cards.reduce((a, c) => a + +c.dataset.v, 0); let cur = 0;
  function fit() { const h = Math.max(...cards.map(c => c.scrollHeight)); deck.style.height = (h + 60) + 'px'; cards.forEach(c => c.style.minHeight = h + 'px'); }
  function show(i) {
    cur = Math.max(0, Math.min(cards.length - 1, i));
    cards.forEach((c, k) => {
      const d = k - cur;
      c.dataset.s = d < 0 ? 'gone' : d === 0 ? 'front' : d <= 2 ? 'back' : 'hide';
      c.style.setProperty('--d', Math.max(0, Math.min(d, 3)));
      c.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
      c.style.removeProperty('--tx'); c.style.removeProperty('--r');
    });
    chips.forEach((c, k) => { c.classList.toggle('on', k === cur); c.classList.toggle('seen', k < cur); });
    const sum = cards.slice(0, cur + 1).reduce((a, c) => a + +c.dataset.v, 0);
    nEl.textContent = String(cur + 1).padStart(2, '0'); vEl.textContent = '$' + sum.toLocaleString('en-US'); bEl.style.width = (sum / total * 100) + '%'; document.getElementById('dks').textContent = 'across ' + (cur + 1) + ' of ' + cards.length + ' bonuses';
    prev.disabled = cur === 0; next.textContent = cur === cards.length - 1 ? '↺' : '→';
    next.setAttribute('aria-label', cur === cards.length - 1 ? 'Back to the first bonus' : 'Next bonus');
  }
  const go = d => show(d > 0 && cur === cards.length - 1 ? 0 : cur + d);
  prev.addEventListener('click', () => go(-1)); next.addEventListener('click', () => go(1));
  chips.forEach((c, k) => c.addEventListener('click', () => show(k)));
  deck.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } });
  let sx = null, dx = 0;
  deck.addEventListener('pointerdown', e => { sx = e.clientX; dx = 0; deck.setPointerCapture(e.pointerId); });
  deck.addEventListener('pointermove', e => { if (sx === null) return; dx = e.clientX - sx; const f = cards[cur]; f.style.transition = 'none'; f.style.setProperty('--tx', dx + 'px'); f.style.setProperty('--r', (dx / 40) + 'deg'); });
  const end = () => { if (sx === null) return; const f = cards[cur]; f.style.transition = ''; sx = null;
    if (dx < -70) go(1); else if (dx > 70) go(-1); else { f.style.removeProperty('--tx'); f.style.removeProperty('--r'); } };
  deck.addEventListener('pointerup', end); deck.addEventListener('pointercancel', end);
  fit(); show(0);
  addEventListener('resize', fit); document.fonts && document.fonts.ready.then(fit);
}

// journey rail
const jr = document.getElementById('journey');
if (jr) {
  const steps = [...jr.querySelectorAll('.js-step')], rail = jr.querySelector('.jy-rail');
  const upd = () => {
    const mid = innerHeight * 0.6, r = rail.getBoundingClientRect();
    rail.style.setProperty('--p', Math.min(1, Math.max(0, (mid - r.top) / r.height)).toFixed(3));
    steps.forEach(s => s.classList.toggle('on', s.querySelector('.js-dot').getBoundingClientRect().top < mid));
  };
  addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  if (reduce) steps.forEach(s => s.classList.add('on'));
}

// smooth accordions (FAQ + packages + modules): one open at a time per list
{
  const dur = { open: 460, close: 360 }, curve = 'cubic-bezier(.2,.7,.1,1)';
  const shut = d => new Promise(res => {
    const body = d.querySelector(':scope > div');
    if (!d.open) return res();
    if (reduce || !body.animate) { d.open = false; return res(); }
    d.classList.add('closing'); d.dataset.busy = '1';
    const h = body.offsetHeight;
    body.animate([{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: dur.close, easing: curve })
      .onfinish = () => { d.open = false; d.classList.remove('closing'); delete d.dataset.busy; res(); };
  });
  const show = d => {
    const body = d.querySelector(':scope > div');
    d.open = true;
    if (reduce || !body.animate) return;
    d.dataset.busy = '1';
    const h = body.offsetHeight;
    body.animate([{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }], { duration: dur.open, easing: curve })
      .onfinish = () => { delete d.dataset.busy; };
  };
  document.querySelectorAll('details.fq, details.pk, details.lvc').forEach(d => {
    const sum = d.querySelector('summary');
    d.classList.add('anim');
    sum.addEventListener('click', e => {
      e.preventDefault();
      if (d.dataset.busy) return;
      if (d.open) { shut(d); return; }
      const kind = d.classList.contains('fq') ? 'details.fq' : d.classList.contains('lvc') ? 'details.lvc' : 'details.pk';
      const sibs = [...d.parentElement.querySelectorAll(':scope > ' + kind)].filter(o => o !== d && o.open);
      // keep the clicked question where it is on screen while the one above it closes
      const top0 = sum.getBoundingClientRect().top;
      sibs.forEach(shut);
      show(d);
      if (sibs.length) {
        const t0 = performance.now(), fix = () => { const dy = sum.getBoundingClientRect().top - top0; if (Math.abs(dy) > 1) scrollBy(0, dy); if (performance.now() - t0 < dur.close + 40) requestAnimationFrame(fix); };
        requestAnimationFrame(fix);
      }
    });
  });
}

// fold long lists
document.addEventListener('click', e => {
  const b = e.target.closest('.more'); if (!b) return;
  const w = b.closest('.lst'), open = w.classList.toggle('open');
  b.setAttribute('aria-expanded', open); b.textContent = open ? 'Show fewer' : 'Show all ' + w.querySelectorAll('li').length;
  if (typeof sizeReel === 'function') sizeReel();
});

// theme switcher
(() => {
  const root = document.documentElement, bs = document.querySelectorAll('.thm button');
  const mark = () => bs.forEach(b => b.setAttribute('aria-pressed', b.dataset.t === root.dataset.theme));
  bs.forEach(b => b.addEventListener('click', () => { root.dataset.theme = b.dataset.t; try { localStorage.setItem('ay-theme', b.dataset.t) } catch (e) {} mark(); }));
  mark();
})();

// sticky buy bar: appears once the visitor reaches the price, hidden over the footer
(() => {
  const bar = document.getElementById('buy'), pr = document.getElementById('pricing');
  if (!bar || !pr) return;
  const ft = [...document.querySelectorAll('footer')].pop();
  const set = () => {
    const reached = pr.getBoundingClientRect().top < innerHeight * .85;
    const foot = ft && ft.getBoundingClientRect().top < innerHeight;
    const on = reached && !foot;
    bar.classList.toggle('on', on); bar.setAttribute('aria-hidden', !on); bar.querySelector('button').tabIndex = on ? 0 : -1;
  };
  addEventListener('scroll', set, { passive: true }); addEventListener('resize', set); set();
})();

// four engines: cards lift out of the drawn box's stack one by one, then stack beside it
(() => {
  const st = document.getElementById('engStage'); if (!st) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { st.classList.add('static'); return; }
  const pin = st.querySelector('.eng-pin'), scene = st.querySelector('.eng-scene'), tgt = st.querySelector('.eng-target');
  const cs = [...st.querySelectorAll('.ec2')], gs = [...st.querySelectorAll('.bx-g')].sort((a, b) => a.dataset.k - b.dataset.k);
  const bars = [...st.querySelectorAll('.eng-meter i')], num = document.getElementById('engc'), n = cs.length;
  const VB = [700, 520], RIM = 318, WALL_B = 462;
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  let G = null, raf = 0;
  const layout = () => {
    const P = pin.getBoundingClientRect(), S = scene.getBoundingClientRect(), T = tgt.getBoundingClientRect();
    const k = S.width / VB[0], sx = S.left - P.left, sy = S.top - P.top;
    const tw = T.width, tl = T.left - P.left;
    cs.forEach(c => { c.style.width = tw + 'px'; c.style.height = 'auto'; c.style.transform = 'none'; });
    const th = Math.max(...cs.map(c => c.offsetHeight));
    const tt = T.top - P.top + (T.height - th) / 2;
    cs.forEach(c => { c.style.height = th + 'px'; c.style.left = tl + 'px'; c.style.top = tt + 'px'; });
    G = { tw, th, tcx: tl + tw / 2, tcy: tt + th / 2, rim: sy + RIM * k,
      g: gs.map(g => { const x = +g.dataset.x, y = +g.dataset.y, w = +g.dataset.w;
        return { cx: sx + (x + w / 2) * k, top: sy + y * k, w: w * k, h: (WALL_B - 6 - y) * k }; }) };
  };
  const run = () => { raf = 0; if (!G) layout();
    const r = st.getBoundingClientRect(), span = st.offsetHeight - innerHeight;
    const f = cl(-r.top / span) * (n + .2);
    let cur = 0;
    cs.forEach((c, k) => {
      const t = cl(f - k), g = G.g[k];
      const sx0 = g.w / G.tw, sy0 = g.h / G.th;                    // start: exactly the glass card in the box
      const lift = g.top + g.h / 2 - (G.rim - g.h / 2 - 18);          // rise until its bottom clears the rim
      let cx, cy, sx, sy, glass;
      if (t <= .35) { const u = ease(t / .35); cx = g.cx; cy = g.top + g.h / 2 - lift * u; sx = sx0; sy = sy0; glass = 1; }
      else { const u = ease(cl((t - .35) / .45)); const y0 = g.top + g.h / 2 - lift;
        cx = g.cx + (G.tcx - g.cx) * u; cy = y0 + (G.tcy - y0) * u; sx = sx0 + (1 - sx0) * u; sy = sy0 + (1 - sy0) * u; glass = 1 - cl(u * 1.4); }
      if (t > .55) cur = k;
      const back = cl(f - k - 1, 0, 3);
      const sc = 1 - back * .05;
      c.style.transform = `translate(${(cx - G.tcx).toFixed(1)}px,${(cy - G.tcy - back * 16).toFixed(1)}px) scale(${(sx * sc).toFixed(4)},${(sy * sc).toFixed(4)})`;
      c.style.opacity = t > 0 ? 1 : 0; c.style.zIndex = 10 + k; c.style.setProperty('--g', glass.toFixed(3));
      c.style.filter = back > .3 ? `brightness(${(1 - back * .08).toFixed(3)})` : '';
      gs[k].classList.toggle('out', t > 0);
    });
    const fi = cs.findIndex((c, k) => f - k < .3); gs.forEach((g, i) => g.classList.toggle('front', i === fi));
    bars.forEach((b, i) => b.classList.toggle('on', i <= cur));
    if (num) num.textContent = String(cur + 1).padStart(2, '0');
  };
  const go = () => { if (!raf) raf = requestAnimationFrame(run); };
  addEventListener('scroll', go, { passive: true });
  addEventListener('resize', () => { G = null; go(); });
  run();
})();

// testimonials: stacked deck (swipe, drag, arrows, keys)
(() => {
  const w = document.getElementById('tst'); if (!w) return;
  if (w.classList.contains('tst-rail')) {          // three-up row: arrows scroll one card
    const deck = w.querySelector('.tst-deck'), num = document.getElementById('tstn'), cards = [...w.querySelectorAll('.tc')];
    const per = () => Math.max(1, Math.round(deck.clientWidth / (cards[0].offsetWidth + 22)));
    const upd = () => { const i = Math.round(deck.scrollLeft / (cards[0].offsetWidth + 22)); const a = i + 1, b = Math.min(cards.length, i + per());
      if (num) num.textContent = String(a).padStart(2, '0') + (b > a ? '–' + String(b).padStart(2, '0') : '') + ' / ' + String(cards.length).padStart(2, '0'); };
    w.querySelectorAll('.tst-b').forEach(b => b.addEventListener('click', () => deck.scrollBy({ left: +b.dataset.d * (cards[0].offsetWidth + 22), behavior: 'smooth' })));
    deck.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true }); addEventListener('resize', upd); upd();
    return;
  }
  const cards = [...w.querySelectorAll('.tc')], n = cards.length, num = document.getElementById('tstn');
  let order = cards.map((_, i) => i), busy = false;
  const place = () => {
    order.forEach((ci, d) => { const c = cards[ci], dd = Math.min(d, 3);
      c.style.zIndex = n - d; c.style.opacity = d > 3 ? 0 : 1;
      c.style.transform = d ? `translateY(${dd * 16}px) rotate(${(d % 2 ? 1 : -1) * dd * 2.2}deg) scale(${1 - dd * .05})` : '';
      c.setAttribute('aria-hidden', d ? 'true' : 'false'); c.inert = !!d; });
    num.textContent = String(order[0] + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
  };
  const go = (dir, fling) => {
    if (busy) return; busy = true;
    if (dir > 0) {
      const top = cards[order[0]]; top.style.transition = 'transform .45s cubic-bezier(.4,0,.2,1), opacity .45s';
      top.style.transform = `translateX(${(fling || -1) * 120}%) rotate(${(fling || -1) * 14}deg)`; top.style.opacity = 0;
      setTimeout(() => { order.push(order.shift()); top.style.transition = ''; place(); busy = false; }, 380);
    } else { order.unshift(order.pop()); const c = cards[order[0]]; c.style.transition = 'none'; c.style.transform = 'translateX(-120%) rotate(-14deg)'; c.style.opacity = 0;
      requestAnimationFrame(() => requestAnimationFrame(() => { c.style.transition = ''; place(); busy = false; })); }
  };
  w.querySelectorAll('.tst-b').forEach(b => b.addEventListener('click', () => go(+b.dataset.d)));
  w.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } });
  let sx = 0, dx = 0, drag = null;
  w.addEventListener('pointerdown', e => { const c = e.target.closest('.tc'); if (!c || c !== cards[order[0]] || busy) return; drag = c; sx = e.clientX; dx = 0; c.classList.add('drag'); c.setPointerCapture(e.pointerId); });
  w.addEventListener('pointermove', e => { if (!drag) return; dx = e.clientX - sx; drag.style.transform = `translateX(${dx}px) rotate(${dx / 22}deg)`; });
  const end = () => { if (!drag) return; const c = drag; drag = null; c.classList.remove('drag');
    if (Math.abs(dx) > 90) go(1, Math.sign(dx)); else c.style.transform = ''; };
  w.addEventListener('pointerup', end); w.addEventListener('pointercancel', end);
  place();
})();



// letter list stack: equal card heights so no earlier card peeks out below a later one
(() => {
  const ol = document.querySelector('.lt-body .idx'); if (!ol) return;
  const fit = () => { const lis = [...ol.children]; lis.forEach(l => l.style.minHeight = ''); const h = Math.max(...lis.map(l => l.offsetHeight)); lis.forEach(l => l.style.minHeight = h + 'px'); };
  addEventListener('resize', fit); if (document.fonts) document.fonts.ready.then(fit); fit();
})();

// student work: horizontal scroller (buttons, keys, drag)
(() => {
  const w = document.getElementById('work'); if (!w) return;
  const t = w.querySelector('.hsc-track');
  const step = () => (t.querySelector('figure')?.offsetWidth || 400) + 18;
  w.querySelectorAll('.hsc-ctl .tst-b').forEach(b => b.addEventListener('click', () => t.scrollBy({ left: step() * +b.dataset.d, behavior: reduce ? 'auto' : 'smooth' })));
  t.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); t.scrollBy({ left: step() * (e.key === 'ArrowRight' ? 1 : -1), behavior: 'smooth' }); } });
  let sx = 0, sl = 0, down = false, moved = false;
  t.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = t.scrollLeft; t.classList.add('drag'); });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = true; t.scrollLeft = sl - dx; });
  addEventListener('pointerup', () => { if (!down) return; down = false; t.classList.remove('drag'); });
  t.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
})();

(function(){const hs=document.querySelector('.hs');if(!hs)return;const t=hs.querySelector('.hs-track'),b=hs.querySelector('.hs-bar i');t.addEventListener('scroll',()=>{if(matchMedia('(min-width: 861px)').matches)return;const m=t.scrollWidth-t.clientWidth;b.style.transform='scaleX('+(m>0?Math.max(.08,t.scrollLeft/m):1)+')'},{passive:true});if(!matchMedia('(min-width: 861px)').matches)b.style.transform='scaleX(.08)';})();

(function(){const t=document.getElementById('bsTrack');if(!t)return;const cs=[...t.children],n=document.getElementById('bsN'),bar=document.getElementById('bsB'),pv=document.getElementById('bsP'),nx=document.getElementById('bsX');
const idx=()=>{const l=t.getBoundingClientRect().left;let b=0,d=1e9;cs.forEach((c,i)=>{const x=Math.abs(c.getBoundingClientRect().left-l-parseFloat(getComputedStyle(t).scrollPaddingLeft||0));if(x<d){d=x;b=i}});return b};
const up=()=>{const i=t.scrollLeft>=t.scrollWidth-t.clientWidth-4?cs.length-1:idx();n.textContent=String(i+1).padStart(2,'0');bar.style.transform='scaleX('+((i+1)/cs.length)+')';pv.disabled=i===0;nx.disabled=i===cs.length-1};
const go=d=>{const i=Math.max(0,Math.min(cs.length-1,idx()+d));t.scrollTo({left:cs[i].offsetLeft-cs[0].offsetLeft,behavior:reduce?'auto':'smooth'})};
pv.addEventListener('click',()=>go(-1));nx.addEventListener('click',()=>go(1));
t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}});
let tk=0;t.addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(()=>{tk=0;up()})}},{passive:true});up();})();

(function(){document.addEventListener('click',e=>{const b=e.target.closest('.xc-btn');if(!b)return;const c=b.closest('.xc'),m=c.querySelector('.xc-more');if(!m||c.dataset.busy)return;const open=b.getAttribute('aria-expanded')==='true';
const end=()=>{delete c.dataset.busy};
if(!open){m.hidden=false;b.setAttribute('aria-expanded','true');b.setAttribute('aria-label','Show less');c.classList.add('open');if(reduce||!m.animate)return;c.dataset.busy=1;const h=m.offsetHeight;m.animate([{height:'0px',opacity:0},{height:h+'px',opacity:1}],{duration:520,easing:'cubic-bezier(.2,.7,.2,1)'}).onfinish=end;}
else{const fin=()=>{m.hidden=true;b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Show the rest');c.classList.remove('open');end();const r=c.getBoundingClientRect();if(r.top<0)scrollBy({top:r.top-110,behavior:reduce?'auto':'smooth'})};if(reduce||!m.animate)return fin();c.dataset.busy=1;const h=m.offsetHeight;m.animate([{height:h+'px',opacity:1},{height:'0px',opacity:0}],{duration:380,easing:'ease'}).onfinish=fin;}
});})();

(function(){document.querySelectorAll('.sld').forEach(w=>{const t=w.querySelector('.sld-track'),cs=[...t.children],n=w.querySelector('.sld-c b'),bar=w.querySelector('.sld-bar i'),pv=w.querySelector('.sld-p'),nx=w.querySelector('.sld-n');
const pad=()=>parseFloat(getComputedStyle(t).scrollPaddingLeft)||0;
const idx=()=>{const l=t.getBoundingClientRect().left+pad();let b=0,d=1e9;cs.forEach((c,i)=>{const x=Math.abs(c.getBoundingClientRect().left-l);if(x<d){d=x;b=i}});return b};
const up=()=>{const i=t.scrollLeft>=t.scrollWidth-t.clientWidth-4?cs.length-1:idx();n.textContent=String(i+1).padStart(2,'0');bar.style.transform='scaleX('+((i+1)/cs.length)+')';pv.disabled=i===0;nx.disabled=i===cs.length-1};
const go=d=>{const i=Math.max(0,Math.min(cs.length-1,idx()+d));t.scrollTo({left:cs[i].offsetLeft-cs[0].offsetLeft,behavior:reduce?'auto':'smooth'})};
pv.addEventListener('click',()=>go(-1));nx.addEventListener('click',()=>go(1));
t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}});
let k=0;t.addEventListener('scroll',()=>{if(!k){k=1;requestAnimationFrame(()=>{k=0;up()})}},{passive:true});up();});})();

(function(){const box=document.getElementById('pfBox');if(!box||!window.PF)return;const img=document.getElementById('pfImg'),cap=document.getElementById('pfCap'),rows=[...document.querySelectorAll('.pf-row')];let i=0,s=1,x=0,y=0,last=null;
const apply=()=>{img.style.transform=`translate(${x}px,${y}px) scale(${s})`};
const show=n=>{i=(n+PF.length)%PF.length;img.src=PF[i];s=1;x=0;y=0;apply();cap.textContent=rows[i].getAttribute('aria-label').replace('View payment proof: ','')+'  ·  '+(i+1)+' / '+PF.length};
const open=n=>{show(n);box.hidden=false;document.documentElement.style.overflow='hidden';box.querySelector('.pf-x').focus()};
const close=()=>{box.hidden=true;document.documentElement.style.overflow='';rows[i]&&rows[i].focus()};
rows.forEach((r,n)=>r.addEventListener('click',()=>open(n)));
box.querySelector('.pf-x').onclick=close;box.querySelector('.pf-prev').onclick=()=>show(i-1);box.querySelector('.pf-next').onclick=()=>show(i+1);
box.addEventListener('click',e=>{if(e.target===box||e.target.classList.contains('pf-stage'))close()});
addEventListener('keydown',e=>{if(box.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)});
img.addEventListener('dblclick',()=>{s=s>1?1:2.2;x=0;y=0;apply()});
img.addEventListener('wheel',e=>{e.preventDefault();s=Math.min(4,Math.max(1,s*(e.deltaY<0?1.12:.89)));if(s===1){x=0;y=0}apply()},{passive:false});
const pts=new Map();let d0=0,s0=1,sx=0;
img.addEventListener('pointerdown',e=>{img.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size===2){const [a,b]=[...pts.values()];d0=Math.hypot(a.x-b.x,a.y-b.y);s0=s}last={x:e.clientX,y:e.clientY};sx=e.clientX});
img.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size===2){const [a,b]=[...pts.values()];s=Math.min(4,Math.max(1,s0*Math.hypot(a.x-b.x,a.y-b.y)/d0));apply();return}if(s>1&&last){x+=e.clientX-last.x;y+=e.clientY-last.y;apply()}last={x:e.clientX,y:e.clientY}});
const up=e=>{if(pts.size===1&&s===1){const dx=e.clientX-sx;if(Math.abs(dx)>60)show(i+(dx<0?1:-1))}pts.delete(e.pointerId);last=null;if(s===1){x=0;y=0;apply()}};
img.addEventListener('pointerup',up);img.addEventListener('pointercancel',up);})();
}
// bonus cards: same closed height for every card
(function(){const t=document.getElementById('bsTrack');if(!t)return;
const eq=()=>{const cs=[...t.querySelectorAll('.bs-card')];cs.forEach(c=>c.style.minHeight='');let m=0;cs.forEach(c=>{if(!c.classList.contains('open'))m=Math.max(m,c.offsetHeight)});cs.forEach(c=>c.style.minHeight=m+'px')};
let r;addEventListener('resize',()=>{clearTimeout(r);r=setTimeout(eq,150)});addEventListener('load',eq);document.fonts&&document.fonts.ready.then(eq);eq();})();
// package cards: same closed height
(function(){const cs=[...document.querySelectorAll('.pcard2')];if(!cs.length)return;
const eq=()=>{cs.forEach(c=>c.style.minHeight='');let m=0;cs.forEach(c=>{if(!c.classList.contains('open'))m=Math.max(m,c.offsetHeight)});cs.forEach(c=>c.style.minHeight=m+'px')};
let r;addEventListener('resize',()=>{clearTimeout(r);r=setTimeout(eq,150)});addEventListener('load',eq);document.fonts&&document.fonts.ready.then(eq);eq();})();
// registration countdown: closes Sat 12 Dec 2026, 11:59 PM WAT
(function(){const g=document.querySelector('.cd-g');if(!g)return;const end=new Date('2026-12-12T23:59:00+01:00').getTime();const b=[...g.querySelectorAll('b')];const p=n=>String(n).padStart(2,'0');
const tick=()=>{let s=Math.max(0,Math.floor((end-Date.now())/1000));const v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];b.forEach((e,i)=>e.textContent=p(v[i]));if(s>0)setTimeout(tick,1000-Date.now()%1000);else{const sm=g.parentElement.querySelector('small');if(sm)sm.textContent='Registration for this cohort has closed.';}};tick();})();
// FAQ: show the first 10, then "View more"
(function(){const all=[...document.querySelectorAll('details.fq')];if(all.length<=10)return;const box=all[0].parentElement;const rest=all.slice(10);rest.forEach(d=>d.hidden=true);
const w=document.createElement('div');w.className='fq-more';const b=document.createElement('button');b.type='button';b.className='fq-mbtn';
const label=()=>{const open=!rest[0].hidden;b.innerHTML=(open?'Show fewer questions':'View more questions <small>('+rest.length+')</small>')+'<span aria-hidden="true">'+(open?'−':'+')+'</span>';b.setAttribute('aria-expanded',open)};
b.addEventListener('click',()=>{const open=!rest[0].hidden;rest.forEach(d=>{d.hidden=open;if(open)d.open=false});label();if(open)box.scrollIntoView({behavior:'smooth',block:'start'});else rest[0].querySelector('summary').focus({preventScroll:true})});
label();w.appendChild(b);box.after(w);})();


// value recap: show the remaining bonuses
document.querySelectorAll('.vs-more').forEach(b => b.addEventListener('click', () => {
  const card = b.closest('.vs-bon10'); const open = card.classList.toggle('open');
  b.setAttribute('aria-expanded', open); b.querySelector('span').textContent = open ? 'Show fewer bonuses' : 'See all 23 bonuses';
}));
