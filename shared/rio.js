(function(){
var q=new URLSearchParams(location.search),rev=q.get('review')==='1',tour=q.get('tour')==='1';
if(rev)document.body.classList.add('review');
if(tour)document.body.classList.add('intour');
function add(h){if(!h||/^(https?:|mailto:|data:|javascript:|#)/.test(h)||/\.(mp4|txt|jpg|png)(\?|#|$)/.test(h))return h;var i=h.indexOf('#'),base=i<0?h:h.slice(0,i),hash=i<0?'':h.slice(i);var p=[];if(rev&&base.indexOf('review=')<0)p.push('review=1');if(tour&&base.indexOf('tour=')<0)p.push('tour=1');if(!p.length)return h;return base+(base.indexOf('?')<0?'?':'&')+p.join('&')+hash}
if(rev||tour){document.querySelectorAll('a[href]').forEach(function(a){if(a.hasAttribute('download'))return;var h=a.getAttribute('href'),n=add(h);if(n!==h)a.setAttribute('href',n)})}
if(tour){
  var s=document.createElement('style');s.textContent='body.intour a[href*="walkthrough/"],body.intour a[href*="tour/"],body.intour .foot .row span:last-child a[href*="review="]{display:none!important}body.intour .foot{padding:24px 0}';document.head.appendChild(s);
  document.addEventListener('keydown',function(e){if(e.altKey&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();parent.postMessage({tour:e.key==='ArrowRight'?'next':'back'},'*')}});
}
})();
