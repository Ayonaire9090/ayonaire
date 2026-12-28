
{
const A='#A:';
const SELF=A+'CcTp2QqXLkFrsHU7zHcxLm';
const PGM=A+'HtaXHyjWMzNZhjekCUacrb';
const PG={process:'BQqz1gE4RbcDpReXTQMaC3',about:'EP5rFNyfDg79wjNMbrroVM',story:'DiG7oQdcVgodFWpxohwgw4',corporate:'RrTrm54qLvdvH38FB38F4J',hack:'4qmCZMcZuAPh7Dk5ky9pNN'};
const MAIL='help@ayonaire.com',WA='2347037906229';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const waUrl=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
const rm=matchMedia('(prefers-reduced-motion: reduce)');
const P=window.POSTS||[];
const AUTH='#/author/ayobami-awosanya';
const DATE='25th December 2026';

/* header nav */
const NAV=[['Programmes',PGM],['Our Process',A+PG.process],['About Us',A+PG.about],['Our Story',A+PG.story],['Corporate Training',A+PG.corporate],['Hackathons',A+PG.hack]];
const nav=$('nav');if(nav)nav.innerHTML=NAV.map(([t,u])=>`<a href="${u}">${t}</a>`).join('');
const WAT={advisor:'Hello Ayonaire, I’d like to speak with an admissions advisor.'};
const wireWa=root=>root.querySelectorAll('[data-wa]').forEach(a=>{a.href=waUrl(WAT[a.dataset.wa]||WAT.advisor);a.target='_blank';a.rel='noopener'});

/* icons */
const CAL='<svg class="cal" viewBox="0 0 34 34" fill="none" stroke-width="2"><rect x="4" y="6" width="26" height="24" rx="6"/><path d="M4 13h26M11 3v6M23 3v6"/><text x="17" y="26" text-anchor="middle" font-size="10" font-weight="700" fill="#F0641E" stroke="none" font-family="Manrope,sans-serif">25</text></svg>';
const FOLD='<svg class="fold" viewBox="0 0 34 34" fill="none" stroke-width="2"><path d="M4 9a3 3 0 0 1 3-3h6l3 3h11a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z"/><path d="M20 19h8v7h-8z"/></svg>';
const ARR='<svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg>';
const SH={fb:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M15 8h-1.5A2.5 2.5 0 0 0 11 10.5V21M9 13h5"/>',li:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 0 0-4 0"/>',x:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M8 8l8 8M16 8l-8 8"/>',wa:'<path d="M4 20l1.3-4A8 8 0 1 1 8 19z"/><path d="M9.5 9.5c0 3 2 5 5 5l1-1.5-2-1-1 1c-1-.5-1.5-1-2-2l1-1-1-2z"/>',cp:'<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>',chat:'<path d="M4 20l1.3-4A8 8 0 1 1 8 19z"/>'};
const svg=(k)=>`<svg viewBox="0 0 24 24">${SH[k]}</svg>`;

/* categories */
const CATS=['AI','Data','Product','Engineering','Development'];
const st={cat:'',q:''};
const PAGE=8;let shown=PAGE,shownA=PAGE;
const href=p=>'#/post/'+p.slug;
const metaHTML=(p,cat)=>`<span>Posted on</span><span class="d">${CAL}${DATE}</span><span>by</span><a class="who" href="${AUTH}"><img src="/site/assets/ayobami.jpg" alt="">Ayobami Awosanya</a>${cat?`<span>in</span><span class="cat">${FOLD}${esc(p.cat)}</span>`:''}`;

/* hero stats */
$('bst').innerHTML=`<div><span>Posts</span><b>${P.length}</b></div><div><span>Topics</span><b>${CATS.filter(c=>P.some(p=>p.cat===c)).length}</b></div><div><span>Authors</span><b>1</b></div>`;

/* featured */
function featured(el,p){el.href=href(p);el.innerHTML=`<div class="art">${GFX.cover(p)}</div><div class="ocard"><h2>${esc(p.title)}</h2><div class="meta">${metaHTML(p)}</div></div><span class="fgo" aria-hidden="true">${ARR}</span>`;
 el.querySelector('.who').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();location.hash=AUTH})}
