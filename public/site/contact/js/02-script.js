
{
const A='#A:';
const HOME=A+'Pryo8hhCtBnt14EiovXe88',PGM=A+'HtaXHyjWMzNZhjekCUacrb';
const PG={process:'BQqz1gE4RbcDpReXTQMaC3',about:'EP5rFNyfDg79wjNMbrroVM',story:'DiG7oQdcVgodFWpxohwgw4',corporate:'RrTrm54qLvdvH38FB38F4J',hack:'4qmCZMcZuAPh7Dk5ky9pNN',instructor:'F63SAxMVyEPRAryszKagN1'};
const MAIL='help@ayonaire.com',WA='2349067835701';
const $=id=>document.getElementById(id);
const arr='<svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg>';
const waUrl=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);

/* header nav */
const NAV=[['Programmes',PGM],['Our Process',A+PG.process],['About Us',A+PG.about],['Our Story',A+PG.story],['Corporate Training',A+PG.corporate],['Hackathons',A+PG.hack]];
$('nav').innerHTML=NAV.map(([t,u])=>`<a href="${u}">${t}</a>`).join('');

/* WhatsApp links */
const WAT={advisor:'Hello Ayonaire, I’d like to speak with a career advisor.',general:'Hello Ayonaire, I have a question.',visit:'Hello Ayonaire, I’d like to arrange a visit to your office.'};
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=waUrl(WAT[a.dataset.wa]||WAT.general);a.target='_blank';a.rel='noopener'});

/* enquiry types */
const TYPES=['Programme & Admission Enquiries','Career Guidance & Programme Selection','Tuition, Scholarships & Payment Plans','Existing Learner Support','Internship & Industry Experience','Career Services & Job Placement Support','Corporate Training','Recruitment & Talent Partnerships','Partnerships & Collaborations','Become an Instructor or Mentor','Media & General Enquiries','Other'];
const sel=$('fType');
TYPES.forEach(t=>{const o=document.createElement('option');o.value=o.textContent=t;sel.appendChild(o)});

/* team cards */
const TEAMS=[
['Admissions & Career Guidance','Not Sure Which Tech Career to Choose?','Speak with our admissions team about <strong>career pathways</strong>, programme requirements, tuition and enrolment.','Talk to an Admissions Advisor',1],
['Learner & Academic Support','Need Help With Your Learning Experience?','Contact our academic support team about <strong>classes, assignments</strong>, assessments, schedules and learning resources.','Contact Learner Support',3],
['Career & Job Placement Support','Preparing for Your Next Career Opportunity?','Get information about <strong>career mentorship</strong>, portfolio development, interview preparation and available Cavaliers OS services.','Contact Career Support',5],
['Corporate Training & Partnerships','Looking to Train Your Team or Work With Ayonaire?','Talk to us about <strong>workforce upskilling</strong>, industry projects, recruitment partnerships and collaborative opportunities.','Discuss a Partnership',8],
['Instructors & Mentors','Interested in Training the Next Generation of Tech Professionals?','Connect with us about <strong>instructor opportunities</strong>, technical mentorship and contributing your professional expertise.','Join Our Instructor Network',9],
['General Enquiries','Have Something Else in Mind?','For <strong>media, community, events</strong> and general questions, reach out to our team.','Send an Enquiry',10]];
$('tgrid').innerHTML=TEAMS.map(([k,h,p,c,t],i)=>`<article class="tc"><span class="tn">0${i+1} · ${k.replace('&','&amp;')}</span><h3>${h}</h3><p>${p}</p><button class="lk" type="button" data-t="${t}">${c}${arr}</button></article>`).join('');
$('tgrid').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;pick(+b.dataset.t)});
function pick(i){showForm();sel.value=TYPES[i];sel.closest('.fi').classList.remove('bad');$('form').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});setTimeout(()=>$('fName').focus({preventScroll:true}),650)}

/* FAQs */
const FAQ=[
['Can I speak with someone before choosing a programme?','Yes. Our admissions team can help you understand the available programmes and identify options that fit your <strong>background and career goals.</strong>'],
['Do I need a technical background to enrol?','Not necessarily. Some fellowships are <strong>designed for beginners</strong>, while others require previous technical knowledge or professional experience.'],
['Can I learn while working full-time?','Depending on your programme’s schedule and workload, you may be able to <strong>combine your training with your current job.</strong>'],
['Does Ayonaire offer instalment payment plans?','Selected programmes have <strong>instalment options.</strong> Contact admissions for the payment arrangements applicable to your preferred fellowship.'],
['Does Ayonaire provide job placement support?','Yes. Our career transition model includes applicable career guidance, technical interview preparation, job search assistance and <strong>placement-focused support through Cavaliers OS.</strong> Employment is not guaranteed.'],
['Can organisations partner with Ayonaire?','Yes. We welcome relevant conversations about <strong>corporate training</strong>, industry projects, recruitment, internships and other collaborative opportunities.']];
$('qs').innerHTML=FAQ.map(([q,a])=>`<details><summary><span>${q}</span><i class="pm" aria-hidden="true"></i></summary><p>${a}</p></details>`).join('');

/* form */
const f=$('cf'),t0=Date.now();
const rules={fName:v=>v.trim().length>=2,fEmail:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),fWa:v=>v.replace(/[^\d]/g,'').length>=8&&/^\+?[\d\s()-]+$/.test(v.trim()),fType:v=>!!v,fMsg:v=>v.trim().length>=10};
const check=id=>{const el=$(id),ok=rules[id](el.value);el.closest('.fi').classList.toggle('bad',!ok);el.setAttribute('aria-invalid',!ok);return ok};
Object.keys(rules).forEach(id=>{const el=$(id);el.addEventListener('blur',()=>{if(el.value)check(id)});el.addEventListener('input',()=>{if(el.closest('.fi').classList.contains('bad'))check(id)})});
function showForm(){f.hidden=false;$('done').classList.remove('on')}
f.addEventListener('submit',e=>{
 e.preventDefault();$('fErr').classList.remove('on');
 const bad=Object.keys(rules).filter(id=>!check(id));
 if(bad.length){$(bad[0]).focus();return}
 if($('fWeb').value||Date.now()-t0<3000){$('fErr').textContent='Something went wrong. Please wait a moment and try again.';$('fErr').classList.add('on');return}
 const d={n:$('fName').value.trim(),e:$('fEmail').value.trim(),w:$('fWa').value.trim(),t:sel.value,m:$('fMsg').value.trim()};
 const body=`Name: ${d.n}\nEmail: ${d.e}\nWhatsApp: ${d.w}\nEnquiry: ${d.t}\n\n${d.m}`;
 const mail='mailto:'+MAIL+'?subject='+encodeURIComponent('[Website enquiry] '+d.t+' — '+d.n)+'&body='+encodeURIComponent(body);
 $('dMail').href=mail;$('dWa').href=waUrl('Hello Ayonaire,\n\n'+body);
 f.hidden=true;$('done').classList.add('on');$('done').focus();
 location.href=mail;
});
$('again').addEventListener('click',()=>{f.reset();document.querySelectorAll('.fi.bad').forEach(x=>x.classList.remove('bad'));showForm();$('fName').focus()});
}
