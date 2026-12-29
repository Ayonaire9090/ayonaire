
{
const A='#A:';
const HOME=A+'Pryo8hhCtBnt14EiovXe88',PGM=A+'HtaXHyjWMzNZhjekCUacrb';
const PG={process:'BQqz1gE4RbcDpReXTQMaC3',about:'EP5rFNyfDg79wjNMbrroVM',story:'DiG7oQdcVgodFWpxohwgw4',corporate:'RrTrm54qLvdvH38FB38F4J',hack:'4qmCZMcZuAPh7Dk5ky9pNN',instructor:'F63SAxMVyEPRAryszKagN1'};
const MAIL='help@ayonaire.com',WA='2347037906229';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const arr='<svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg>';
const waUrl=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
const rm=matchMedia('(prefers-reduced-motion: reduce)');

/* header nav */
const NAV=[['Programmes',PGM],['Our Process',A+PG.process],['About Us',A+PG.about],['Our Story',A+PG.story],['Corporate Training',A+PG.corporate],['Hackathons',A+PG.hack]];
$('nav').innerHTML=NAV.map(([t,u])=>`<a href="${u}">${t}</a>`).join('');
$('pgmL').href=PGM;$('corpL').href=A+PG.corporate;

/* WhatsApp links */
const WAT={advisor:'Hello Ayonaire, I’d like to speak with a career advisor.',talent:'Hello Ayonaire, I’d like to learn about hiring Ayonaire-trained talent.',projects:'Hello Ayonaire, I’d like to see more learner projects.',videos:'Hello Ayonaire, I’d like to watch more alumni stories.'};
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=waUrl(WAT[a.dataset.wa]||WAT.advisor);a.target='_blank';a.rel='noopener'});

/* count-up numbers */
const nums=[...document.querySelectorAll('[data-n]')];
const setN=(el,v)=>{el.firstChild.nodeValue=v.toLocaleString('en')};
if('IntersectionObserver' in window&&!rm.matches){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target,n=+el.dataset.n,t0=performance.now();
  (function f(t){const p=Math.min(1,(t-t0)/1400),q=1-Math.pow(1-p,3);setN(el,Math.round(n*q));if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.5});
 nums.forEach(el=>io.observe(el));
}else nums.forEach(el=>setN(el,+el.dataset.n));