featured($('featH'),P[0]);featured($('featA'),P[0]);

/* cards */
const card=p=>`<a class="pc2" href="${href(p)}"><div class="tilt">${GFX.cover(p,true)}</div><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p><div class="pm"><span class="d">${CAL}${DATE}</span><span class="cg">${esc(p.cat)}</span></div></a>`;
function fill(gridId,list){const cols=$(gridId).querySelectorAll('.gcol');cols[0].innerHTML=list.filter((_,i)=>i%2===0).map(card).join('');cols[1].innerHTML=list.filter((_,i)=>i%2===1).map(card).join('')}

/* filters */
const tabs=$('tabs');
tabs.innerHTML=[['','All Posts'],...CATS.map(c=>[c,c])].map(([k,l])=>`<button class="tab" type="button" data-c="${k}" aria-pressed="${k===''}">${l}${k?`<small>(${P.filter(p=>p.cat===k).length})</small>`:''}</button>`).join('');
$('fPanel').innerHTML=tabs.innerHTML;
const pick=c=>{location.hash=c?'#/topic/'+c.toLowerCase():'#/blog'};
[tabs,$('fPanel')].forEach(el=>el.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b)pick(b.dataset.c)}));
$('tNext').addEventListener('click',()=>tabs.scrollBy({left:240,behavior:'smooth'}));
$('fBtn').addEventListener('click',e=>{const on=$('fPanel').classList.toggle('on');e.currentTarget.setAttribute('aria-expanded',on)});
$('sBtn').addEventListener('click',e=>{const on=$('sBox').classList.toggle('on');e.currentTarget.setAttribute('aria-expanded',on);if(on)$('q').focus()});
$('q').addEventListener('input',e=>{st.q=e.target.value;shown=PAGE;renderList()});
function listed(){const q=st.q.trim().toLowerCase();let L=P.filter(p=>!st.cat||p.cat===st.cat);if(q)L=L.filter(p=>[p.title,p.desc,p.tag,p.cat].join(' ').toLowerCase().includes(q));return L}
function renderList(){const L=listed();fill('grid',L.slice(0,shown));$('gEmpty').classList.toggle('on',!L.length);$('gMore').parentNode.hidden=L.length<=shown;
 document.querySelectorAll('#tabs [data-c],#fPanel [data-c]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===st.cat))}
$('gMore').addEventListener('click',()=>{shown+=PAGE;renderList()});
function renderAuthor(){$('aCount').textContent=P.length;fill('gridA',P.slice(0,shownA));$('gMoreA').parentNode.hidden=P.length<=shownA}
$('gMoreA').addEventListener('click',()=>{shownA+=PAGE;renderAuthor()});
$('aSo').innerHTML=`<a href="mailto:${MAIL}" aria-label="Email">${svg('mail')}</a><a href="https://wa.me/${WA}" target="_blank" rel="noopener" aria-label="WhatsApp">${svg('wa')}</a>`;

/* newsletter */
const nlm=$('nlm');
document.addEventListener('click',e=>{if(e.target.closest('[data-nlopen]')){nlm.showModal?nlm.showModal():nlm.setAttribute('open','')}});
$('nlx').addEventListener('click',()=>nlm.close());
nlm.addEventListener('click',e=>{if(e.target===nlm)nlm.close()});
$('nlf').addEventListener('submit',e=>{e.preventDefault();const i=$('nle');if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value.trim())){i.focus();return}
 location.href='mailto:'+MAIL+'?subject='+encodeURIComponent('Newsletter subscription')+'&body='+encodeURIComponent('Please add me to the Ayonaire newsletter: '+i.value.trim());
 nlm.querySelector('small').innerHTML='<strong>Almost done:</strong> press send in the email that opened.'});

/* toc drawer */
const tocd=$('tocd');
document.addEventListener('click',e=>{if(e.target.closest('[data-toc]')){tocd.showModal?tocd.showModal():tocd.setAttribute('open','')}});
$('tocx').addEventListener('click',()=>tocd.close());
tocd.addEventListener('click',e=>{if(e.target===tocd)tocd.close();const a=e.target.closest('a[data-id]');if(a){e.preventDefault();tocd.close();const t=document.getElementById(a.dataset.id);if(t)t.scrollIntoView({behavior:rm.matches?'auto':'smooth'})}});

