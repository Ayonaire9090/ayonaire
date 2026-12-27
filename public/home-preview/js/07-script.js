
(function(){const S=document.getElementById('projects'),rail=document.getElementById('lpRail');if(!S||!rail)return;
const GH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-4 1.3-4-2-6-2.5m12 4.5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.7 11.7 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>';
const EXT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
const MK={chat:'<div class="mk mk-chat"><div class="side"><i style="width:40%"></i><i></i><i style="width:70%"></i><div class="ch"></div></div><div class="msgs"><span></span><span class="me"></span><span style="width:70%"></span><span class="me" style="width:40%"></span><span></span></div></div>',
dash:'<div class="mk mk-dash"><span class="kpi"></span><span class="kpi"></span><span class="kpi"></span><div class="p"><b style="height:90%"></b><b style="height:60%"></b><b style="height:45%"></b><b style="height:30%"></b></div><div class="p d"><b></b></div><div class="p v"><b style="height:70%"></b><b style="height:40%"></b><b style="height:85%"></b><b style="height:55%"></b><b style="height:75%"></b></div><div class="p v"><b style="height:50%"></b><b style="height:80%"></b><b style="height:35%"></b></div><div class="p d"><b></b></div><div class="p"><b style="height:40%"></b><b style="height:65%"></b><b style="height:90%"></b><b style="height:55%"></b></div></div>',
kan:'<div class="mk mk-kan"><div><i></i><i></i><i></i></div><div><i></i><i></i></div><div><i></i><i></i><i></i></div><div><i></i></div></div>',
api:'<div class="mk mk-api"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>',
pipe:'<div class="mk mk-pipe"><span></span><span></span><span></span><span></span></div>',
mon:'<div class="mk mk-mon"><div></div><div></div><div></div><div></div></div>'};
const P=[
{c:'ai',cat:'AI Engineering',t:'AI Customer Support Agent',d:'An intelligent assistant that answers customer questions using company knowledge and approved tools.',tags:['Python','LangGraph','RAG'],mk:'chat'},
{c:'data',cat:'Data Analytics',t:'Retail Profitability Dashboard',d:'An interactive system for investigating revenue, product margins and declining business profitability.',tags:['Power BI','SQL','DAX'],mk:'dash'},
{c:'soft',cat:'Software Engineering',t:'Project Management SaaS',d:'A collaborative workspace for managing projects, tasks, deadlines and team progress.',tags:['React','Node.js','PostgreSQL'],mk:'kan'},
{c:'cloud',cat:'Cloud & DevOps',t:'Automated Deployment Pipeline',d:'A CI/CD workflow that tests, containerises and deploys an application with every approved change.',tags:['Docker','GitHub Actions','AWS'],mk:'pipe'},
{c:'ai',cat:'Machine Learning',t:'Customer Churn Prediction Model',d:'A model that identifies customers at risk of leaving and explains the factors behind each prediction.',tags:['Python','scikit-learn','SHAP'],mk:'dash'},
{c:'data',cat:'Data Engineering',t:'Sales Data Pipeline',d:'An automated pipeline that cleans, transforms and loads daily sales data for business reporting.',tags:['Python','Airflow','BigQuery'],mk:'api'},
{c:'soft',cat:'Backend Development',t:'Booking & Payments API',d:'A secure API for scheduling appointments, processing payments and sending confirmations.',tags:['TypeScript','NestJS','REST'],mk:'api'},
{c:'cloud',cat:'Cloud Operations',t:'Infrastructure Monitoring Stack',d:'Dashboards and alerts that track application health, resource usage and service availability.',tags:['Terraform','Prometheus','Grafana'],mk:'mon'}];
const DESC={all:'AI, data, software and cloud projects built around real business problems.',ai:'Machine Learning models, intelligent agents, LLM applications and AI systems.',data:'Business dashboards, analytical pipelines, reporting systems and data applications.',soft:'Web applications, APIs, SaaS products and full-stack software systems.',cloud:'Cloud infrastructure, automated deployment pipelines, monitoring and technical operations.'};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-');
const card=p=>`<article class="lpc"><div class="lpc-top"><span class="lpc-cat">${esc(p.cat)}</span><svg class="ic"><use href="#i-arrow"/></svg></div><div class="lpc-shot" aria-hidden="true">${MK[p.mk]}</div>
<div class="lpc-body"><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><div class="lpc-tags">${p.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>
<div class="lpc-who"><span class="lpc-av"><svg class="ic"><use href="#i-person"/></svg></span><div><b>Learner Name</b><small>Ayonaire Learner</small></div><div class="lpc-links"><a href="#" data-route="/learner-projects/${slug(p.t)}" aria-label="${esc(p.t)} source code">${GH}</a><a href="#" data-route="/learner-projects/${slug(p.t)}" aria-label="${esc(p.t)} live demo">${EXT}</a></div></div>
<a class="lpc-view" href="#" data-route="/learner-projects/${slug(p.t)}">View Project<svg class="ic"><use href="#i-arrow"/></svg></a></div></article>`;
const chips=S.querySelectorAll('#lpChips button'),prev=document.getElementById('lpPrev'),next=document.getElementById('lpNext');
const nav=()=>{prev.disabled=rail.scrollLeft<4;next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-4};
function render(c){rail.innerHTML=P.filter(p=>c==='all'||p.c===c).map(card).join('');rail.scrollLeft=0;document.getElementById('lpDesc').textContent=DESC[c];requestAnimationFrame(nav)}
chips.forEach(b=>b.addEventListener('click',()=>{chips.forEach(x=>x.setAttribute('aria-selected',x===b));render(b.dataset.c)}));
const step=d=>{const c=rail.querySelector('.lpc');rail.scrollBy({left:d*(c?c.offsetWidth+16:300),behavior:'smooth'})};
prev.addEventListener('click',()=>step(-1));next.addEventListener('click',()=>step(1));rail.addEventListener('scroll',nav,{passive:true});addEventListener('resize',nav);
render('all');})();