/* ---------------------------------------------------------------
   ALUMNI DATA
   These are SAMPLE cards that show how the directory works.
   Replace each entry with a verified graduate (with their consent)
   and set sample:false. Fields: name, role, company, before, now,
   programme, cohort, journey, location, industry, linkedin.
---------------------------------------------------------------- */
const ALUMNI=[
{name:'Izu Anderson Chuks',company:'AI/ML Engineering Graduate',linkedin:'https://www.linkedin.com/in/chuks-izu-777441422',before:'Backend Support, POS Terminals',now:'AI/ML Engineer',programme:'AI/ML Engineering',cohort:'',journey:'Upskilling in tech',location:'',industry:'Banking & Finance',photo:'/site/img/izu-anderson-chuks.webp',photoLg:'/site/img/izu-anderson-chuks-lg.webp',skills:['AI Engineering','Machine Learning','Model training','Evaluating AI outputs'],short:'Choosing Ayonaire Academy was one of the best decisions I made in my learning and career journey.',quote:['Choosing Ayonaire Academy was one of the best decisions I made in my learning and career journey. Coming from a background in backend customer support and technical support, it helped me properly understand AI Engineering and Machine Learning, strengthen my technical skills, and build real confidence in my abilities.','More than that, it gave me a supportive learning environment where I could ask questions, take initiative, learn with like-minded people, and grow step by step. Concepts that once felt confusing, like how models are trained, and evaluating AI outputs started to make practical sense.','The hands-on projects, guidance sessions, quizzes, and regular industry updates helped me understand the importance of consistency, communication, networking, and continuous learning in tech. I’m truly grateful for the guidance, encouragement, and opportunities Ayonaire Academy has provided throughout my journey. It has been much more than just a learning platform for me.']},
{name:'Kingsley Nwaginineme Odoh',company:'AI Engineering Graduate',before:'Marketing',now:'AI/ML Engineer',programme:'AI Engineering',cohort:'',journey:'Non-tech to tech',location:'',industry:'',photo:'/site/img/kingsley-nwaginineme-odoh.webp',photoLg:'/site/img/kingsley-nwaginineme-odoh-lg.webp',linkedin:'https://www.linkedin.com/in/kingsley-nwaginineme-992923167',skills:['AI Engineering','Problem-solving','Collaboration'],short:'My journey with Ayonaire Academy has been an amazing learning experience.',quote:['My journey with Ayonaire Academy has been an amazing learning experience. The AI Engineering training has broadened my technical knowledge, strengthened my problem-solving skills, and given me the confidence to explore new possibilities in technology.','I particularly appreciate the practical approach to learning, the guidance from the instructors, and the opportunity to collaborate with like-minded individuals. The journey has been challenging but rewarding, and I am grateful to Ayonaire Academy for providing an environment that encourages continuous learning and growth.','I look forward to applying the knowledge and skills gained to build impactful solutions.']},
{name:'Ogundiya Oluwabukunmi',company:'Data Analytics Graduate',before:'Technical Support & Sales Officer',now:'Data Analyst',programme:'Data Analytics',cohort:'',journey:'Non-tech to tech',location:'',industry:'',photo:'/site/img/ogundiya-oluwabukunmi.webp',photoLg:'/site/img/ogundiya-oluwabukunmi-lg.webp',linkedin:'https://www.linkedin.com/in/ogundiya-oluwabukunmi',skills:['Excel','Power BI','SQL','Statistics','Python','Artificial Intelligence'],short:'An enriching and rewarding experience.',quote:["My learning journey at Ayonaire Academy has been an enriching and rewarding experience. The programme has strengthened my skills in Excel, Power BI, SQL, Statistics, Python and Artificial Intelligence while improving my analytical thinking and problem-solving abilities.", "Beyond technical knowledge, I have gained practical experience through projects, mentorship and exposure to real-world business problems. The quality of the instructors and the structured learning approach have also contributed greatly to my growth.", "I am grateful for the experience and look forward to applying these skills in the professional world. I would gladly recommend Ayonaire Academy to anyone looking to build a career in Data Analytics."],prev:'Technical Support & Sales Officer, GreenLife Power Systems Services Ltd.'},
{name:'Ajani Olukemi Mary',company:'Data Analytics Graduate',programme:'Data Analytics',cohort:'',journey:'',location:'',industry:'',photo:'/site/img/ajani-olukemi-mary.webp',photoLg:'/site/img/ajani-olukemi-mary-lg.webp',linkedin:'https://www.linkedin.com/in/ajani-olukemi-mary-45a940285',post:'https://www.linkedin.com/posts/ajani-olukemi-mary-45a940285_powerbi-dataanalytics-businessintelligence-share-7483149502762233856-YRwP',skills:['Excel','Power BI','SQL','Statistics','Python','Artificial Intelligence'],short:'An enriching and rewarding experience. I would gladly recommend Ayonaire Academy to anyone looking to build a career in Data Analytics.',quote:['My learning journey at Ayonaire Academy has been an enriching and rewarding experience. The programme has strengthened my skills in Excel, Power BI, SQL, Statistics, Python and Artificial Intelligence while improving my analytical thinking and problem-solving abilities.','Beyond technical knowledge, I have gained practical experience through projects, mentorship and exposure to real-world business problems. The quality of the instructors and the structured learning approach have also contributed greatly to my growth.','I am grateful for the experience and look forward to applying these skills in the professional world. I would gladly recommend Ayonaire Academy to anyone looking to build a career in Data Analytics.']},
{"name": "Eunice Tofunmi Obasanmi", "company": "Full-Stack AI/ML Engineering Learner", "before": "Biochemistry", "now": "IT Analyst", "programme": "AI/ML Engineering", "cohort": "", "journey": "Non-tech to tech", "location": "", "industry": "", "photo": "/site/img/eunice-tofunmi-obasanmi.webp", "photoLg": "/site/img/eunice-tofunmi-obasanmi-lg.webp", "linkedin": "https://www.linkedin.com/in/eunice-tofunmi-obasanmi", "skills": ["Programming", "Data analysis", "APIs", "Software engineering"], "short": "What I particularly appreciate about Ayonaire is its approach to making complex technical concepts easier to understand.", "quote": ["Transitioning from a Biochemistry background into the technology industry as an IT Analyst has been an exciting journey of learning and continuous growth. Enrolling in Ayonaire Academy’s Full-Stack AI/ML Engineering programme has further broadened my technical knowledge, strengthened my problem-solving skills and given me practical exposure to programming, data analysis, APIs and software engineering concepts.", "What I particularly appreciate about Ayonaire is its approach to making complex technical concepts easier to understand while maintaining a strong focus on practical learning. The experience has helped me connect theoretical knowledge with real-world applications, become more confident in navigating technical challenges and see greater possibilities for my career in technology. It has been a valuable step in my professional development, and I look forward to what lies ahead."]},
{"name": "Oyeniyi Emmanuel Adeyeye", "company": "AI Engineering Graduate", "before": "System Engineer", "prev": "System Engineer (12+ years)", "now": "AI/ML Engineer", "programme": "AI Engineering", "cohort": "", "journey": "Upskilling in tech", "location": "", "industry": "", "photo": "/site/img/oyeniyi-emmanuel-adeyeye.webp", "photoLg": "/site/img/oyeniyi-emmanuel-adeyeye-lg.webp", "linkedin": "https://www.linkedin.com/in/adeyeye-oyeniyi-85bb4a35", "skills": ["AI Engineering", "Hands-on projects", "Community learning"], "short": "This program has made learning complex AI concepts feel approachable and practical.", "quote": ["Joining the AI Engineering class at Ayonaire Academy has been such a great move for me. Even after over 12 years working as a System Engineer, technology moves fast and I knew I needed to keep up with the latest developments. This program has made learning complex AI concepts feel approachable and practical.", "More than just the lessons, I’ve really loved the community here. Being surrounded by supportive people who are all pushing each other to grow makes the learning process so much better.", "I’m genuinely grateful for the guidance and hands-on approach so far, it’s given me fresh confidence in where my career is headed next."]},
{"name": "Uzodinma Ekedum", "company": "AI/ML Engineering Learner", "before": "Petroleum Geoscientist", "prev": "Petroleum Geoscientist & Business Development Manager", "now": "AI/ML Engineering (in progress)", "programme": "AI Engineering", "cohort": "", "journey": "Non-tech to tech", "location": "", "industry": "", "photo": "/site/img/uzodinma-ekedum.webp", "photoLg": "/site/img/uzodinma-ekedum-lg.webp", "linkedin": "https://www.linkedin.com/in/uzodinma-g-ekedum-65aa5a141", "skills": ["Python", "EDA", "Statistics", "Machine Learning"], "short": "Coming into the academy, I can honestly say that my expectations were greatly exceeded.", "quote": ["My name is Uzodinma Ekedum, a petroleum geoscientist and a business development manager, currently transitioning into AI/ML Engineering. I came across Ayonaire Academy on Facebook around January this year. Before then I had been looking for a good bootcamp where I could learn AI Engineering. When I came across Ayonaire Academy I was blown away by their curriculum. It was very comprehensive and well structured; it contains everything I was looking for. So I signed up in June 2026.", "Coming into the academy, I can honestly say that my expectations were greatly exceeded. The programme has been quite intensive and practically hands-on, and I have learnt so much within a very short time. From the very basics of Python to EDA to Statistics and Machine Learning, the tutors have been fantastic. They give clear explanations, simplify complex concepts and try to carry everybody along.", "The academy management are also wonderful people: caring, open to suggestions, professional and big on excellence. Although we are yet to complete the programme, we have covered a lot.", "If you are looking for a bootcamp that will equip you with the complete knowledge and skills you need to master AI Engineering and be ready to take up job opportunities out there, then look no further. The Ayonaire AI Engineering programme cannot be compared with any other bootcamp in Nigeria. It’s simply the best."]},
{"name": "Charles Whiskey", "company": "AI/ML Engineering Graduate", "before": "Marketing & Advertising Executive", "prev": "Marketing & Advertisement Executive, Vintage Press Ltd", "now": "AI/ML Engineer", "programme": "AI/ML Engineering", "cohort": "", "journey": "Non-tech to tech", "location": "", "industry": "Media", "photo": "/site/img/charles-whiskey.webp", "photoLg": "/site/img/charles-whiskey-lg.webp", "linkedin": "https://www.linkedin.com/in/charles-whiskey-1b600b263"},
{"name": "Omoleye Bishop Opeyemi", "company": "AI Engineering Learner", "before": "Cybersecurity", "prev": "Cybersecurity", "now": "AI Engineering (in progress)", "programme": "AI Engineering", "cohort": "", "journey": "Upskilling in tech", "location": "", "industry": "", "photo": "/site/img/omoleye-bishop-opeyemi.webp", "photoLg": "/site/img/omoleye-bishop-opeyemi-lg.webp", "linkedin": "https://www.linkedin.com/in/bishop-omoleye-9080183b5", "skills": ["Python", "Advanced Python", "Hands-on projects", "Accountability"], "short": "Two months in, I can already see the difference in my confidence and how I approach problems.", "quote": ["My name is Omoleye Bishop Opeyemi. I joined Ayonaire Academy about two months ago for AI Engineering, and so far, the experience has been worth every naira.", "We’ve covered Python Foundation and Advanced Python, and I like how practical everything feels. The tutor doesn’t just teach and move on; he gives assignments and projects that force you to actually use what you’ve learnt. Even the director of the academy personally does accountability checks to make sure you’re showing up, submitting your work, and not falling behind.", "That part really stood out to me. It feels like they genuinely want you to grow, not just collect your money and leave you to figure things out on your own.", "Two months in, I can already see the difference in my confidence and how I approach problems. For the price I paid, I honestly feel like I’m getting more than I bargained for."]},
{"name": "Joy Kasarachi", "company": "AI/ML Engineering Learner", "before": "Business Operations & Workflow Automation", "prev": "Business Operations & Workflow Automation", "now": "AI/ML Engineering (in progress)", "programme": "AI/ML Engineering", "cohort": "", "journey": "Non-tech to tech", "location": "", "industry": "", "photo": "/site/img/joy-kasarachi.webp", "photoLg": "/site/img/joy-kasarachi-lg.webp", "linkedin": "https://www.linkedin.com/in/joykasarachi-ai-automation-engineer", "skills": ["Python", "NumPy & Pandas", "Data visualization", "APIs", "Git & GitHub"], "short": "The training challenges me to think critically, solve real-world problems and connect technical concepts to business needs.", "quote": ["Joining Ayonaire Academy has been an important step in my transition from business operations and workflow automation into AI/ML Engineering.", "In just two months, I’ve developed practical skills in Python, NumPy, Pandas, data analysis, visualization, APIs, Git and GitHub.", "What I appreciate most is the focus beyond writing code. The training challenges me to think critically, solve real-world problems and connect technical concepts to business needs.", "It’s helping me build on my existing experience while developing confidence in the engineering skills I need for the next phase of my career.", "I’m grateful for the knowledge, guidance and practical learning experience so far."]},
{name:'Graduate Name',company:'Company',before:'Accountant',now:'Data Analyst',programme:'Data Analytics',cohort:'Cohort 3',journey:'Non-tech to tech',location:'Lagos',industry:'Banking & Finance',sample:true},
{name:'Graduate Name',company:'Company',before:'Software Developer',now:'AI Engineer',programme:'AI/ML Engineering',cohort:'Cohort 2',journey:'Upskilling in tech',location:'Remote · International',industry:'Technology & SaaS',sample:true},
{name:'Graduate Name',company:'Company',before:'Nurse',now:'Healthcare Data Analyst',programme:'Data Analytics',cohort:'Cohort 4',journey:'Non-tech to tech',location:'Abuja',industry:'Healthcare',sample:true},
{name:'Graduate Name',company:'Company',before:'Career Break',now:'Junior AI Developer',programme:'Agentic AI & AgentOps',cohort:'Cohort 1',journey:'Returning after a break',location:'Lagos',industry:'Retail & E-Commerce',sample:true},
{name:'Graduate Name',company:'Company',before:'Product Analyst',now:'AI Product Manager',programme:'AI Product Management',cohort:'Cohort 2',journey:'Upskilling in tech',location:'Remote · International',industry:'Consulting',sample:true},
{name:'Graduate Name',company:'Company',before:'Recent Graduate',now:'Data Engineer',programme:'Data Engineering',cohort:'Cohort 3',journey:'Student or graduate',location:'Port Harcourt',industry:'Logistics & Supply Chain',sample:true},
{name:'Graduate Name',company:'Company',before:'Logistics Officer',now:'Business Intelligence Analyst',programme:'Data Analytics',cohort:'Cohort 5',journey:'Non-tech to tech',location:'Ibadan',industry:'Logistics & Supply Chain',sample:true},
{name:'Graduate Name',company:'Company',before:'Backend Developer',now:'AI Forward Deployed Engineer',programme:'AI Forward Deployed Engineering',cohort:'Cohort 1',journey:'Upskilling in tech',location:'Remote · International',industry:'Technology & SaaS',sample:true},
{name:'Graduate Name',company:'Company',before:'Bank Teller',now:'Fraud Data Analyst',programme:'Data Analytics',cohort:'Cohort 4',journey:'Non-tech to tech',location:'Lagos',industry:'Banking & Finance',sample:true},
{name:'Graduate Name',company:'Company',before:'Customer Success Lead',now:'AI Solutions Specialist',programme:'GenAI for Business Leaders',cohort:'Cohort 2',journey:'Non-tech to tech',location:'Abuja',industry:'Retail & E-Commerce',sample:true},
{name:'Graduate Name',company:'Company',before:'IT Support',now:'Cloud & DevOps Engineer',programme:'DevOps',cohort:'Cohort 3',journey:'Upskilling in tech',location:'Lagos',industry:'Consulting',sample:true},
{name:'Graduate Name',company:'Company',before:'Lab Scientist',now:'Machine Learning Engineer',programme:'AI/ML Engineering',cohort:'Cohort 3',journey:'Non-tech to tech',location:'Remote · International',industry:'Healthcare',sample:true}
];
const PAGE=6;let shown=PAGE;
const st={q:'',p:'',j:'',l:'',ind:''};
const uniq=k=>[...new Set(ALUMNI.map(a=>a[k]).filter(Boolean))].sort();
const fill=(id,k)=>uniq(k).forEach(v=>{const o=document.createElement('option');o.value=o.textContent=v;$(id).appendChild(o)});
fill('fP','programme');fill('fJ','journey');fill('fL','location');
const jr=a=>`<div><small>Before</small><b>${esc(a.before)}</b></div><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg><div><small>Now</small><b>${esc(a.now)}</b></div>`;
function match(a){
 const q=st.q.trim().toLowerCase();
 if(q&&![a.name,a.now,a.company,a.before,a.programme].join(' ').toLowerCase().includes(q))return false;
 return(!st.p||a.programme===st.p)&&(!st.j||a.journey===st.j)&&(!st.l||a.location===st.l)&&(!st.ind||a.industry===st.ind);
}
function render(){
 const list=ALUMNI.map((a,i)=>[a,i]).filter(([a])=>match(a));
 const vis=list.slice(0,shown);
 const pin='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>',bag='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V5h6v2"/></svg>';
$('grid').innerHTML=vis.map(([a,i])=>`<article class="ac"><div class="ahd">${a.photo?`<div class="ph av img"><img src="${esc(a.photo)}" alt="${esc(a.name)}" width="76" height="76" loading="lazy" decoding="async"></div>`:'<div class="ph av"><span><svg><use href="#i-img"/></svg>Photo</span></div>'}<div><h3>${esc(a.name)}${a.sample?'<b class="smp">SAMPLE</b>':''}</h3><p class="co">${bag}<span>${esc(a.company)}</span></p>${a.location?`<p class="loc">${pin}${esc(a.location)}</p>`:'<p class="loc"><b class="vf">✓ Ayonaire graduate</b></p>'}</div></div>
${a.before&&a.now?`<div class="jv"><div><small>Before</small><b>${esc(a.before)}</b></div><i class="ar" aria-hidden="true"></i><div class="af"><small>After</small><b>${esc(a.now)}</b></div></div>`:`<div class="jq"><small>In her words</small><p>“${esc(a.short||'')}”</p>${a.skills?`<div class="sk">${a.skills.slice(0,3).map(x=>`<span>${esc(x)}</span>`).join('')}${a.skills.length>3?`<span class="mr">+${a.skills.length-3}</span>`:''}</div>`:''}</div>`}
<p class="meta">${esc(a.programme)}${a.cohort?' · '+esc(a.cohort):''}</p>
<div class="acts">${a.linkedin?`<a class="li" href="${esc(a.linkedin)}" target="_blank" rel="noopener" aria-label="${esc(a.name)} on LinkedIn">in</a>`:'<span class="li" title="LinkedIn profile to be added" aria-hidden="true">in</span>'}<button class="lk" type="button" data-i="${i}">View Details${arr}</button></div></article>`).join('');
 $('empty').classList.toggle('on',!list.length);
 $('moreB').parentNode.hidden=list.length<=shown;
 $('rc').innerHTML=`Showing <b>${vis.length}</b> of <b>${list.length}</b> ${list.length===1?'story':'stories'}`;
 const ch=[['q',st.q&&'“'+st.q+'”'],['p',st.p],['j',st.j],['l',st.l],['ind',st.ind]].filter(c=>c[1]);
 $('chips').innerHTML=ch.map(([k,v])=>`<button class="chip" type="button" data-k="${k}" aria-label="Remove filter ${esc(v)}">${esc(v)}<i aria-hidden="true">×</i></button>`).join('')+(ch.length>1?'<button class="clr" type="button" data-k="all">Clear all</button>':'');
}
const upd=()=>{shown=PAGE;render()};
$('q').addEventListener('input',e=>{st.q=e.target.value;upd()});
[['fP','p'],['fJ','j'],['fL','l']].forEach(([id,k])=>$(id).addEventListener('change',e=>{st[k]=e.target.value;upd()}));
function clearAll(){Object.keys(st).forEach(k=>st[k]='');$('q').value='';['fP','fJ','fL'].forEach(id=>$(id).value='');upd()}
$('chips').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;if(k==='all')return clearAll();st[k]='';if(k==='q')$('q').value='';if(k==='p')$('fP').value='';if(k==='j')$('fJ').value='';if(k==='l')$('fL').value='';upd()});
$('reset').addEventListener('click',clearAll);
$('moreB').addEventListener('click',()=>{shown+=PAGE;render()});
render();