/* post */
function showPost(p){
 document.title=p.title+' | Ayonaire Blog';
 $('pArt').innerHTML=GFX.cover(p);
 $('pTitle').textContent=p.title;
 $('pMeta').innerHTML=metaHTML(p,true);
 const url=SELF+'#/post/'+p.slug,t=p.title;
 const share=`<a class="shb" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}" target="_blank" rel="noopener" aria-label="Share on Facebook">${svg('fb')}</a><a class="shb" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}" target="_blank" rel="noopener" aria-label="Share on LinkedIn">${svg('li')}</a><a class="shb" href="https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(t)}" target="_blank" rel="noopener" aria-label="Share on X">${svg('x')}</a><a class="shb" href="https://wa.me/?text=${encodeURIComponent(t+' '+url)}" target="_blank" rel="noopener" aria-label="Share on WhatsApp">${svg('wa')}</a><button class="shb cp" type="button" aria-label="Copy link">${svg('cp')}</button>`;
 $('shareL').innerHTML=share;$('shareM').innerHTML=share;
 document.querySelectorAll('.shb.cp').forEach(b=>b.onclick=()=>{try{navigator.clipboard.writeText(url).then(()=>{b.classList.add('ok');setTimeout(()=>b.classList.remove('ok'),1600)},()=>{})}catch(_){}});
 $('pBody').innerHTML=p.body;GFX.hydrate($('pBody'),p);wireWa($('pBody'));
 $('tocL').innerHTML=p.toc.map(([id,tx])=>`<li><a href="#${id}" data-id="${id}">${esc(tx.replace(/\.$/,''))}</a></li>`).join('');
 document.querySelectorAll('[data-toc]').forEach(b=>b.hidden=!p.toc.length);
 let R=P.filter(x=>x!==p&&x.cat===p.cat);R=R.concat(P.filter(x=>x!==p&&x.cat!==p.cat));
 $('rel').innerHTML=R.slice(0,6).map(card).join('');
}

/* progress */
const prog=$('prog');
addEventListener('scroll',()=>{if(!$('vPost').classList.contains('on')){prog.style.transform='scaleX(0)';return}const b=$('pBody').getBoundingClientRect();const tot=b.height-innerHeight*.6;prog.style.transform=`scaleX(${Math.min(1,Math.max(0,(-b.top+120)/Math.max(1,tot)))})`},{passive:true});


/* author page: read more */
const mTog=$('mTog'),mRest=$('mRest');
if(mTog&&mRest)mTog.addEventListener('click',()=>{const on=mRest.hidden;mRest.hidden=!on;mTog.setAttribute('aria-expanded',on);mTog.querySelector('span').textContent=on?'Show less':'Read the full story'});
/* router */
const views=['vHome','vPost','vAuthor'];
const show=v=>views.forEach(x=>$(x).classList.toggle('on',x===v));
function route(){
 const h=decodeURIComponent(location.hash||'#/');let m;
 if((m=h.match(/^#\/post\/(.+)$/))){const p=P.find(x=>x.slug===m[1]);if(p){show('vPost');showPost(p);scrollTo(0,0);return}return location.replace('#/')}
 if(h.startsWith('#/author')){document.title='Ayobami Awosanya | Ayonaire Blog';show('vAuthor');renderAuthor();scrollTo(0,0);return}
 if(!h.startsWith('#/')&&document.getElementById(h.slice(1)))return;
 document.title='Blog | Ayonaire Academy';show('vHome');
 const was=st.cat;st.cat='';
 if((m=h.match(/^#\/topic\/(.+)$/)))st.cat=CATS.find(c=>c.toLowerCase()===m[1])||'';
 shown=PAGE;renderList();
 if(st.cat||h==='#/blog'){const y=$('latest').getBoundingClientRect().top+scrollY-90;scrollTo({top:y,behavior:was||h==='#/blog'?'auto':(rm.matches?'auto':'smooth')})}else scrollTo(0,0);
}
addEventListener('hashchange',route);route();
}

