
(function(){var box=document.getElementById('enrol');if(!box)return;var f=box.querySelector('form'),done=box.querySelector('.ef-done'),msg=box.querySelector('.ef-msg'),t0=Date.now();
var PROG='AI-First Product Management Fellowship',WA='2347037906229',MAIL='help@ayonaire.com';
var val=function(n){var el=f.elements[n];return el?(el.value||'').trim():''};
var R={name:function(){return val('name').length>=2},email:function(){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('email'))},wa:function(){var v=val('wa');return v.replace(/\D/g,'').length>=8&&/^\+?[\d\s()-]+$/.test(v)},situation:function(){return !!f.querySelector('input[name=situation]:checked')},ready:function(){return !!f.querySelector('input[name=ready]:checked')},goal:function(){return !!f.querySelector('input[name=goal]:checked')},finance:function(){return !!f.querySelector('input[name=finance]:checked')}};
var box2=function(k){return f.querySelector('[data-k="'+k+'"]')};
var check=function(k){var ok=R[k]();box2(k).classList.toggle('bad',!ok);return ok};
['name','email','wa'].forEach(function(k){var el=f.elements[k];el.addEventListener('blur',function(){if(el.value)check(k)});el.addEventListener('input',function(){if(box2(k).classList.contains('bad'))check(k)})});
['situation','goal','ready','finance'].forEach(function(k){f.querySelectorAll('input[name='+k+']').forEach(function(r){r.addEventListener('change',function(){check(k)})})});
f.addEventListener('submit',function(e){e.preventDefault();msg.classList.remove('on');
 var bad=Object.keys(R).filter(function(k){return !check(k)});
 if(bad.length){var b=box2(bad[0]);b.scrollIntoView({block:'center',behavior:'smooth'});var i=b.querySelector('input');if(i)setTimeout(function(){i.focus({preventScroll:true})},400);return}
 if(val('website')||Date.now()-t0<3000){msg.textContent='Something went wrong. Please wait a moment and try again.';msg.classList.add('on');return}
 var pick=function(n){return f.querySelector('input[name='+n+']:checked').value};
 var body='Hello Ayonaire Admissions, I want to secure my spot in the '+PROG+'.\n\nFull name: '+val('name')+'\nEmail: '+val('email')+'\nWhatsApp: '+val('wa')+'\n\nExperience: '+pick('situation')+'\nMain goal: '+pick('goal')+'\nReady to begin: '+pick('ready')+'\nPayment plan: '+pick('finance');
 var wa='https://wa.me/'+WA+'?text='+encodeURIComponent(body);
 box.querySelector('.ef-wa').href=wa;
 box.querySelector('.ef-mail').href='mailto:'+MAIL+'?subject='+encodeURIComponent('Fellowship enrolment: '+PROG+' — '+val('name'))+'&body='+encodeURIComponent(body);
 f.hidden=true;box.querySelector('.ef-urg').hidden=false;done.classList.add('on');done.focus();
 var w=window.open(wa,'_blank','noopener');
});
done.querySelector('.again').addEventListener('click',function(){done.classList.remove('on');f.hidden=false;f.elements.name.focus()});
})();
