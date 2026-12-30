
{
const A='#A:';
const HOME=A+'Pryo8hhCtBnt14EiovXe88';
const PG={process:'BQqz1gE4RbcDpReXTQMaC3',about:'EP5rFNyfDg79wjNMbrroVM',story:'DiG7oQdcVgodFWpxohwgw4',corporate:'RrTrm54qLvdvH38FB38F4J',hack:'4qmCZMcZuAPh7Dk5ky9pNN',nucleus:'H37ZJtfLjKxyzhXxY1aSPE',projects:'FQ27XEtgAm3rXLdg1sNmHm',business:'5RymSBxgjZHgzV4oSE6dXL',instructor:'F63SAxMVyEPRAryszKagN1'};
const S=[{id:'ai',n:'School of AI',s:'AI'},{id:'data',n:'School of Data',s:'Data'},{id:'soft',n:'School of Software Development',s:'Software'},{id:'eng',n:'School of Engineering',s:'Engineering'},{id:'prod',n:'School of Product',s:'Product'}];
const P=[
['Full-Stack AI/ML Engineering Fellowship','12 Months',['ai'],'7XX8xvYKU1bfBumDnE2944'],
['Software Engineer to AI Engineer Career Transition Fellowship','4 Months',['ai'],'1jWgX5fX212ahgikhTpFvu'],
['AI System Design & Infrastructure Engineering Fellowship','7 Months',['ai'],'EAkAEbutmJmhDjAwYmoXRD'],
['Advanced Production AI & LLM Engineering Fellowship','8 Months',['ai'],'TS4Z8FMieYzyNxYNUGaE7Q'],
['Agentic AI & AgentOps Engineering Fellowship','5 Months',['ai'],'LWegbpGoWsJwmk4EGvVRQw'],
['AI Forward Deployed Engineering (AIFDE) Fellowship','6 Months',['ai'],'9AncWmMh8RvoJJSnAE2Z59'],
['AI Engineer to AI Forward Deployed Engineer (AIFDE) Fellowship','To be confirmed',['ai'],'UTo8ii2D1EB3SQ9CsGfuET'],
['Generative AI & Agentic AI Engineering with Cloud Fellowship','To be confirmed',['ai'],'DhAVp3WKyuCYV3X1DaEra2'],
['Generative AI for Professionals & Business Leaders Fellowship','3 Months',['ai'],'WLJMjT9AWZKMRAfssrpgj5'],
['AI-First Product Management Fellowship','15 Weeks',['ai','prod'],'NrKJgWRdBotKvrMWTaifVA'],
['AI-Native Data Analytics & Agentic BI Engineering Fellowship','5 Months',['data'],'Jwtmxr2u1vLtYUejj4Y4p8'],
['Full-Stack AI-Native Data Engineering, Cloud Data Platforms & Intelligent Pipeline Engineering Fellowship','5 Months',['data'],'LwnEZZDpHEsBnZFv4Zq12a'],
['Full-Stack Software Engineering & AI-Native Development Fellowship','10 Months',['soft'],'3BmQkrcnBA5Jgx2WeU6gbE'],
['Full-Stack Cloud, DevOps, MLOps & AI-Native Engineering Fellowship','5 Months',['eng'],'KroZ3YBGg9ckV9hWP31ebu'],
['AI-Native Cybersecurity, Ethical Hacking & Security Engineering Fellowship','5 Months',['eng'],'PqiExeeh9LDS3oXLmbMbu1'],
['AI-Native UI/UX, SaaS Product Design & Product Management Fellowship','5 Months',['prod'],'ARnWADUA2wnem5kmvceWmj']];
const PIMG=["fs-aiml", "swe-to-ai", "ai-sysdesign", "adv-prod-ai", "agentic", "aifde", "ai-to-aifde", "genai-cloud", "genai-leaders", "ai-pm", "data-analytics", "data-eng", "swe", "devops", "cyber", "uiux-pm"];
const PH={ai:['school-ai.jpg','card-ai2.jpg'],data:['school-data.jpg','card-data2.jpg'],soft:['school-software.jpg','card-soft2.jpg'],eng:['school-engineering.jpg','card-eng2.jpg'],prod:['school-product.jpg','card-prod2.jpg']};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arr='<svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg>';

/* header, drawer, footer links */
const NAV=[['Programmes','#',1],['Our Process',A+PG.process],['About Us',A+PG.about],['Our Story',A+PG.story],['Corporate Training',A+PG.corporate],['Hackathons',A+PG.hack]];
$('nav').innerHTML=NAV.map(([t,u,c])=>`<a href="${u}"${c?' aria-current="page"':''}>${t}</a>`).join('');
const DR=[['Home',HOME],['Programmes','#'],['Our Process',A+PG.process],['About Us',A+PG.about],['Our Story',A+PG.story],['The Nucleus',A+PG.nucleus],['Industry Projects',A+PG.projects],['Business Professionals',A+PG.business],['Corporate Training',A+PG.corporate],['Hackathons &amp; Challenges',A+PG.hack],['Become an Instructor',A+PG.instructor]];
$('drawer').innerHTML=DR.map(([t,u])=>`<a href="${u}">${t}${arr}</a>`).join('');
const FC=[['Company',[['About us',A+PG.about],['Our story',A+PG.story],['Our process',A+PG.process],['Corporate training',A+PG.corporate],['Become an instructor',A+PG.instructor]]],
['Explore',[['Home',HOME],['The Nucleus',A+PG.nucleus],['Industry projects',A+PG.projects],['Business professionals',A+PG.business],['Hackathons &amp; challenges',A+PG.hack]]],
['Schools',S.map(s=>[s.n,'#'+s.id])]];
($('fcols')||document.createElement('div')).insertAdjacentHTML('beforeend',FC.map(([h,l])=>`<div><h3>${h}</h3><ul>${l.map(([t,u])=>`<li><a href="${u}">${t}</a></li>`).join('')}</ul></div>`).join(''));
const mb=$('menuBtn'),dr=$('drawer');
const setM=o=>{mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');dr.classList.toggle('open',o);document.body.style.overflow=o?'hidden':''};
mb.addEventListener('click',()=>setM(mb.getAttribute('aria-expanded')!=='true'));
dr.addEventListener('click',e=>{if(e.target.closest('a'))setM(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')setM(false)});

/* catalogue */
let cur='all';
const tabs=[{id:'all',s:'All Programmes'},...S];
$('fN').textContent=P.length;
$('tabs').innerHTML=tabs.map(t=>`<button type="button" role="tab" data-s="${t.id}" aria-selected="false">${t.s}<small>${t.id==='all'?P.length:P.filter(p=>p[2].includes(t.id)).length}</small></button>`).join('');
function render(){
 const q=$('q').value.trim().toLowerCase();
 const L=P.filter(p=>(cur==='all'||p[2].includes(cur))&&(!q||p[0].toLowerCase().includes(q)));
 document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.s===cur));
 const seen={};
 $('grid').innerHTML=L.length?L.map(p=>{const sid=cur==='all'?p[2][0]:cur;const k=seen[sid]=(seen[sid]||0)+1;const img=PH[sid][(k-1)%2];
  const sch=p[2].length>1?'Schools of AI & Product':S.find(s=>s.id===sid).n;
  const inner=`<div class="ph"><img src="/site/assets/photos/${PIMG[P.indexOf(p)]?'programmes/'+PIMG[P.indexOf(p)]+'.jpg':img}" alt="" loading="lazy"><span class="live"><i></i>LIVE</span></div><div class="bd"><span class="sch">${esc(sch)}</span><h3>${esc(p[0])}</h3><span class="dur"><svg class="ic" aria-hidden="true"><use href="#i-cal"/></svg>${esc(p[1])}</span><span class="go">${p[3]?`View programme<b>${arr}</b>`:'Course page coming soon'}</span></div>`;
  return p[3]?`<a class="card" href="${A+p[3]}">${inner}</a>`:`<article class="card soon">${inner}</article>`}).join('')
 :`<p class="empty">No programmes match “${esc($('q').value)}”. Try another word or pick a different school.</p>`;
 const sn=cur==='all'?'across five schools':'in the '+S.find(s=>s.id===cur).n;
 $('stat').textContent=`${L.length} ${L.length===1?'fellowship':'fellowships'} ${sn}${q?' matching your search':''}`;
}
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cur=b.dataset.s;history.replaceState(null,'',cur==='all'?location.pathname+location.search:'#'+cur);render()});
let qt;$('q').addEventListener('input',()=>{clearTimeout(qt);qt=setTimeout(render,120)});
const fromHash=()=>{const h=location.hash.slice(1);cur=S.some(s=>s.id===h)?h:'all';render()};
addEventListener('hashchange',fromHash);fromHash();
}
