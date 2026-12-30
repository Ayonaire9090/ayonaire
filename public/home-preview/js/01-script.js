
{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const D=JSON.parse($('#site-data').textContent);
const S=JSON.parse($('#students-data').textContent);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ic=n=>`<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const STR='<svg viewBox="0 0 44 28" aria-hidden="true"><use href="#stripes"/></svg>';
const pad=n=>String(n).padStart(2,'0');

/* ---------- notice, header, menu ---------- */
try{if(localStorage.getItem('ay-note')==='0')$('#note')?.remove()}catch(e){}
$('#noteX')?.addEventListener('click',()=>{$('#note')?.remove();try{localStorage.setItem('ay-note','0')}catch(e){}});
const hd=$('#hd');
const onScroll=()=>hd.classList.toggle('stuck',scrollY>8);
addEventListener('scroll',onScroll,{passive:true});onScroll();
const menuBtn=$('#menuBtn'),drawer=$('#drawer');
const setMenu=o=>{drawer.style.top=Math.max(0,hd.getBoundingClientRect().bottom)+'px';menuBtn.setAttribute('aria-expanded',o);menuBtn.setAttribute('aria-label',o?'Close menu':'Open menu');drawer.classList.toggle('open',o);document.body.classList.toggle('lock',o)};
menuBtn.addEventListener('click',()=>setMenu(menuBtn.getAttribute('aria-expanded')!=='true'));
drawer.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});

/* ---------- route toast: links to pages not built in this preview ---------- */
const toast=$('#toast');let tt;
document.addEventListener('click',e=>{const a=e.target.closest('[data-route]');if(!a)return;e.preventDefault();
$('#toastT').innerHTML=`<b>${esc(a.textContent.trim())}</b> will open <code>${esc(a.dataset.route)}</code>. That page isn’t part of this homepage preview yet.`;
toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),4200)});

/* ---------- tab keyboard support ---------- */
function tabKeys(list){list.addEventListener('keydown',e=>{const t=$$('[role=tab]',list);const i=t.indexOf(document.activeElement);if(i<0)return;
let n=null;if(e.key==='ArrowRight'||e.key==='ArrowDown')n=(i+1)%t.length;if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=(i-1+t.length)%t.length;if(e.key==='Home')n=0;if(e.key==='End')n=t.length-1;
if(n!==null){e.preventDefault();t[n].focus();t[n].click()}})}
function selTabs(list,i){$$('[role=tab]',list).forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1})}

/* ---------- accordion ---------- */
function acc(list,cb){list.addEventListener('click',e=>{const q=e.target.closest('.q');if(!q||!list.contains(q))return;const open=q.getAttribute('aria-expanded')!=='true';
$$('.q[aria-expanded=true]',list).forEach(o=>{if(o!==q){o.setAttribute('aria-expanded','false');o.nextElementSibling.classList.remove('open')}});
q.setAttribute('aria-expanded',open);q.nextElementSibling.classList.toggle('open',open);if(open&&cb)cb(q)})}

/* ---------- horizontal rails ---------- */
function railNav(rail,prev,next){const step=()=>{const c=rail.firstElementChild;return c?c.getBoundingClientRect().width+20:300};
const go=d=>rail.scrollBy({left:d*step()*(rail.clientWidth>760?2:1),behavior:RM?'auto':'smooth'});
const upd=()=>{prev.disabled=rail.scrollLeft<=4;next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-4};
prev.addEventListener('click',()=>go(-1));next.addEventListener('click',()=>go(1));
rail.addEventListener('scroll',upd,{passive:true});const ro=new ResizeObserver(upd);ro.observe(rail);
rail.addEventListener('keydown',e=>{if(e.target!==rail)return;if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}});return upd}

/* ---------- generated programme / career artwork ---------- */
const TINT={ai:'#F26B1D',data:'#D99A1E',soft:'#1F1A17',eng:'#EE4933',prod:'#F28A4B',ops:'#FA850D'};
function rnd(seed){let s=(seed*9301+49297)%233280||7;return()=>(s=s*16807%2147483647)/2147483647}
function art(kind,seed){const t=TINT[kind]||'#FA850D',r=rnd(seed+3);let m='';
if(kind==='ai'){const L=[[120,[50,90,130]],[175,[35,70,110,145]],[230,[60,120]]];
L.forEach((l,i)=>{if(i<2)l[1].forEach(y=>L[i+1][1].forEach(y2=>{m+=`<path d="M${l[0]} ${y}L${L[i+1][0]} ${y2}" stroke="${t}" stroke-opacity="${.15+r()*.3}" stroke-width="1.2"/>`}))});
L.forEach(l=>l[1].forEach(y=>{const f=r()>.55;m+=`<circle cx="${l[0]}" cy="${y}" r="${f?9:7}" fill="${f?t:'#FFFFFF'}" stroke="${t}" stroke-width="2"/>`}))}
else if(kind==='data'){for(let i=0;i<7;i++){const h=30+r()*95,x=105+i*21;m+=`<rect x="${x}" y="${150-h}" width="14" height="${h}" rx="3" fill="${t}" fill-opacity="${.25+i*.1}"/>`}
let p='';for(let i=0;i<7;i++)p+=`${i?'L':'M'}${112+i*21} ${120-i*10-r()*18}`;m+=`<path d="${p}" fill="none" stroke="#1F1A17" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`}
else if(kind==='soft'){m+=`<rect x="98" y="34" width="160" height="112" rx="10" fill="#FFFFFF" stroke="#F1C9AE"/><circle cx="112" cy="47" r="3" fill="#EE4933"/><circle cx="122" cy="47" r="3" fill="#FA850D"/><circle cx="132" cy="47" r="3" fill="#D8B9A4"/>`;
for(let i=0;i<6;i++){const ind=[0,12,24,24,12,0][i],w=30+r()*70;m+=`<rect x="${112+ind}" y="${66+i*12}" width="${w}" height="5" rx="2.5" fill="${i%3===1?'#FA850D':'#1F1A17'}" fill-opacity="${i%3===1?.9:.35}"/>`}
m+=`<path d="M214 104l-12 10 12 10M236 104l12 10-12 10M230 100l-10 28" stroke="#FA850D" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}
else if(kind==='eng'){for(let i=0;i<4;i++){const y=38+i*28;m+=`<rect x="${110-i*6}" y="${y}" width="${140+i*12}" height="20" rx="6" fill="#FFFFFF" stroke="${i===1?t:'#F1C9AE'}"/><circle cx="${122-i*6}" cy="${y+10}" r="3" fill="${i===1?t:'#D8B9A4'}"/><rect x="${134-i*6}" y="${y+8}" width="${40+r()*40}" height="4" rx="2" fill="#1F1A17" fill-opacity=".3"/>`}
m+=`<path d="M232 52l20 8v14c0 11-8 20-20 22-12-2-20-11-20-22V60l20-8z" fill="#FFFFFF" stroke="${t}" stroke-width="2.5"/><path d="M224 74l6 6 11-11" stroke="${t}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`}
else if(kind==='ops'){m+=`<path d="M128 70a16 16 0 0 1 31-6 12 12 0 1 1 3 24h-34a9 9 0 1 1 0-18z" fill="#FFFFFF" stroke="${t}" stroke-width="2"/>`;
const xs=[110,150,190,230];xs.forEach((x,i)=>{m+=`<circle cx="${x}" cy="128" r="${i===3?10:8}" fill="${i===3?t:'#FFFFFF'}" stroke="${t}" stroke-width="2"/>`;if(i<3)m+=`<path d="M${x+10} 128H${xs[i+1]-12}" stroke="#1F1A17" stroke-opacity=".4" stroke-width="2" stroke-dasharray="4 4"/>`});
m+=`<path d="M150 88v28" stroke="${t}" stroke-opacity=".5" stroke-width="2"/><path d="M208 62l14 0M215 55v14" stroke="#1F1A17" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>`}
else{m+=`<rect x="98" y="32" width="164" height="116" rx="10" fill="#FFFFFF" stroke="#F1C9AE"/><rect x="98" y="32" width="164" height="18" rx="9" fill="#FFE2CF"/><rect x="108" y="60" width="34" height="78" rx="5" fill="#FFE2CF"/>`;
for(let i=0;i<2;i++)for(let j=0;j<2;j++)m+=`<rect x="${150+j*52}" y="${60+i*40}" width="46" height="34" rx="6" fill="${i+j===1?t:'#FFE2CF'}" fill-opacity="${i+j===1?.85:1}"/>`;
m+=`<path d="M226 118l0 20 5-5 4 9 4-2-4-9 7 0z" fill="#1F1A17"/>`}
return `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="180" fill="#FFF1E6"/><g transform="skewX(-28)"><rect x="${30+r()*20}" y="150" width="110" height="12" rx="6" fill="#FA850D" fill-opacity=".9"/><rect x="${70+r()*30}" y="166" width="150" height="12" rx="6" fill="#1F1A17" fill-opacity=".85"/></g>${m}</svg>`}

