
/* ---------- Ayonaire blog graphics: covers + diagrams, drawn in code ---------- */
window.GFX=(function(){
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const AC={'AI':'AI','ML':'ML','RAG':'RAG','LLM':'LLM','LLMS':'LLMs','API':'API','APIS':'APIs','SQL':'SQL','FDE':'FDE','FDES':'FDEs','MVP':'MVP','GPS':'GPS','SOP':'SOP','OWASP':'OWASP','BI':'BI','ROI':'ROI','CV':'CV','UI':'UI','UX':'UX','NLP':'NLP','MCP':'MCP','ETL':'ETL','KPI':'KPI','KPIS':'KPIs','MLOPS':'MLOps','LLMOPS':'LLMOps','AGENTOPS':'AgentOps','CI/CD':'CI/CD','AI/ML':'AI/ML','PM':'PM','PRD':'PRD','CEO':'CEO','RAGAS':'RAGAS','AWS':'AWS','GCP':'GCP','DAX':'DAX'};
const NAMES={'AYONAIRE':'Ayonaire','PYTHON':'Python','EXCEL':'Excel','POWER':'Power','MICROSOFT':'Microsoft','FABRIC':'Fabric','LANGCHAIN':'LangChain','LANGGRAPH':'LangGraph','TABLEAU':'Tableau','GITHUB':'GitHub','DOCKER':'Docker','KUBERNETES':'Kubernetes','AZURE':'Azure','OPENAI':'OpenAI'};
const SMALL=new Set(['a','an','and','or','the','of','to','in','on','for','with','vs','by','at','into','from','as']);
function word(w,first){
 const core=w.replace(/^[^\w/]+|[^\w/]+$/g,''),U=core.toUpperCase();
 let out;
 if(AC[U])out=AC[U];
 else if(NAMES[U])out=NAMES[U];
 else if(/^AI-/.test(U))out='AI-'+word(core.slice(3),true);
 else if(/-/.test(core))out=core.split('-').map((p,i)=>word(p,first&&i===0)).join('-');
 else{const l=core.toLowerCase();out=(!first&&SMALL.has(l))?l:l.charAt(0).toUpperCase()+l.slice(1)}
 return w.replace(core,out);
}
function tc(s){s=String(s).trim();return s.split(/\s+/).map((w,i)=>word(w,i===0)).join(' ')}
function sc(s){ // sentence case
 s=String(s).trim();return s.split(/\s+/).map((w,i)=>{const core=w.replace(/^[^\w/]+|[^\w/]+$/g,''),U=core.toUpperCase();
  if(AC[U]||NAMES[U]||/^AI-|\/ML$/.test(U))return word(w,true);return i===0?word(w,true):w.replace(core,core.toLowerCase())}).join(' ');}
const splitList=s=>s.split(/,\s*|\s+and\s+(?=[^,]*$)/i).map(x=>x.trim()).filter(Boolean);
const I={
 ai:'<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>',
 db:'<ellipse cx="12" cy="5.5" rx="7" ry="2.8"/><path d="M5 5.5v13c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-13M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8"/>',
 user:'<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1.2-3.8 4-5.6 7.5-5.6s6.3 1.8 7.5 5.6"/>',
 doc:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
 shield:'<path d="M12 3l7 3v6c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
 chart:'<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-7"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>',
 cloud:'<path d="M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.6A3.3 3.3 0 0 0 7 18z"/>',
 check:'<circle cx="12" cy="12" r="8.5"/><path d="M8 12.3l2.7 2.7L16 9.7"/>',
 bolt:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
 code:'<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
 target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
 money:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>',
 layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
 rocket:'<path d="M5 19c1-3 2-4 4-5M14 4c3 0 6 3 6 6l-6 6-6-6c0-3 3-6 6-6z"/><circle cx="14" cy="10" r="1.5"/>',
 pres:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8M7 12l3-3 3 2 4-4"/>'
};
function icon(t){t=t.toLowerCase();
 const k=/secur|permission|auth|guard|owasp|approval|identity/.test(t)?'shield':/data|database|sql|vector|storage|fabric/.test(t)?'db':/user|customer|employee|learner|student|human|stakeholder|team|executive/.test(t)?'user':/doc|report|brief|memo|sop|requirement|cv|resume|case study/.test(t)?'doc':/dashboard|chart|power bi|analytic|metric|kpi|insight|cost|roi/.test(t)?'chart':/cloud|deploy|server|infra|gateway|balancer/.test(t)?'cloud':/monitor|evaluat|test|validat|review|quality/.test(t)?'check':/agent|ai|llm|model|ml|orchestrat|rag/.test(t)?'ai':/code|python|engineer|build|implement/.test(t)?'code':/present|defen|demo|interview/.test(t)?'pres':/money|business|value|financ|revenue/.test(t)?'money':/research|discover|search|retriev/.test(t)?'search':/launch|production|scale/.test(t)?'rocket':/automat|queue|task|workflow/.test(t)?'bolt':/layer|architect|stack|system/.test(t)?'layers':/goal|target|problem/.test(t)?'target':'gear';
 return `<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;}

/* ---- motifs for covers ---- */
function motif(cat,seed){
 const r=n=>{seed=(seed*9301+49297)%233280;return seed/233280*n};
 if(cat==='Data'){let b='';for(let i=0;i<9;i++){const h=40+r(150);b+=`<rect x="${30+i*42}" y="${230-h}" width="26" height="${h}" rx="5" fill="${i===6?'#F0641E':'rgba(255,255,255,.14)'}"/>`}
  let pts=[];for(let i=0;i<9;i++)pts.push(`${43+i*42},${60+r(90)}`);return `<svg viewBox="0 0 420 250" class="mo">${b}<polyline points="${pts.join(' ')}" fill="none" stroke="#FFB48A" stroke-width="3" stroke-linejoin="round"/>${pts.map(p=>`<circle cx="${p.split(',')[0]}" cy="${p.split(',')[1]}" r="5" fill="#16110E" stroke="#FFB48A" stroke-width="2.5"/>`).join('')}</svg>`}
 if(cat==='Product'){return `<svg viewBox="0 0 420 250" class="mo"><circle cx="210" cy="125" r="95" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="2" stroke-dasharray="6 9"/>${[0,1,2,3,4,5].map(i=>{const a=i/6*Math.PI*2-Math.PI/2,x=210+95*Math.cos(a),y=125+95*Math.sin(a);return `<circle cx="${x}" cy="${y}" r="${i===2?17:12}" fill="${i===2?'#F0641E':'#2A201B'}" stroke="${i===2?'#F0641E':'rgba(255,255,255,.3)'}" stroke-width="2"/>`}).join('')}<circle cx="210" cy="125" r="44" fill="rgba(240,100,30,.14)" stroke="#F0641E" stroke-width="2"/><path d="M196 125l10 10 18-20" fill="none" stroke="#FFB48A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
 if(cat==='Engineering'){let s='';const rows=[[0,1,2],[0,1],[0,1,2,3]];rows.forEach((row,ri)=>row.forEach((c,ci)=>{const w=360/row.length-14,x=30+ci*(360/row.length),y=28+ri*72;s+=`<rect x="${x}" y="${y}" width="${w}" height="48" rx="10" fill="${ri===1&&ci===0?'#F0641E':'rgba(255,255,255,.08)'}" stroke="rgba(255,255,255,.22)"/><rect x="${x+14}" y="${y+18}" width="${w*.5}" height="6" rx="3" fill="rgba(255,255,255,.35)"/>`}));
  return `<svg viewBox="0 0 420 250" class="mo"><path d="M210 76v24M210 148v24M110 76v24M310 76v24" stroke="#FFB48A" stroke-width="2" stroke-dasharray="4 5"/>${s}</svg>`}
 if(cat==='Development'){let s='',x=30,y=210;for(let i=0;i<5;i++){s+=`<rect x="${x}" y="${y}" width="70" height="${250-y}" rx="8" fill="${i===4?'#F0641E':'rgba(255,255,255,'+(.06+i*.04)+')'}"/>`;x+=78;y-=38}
  return `<svg viewBox="0 0 420 250" class="mo">${s}<path d="M60 190 C140 170 220 120 370 40" fill="none" stroke="#FFB48A" stroke-width="3" stroke-dasharray="7 7"/><circle cx="370" cy="40" r="9" fill="#FFB48A"/></svg>`}
 // AI network
 let n=[],s='';for(let i=0;i<14;i++)n.push([30+r(360),20+r(210)]);
 n.forEach((a,i)=>n.forEach((b,j)=>{if(j>i&&Math.hypot(a[0]-b[0],a[1]-b[1])<120)s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="rgba(255,255,255,.16)" stroke-width="1.5"/>`}));
 return `<svg viewBox="0 0 420 250" class="mo">${s}${n.map((a,i)=>`<circle cx="${a[0]}" cy="${a[1]}" r="${i%5===0?9:5}" fill="${i%5===0?'#F0641E':'#16110E'}" stroke="${i%5===0?'#F0641E':'#FFB48A'}" stroke-width="2"/>`).join('')}</svg>`;
}
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))%100000;return h};
function cover(p,small){
 const words=p.title.split(' ').length;
 return `<div class="cov cov-${p.cat.toLowerCase()}${small?' sm':''}" role="img" aria-label="${esc(p.title)}"><div class="cov-t"><span class="cov-k">${esc(p.cat)} · ${esc(p.tag)}</span><b class="${words>14?'lg':''}">${esc(p.title)}</b><span class="cov-f"><img src="/site/assets/logo-on-dark.png" alt=""></span></div><div class="cov-m">${motif(p.cat,hash(p.slug))}</div></div>`;
}

/* ---- in-article diagrams ---- */
function diagram(raw,prog){
 let cap=raw.replace(/\s+/g,' ').trim();
 let title='',rest=cap;
 const dm=cap.match(/^(.*?)\s+[—–]\s+(.*)$/);
 if(dm){title=dm[1];rest=dm[2]}
 const U=cap.toUpperCase();
 let body='',kind='';
 if(/(FELLOWSHIP|BOOTCAMP)/.test(U)&&!/→/.test(U)){
  kind='promo';
  const name=tc((dm?title:cap).replace(/^AYONAIRE( ACADEMY)?\s*/i,''));
  const tags=dm?splitList(rest).map(tc):[];
  body=`<div class="pm-in"><img src="/site/assets/logo-on-dark.png" alt="" class="pm-logo"><span class="pm-k">Ayonaire Academy</span><b class="pm-h">${esc(name)}</b>${tags.length?`<div class="pm-tags">${tags.slice(0,6).map(t=>`<span>${icon(t)}${esc(t)}</span>`).join('')}</div>`:''}<div class="pm-foot"><span>Live classes</span><span>Real projects</span><span>Mentorship</span><span>Career support</span></div></div>`;
 } else if(rest.includes('→')){
  kind='flow';
  let steps=rest.split('→').map(s=>s.trim()).filter(Boolean);
  body=`${title?`<p class="dg-h">${esc(tc(title))}</p>`:''}<ol class="flow">${steps.map((s,i)=>{const parts=s.split(/,\s*|\s+and\s+/i).filter(Boolean);const multi=parts.length>2&&s.length>38;return `<li class="${i===steps.length-1?'last':''}"><span class="fi">${icon(s)}</span><span class="ft">${multi?parts.map(x=>`<em>${esc(tc(x))}</em>`).join(''):esc(tc(s))}</span></li>`}).join('')}</ol>`;
 } else if(/\s\+\s/.test(rest)){
  kind='vs';
  const parts=rest.replace(/\s+framework$/i,'').split(/\s\+\s/).map(s=>s.trim());
  body=`<div class="vs n${parts.length}">${parts.map((s,i)=>`<div class="vc${i===parts.length-1?' hl':''}"><span class="fi">${icon(s)}</span><b>${esc(tc(s))}</b></div>${i<parts.length-1?'<span class="vsb">+</span>':''}`).join('')}</div>`;
 } else if(!dm&&/\swith\s/i.test(cap)&&splitList(cap.split(/\swith\s/i)[1]).length>=3){
  kind='hub';
  const [t0,r0]=cap.split(/\swith\s/i);const items=splitList(r0).map(tc);
  body=`<div class="hub"><div class="hc"><span class="fi">${icon(t0)}</span><b>${esc(tc(t0))}</b></div><div class="hi">${items.map(t=>`<span>${icon(t)}${esc(t)}</span>`).join('')}</div></div>`;
 } else if(/\sVS\s|\s\/\s/i.test(rest)&&rest.split(/\sVS\s|\s\/\s/i).length<=4){
  kind='vs';
  const parts=rest.split(/\sVS\s|\s\/\s/i).map(s=>s.trim());
  body=`${title?`<p class="dg-h">${esc(tc(title))}</p>`:''}<div class="vs n${parts.length}">${parts.map((s,i)=>`<div class="vc${i===parts.length-1?' hl':''}"><span class="fi">${icon(s)}</span><b>${esc(tc(s))}</b></div>${i<parts.length-1?`<span class="vsb">${parts.length===2?'vs':'or'}</span>`:''}`).join('')}</div>`;
 } else if(dm&&splitList(rest).length>=3){
  kind='hub';
  const items=splitList(rest).map(tc);
  body=`<div class="hub"><div class="hc"><span class="fi">${icon(title)}</span><b>${esc(tc(title))}</b></div><div class="hi">${items.map(t=>`<span>${icon(t)}${esc(t)}</span>`).join('')}</div></div>`;
 } else {
  kind='card';
  const m=cap.match(/^(\w+[- ]?\w*)\s+(.*)$/);
  const nums={'TWO':2,'THREE':3,'FOUR':4,'FIVE':5,'SIX':6,'SEVEN':7,'EIGHT':8,'TEN':10};
  const n=nums[(cap.split(' ')[0]||'').toUpperCase()]||(cap.match(/^(\d+)/)||[])[1];
  const label=tc(cap);
  body=`<div class="cd">${n?`<div class="cd-n">${[...Array(+n)].map((_,i)=>`<span>${String(i+1).padStart(2,'0')}</span>`).join('')}</div>`:`<div class="cd-i">${icon(cap)}</div>`}<b>${esc(label)}</b></div>`;
 }
 return `<div class="dgw k-${kind}">${body}</div><figcaption>${esc(sc(cap))}</figcaption>`;
}
function hydrate(root,p){
 root.querySelectorAll('figure.dg[data-cap]').forEach(f=>{f.innerHTML=diagram(f.dataset.cap,p&&p.prog)});
}
return {cover,hydrate,tc};
})();

