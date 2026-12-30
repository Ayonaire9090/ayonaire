
(function(){const grid=document.getElementById('pgRail');if(!grid)return;const D=JSON.parse(document.getElementById('site-data').textContent);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SC=Object.fromEntries(D.schools.map(s=>[s.id,s]));
/* short banner names + highlighted word, and the four card features (from the programme content brief) */
const X={
'fs-aiml':{b:'Full-Stack AI/ML Engineering',h:'AI/ML',f:['Capstone projects','45+ projects','Virtual internship','Portfolio website']},
'swe-to-ai':{b:'Software Engineer to AI Engineer',h:'AI'},
'ai-sysdesign':{b:'AI System Design & Infrastructure',h:'AI'},
'adv-prod-ai':{b:'Advanced Production AI & LLM Engineering',h:'AI'},
'ai-to-aifde':{b:'AI Engineer to AI Forward Deployed Engineer',h:'AI'},
'agentic':{b:'Agentic AI & AgentOps Engineering',h:'AI'},
'aifde':{b:'AI Forward Deployed Engineering',h:'AI',f:['2 capstone projects','8 industry projects','Virtual internship','Portfolio website']},
'genai-cloud':{b:'Generative & Agentic AI with Cloud',h:'AI'},
'genai-leaders':{b:'Generative AI for Professionals & Leaders',h:'AI'},
'ai-pm':{b:'AI-First Product Management',h:'AI-First'},
'data-analytics':{b:'AI-Native Data Analytics & Agentic BI',h:'Data',f:['5 capstone projects','5 industry projects','Virtual internship','Portfolio website']},
'data-eng':{b:'Full-Stack AI-Native Data Engineering',h:'Data'},
'swe':{b:'Full-Stack Software Engineering',h:'Software'},
'devops':{b:'Cloud, DevOps & MLOps Engineering',h:'DevOps'},
'cyber':{b:'AI-Native Cybersecurity & Security Engineering',h:'Cybersecurity'},
'uiux-pm':{b:'AI-Native UI/UX & SaaS Product Design',h:'UI/UX'}};
const DEF=['Capstone projects','Graded projects','Virtual internship','Portfolio website'];
const CK='<svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="9"/><path d="M5.2 9.3l2.4 2.3 5-5.1"/></svg>';
const hl=(t,w)=>{const e=esc(t),ew=esc(w);const i=e.indexOf(ew);return i<0?e:e.slice(0,i)+'<em>'+ew+'</em>'+e.slice(i+ew.length)};
const tabs=[{id:'all',name:'All Programmes'},...D.schools.map(s=>({id:s.id,name:s.full}))];let cur='all';
const T=document.getElementById('pgTabs');
T.innerHTML=tabs.map((t,i)=>`<button type="button" role="tab" aria-selected="${i===0}" data-s="${t.id}"><span>${esc(t.name)}</span><small>${t.id==='all'?D.programmes.length:D.programmes.filter(p=>p.s.includes(t.id)).length}</small></button>`).join('');
function render(){const list=D.programmes.filter(p=>cur==='all'||p.s.includes(cur));
 grid.innerHTML=list.map((p,i)=>{const x=X[p.id]||{b:p.t.replace(/ Fellowship$/,''),h:''};const sid=cur==='all'?p.s[0]:cur;const dur=p.d==='To Be Confirmed'?'To be confirmed':p.d;
  return `<article class="pc t-${sid}"><div class="pc-ban"><div class="pc-art" role="img" aria-label="${esc(x.b)} programme banner"><span class="live"><i></i>LIVE</span><span class="no">${String(i+1).padStart(2,'0')}</span><span class="k">${esc(p.s.length>1?'Schools of AI & Product':SC[sid].full)}</span><span class="big">${hl(x.b,x.h)}</span><img class="wm" src="/home-preview/assets/mark-on-dark.png" alt=""></div></div>
  <div class="pc-b"><span class="pc-lab">LIVE Job-Ready</span><h3>${esc(p.t)}</h3><span class="pc-dur"><svg class="ic"><use href="#i-cal"/></svg>Duration: <span>${esc(dur)}</span></span>
  <ul class="pc-f">${(x.f||DEF).map(f=>`<li>${CK}${esc(f)}</li>`).join('')}</ul>
  <div class="pc-cta"><a class="en" href="#" data-route="/programmes/${esc(p.id)}/enrol">Enroll Now<svg class="ic"><use href="#i-arrow"/></svg></a><a class="br" href="#" data-route="/programmes/${esc(p.id)}/brochure">Download Brochure</a></div></div></article>`}).join('');
 document.getElementById('pgMeta').innerHTML=cur==='all'?`<b>${list.length} fellowships</b> across five schools`:`<b>${list.length} ${list.length===1?'fellowship':'fellowships'}</b> in the ${esc(SC[cur].full)}`;
 const lbl=cur==='all'?'See Programs':`See ${SC[cur].name} Programs`,rt=cur==='all'?'/programmes':'/programmes/'+cur;
 const c=document.getElementById('pgCta');c.firstChild.textContent=lbl;c.dataset.route=rt;const m=document.getElementById('pgMore');m.firstChild.textContent=lbl;m.dataset.route=rt;grid.scrollLeft=0}
T.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cur=b.dataset.s;T.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));render();
 const s=document.getElementById('programmes').getBoundingClientRect();if(s.top<0&&innerWidth>980)scrollTo({top:scrollY+s.top-70,behavior:'smooth'})});
render();})();