/* ---------- 01 hero scene ---------- */
const scene=$('#scene')||document.createElement('svg');
const drawScene=()=>{const W=scene.clientWidth,H=scene.clientHeight;if(!W||!H)return;
const P=(x,y)=>`${(x*W).toFixed(1)} ${(y*H).toFixed(1)}`;const k=H/W;
let lines='';for(let x=-H;x<W+H;x+=64)lines+=`<path d="M${x} ${H}L${x+H*.53} 0"/>`;
const cx=.70,sz=.11*k;
scene.innerHTML=`<defs><linearGradient id="hg" gradientUnits="userSpaceOnUse" x1="${.30*W}" x2="${.86*W}" y1="0" y2="0"><stop offset="0" stop-color="#FA850D"/><stop offset="1" stop-color="#EE4933"/></linearGradient>
<radialGradient id="hglow" cx="${cx}" cy=".25" r=".5"><stop offset="0" stop-color="#FA850D" stop-opacity=".22"/><stop offset="1" stop-color="#EE4933" stop-opacity="0"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="none"/><rect width="${W}" height="${H}" fill="url(#hglow)"/>
<g stroke="#FAD9C3" stroke-width="1">${lines}</g>
<path d="M${P(.04,.88)}L${P(.56,.70)}L${P(.645,1.1)}" fill="none" stroke="#F3C9AC" stroke-opacity=".6" stroke-width="${.11*H+10}" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 6)"/>
<path class="b1" d="M${P(.04,.88)}L${P(.56,.70)}L${P(.645,1.1)}" fill="none" stroke="#1F1A17" stroke-width="${.11*H}" stroke-linecap="round" stroke-linejoin="round"/>
<path class="b2" d="M${P(.34,.58)}L${P(.80,.42)}" fill="none" stroke="url(#hg)" stroke-width="${.10*H}" stroke-linecap="round"/>
<path class="b3" d="M${P(cx,.08)}L${P(cx-sz*.9,.29)}L${P(cx+sz*.9,.29)}Z" fill="url(#hg)" stroke="url(#hg)" stroke-width="${.05*H}" stroke-linejoin="round"/>
<g fill="#FA850D">${[[.2,.80],[.47,.64]].map(([x,y])=>`<circle cx="${x*W}" cy="${(y-.1)*H}" r="3" fill-opacity=".9"/>`).join('')}</g>`};
const sro=new ResizeObserver(drawScene);sro.observe(scene);

