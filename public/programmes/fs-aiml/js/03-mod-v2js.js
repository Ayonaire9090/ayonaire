
(()=>{
const ASG=/assignment|project|portfolio|deliverable|ticket|build|simulation|capstone|complete/i;
let uid=0;
function enhance(d){
 if(!d||d.querySelector(':scope>.mtabs,:scope>.mpane,:scope>.cap'))return;
 const kids=[...d.children];if(!kids.length)return;
 const learn=document.createElement('div'),asg=document.createElement('div');
 const id='mp'+(++uid);learn.className=asg.className='mpane';
 learn.id=id+'a';asg.id=id+'b';learn.setAttribute('role','tabpanel');asg.setAttribute('role','tabpanel');
 let into=learn;
 for(const el of kids){
  if(el.matches('.pn,.kick,h4'))continue;
  if(el.matches('.hands,.iproj,.mnote'))into=asg;
  else if(el.tagName==='H5')into=ASG.test(el.textContent)?asg:learn;
  if(el.tagName==='H5'&&/^what you.ll learn$/i.test(el.textContent.trim()))el.classList.add('mwl');
  into.appendChild(el);
 }
 const pn=d.querySelector(':scope>.pn');
 if(asg.children.length){
  const t=document.createElement('div');t.className='mtabs';t.setAttribute('role','tablist');t.setAttribute('aria-label','Module details');
  t.innerHTML=`<button type="button" role="tab" id="${id}x" aria-selected="true" aria-controls="${learn.id}">What you'll learn</button><button type="button" role="tab" id="${id}y" aria-selected="false" aria-controls="${asg.id}" tabindex="-1">Assignments</button>`;
  learn.setAttribute('aria-labelledby',id+'x');asg.setAttribute('aria-labelledby',id+'y');asg.hidden=true;
  d.insertBefore(t,pn);
 }
 d.insertBefore(learn,pn);if(asg.children.length)d.insertBefore(asg,pn);
}
function pick(b){const t=b.closest('.mtabs');t.querySelectorAll('[role=tab]').forEach(x=>{const on=x===b;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on})}
document.addEventListener('click',e=>{const b=e.target.closest('.mtabs [role=tab]');if(b)pick(b)});
document.addEventListener('keydown',e=>{const b=e.target.closest&&e.target.closest('.mtabs [role=tab]');if(!b||(e.key!=='ArrowRight'&&e.key!=='ArrowLeft'))return;const all=[...b.closest('.mtabs').querySelectorAll('[role=tab]')];const n=all[(all.indexOf(b)+1)%all.length];pick(n);n.focus();e.preventDefault()});
const run=()=>document.querySelectorAll('.curr .detail').forEach(enhance);
const mo=new MutationObserver(run);
['list','detail'].forEach(i=>{const el=document.getElementById(i);if(el)mo.observe(el,{childList:true})});
run();
})();