/* story modal */
const sm=$('sm');
$('grid').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;const a=ALUMNI[+b.dataset.i];
 $('smK').textContent=a.programme+(a.cohort?' · '+a.cohort:'');
 $('smH').textContent=a.before&&a.now?'From '+a.before+' to '+a.now:a.name;
 $('smS').textContent=a.before&&a.now?[a.name,a.company,a.location].filter(Boolean).join(' · '):[a.company,'Ayonaire Academy'].join(' · ');
 $('smP').innerHTML=a.photoLg?`<img class="pimg" src="${esc(a.photoLg)}" alt="${esc(a.name)}">`:'<div class="ph" style="height:220px;margin-top:24px"><span><svg><use href="#i-img"/></svg>Graduate portrait</span></div>';
 let h='';
 if(a.before&&a.now)h+=`<div class="jv" style="margin-top:20px"><div><small>Before</small><b>${esc(a.prev||a.before)}</b></div><i class="ar" aria-hidden="true"></i><div class="af"><small>After</small><b>${esc(a.now)}</b></div></div>`;
 if(a.skills)h+=`<h4>Skills Built</h4><div class="skl">${a.skills.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`;
 if(a.quote)h+=`<h4>In Their Own Words</h4><blockquote>${a.quote.map(p=>`<p>${esc(p)}</p>`).join('')}</blockquote>`;
 else if(a.sample)h+='<h4>Before Ayonaire</h4><p class="p">Their previous background and career challenges.</p><h4>The Learning Journey</h4><p class="p">Their actual training, projects and experience.</p><h4>The Breakthrough</h4><p class="p">The verified opportunity they secured.</p><h4>In Their Own Words</h4><p class="p">“Approved learner testimonial.”</p>';
 $('smB').innerHTML=h;
 const l=$('smL');if(a.linkedin){l.href=a.linkedin;l.hidden=false}else l.hidden=true;
 const p=$('smPost');if(a.post){p.href=a.post;p.hidden=false}else p.hidden=true;
 sm.showModal?sm.showModal():sm.setAttribute('open','')});
