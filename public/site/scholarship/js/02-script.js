
{
const A='#A:';
const PGM=A+'HtaXHyjWMzNZhjekCUacrb';
const PG={process:'BQqz1gE4RbcDpReXTQMaC3',about:'EP5rFNyfDg79wjNMbrroVM',story:'DiG7oQdcVgodFWpxohwgw4',corporate:'RrTrm54qLvdvH38FB38F4J',hack:'4qmCZMcZuAPh7Dk5ky9pNN'};
const MAIL='help@ayonaire.com',WA='2349067835701';
const $=id=>document.getElementById(id);
$('nav').innerHTML=[['Programmes',PGM],['Our Process',A+PG.process],['About Us',A+PG.about],['Our Story',A+PG.story],['Corporate Training',A+PG.corporate],['Hackathons',A+PG.hack]].map(([t,u])=>`<a href="${u}">${t}</a>`).join('');

const fill=(sel,list)=>list.forEach(t=>{const o=document.createElement('option');o.value=o.textContent=t;sel.appendChild(o)});
fill($('fStatus'),['Student','Recent Graduate','Employed Full-Time','Employed Part-Time','Self-Employed / Freelancer','Currently Unemployed','Other']);
fill($('fProg'),['Full-Stack AI/ML Engineering Fellowship','Software Engineer to AI Engineer Career Transition Fellowship','AI System Design & Infrastructure Engineering Fellowship','Advanced Production AI & LLM Engineering Fellowship','Agentic AI & AgentOps Engineering Fellowship','AI Forward Deployed Engineering (AIFDE) Fellowship','AI Engineer to AI Forward Deployed Engineer (AIFDE) Fellowship','Generative AI & Agentic AI Engineering with Cloud Fellowship','Generative AI for Professionals & Business Leaders Fellowship','AI-First Product Management Fellowship','AI-Native Data Analytics & Agentic BI Engineering Fellowship','Full-Stack AI-Native Data Engineering, Cloud Data Platforms & Intelligent Pipeline Engineering Fellowship','Full-Stack Software Engineering & AI-Native Development Fellowship','Full-Stack Cloud, DevOps, MLOps & AI-Native Engineering Fellowship','AI-Native Cybersecurity, Ethical Hacking & Security Engineering Fellowship','AI-Native UI/UX, SaaS Product Design & Product Management Fellowship']);
const pre=new URLSearchParams(location.search).get('programme');if(pre){const o=[...$('fProg').options].find(x=>x.value===pre);if(o)$('fProg').value=pre}

const FAQ=[['How much is the scholarship worth?','Approved applicants receive a <strong>10% reduction</strong> in eligible programme tuition.'],
['Is the scholarship available for every programme?','Availability depends on the <strong>fellowships currently included</strong> in the scholarship offer.'],
['Do I need prior tech experience to apply?','Not necessarily. Some fellowships <strong>accept beginners</strong>, while others have technical prerequisites.'],
['Is the scholarship automatically approved?','No. <strong>Every application is reviewed</strong> before a decision is communicated.'],
['Can I combine the scholarship with an instalment plan?','This depends on the <strong>payment arrangements approved</strong> for the selected fellowship.'],
['Does the scholarship include job placement support?','Eligible learners receive the <strong>career services included in their fellowship.</strong> The scholarship does not guarantee employment.']];
$('qs').innerHTML=FAQ.map(([q,a])=>`<details><summary><span>${q}</span><i class="pm" aria-hidden="true"></i></summary><p>${a}</p></details>`).join('');

/* word counters */
const words=v=>(v.trim().match(/\S+/g)||[]).length;
document.querySelectorAll('textarea[data-max]').forEach(t=>{const c=document.querySelector(`.wc[data-for="${t.id}"]`),m=+t.dataset.max;
 const up=()=>{const n=words(t.value);c.textContent=`${n} / ${m} words`;c.classList.toggle('over',n>m)};t.addEventListener('input',up);up()});

/* validation */
const okText=(id,min)=>$(id).value.trim().length>=min;
const R={
 fName:()=>okText('fName',2),
 fEmail:()=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($('fEmail').value.trim()),
 fWa:()=>{const v=$('fWa').value.trim();return v.replace(/\D/g,'').length>=8&&/^\+?[\d\s()-]+$/.test(v)},
 fStatus:()=>!!$('fStatus').value,
 fLi:()=>{const v=$('fLi').value.trim();return !v||/^https?:\/\/\S+\.\S+/.test(v)},
 fProg:()=>!!$('fProg').value,
 q8:()=>{const n=words($('q8').value);return n>=5&&n<=150},
 q9:()=>{const n=words($('q9').value);return n>=5&&n<=150},
 q10:()=>{const n=words($('q10').value);return n>=5&&n<=100},
 q11:()=>!!document.querySelector('input[name=pay]:checked'),
 d1:()=>$('c1').checked, d2:()=>$('c2').checked};
const box=id=>($(id).classList.contains('fi')?$(id):$(id).closest('.fi'));
const check=id=>{const ok=R[id]();box(id).classList.toggle('bad',!ok);const el=$(id);if(el.matches('input,select,textarea'))el.setAttribute('aria-invalid',!ok);return ok};
['fName','fEmail','fWa','fLi','q8','q9','q10'].forEach(id=>{const el=$(id);el.addEventListener('blur',()=>{if(el.value)check(id)});el.addEventListener('input',()=>{if(box(id).classList.contains('bad'))check(id)})});
['fStatus','fProg'].forEach(id=>$(id).addEventListener('change',()=>check(id)));
document.querySelectorAll('input[name=pay]').forEach(r=>r.addEventListener('change',()=>check('q11')));
$('c1').addEventListener('change',()=>check('d1'));$('c2').addEventListener('change',()=>check('d2'));

/* progress */
const REQ=['fName','fEmail','fWa','fStatus','fProg','q8','q9','q10','q11','d1','d2'];
const prog=()=>{const n=REQ.filter(id=>R[id]()).length;$('pBar').style.width=(n/REQ.length*100)+'%';$('pTx').textContent=`${n} of ${REQ.length} answered`};
$('sf').addEventListener('input',prog);$('sf').addEventListener('change',prog);prog();

/* submit */
const f=$('sf'),t0=Date.now();let BODY='';
f.addEventListener('submit',e=>{
 e.preventDefault();$('fErr').classList.remove('on');
 const bad=Object.keys(R).filter(id=>!check(id));
 if(bad.length){const el=box(bad[0]);el.scrollIntoView({block:'center',behavior:'smooth'});const inp=el.querySelector('input,select,textarea');inp&&setTimeout(()=>inp.focus({preventScroll:true}),400);return}
 if($('fWeb').value||Date.now()-t0<5000){$('fErr').textContent='Something went wrong. Please wait a moment and try again.';$('fErr').classList.add('on');return}
 const v=id=>$(id).value.trim();
 BODY=['AYONAIRE ACADEMY — 10% SCHOLARSHIP APPLICATION','',
 'Full name: '+v('fName'),'Email: '+v('fEmail'),'WhatsApp: '+v('fWa'),'Current status: '+v('fStatus'),'Job title: '+(v('fJob')||'—'),'LinkedIn: '+(v('fLi')||'—'),'Fellowship: '+v('fProg'),'',
 '08. Why do you believe you qualify?',v('q8'),'',
 '09. Why this programme, and what career do you want to build?',v('q9'),'',
 '10. How will you manage your learning commitments?',v('q10'),'',
 '11. Can you pay the remaining 90%? '+document.querySelector('input[name=pay]:checked').value,'',
 'Declarations: both confirmed.'].join('\n');
 const mail='mailto:'+MAIL+'?subject='+encodeURIComponent('Scholarship application — '+v('fName')+' — '+v('fProg'))+'&body='+encodeURIComponent(BODY);
 $('dMail').href=mail;$('dWa').href='https://wa.me/'+WA+'?text='+encodeURIComponent(BODY);
 f.hidden=true;$('prog').hidden=true;$('done').classList.add('on');$('done').focus();
 location.href=mail;
});
$('dCopy').addEventListener('click',async()=>{const b=$('dCopy');try{await navigator.clipboard.writeText(BODY);b.textContent='Copied. Paste it into an email to '+MAIL}catch(_){b.textContent='Copy not available. Please use the email button.'}});
$('dEdit').addEventListener('click',()=>{f.hidden=false;$('prog').hidden=false;$('done').classList.remove('on');$('apply').scrollIntoView({behavior:'smooth'})});
}