/* ---------- marquees ---------- */
const strip=$('#stripRow');strip.append(strip.firstElementChild.cloneNode(true));strip.lastElementChild.setAttribute('aria-hidden','true');
const logos=D.partners.length?D.partners:Array.from({length:6},(_,i)=>({name:'Verified partner logo '+(i+1)}));
const lul=`<ul>${logos.map(p=>`<li>${p.src?`<img src="${esc(p.src)}" alt="${esc(p.name)}">`:esc('Partner logo slot')}</li>`).join('')}</ul>`;
$('#logoRow').innerHTML=lul+lul.replace('<ul>','<ul aria-hidden="true">');

/* ---------- 03 challenges ---------- */
if($('#chalTabs')){let ci=0;const seen=D.challenges.map(()=>new Set());
const cT=$('#chalTabs'),cL=$('#chalList');
cT.innerHTML=D.challenges.map((c,i)=>`<button class="cat" type="button" role="tab" id="ct${i}" aria-controls="chalList"><span class="n">${pad(i+1)}</span><span class="t">${esc(c.name)}</span><span class="c">${c.items.length}</span></button>`).join('');
const cCount=()=>{$('#chalCount').textContent=`Category ${ci+1} of ${D.challenges.length} · ${seen[ci].size} of ${D.challenges[ci].items.length} solutions explored`};
function renderChal(){const c=D.challenges[ci];selTabs(cT,ci);$('#chalHead').textContent=c.head;
$$('#chalBars i').forEach((b,i)=>b.classList.toggle('on',i<=ci));cCount();
cL.innerHTML=c.items.map((it,j)=>`<li><button class="q" type="button" aria-expanded="false" aria-controls="ca${j}" id="cq${j}" data-j="${j}"><span class="n">${pad(j+1)}</span><span><span class="k">${esc(it.k)}</span><span class="p">“${esc(it.p)}”</span></span><span class="pm" aria-hidden="true"></span></button><div class="a" id="ca${j}" role="region" aria-labelledby="cq${j}"><div><div class="sol"><b>The Ayonaire solution</b><p>${esc(it.s)}</p></div></div></div></li>`).join('')}
cT.addEventListener('click',e=>{const b=e.target.closest('.cat');if(!b)return;ci=+b.id.slice(2);renderChal();b.scrollIntoView({block:'nearest',inline:'nearest',behavior:RM?'auto':'smooth'})});
tabKeys(cT);acc(cL,q=>{seen[ci].add(+q.dataset.j);cCount()});renderChal();}

