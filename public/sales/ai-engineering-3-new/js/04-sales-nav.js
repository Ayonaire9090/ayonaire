/* Sales page menu: opens a full-screen list of the page's sections. */
(function(){var b=document.querySelector('.sp-menu'),m=document.getElementById('spMnu');if(!b||!m)return;
function set(o){b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu');if(o){m.hidden=false;requestAnimationFrame(function(){m.classList.add('open')})}else{m.classList.remove('open');setTimeout(function(){if(!m.classList.contains('open'))m.hidden=true},350)}document.documentElement.style.overflow=o?'hidden':''}
b.addEventListener('click',function(){set(b.getAttribute('aria-expanded')!=='true')});
m.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&b.getAttribute('aria-expanded')==='true')set(false)});})();
