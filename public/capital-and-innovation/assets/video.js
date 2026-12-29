/* The conference video. YouTube loads only after a visitor asks to play it.
   Without this script the thumbnail is a plain link to the video on YouTube. */
(function(){
function play(box){
  var a=box.querySelector('a');
  if(!a)return;
  var f=document.createElement('iframe');
  f.src='https://www.youtube-nocookie.com/embed/'+box.dataset.video+'?autoplay=1&rel=0&playsinline=1';
  f.title=box.dataset.title;
  f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
  f.allowFullscreen=true;
  f.referrerPolicy='strict-origin-when-cross-origin'; /* YouTube refuses to play without a referrer */
  a.replaceWith(f);
  return f;
}
function plain(e){return !(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)}
document.querySelectorAll('.vid').forEach(function(box){
  box.addEventListener('click',function(e){
    if(!plain(e)||!e.target.closest('a'))return;
    e.preventDefault();
    var f=play(box);
    if(f)f.focus();
  });
});
/* "Watch the video" in the opening section: section-links.js scrolls to the video, this starts it. */
document.querySelectorAll('[data-play]').forEach(function(a){
  a.addEventListener('click',function(e){if(plain(e))play(document.querySelector('.vid'))});
});
})();