/* ---------- 04 programmes ---------- */
const SC=Object.fromEntries(D.schools.map(s=>[s.id,s]));
const pTabs=[{id:'all',name:'All Programmes'},...D.schools];
const PROG_IMG=["fs-aiml", "swe-to-ai", "ai-sysdesign", "adv-prod-ai", "agentic", "aifde", "ai-to-aifde", "genai-cloud", "genai-leaders", "ai-pm", "data-analytics", "data-eng", "swe", "devops", "cyber", "uiux-pm"];const PHOTOS=['school-ai.jpg','school-data.jpg','school-software.jpg','school-engineering.jpg','school-product.jpg','card-ai2.jpg','card-data2.jpg','card-soft2.jpg','card-eng2.jpg','card-prod2.jpg'];
const pT=$('#progTabs'),pR=$('#progRail');let pi=0;
const inS=(p,id)=>id==='all'||p.s.includes(id);
pT.innerHTML=pTabs.map((t,i)=>`<button class="tab" type="button" role="tab" aria-controls="progRail">${esc(t.id==='all'?'All':t.id==='soft'?'Software':t.name)}</button>`).join('');
const pQ=$('#progQ');
const pUpd=railNav(pR,$('#progPrev'),$('#progNext'));
function renderProg(){const t=pTabs[pi];selTabs(pT,pi);const q=(pQ.value||'').trim().toLowerCase();const list=D.programmes.filter(p=>inS(p,t.id)&&(!q||p.t.toLowerCase().includes(q)));
pR.innerHTML=list.map((p,k)=>{const sid=t.id==='all'?p.s[0]:t.id;const other=p.s.filter(x=>x!==sid).map(x=>SC[x].full);
const dur=p.d==='To Be Confirmed'?'Duration TBC':p.d,sch=p.s.length>1?'Schools of AI & Product':SC[sid].full;
return `<a class="pcard lu" href="#" data-route="/programmes/${esc(p.id)}" aria-label="${esc(p.t)}, ${esc(dur)}, ${esc(sch)}"><div class="art"><img src="${PROG_IMG.includes(p.id)?'/site/assets/photos/programmes/'+p.id+'.jpg':'/home-preview/assets/photos/'+PHOTOS[(t.id==='all'?D.programmes.indexOf(p):t.id==='ai'?k:({data:1,soft:2,eng:3,prod:4}[t.id]+5*k))%PHOTOS.length]}" alt="" loading="lazy"><span class="live">${ic('live')}LIVE</span></div>
<div class="lf"><p class="l1">${esc(dur)} <i>•</i> ${esc(sch)}</p><div class="l2"><h3>${esc(p.t)}</h3><span class="go2" aria-hidden="true"><svg class="ic"><use href="#i-arrow"/></svg></span></div></div></a>`}).join('');
pR.scrollLeft=0;if(!list.length)pR.innerHTML=`<p class="pnone">No programmes match “${esc(q)}”. Try another word or pick a different school.</p>`;
$('#progSch').textContent=t.id==='all'?'All schools':SC[t.id].full;$('#progH').textContent=t.id==='all'?'Find the Right Programme for Your Career.':`Programmes in the ${SC[t.id].full}.`;$('#progCount').textContent=`${list.length} ${list.length===1?'fellowship':'fellowships'}${q?' found':''}`;$('#progMeta').textContent='All live and instructor-led, with career support.';
const cta=$('#progCta');cta.dataset.route=t.id==='all'?'/programmes':`/schools/${t.id}`;cta.firstChild.textContent=t.id==='all'?'Explore all programmes':`Explore ${t.name} Programmes`;requestAnimationFrame(pUpd)}
pT.addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;pi=$$('.tab',pT).indexOf(b);renderProg();const sec=$('#programmes').getBoundingClientRect();if(sec.top<0)scrollTo({top:scrollY+sec.top-70,behavior:RM?'auto':'smooth'})});tabKeys(pT);let pqT;pQ.addEventListener('input',()=>{clearTimeout(pqT);pqT=setTimeout(renderProg,120)});renderProg();


/* programmes side card: stick by its bottom when taller than the screen */
(function(){const sd=$('.pside');if(!sd)return;const fit=()=>{const h=sd.offsetHeight;sd.style.top=Math.min(92,innerHeight-h-16)+'px'};fit();addEventListener('resize',fit,{passive:true});new ResizeObserver(fit).observe(sd)})();
/* programmes side card: dot field follows the cursor */
(function(){const sd=$('.pside');if(!sd||RM||!matchMedia('(hover:hover)').matches)return;return;let r=0,x=0,y=0;
const set=()=>{r=0;sd.style.setProperty('--mx',x+'px');sd.style.setProperty('--my',y+'px')};
sd.addEventListener('pointermove',e=>{const b=sd.getBoundingClientRect();x=e.clientX-b.left;y=e.clientY-b.top;if(!r)r=requestAnimationFrame(set)});
sd.addEventListener('pointerenter',()=>sd.classList.add('hot'));
sd.addEventListener('pointerleave',()=>{sd.classList.remove('hot')});})();
/* ---------- 05 why, 06 how ---------- */
if($('#whyRow'))$('#whyRow').innerHTML=D.why.map(w=>`<div class="it"><span class="ico">${ic(w.i)}</span><div><h3>${esc(w.t)}</h3><p style="margin-top:8px">${esc(w.d)}</p></div></div>`).join('');
$('#howRail').innerHTML=D.how.map((h,i)=>`<article class="hcard"><div class="top"><span class="ico">${ic(h.i)}</span><span class="n">${pad(i+1)}<small>/12</small></span></div><h3>${esc(h.t)}</h3><p>${esc(h.d)}</p></article>`).join('');
railNav($('#howRail'),$('#howPrev'),$('#howNext'));

/* ---------- 07 career paths ---------- */
const PC=Object.fromEntries(D.pathCats.map(c=>[c.id,c]));const paT=$('#pathTabs');const paTabs=[{id:'all',n:'All roles'},...D.pathCats];
paT.innerHTML=paTabs.map(c=>`<button class="tab" type="button" role="tab" aria-controls="roles">${esc(c.n)} <small>${c.id==='all'?D.roles.length:D.roles.filter(r=>r.c===c.id).length}</small></button>`).join('');
$('#roles').innerHTML=D.roles.map((r,i)=>`<a class="role lu2" data-c="${r.c}" href="#" data-route="/roadmaps/${esc(r.t.toLowerCase().replace(/[^a-z0-9]+/g,'-'))}" aria-label="${esc(r.t)} roadmap"><div class="art">${art(PC[r.c].art,i+20)}</div><div class="lf"><p class="l1">${esc(PC[r.c].n)} <i>•</i> $${r.lo}K – $${r.hi}K / year</p><div class="l2"><h3>${esc(r.t)}</h3><span class="go2" aria-hidden="true">${ic('arrow')}</span></div></div></a>`).join('');
function renderPaths(i){selTabs(paT,i);const id=paTabs[i].id;$$('.role').forEach(el=>el.classList.toggle('hide',id!=='all'&&el.dataset.c!==id))}
paT.addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;renderPaths($$('.tab',paT).indexOf(b))});tabKeys(paT);renderPaths(0);

