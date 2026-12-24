/* Links to a section of the same page, and the fold-out sections.
   Everything is opened and closed before the position is measured, so a link lands on its section
   whatever was open before, and however quickly links are clicked. */
(function(){
var moved=false;
function groupOf(d){return d.classList.contains('sec')?'details.sec':d.classList.contains('grpd')?'details.grpd':null}
function open(d){
  var group=groupOf(d);
  if(group)document.querySelectorAll(group).forEach(function(o){if(o!==d)o.open=false});
  d.open=true;
}
function jump(y){window.scrollTo({top:y,behavior:'instant'})}
function go(hash){
  var t=document.getElementById(decodeURIComponent(hash.slice(1)));
  if(!t)return false;
  if(t.id==='top'){jump(0);return true}
  for(var p=t.closest('details');p;p=p.parentElement&&p.parentElement.closest('details'))open(p);
  var inner=(t.dataset.opens?document.getElementById(t.dataset.opens):t).querySelector('details.sec');
  if(inner)open(inner);
  t.scrollIntoView({behavior:'instant',block:'start'});
  if(!t.hasAttribute('tabindex')&&!t.matches('a,button,input,summary'))t.setAttribute('tabindex','-1');
  t.style.outline='none';
  t.focus({preventScroll:true});
  return true;
}
document.addEventListener('click',function(e){
  if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target.closest('a[href^="#"]');
  if(a){
    var hash=a.getAttribute('href');
    if(hash.length<2||!go(hash))return;
    e.preventDefault();
    if(location.hash!==hash)history.pushState(null,'',hash);
    return;
  }
  /* Opening one section closes the others: keep the clicked heading where it was on the screen. */
  var s=e.target.closest('summary'),d=s&&s.parentElement;
  if(!d||d.open||!groupOf(d))return;
  e.preventDefault();
  var before=s.getBoundingClientRect().top;
  open(d);
  jump(window.scrollY+s.getBoundingClientRect().top-before);
});
window.addEventListener('hashchange',function(){if(location.hash.length>1)go(location.hash)});
['wheel','touchstart','keydown','mousedown'].forEach(function(n){window.addEventListener(n,function(){moved=true},{once:true,passive:true})});
if(location.hash.length>1){
  go(location.hash);
  window.addEventListener('load',function(){if(!moved)go(location.hash)});
}
})();
