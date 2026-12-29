/* Learner videos (project defences and reviews). To add a video, copy an entry in V:
   id: the YouTube video id (the part after youtu.be/ or watch?v=)
   c:  "project" or "review"
   For reviews you can add name, photo, before and now to show the learner's face and career move. */
(function(){const S=document.getElementById('projects'),rail=document.getElementById('lpRail');if(!S||!rail)return;
const V=[
{id:'hYgTt4LP5A0',c:'project',t:'Data Analysis Project Defence: Sales & Market Concentration',school:'Data Analytics'},
{id:'F5L4ISzl6mE',c:'review',t:'Hear Eunice’s Experience at Ayonaire Academy and Why She Chose Us',name:'Eunice Tofunmi Obasanmi',photo:'/home-preview/assets/alumni/eunice-tofunmi-obasanmi.webp',before:'Biochemistry',now:'IT Analyst',school:'Full-Stack AI/ML Engineering'},
{id:'DxmkkVjmW9Q',c:'project',t:'Data Analysis Project Defence: Market Concentration & Expansion',school:'Data Analytics'},
{id:'AOyYvr_BHy4',c:'project',t:'Data Analysis Project Defence: Sales, Markets & Customer Experience',school:'Data Analytics'}
];
const DESC={all:'Watch our learners present real projects and share their experience in their own words.',project:'Learners present their projects to a panel and defend their analysis, decisions and results.',review:'Learners share what changed for them, in their own words.'};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor"/></svg>';
const thumb=id=>`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
const card=v=>`<article class="vc vc-${v.c}"><button type="button" class="vc-shot" data-v="${esc(v.id)}" aria-label="Play video: ${esc(v.t)}">
<img src="${thumb(v.id)}" alt="" loading="lazy" decoding="async" onload="if(this.naturalWidth<=120&&!this.dataset.f){this.dataset.f=1;this.src='https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg'}" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg'}">
<span class="vc-play">${PLAY}</span><span class="vc-kind">${v.c==='review'?'Learner Review':'Project Defence'}</span></button>
<div class="vc-body"><h3><button type="button" data-v="${esc(v.id)}">${esc(v.t)}</button></h3>
${v.c==='review'&&v.name?`<div class="vc-who">${v.photo?`<img src="${esc(v.photo)}" alt="" width="48" height="48" loading="lazy">`:''}<div><b>${esc(v.name)}</b><small>${esc(v.school)}</small></div></div>
<dl class="vc-move"><div><dt>Before</dt><dd>${esc(v.before)}</dd></div><div><dt>Now</dt><dd>${esc(v.now)}</dd></div></dl>`
:`<p class="vc-meta"><span>${esc(v.school)}</span><span>Ayonaire Academy</span></p>`}
<button type="button" class="vc-watch" data-v="${esc(v.id)}">${PLAY}<span>Watch ${v.c==='review'?'Story':'Defence'}</span></button></div></article>`;
const chips=S.querySelectorAll('#lpChips button'),prev=document.getElementById('lpPrev'),next=document.getElementById('lpNext');
chips.forEach(b=>{const n=V.filter(v=>b.dataset.c==='all'||v.c===b.dataset.c).length;b.insertAdjacentHTML('beforeend',` <small class="vc-n">${n}</small>`)});
const nav=()=>{prev.disabled=rail.scrollLeft<4;next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-4};
function render(c){rail.innerHTML=V.filter(v=>c==='all'||v.c===c).map(card).join('');rail.scrollLeft=0;document.getElementById('lpDesc').textContent=DESC[c];requestAnimationFrame(nav)}
chips.forEach(b=>b.addEventListener('click',()=>{chips.forEach(x=>x.setAttribute('aria-selected',x===b));render(b.dataset.c)}));
const step=d=>{const c=rail.querySelector('.vc');rail.scrollBy({left:d*(c?c.offsetWidth+20:320),behavior:'smooth'})};
prev.addEventListener('click',()=>step(-1));next.addEventListener('click',()=>step(1));rail.addEventListener('scroll',nav,{passive:true});addEventListener('resize',nav);

/* video player pop-up */
let ov,last;
function open(id){const v=V.find(x=>x.id===id);if(!v)return;last=document.activeElement;
 if(!ov){ov=document.createElement('div');ov.className='vc-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
  ov.innerHTML='<div class="vc-box"><button type="button" class="vc-x" aria-label="Close video">&times;</button><div class="vc-frame"></div><p class="vc-cap"></p></div>';
  (S.closest('[data-design-root]')||document.body).appendChild(ov);
  ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('.vc-x'))close()});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&ov.classList.contains('on'))close()});}
 ov.querySelector('.vc-frame').innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="${esc(v.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
 ov.querySelector('.vc-cap').textContent=v.t;ov.setAttribute('aria-label',v.t);ov.classList.add('on');document.body.style.overflow='hidden';ov.querySelector('.vc-x').focus();}
function close(){ov.classList.remove('on');ov.querySelector('.vc-frame').innerHTML='';document.body.style.overflow='';last&&last.focus&&last.focus();}
rail.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b)open(b.dataset.v)});
render('all');})();