/* ---------- 08 projects ---------- */
const prT=$('#projTabs');if(prT){prT.innerHTML=D.projects.map(p=>`<button class="ptab" type="button" role="tab" aria-controls="projPanel"><span class="ico">${ic(p.i)}</span>${esc(p.t)}</button>`).join('');
const shot=t=>`<article class="shot"><div class="img">${ic('image')}<span>Project screenshot</span></div><dl><div><dt>Learner name</dt><dd class="w40"></dd></div><div><dt>Project title</dt><dd class="w80"></dd></div><div><dt>Business problem</dt><dd></dd><dd class="w60" style="margin-top:6px"></dd></div><div><dt>Technologies</dt><dd class="w60"></dd></div></dl><div class="lk"><span>GitHub</span><span>Live demo</span></div></article>`;
function renderProj(i){selTabs(prT,i);const p=D.projects[i];$('#projDesc').innerHTML=`<strong>${esc(p.t)}.</strong> ${esc(p.d)}`;$('#projGrid').innerHTML=[0,1,2].map(()=>shot(p.t)).join('')}
prT.addEventListener('click',e=>{const b=e.target.closest('.ptab');if(!b)return;renderProj($$('.ptab',prT).indexOf(b))});tabKeys(prT);renderProj(0);}

/* ---------- 09 career transition system ---------- */
const jr=$('#journey'),stg=$('#stages');
jr.insertAdjacentHTML('beforeend',D.stages.map((s,i)=>`<button class="jstep" type="button" data-i="${i}" aria-label="Stage ${i+1}: ${esc(s.t)}"><span class="dot">${pad(i+1)}</span><b>${esc(s.short)}</b></button>`).join(''));
const SIC=['code','brief','search','target'];
stg.innerHTML=D.stages.map((s,i)=>`<article class="stage ctab" id="stage${i}"><span class="num" aria-hidden="true">${pad(i+1)}</span>${ic(SIC[i]||'spark').replace('class="ic"','class="ic ci"')}<div><h3>${esc(s.t)}</h3></div><div class="body"><p class="hl">${esc(s.h)}</p><p class="d">${esc(s.d)}</p></div><button class="tg" type="button" aria-expanded="false" aria-controls="inc${i}">What’s included<span class="pm" aria-hidden="true"></span></button><div class="inc acc"><div class="a" id="inc${i}"><div><ul>${s.inc.map(x=>`<li>${ic('check')}${esc(x)}</li>`).join('')}</ul></div></div></div></article>`).join('');
function stageOpen(i,o){const a=$('#stage'+i),b=$('.tg',a);b.setAttribute('aria-expanded',o);$('.a',a).classList.toggle('open',o);a.classList.toggle('open',o);
if(o){$$('.jstep').forEach((j,k)=>j.classList.toggle('on',k<=i));$('#jfill').style.width=`calc(${i*25}% + 4px)`}}
stg.addEventListener('click',e=>{const b=e.target.closest('.tg');if(!b)return;const i=+b.getAttribute('aria-controls').slice(3);stageOpen(i,b.getAttribute('aria-expanded')!=='true')});
const SMQ=matchMedia('(max-width:680px)');
function jmark(i){$$('.jstep').forEach((j,k)=>j.classList.toggle('on',k<=i));$('#jfill').style.width=`calc(${i*25}% + 4px)`}
jr.addEventListener('click',e=>{const b=e.target.closest('.jstep');if(!b)return;const i=+b.dataset.i;const c=$('#stage'+i);
if(SMQ.matches){jmark(i);stg.scrollTo({left:c.offsetLeft-(parseFloat(getComputedStyle(stg).scrollPaddingLeft)||0),behavior:RM?'auto':'smooth'});return}
stageOpen(i,true);c.scrollIntoView({block:'center',behavior:RM?'auto':'smooth'})});
let sRaf=0;stg.addEventListener('scroll',()=>{if(!SMQ.matches)return;cancelAnimationFrame(sRaf);sRaf=requestAnimationFrame(()=>{const pl=parseFloat(getComputedStyle(stg).scrollPaddingLeft)||0;let best=0,bd=1e9;[...stg.children].forEach((c,k)=>{const d=Math.abs(c.offsetLeft-pl-stg.scrollLeft);if(d<bd){bd=d;best=k}});jmark(best)})},{passive:true});
$$('.jstep')[0].classList.add('on');

