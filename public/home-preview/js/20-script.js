
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const io=('IntersectionObserver' in window)?new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const t=en.target;io.unobserve(t);t.classList.add('in');
 if(t.classList.contains('crv'))setTimeout(()=>t.classList.add('done'),1800)}),{rootMargin:'0px 0px -10% 0px'}):null;
const watch=el=>{if(RM||!io){el.classList.add('in');return}io.observe(el)};

/* words: wrap every word of text nodes in a mask, keeping inline tags */
function splitWords(el){let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const parts=c.textContent.split(/(\s+)/);const f=document.createDocumentFragment();
 parts.forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){f.append(' ');return}const w=document.createElement('span');w.className='w';const s=document.createElement('span');s.textContent=p;s.style.setProperty('--i',i++);w.append(s);f.append(w)});c.replaceWith(f)}
 else if(c.nodeType===1&&!c.classList.contains('w'))walk(c)})};walk(el);el.classList.add('split')}

/* letters: duplicate each letter in a column that rolls up on hover */
function rollText(node){const txt=node.textContent;if(!txt.trim())return;let i=0;const wrap=document.createElement('span');wrap.className='roll';wrap.setAttribute('aria-hidden','true');
 txt.split(/(\s+)/).forEach(part=>{if(!part)return;if(/^\s+$/.test(part)){wrap.append(' ');return}const wd=document.createElement('span');wd.className='wd';
  [...part].forEach(ch=>{const l=document.createElement('span');l.className='l';l.style.setProperty('--i',i++);l.innerHTML='<span></span><span></span>';l.children[0].textContent=ch;l.children[1].textContent=ch;wd.append(l)});wrap.append(wd)});
 const sr=document.createElement('span');sr.className='sr';sr.textContent=txt;node.replaceWith(sr,wrap)}
function rollEl(el){[...el.childNodes].forEach(c=>{if(c.nodeType===3&&c.textContent.trim())rollText(c)})}

/* odometer for impact figures */
window.odo=function(f){const v=+f.dataset.v;const str=v.toLocaleString('en-US')+'+';f.setAttribute('aria-label',str);let k=0;
 f.innerHTML=[...str].map(ch=>/\d/.test(ch)?`<span class="od" aria-hidden="true"><span style="--d:${ch};--k:${k++}">${'0123456789'.split('').map(d=>`<b>${d}</b>`).join('')}</span></span>`:`<span aria-hidden="true">${ch}</span>`).join('');
 requestAnimationFrame(()=>requestAnimationFrame(()=>f.classList.add('odo-on')))};

/* headings + leads */
$$('h1, section h2').forEach(h=>{if(h.id==='progH')return;splitWords(h);watch(h)});
$$('.hero .lead, .shead .lead, .shead>p, .plead').forEach(p=>{p.classList.add('fup');watch(p)});
$$('.hero .cta, .hero .hvis').forEach(p=>{p.classList.add('fup');watch(p)});

/* letter roll on buttons, nav and text links (skip ones whose text is rewritten by script) */
if(!RM&&matchMedia('(hover:hover)').matches){$$('.nav a, .btn, .tlink, .pq, .pq-link').forEach(el=>{if(el.id==='progCta')return;rollEl(el)})}

/* card reveals */
const CARD_SETS=['.why .row>*','.w4-grid>*','.pgrid>*','.stages>*','.sgrid>*','#stoGrid>*','#csGrid>*','#projGrid>*','#cavGroups>*','.mosaic>.ph','.steps>*','.oc2-c'];
function revealCards(list,fast){let row=0,lastTop=null;list.forEach(el=>{if(el.classList.contains('crv'))return;const top=Math.round(el.getBoundingClientRect().top);if(top!==lastTop){row=0;lastTop=top}else row++;
 el.style.setProperty('--i',Math.min(row,5)+(fast?0:0));el.classList.add('crv');watch(el)})}
CARD_SETS.forEach(sel=>revealCards($$(sel)));

/* programme cards: reveal + letter roll on titles; redo after every filter change */
const pr=$('#progRail');
const prep=()=>{const cards=$$('.pcard.lu',pr);if(!RM&&matchMedia('(hover:hover)').matches)cards.forEach(c=>{const h=$('h3',c);if(h&&!h.querySelector('.roll'))rollEl(h)});revealCards(cards)};
if(pr){prep();new MutationObserver(prep).observe(pr,{childList:true})}
})();
