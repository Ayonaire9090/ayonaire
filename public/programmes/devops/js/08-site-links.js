/* Site links: turn the design's data-route placeholders into real site links.
   The route table lives in app/(pages)/home-preview/routes.ts. Routes without a page yet keep the design's "coming soon" toast. */
(function(){
const M=window.__AY_ROUTES||{};
function url(r){if(!r)return null;const i=r.indexOf('#');const p=i<0?r:r.slice(0,i),h=i<0?'':r.slice(i);const t=M[p];return t?t+h:null}
function link(a){if(!a.hasAttribute||!a.hasAttribute('data-route'))return;const u=url(a.getAttribute('data-route'));if(!u)return;a.setAttribute('href',u);a.removeAttribute('data-route')}
function scan(n){if(n.nodeType!==1)return;link(n);n.querySelectorAll('[data-route]').forEach(link)}
scan(document.querySelector('[data-design-root]')||document.body);
new MutationObserver(ms=>{for(const m of ms){if(m.type==='attributes')link(m.target);else m.addedNodes.forEach(scan)}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-route']});
})();
