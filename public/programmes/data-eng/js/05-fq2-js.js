
(()=>{document.querySelectorAll('section.fq2[data-fq]').forEach(sec=>{
const tabs=[...sec.querySelectorAll('.fq2-tabs button')],rows=[...sec.querySelectorAll('.fq2-row')],inp=sec.querySelector('.fq2-search input'),stat=sec.querySelector('.fq2-stat'),empty=sec.querySelector('.fq2-empty');
let cat=tabs.length?0:-1;
const setOpen=(r,on)=>{const b=r.querySelector('button.fq2-q');if(!b)return;r.classList.toggle('open',on);b.setAttribute('aria-expanded',on?'true':'false');r.querySelector('.fq2-a').hidden=!on};
function render(){const raw=inp?inp.value.trim():'',q=raw.toLowerCase();let n=0;
rows.forEach(r=>{const show=q?r.textContent.toLowerCase().includes(q):(cat<0||r.dataset.c==String(cat));r.hidden=!show;r.classList.toggle('srch',!!q);if(show)n++});
tabs.forEach((t,i)=>t.setAttribute('aria-selected',(!q&&i===cat)?'true':'false'));
if(stat)stat.textContent=q?(n+' result'+(n===1?'':'s')+' for “'+raw+'”'):((cat>=0?tabs[cat].dataset.l+' · ':'')+n+' question'+(n===1?'':'s'));
if(empty)empty.hidden=n>0}
tabs.forEach((t,i)=>t.addEventListener('click',()=>{cat=i;if(inp)inp.value='';render()}));
rows.forEach(r=>{const b=r.querySelector('button.fq2-q');if(b)b.addEventListener('click',()=>{const on=!r.classList.contains('open');rows.forEach(x=>{if(x!==r)setOpen(x,false)});setOpen(r,on)})});
if(inp)inp.addEventListener('input',render);render()})})();
