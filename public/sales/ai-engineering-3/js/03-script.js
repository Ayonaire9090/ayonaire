
/* every enrol button opens the enrolment form in the pop-up */
(function(){var d=document.getElementById('enrolPop');if(!d)return;
document.addEventListener('click',function(e){var t=e.target.closest('[data-enrol],[data-go="#enrol"],[data-modal="reg"]');if(!t)return;e.preventDefault();e.stopImmediatePropagation();
 try{d.showModal()}catch(_){d.setAttribute('open','')}
 var f=d.querySelector('form');setTimeout(function(){var i=f&&!f.hidden&&f.querySelector('input[type=text]');if(i)i.focus({preventScroll:true})},80)},true);
d.addEventListener('click',function(e){if(e.target===d||e.target.closest('.ls-x')){d.close()}});})();