/* ---------- 11 stories + modal ---------- */
const sT=$('#stoTabs'),sG=$('#stoGrid');let si=0;
const ini=n=>n.split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase();
const BA=s=>`<div><small>Before</small><b>${esc(s.before)}</b></div><div class="arw">${ic('arrow')}</div><div class="after"><small>After</small><b>${esc(s.after)}</b></div>`;
const AV=['#2A2825','#33261C','#262A2B','#2E2A22','#2B2328'];
sT.innerHTML=S.categories.map(c=>`<button class="tab" type="button" role="tab" aria-controls="stoGrid">${esc(c.name)} <small>${S.students.filter(s=>s.cat===c.id).length}</small></button>`).join('');
const inCat=()=>S.students.filter(s=>s.cat===S.categories[si].id);
function renderSto(anim){selTabs(sT,si);const draw=()=>{$('#stoSub').textContent=S.categories[si].head;
sG.innerHTML=inCat().map((s,k)=>{const el=[s.employer,s.location].filter(Boolean).join(' · ');return `<article class="scard"><div class="who"><div class="ava" style="background:${AV[k%AV.length]}" aria-hidden="true">${esc(ini(s.name))}</div><div><h3 ${s.nonIT?'':'style="padding-right:0"'}>${esc(s.name)}</h3><span class="prg">${esc(s.programme)}</span><span class="loc">${ic(el?'pin':'building')}${el?esc(el):'Employer &amp; location to be verified'}</span></div>${s.nonIT?'<span class="badge">From Non-IT</span>':''}</div>
<div class="ba">${BA(s)}</div><div class="ft"><span class="tag"></span><button class="vd" type="button" data-id="${esc(s.id)}" aria-haspopup="dialog">View Details${ic('arrow')}</button></div></article>`}).join('');sG.classList.remove('fade')};
if(anim&&!RM){sG.classList.add('fade');setTimeout(draw,220)}else draw()}
sT.addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;const n=$$('.tab',sT).indexOf(b);if(n===si)return;si=n;renderSto(true)});tabKeys(sT);renderSto(false);

const ov=$('#ov'),md=$('#md');let last=null,cur=null;
function fill(id){const s=S.students.find(x=>x.id===id);if(!s)return;cur=s;
$('#mPor').innerHTML=s.photo?`<img src="${esc(s.photo)}" alt="${esc(s.name)}">`:`<b>${esc(ini(s.name))}</b>`;
$('#mName').textContent=s.name;$('#mNon').hidden=!s.nonIT;$('#mProg').textContent=s.programme;
$('#mRole').textContent=s.after;$('#mWas').textContent='· previously '+s.before;
const pe=(row,el,v,f)=>{$(el).textContent=v||f;$(row).classList.toggle('pend',!v)};
pe('#mEmpRow','#mEmp',s.employer,'Employer to be verified');pe('#mLocRow','#mLoc',s.location,'Location to be verified');
const L=[['linkedin','Connect'],['github','GitHub'],['portfolio','Portfolio']].filter(([k])=>s[k]);
$('#mLinks').innerHTML=L.map(([k,t])=>`<a class="lk" href="${esc(s[k])}" target="_blank" rel="noopener">${t}</a>`).join('');
const n=2;$('#mStory').innerHTML=s.review.map((p,i)=>`<p${i>=n?' class="more"':''}>${esc(p)}</p>`).join('');
$('#mStory').classList.remove('full');const tg=$('#mTog');tg.hidden=s.review.length<=n;tg.setAttribute('aria-expanded','false');tg.lastElementChild.textContent='Read full story';
$('.body',md).scrollTop=0}
$('#mTog').addEventListener('click',()=>{const t=$('#mTog'),o=t.getAttribute('aria-expanded')!=='true';t.setAttribute('aria-expanded',o);$('#mStory').classList.toggle('full',o);t.lastElementChild.textContent=o?'Show less':'Read full story'});
function openM(id,trigger){last=trigger||document.activeElement;fill(id);ov.classList.add('open');ov.setAttribute('aria-hidden','false');document.body.classList.add('lock');const fx=()=>{if(!md.contains(document.activeElement))$('#mClose').focus()};setTimeout(fx,40);setTimeout(fx,360)}
function closeM(){ov.classList.remove('open');ov.setAttribute('aria-hidden','true');document.body.classList.remove('lock');if(last&&document.contains(last))last.focus()}
function step(d){const L=S.students.filter(x=>x.cat===cur.cat);const i=L.indexOf(cur);fill(L[(i+d+L.length)%L.length].id)}
sG.addEventListener('click',e=>{const b=e.target.closest('.vd');if(b)openM(b.dataset.id,b)});
$('#mClose').addEventListener('click',closeM);$('#mPrev').addEventListener('click',()=>step(-1));$('#mNext').addEventListener('click',()=>step(1));
ov.addEventListener('click',e=>{if(e.target===ov)closeM()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(ov.classList.contains('open'))closeM();else if(drawer.classList.contains('open'))setMenu(false)}
if(e.key==='Tab'&&ov.classList.contains('open')){const f=$$('button,a[href],input,[tabindex]:not([tabindex="-1"])',md).filter(x=>x.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];
if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});

/* ---------- 12 cavaliers ---------- */
$('#cavGroups').innerHTML=D.cav.map(g=>`<div class="grp"><h3>${esc(g.g)}<span>${g.items.length} services</span></h3>${g.items.map(s=>`<a class="svc" href="#" data-route="/cavaliers-os/${esc(s.t.toLowerCase().replace(/[^a-z0-9]+/g,'-'))}"><span class="ico">${ic(s.i)}</span><span><b>${esc(s.t)}</b><span>${esc(s.d)}</span></span><span class="go">${ic('arrow')}</span></a>`).join('')}</div>`).join('');

/* ---------- 13 impact ---------- */
const fmt=n=>n.toLocaleString('en-US');
$('#impRail').innerHTML=D.impact.map(m=>`<article class="mcard${m.f?' ft':''}"><div><h3>${esc(m.t)}</h3><p>${esc(m.d)}</p></div><span class="fig" data-v="${m.v}">${fmt(m.v)}+</span></article>`).join('');

