/* The conference video. The file is on this site, so it plays without YouTube, which asks some visitors
   to sign in. It loads only after a visitor asks to play it.
   Without this script the thumbnail is a plain link to the video file. */
(function(){
var A='/capital-and-innovation/assets/conference-video';
function play(box){
  var a=box.querySelector('a');
  if(!a)return;
  var v=document.createElement('video');
  v.controls=v.autoplay=v.playsInline=true;
  v.poster=A+'.jpg';
  v.setAttribute('aria-label',box.dataset.title);
  /* The smaller file is enough for a small player, and for visitors who save data. */
  var small=box.clientWidth*Math.min(window.devicePixelRatio||1,2)<=1280||(navigator.connection&&navigator.connection.saveData);
  v.src=A+(small?'-720.mp4':'-1080.mp4');
  a.replaceWith(v);
  var p=v.play();
  if(p)p.catch(function(){}); /* the browser refused to start it: the controls stay for the visitor */
  return v;
}
function plain(e){return !(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)}
document.querySelectorAll('.vid').forEach(function(box){
  box.addEventListener('click',function(e){
    if(!plain(e)||!e.target.closest('a'))return;
    e.preventDefault();
    var v=play(box);
    if(v)v.focus();
  });
});
/* "Watch the video" in the opening section: section-links.js scrolls to the video, this starts it. */
document.querySelectorAll('[data-play]').forEach(function(a){
  a.addEventListener('click',function(e){if(plain(e))play(document.querySelector('.vid'))});
});
})();
