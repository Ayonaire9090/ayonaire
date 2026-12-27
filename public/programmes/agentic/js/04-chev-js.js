(function(){
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function body(d){return d.querySelector(':scope>.fbody,:scope>ul')}
function toggle(d){var b=body(d);if(d._a){d._a.cancel();d._a=null}
 if(!b||rm||!b.animate){d.open=!d.open;return}
 if(!d.open){d.open=true;var h=b.offsetHeight;d._a=b.animate([{height:'0px',opacity:0,overflow:'hidden'},{height:h+'px',opacity:1,overflow:'hidden'}],{duration:340,easing:'cubic-bezier(.2,.7,.1,1)'});d._a.onfinish=function(){d._a=null}}
 else{var h2=b.offsetHeight;d._a=b.animate([{height:h2+'px',opacity:1,overflow:'hidden'},{height:'0px',opacity:0,overflow:'hidden'}],{duration:260,easing:'ease-in'});d._a.onfinish=function(){d.open=false;d._a=null}}}
document.querySelectorAll('.folds.rc>details.fold').forEach(function(d){
 var s=d.querySelector(':scope>summary');
 s.addEventListener('click',function(e){e.preventDefault();toggle(d)});
 d.addEventListener('click',function(e){if(e.target.closest('summary,a,button,input'))return;var sel=window.getSelection&&String(getSelection());if(sel)return;if(d.open)toggle(d)});
});})();