const closeSm=()=>sm.close?sm.close():sm.removeAttribute('open');
$('smX').addEventListener('click',closeSm);
sm.addEventListener('click',e=>{if(e.target===sm)closeSm()});
$('smShare').addEventListener('click',closeSm);

/* projects */
const PRJ=[['Data Analytics','Business Performance Dashboard','Turning messy business data into <strong>clear decisions.</strong>'],
['AI/ML Engineering','Production Machine Learning System','A model taken from notebook to <strong>deployed service.</strong>'],
['AI Agents','Tool-Using AI Agent Workflow','Agents that act on <strong>approved business tools.</strong>'],
['AI Product Management','AI Product Strategy &amp; PRD','From user problem to a <strong>shippable AI product plan.</strong>']];
$('pgrid').innerHTML=PRJ.map(([k,h,p])=>`<article class="pc"><div class="ph"><span><svg><use href="#i-img"/></svg>Project screenshot</span></div><div class="bd"><span class="k">${k}</span><h3>${h}</h3><p>${p}</p><a class="lk" href="${waUrl('Hello Ayonaire, I’d like to see the '+k.replace('&amp;','&')+' learner projects.')}" target="_blank" rel="noopener">View Project${arr}</a></div></article>`).join('');

/* industries -> filter the directory */
const IC={bank:'<path d="M3 10l9-5 9 5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',health:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',retail:'<path d="M5 7h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 7a3 3 0 0 1 6 0"/>',tech:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M9 20h6M12 16v4"/>',log:'<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',cons:'<path d="M4 19V9l8-5 8 5v10"/><path d="M9 19v-5h6v5"/>'};
const IND=[['Banking & Finance','bank'],['Healthcare','health'],['Retail & E-Commerce','retail'],['Technology & SaaS','tech'],['Logistics & Supply Chain','log'],['Consulting','cons']];
$('igrid').innerHTML=IND.map(([n,k])=>{const c=ALUMNI.filter(a=>a.industry===n).length;return`<button class="it" type="button" data-ind="${esc(n)}"><span class="ii"><svg viewBox="0 0 24 24">${IC[k]}</svg></span><span><b>${esc(n)}</b><small>${c} ${c===1?'story':'stories'}</small></span><svg class="go" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>`}).join('');
$('igrid').addEventListener('click',e=>{const b=e.target.closest('[data-ind]');if(!b)return;clearAll();st.ind=b.dataset.ind;upd();$('stories').scrollIntoView({behavior:rm.matches?'auto':'smooth'})});

