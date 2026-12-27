
(function(){const s=document.getElementById('need');if(!s)return;const rows=[...s.querySelectorAll('.nd-row')];
const G={all:['Select the challenge that sounds like you','Find the right place to start.'],start:['Starting out','Find your direction and build real skills.'],exp:['Experience','Gain experience employers can see.'],hire:['Getting hired','Get ready for interviews and your first role.']};
const open=(r,on)=>{r.classList.toggle('open',on);r.querySelector('.nd-q').setAttribute('aria-expanded',on);r.querySelector('.nd-a').hidden=!on};
rows.forEach(r=>r.querySelector('.nd-q').addEventListener('click',()=>{const was=r.classList.contains('open');rows.forEach(x=>open(x,false));if(!was)open(r,true)}));
s.querySelectorAll('.nd-chips button').forEach(b=>b.addEventListener('click',()=>{s.querySelectorAll('.nd-chips button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
const f=b.dataset.f;let first=null,n=0;rows.forEach(r=>{const show=f==='all'||r.dataset.g===f;r.hidden=!show;open(r,false);if(show){n++;first=first||r}});first&&open(first,true);
document.getElementById('ndLbl').textContent=G[f][0];document.getElementById('ndTtl').textContent=G[f][1];document.getElementById('ndCnt').textContent=n+(n===1?' challenge':' challenges')}));})();