if(!RM&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;io.unobserve(en.target);
$$('.fig',en.target).forEach(f=>window.odo&&window.odo(f))}),{threshold:.35});io.observe($('#impRail'))}

/* ---------- 15 referral calculator ---------- */
const naira=n=>'₦'+Math.round(n).toLocaleString('en-US');
const sel=$('#calcProg');let n=5;
sel.innerHTML=D.schools.map(sc=>{const L=D.programmes.filter(p=>p.s[0]===sc.id);return L.length?`<optgroup label="${esc(sc.full)}">${L.map(p=>`<option value="${esc(p.id)}">${esc(p.t)}</option>`).join('')}</optgroup>`:''}).join('');
sel.value='data-analytics';
function calc(){const p=D.programmes.find(x=>x.id===sel.value);const per=p.fee*.07;
$('#calcFee').textContent=`Discounted programme fee: ${naira(p.fee)}`;$('#calcN').textContent=n;
$('#calcOut').textContent=naira(per*n);$('#calcPer').textContent=`${naira(per)} per friend · 7% of the discounted fee`;
$('#calcMinus').disabled=n<=1;$('#calcPlus').disabled=n>=50}
sel.addEventListener('change',calc);$('#calcMinus').addEventListener('click',()=>{n=Math.max(1,n-1);calc()});$('#calcPlus').addEventListener('click',()=>{n=Math.min(50,n+1);calc()});calc();

/* ---------- 16 FAQ ---------- */
const fT=$('#faqTabs'),fL=$('#faqList'),fQ=$('#faqQ');let fi=0;
const FS=['Programmes & admissions','Learning & projects','Internships & credibility','Career & placement'];
fT.innerHTML=D.faq.map((c,i)=>`<button class="tab" type="button" role="tab" aria-controls="faqList" title="${esc(c.n)}">${esc(FS[i]||c.n)}</button>`).join('');
const hl=(t,q)=>{const s=esc(t);if(!q)return s;const re=new RegExp('('+esc(q).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi');return s.replace(re,'<mark>$1</mark>')};
function renderFaq(){const q=fQ.value.trim();$('#faqClear').classList.toggle('on',!!q);let rows;
if(q.length>=2){const ql=q.toLowerCase();rows=[];D.faq.forEach((c,ci2)=>c.q.forEach(([a,b])=>{if((a+' '+b).toLowerCase().includes(ql))rows.push({c:c.n,a,b})}));
$$('.tab',fT).forEach(b=>{b.setAttribute('aria-selected','false');b.tabIndex=0});
$('#faqStat').textContent=rows.length?`${rows.length} ${rows.length===1?'answer':'answers'} for “${q}” across all categories`:''}
else{selTabs(fT,fi);rows=D.faq[fi].q.map(([a,b])=>({a,b}));$('#faqStat').textContent=`${D.faq[fi].n} · ${rows.length} questions`}
fL.innerHTML=rows.length?rows.map((r,j)=>`<li><button class="q" type="button" aria-expanded="false" aria-controls="fa${j}" id="fq${j}"><span>${r.c?`<span class="k">${esc(r.c)}</span>`:''}<span class="p">${hl(r.a,q.length>=2?q:'')}</span></span><span class="pm" aria-hidden="true"></span></button><div class="a" id="fa${j}" role="region" aria-labelledby="fq${j}"><div><p class="ans">${hl(r.b,q.length>=2?q:'')}</p></div></div></li>`).join('')
:`<li class="empty">No questions match “${esc(q)}”. Try another word, or <a href="#advisor">speak with a career advisor</a>.</li>`;
}
fT.addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;fi=$$('.tab',fT).indexOf(b);fQ.value='';renderFaq()});tabKeys(fT);
fQ.addEventListener('input',renderFaq);$('#faqClear').addEventListener('click',()=>{fQ.value='';renderFaq();fQ.focus()});acc(fL);renderFaq();

/* ---------- footer ---------- */
if($('#footProg'))$('#footProg').innerHTML=D.schools.map(s=>`<li><a href="#" data-route="/schools/${s.id}">${esc(s.full)}</a></li>`).join('')+'<li><a href="#programmes">All 14 fellowships</a></li>';