/* achievement form */
const PROGS=['AI/ML Engineering','AI Engineering 3.0','Agentic AI & AgentOps','Advanced Production AI','AI System Design','AI Forward Deployed Engineering','AI Product Management','Generative AI','GenAI for Business Leaders','Software Engineering','SWE to AI Engineering','Data Analytics','Data Engineering','DevOps','Cybersecurity','UI/UX Design','Other'];
const ACH=['Landed my first tech job','Got a new tech role','Earned a promotion','Secured a remote or international role','Started freelancing or consulting','Completed an internship','Launched a product or business','Other career milestone'];
const opt=(id,a)=>a.forEach(v=>{const o=document.createElement('option');o.value=o.textContent=v;$(id).appendChild(o)});
opt('aProg',PROGS);opt('aAch',ACH);
const now=new Date();$('aWhen').max=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
const af=$('af'),t0=Date.now();
const R={aName:v=>v.trim().length>=2,aEmail:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),aWa:v=>v.replace(/\D/g,'').length>=8&&/^\+?[\d\s()-]+$/.test(v.trim()),aProg:v=>!!v,aAch:v=>!!v,aPrev:v=>v.trim().length>=2,aNew:v=>v.trim().length>=2,aWhen:v=>/^\d{4}-\d{2}$/.test(v),aStory:v=>v.trim().length>=30,aLi:v=>!v.trim()||/^https?:\/\/([a-z]+\.)?linkedin\.com\//i.test(v.trim())};
const chk=id=>{const el=$(id),ok=R[id](el.value);el.closest('.fi').classList.toggle('bad',!ok);el.setAttribute('aria-invalid',!ok);return ok};
Object.keys(R).forEach(id=>{const el=$(id);el.addEventListener('blur',()=>{if(el.value)chk(id)});el.addEventListener('input',()=>{if(el.closest('.fi').classList.contains('bad'))chk(id)})});
$('aStory').addEventListener('input',e=>{$('aCnt').textContent=e.target.value.length+' / 2500'});
$('aOk').addEventListener('change',()=>$('aCk').classList.remove('bad'));
af.addEventListener('submit',e=>{
 e.preventDefault();$('aErr').classList.remove('on');
 const bad=Object.keys(R).filter(id=>!chk(id));
 const okP=$('aOk').checked;$('aCk').classList.toggle('bad',!okP);
 if(bad.length){$(bad[0]).focus();return}
 if(!okP){$('aErr').textContent='Please tick the publication permission box so we can feature your story.';$('aErr').classList.add('on');$('aOk').focus();return}
 if($('aWeb').value||Date.now()-t0<4000){$('aErr').textContent='Something went wrong. Please wait a moment and try again.';$('aErr').classList.add('on');return}
 const v=id=>$(id).value.trim();
 const [y,m]=v('aWhen').split('-');const when=new Date(+y,+m-1,1).toLocaleDateString('en-GB',{month:'long',year:'numeric'});
 const body=`ALUMNI ACHIEVEMENT\n\nName: ${v('aName')}\nEmail: ${v('aEmail')}\nWhatsApp: ${v('aWa')}\nProgramme: ${v('aProg')}${v('aCohort')?' · '+v('aCohort'):''}\nAchievement: ${v('aAch')}\nPrevious role: ${v('aPrev')}\nNew role & company: ${v('aNew')}\nWhen: ${when}\nLinkedIn: ${v('aLi')||'—'}\nEvidence: ${v('aEv')||'Attached to this email'}\n\nMy story:\n${v('aStory')}\n\nPublication permission: Yes`;
 const mail='mailto:'+MAIL+'?subject='+encodeURIComponent('[Alumni achievement] '+v('aName')+' — '+v('aAch'))+'&body='+encodeURIComponent(body);
 $('aMail').href=mail;$('aWaL').href=waUrl('Hello Ayonaire,\n\n'+body);
 af.hidden=true;$('aDone').classList.add('on');$('aDone').focus();
 location.href=mail;
});
$('aAgain').addEventListener('click',()=>{af.hidden=false;$('aDone').classList.remove('on');$('aName').focus()});
}