/* ---------- fit-to-screen: header links + teasers ---------- */
[['#why','.wfoot .tlink'],['#how','.sfoot .tlink'],['#paths','.tools .tlink'],['#projects','.sfoot .tlink'],['#system','.sfoot .tlink'],['#impact','.tools .tlink'],['#programmes','#progCta']].forEach(([s,l])=>{const sec=$(s),a=sec&&$(l,sec),h=sec&&$('.shead',sec);if(a&&h)h.append(a)});
$$('.sfoot,.wfoot').forEach(f=>{if(!f.querySelector('*:not(:empty)')&&!f.textContent.trim())f.innerHTML=''});
function teaser(list,label,max=6){const b=document.createElement('button');b.type='button';b.className='morebtn';b.setAttribute('aria-expanded','false');b.innerHTML='<span class="pm" aria-hidden="true"></span><span></span>';list.after(b);
const set=()=>{const n=list.querySelectorAll(':scope>li').length,open=b.getAttribute('aria-expanded')==='true';b.hidden=n<=max;list.classList.toggle('clip',!open&&n>max);list.dataset.max=max;b.lastChild.textContent=open?'Show fewer':label(n)};
b.addEventListener('click',()=>{b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true');set()});
new MutationObserver(()=>{b.setAttribute('aria-expanded','false');set()}).observe(list,{childList:true});set()}
if($('#chalList'))teaser($('#chalList'),n=>`Show all ${n} challenges`);
teaser(fL,n=>`Show all ${n} questions`,5);

/* ---------- community photos: one continuous water surface across the whole grid (WebGL) ---------- */
(function(){if(RM||!matchMedia('(hover:hover)').matches)return;
const mo=$('.mosaic');if(!mo)return;const figs=$$('.ph',mo);
const cv=document.createElement('canvas');cv.className='ripple2';cv.setAttribute('aria-hidden','true');
const gl=cv.getContext('webgl',{premultipliedAlpha:true,antialias:false,alpha:true});if(!gl)return;
const VS='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
const FS=`precision mediump float;varying vec2 v;uniform sampler2D T;uniform vec2 R;uniform float t;uniform vec3 P[20];uniform int N;
void main(){vec2 p=vec2(v.x,1.-v.y)*R;vec2 d=vec2(0.);float sh=0.;
for(int i=0;i<20;i++){if(i>=N)break;float age=t-P[i].z;if(age<0.||age>3.)continue;vec2 q=p-P[i].xy;float r=length(q);float f=age*200.;
float w=sin((r-f)*.07)*exp(-abs(r-f)*.012)*exp(-age*1.25)*smoothstep(0.,.15,age);d+=q/(r+.001)*w*3.5;sh+=w;}
vec4 c=texture2D(T,vec2((p.x+d.x)/R.x,1.-(p.y+d.y)/R.y));gl_FragColor=vec4(c.rgb+sh*.018*c.a,c.a);}`;
const mk=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);return s};
const pr=gl.createProgram();gl.attachShader(pr,mk(gl.VERTEX_SHADER,VS));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(pr,n),uR=U('R'),ut=U('t'),uP=U('P'),uN=U('N');
const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);
[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
mo.append(cv);
let built='',pts=[],raf=0,active=false,last={x:-99,y:-99,t:0};const t0=performance.now(),now=()=>(performance.now()-t0)/1000;
function build(){const r=mo.getBoundingClientRect(),key=Math.round(r.width)+'x'+Math.round(r.height);if(key===built)return true;
if(figs.some(f=>{const i=$('img',f);return !i.complete||!i.naturalWidth}))return false;
const dpr=Math.min(devicePixelRatio||1,1.5),W=Math.round(r.width*dpr),H=Math.round(r.height*dpr);
const sc=document.createElement('canvas');sc.width=W;sc.height=H;const x=sc.getContext('2d');x.scale(dpr,dpr);
for(const f of figs){const fr=f.getBoundingClientRect(),img=$('img',f),cs=getComputedStyle(img),op=cs.objectPosition.split(' ').map(v=>parseFloat(v)/100),rad=parseFloat(getComputedStyle(f).borderTopLeftRadius)||0;
const fx=fr.left-r.left,fy=fr.top-r.top,fw=fr.width,fh=fr.height,ia=img.naturalWidth/img.naturalHeight,ba=fw/fh;
let sw=img.naturalWidth,sh=img.naturalHeight,sx=0,sy=0;if(ia>ba){sw=sh*ba;sx=(img.naturalWidth-sw)*(isNaN(op[0])?.5:op[0])}else{sh=sw/ba;sy=(img.naturalHeight-sh)*(isNaN(op[1])?.5:op[1])}
x.save();x.beginPath();x.roundRect?x.roundRect(fx,fy,fw,fh,rad):x.rect(fx,fy,fw,fh);x.clip();x.drawImage(img,sx,sy,sw,sh,fx,fy,fw,fh);x.restore()}
try{gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sc)}catch(e){return false}
cv.width=W;cv.height=H;gl.viewport(0,0,W,H);gl.uniform2f(uR,r.width,r.height);built=key;return true}
function frame(){const t=now();pts=pts.filter(p=>t-p[2]<3);const a=new Float32Array(60);pts.slice(-20).forEach((p,i)=>a.set(p,i*3));
gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(ut,t);gl.uniform3fv(uP,a);gl.uniform1i(uN,Math.min(20,pts.length));gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
if(pts.length||active){raf=requestAnimationFrame(frame)}else{raf=0;mo.classList.remove('rip')}}
const kick=()=>{if(!raf)raf=requestAnimationFrame(frame)};
mo.addEventListener('pointerenter',()=>{if(!build())return;active=true;frame();mo.classList.add('rip');kick()});
mo.addEventListener('pointermove',e=>{if(!active)return;const r=mo.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,t=now();
if(Math.hypot(x-last.x,y-last.y)>16&&t-last.t>.05){pts.push([x,y,t]);last={x,y,t};kick()}});
mo.addEventListener('pointerleave',()=>{active=false;kick()});
mo.addEventListener('pointerdown',e=>{if(!active)return;const r=mo.getBoundingClientRect();pts.push([e.clientX-r.left,e.clientY-r.top,now()]);kick()});
addEventListener('resize',()=>{built=''},{passive:true});
})();
}
