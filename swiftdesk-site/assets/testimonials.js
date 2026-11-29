/* SwiftDesk client video testimonials.
   To add a real video, fill in a slot below:
     name:   client's name            role: business / city
     video:  "./assets/videos/client-1.mp4"   poster: "./assets/videos/client-1.jpg" (optional thumbnail)
   Slots without a video show a "Video coming soon" circle. */
window.SD_TESTIMONIALS = window.SD_TESTIMONIALS || [
  { name: "", role: "", video: "", poster: "" },
  { name: "", role: "", video: "", poster: "" },
  { name: "", role: "", video: "", poster: "" },
  { name: "", role: "", video: "", poster: "" },
  { name: "", role: "", video: "", poster: "" },
  { name: "", role: "", video: "", poster: "" }
];
(function(){
  var G=["linear-gradient(140deg,#ff7a1a,#c44a00)","linear-gradient(140deg,#ff3d81,#8a1b4a)","linear-gradient(140deg,#9c7bff,#4a2bbf)","linear-gradient(140deg,#4dd6ff,#0b84b5)","linear-gradient(140deg,#efe6da,#c9b49a)","linear-gradient(140deg,#3ddc84,#0f6b47)"];
  /* bubble positions around the centre circle (percent of stage) */
  var POS=[[14,22,23],[50,5,17],[86,20,21],[93,62,16],[70,92,22],[18,80,19],[6,50,14]];
  var PLAY='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>';
  var PAUSE='<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  var esc=function(s){return String(s||"").replace(/[&<>"]/g,function(m){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]})};
  function label(t,i){return t.name||("Client story "+String(i+1).padStart(2,"0"))}
  function initials(t,i){if(!t.name)return String(i+1).padStart(2,"0");return t.name.split(/\s+/).map(function(w){return w[0]}).join("").slice(0,2).toUpperCase()}
  function face(t,i,big){
    var g=G[i%G.length];
    if(t.video&&big)return '<div class="sdt-face" style="--g:'+g+'"><video playsinline preload="metadata"'+(t.poster?' poster="'+esc(t.poster)+'"':'')+' src="'+esc(t.video)+'"></video></div>';
    if(t.poster)return '<div class="sdt-face" style="--g:'+g+'"><img src="'+esc(t.poster)+'" alt="" loading="lazy"></div>';
    return '<div class="sdt-face" style="--g:'+g+'"><div class="sdt-ph"><b>'+esc(initials(t,i))+'</b><small>'+(t.video?"Play story":"Video coming soon")+'</small></div></div>';
  }
  function build(host){
    var T=window.SD_TESTIMONIALS,active=0;
    host.innerHTML='<section class="sdt" id="stories" aria-label="Client video testimonials"><div class="sdt-wrap">'+
      '<div class="sdt-copy"><span class="sdt-eye">Client stories</span><h2>Heard it<br>from <em>them.</em></h2>'+
      '<p class="sdt-lede">Business owners we’ve built for, in their own words. Tap a circle to watch their story.</p>'+
      '<div class="sdt-cap" aria-live="polite"><small id="sdt-k"></small><b id="sdt-n"></b><span id="sdt-r"></span></div>'+
      '<div class="sdt-nav"><button type="button" id="sdt-prev" aria-label="Previous story"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 18l-6-6 6-6"/></svg></button>'+
      '<button type="button" id="sdt-next" aria-label="Next story"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 18l6-6-6-6"/></svg></button><span class="sdt-count" id="sdt-c"></span></div></div>'+
      '<div class="sdt-stage"><div class="sdt-orbit"><i class="sdt-ring r3"></i><i class="sdt-ring r1"></i><i class="sdt-ring r2"></i>'+
      '<div class="sdt-main" id="sdt-main"></div></div><div class="sdt-bubbles" id="sdt-bubbles"></div></div>'+
      '</div></section>';
    var main=host.querySelector("#sdt-main"),bub=host.querySelector("#sdt-bubbles");
    bub.innerHTML=T.map(function(t,i){var p=POS[i%POS.length];
      return '<button type="button" class="sdt-b" data-i="'+i+'" style="--x:'+p[0]+'%;--y:'+p[1]+'%;--s:'+p[2]+'%;--d:-'+(i*0.9)+'s" aria-label="Watch '+esc(label(t,i))+'">'+face(t,i,false)+
        (t.video?'<span class="mini">'+PLAY+'</span>':'')+'<span class="tip">'+esc(label(t,i))+'</span></button>'}).join("");
    function show(i){
      active=(i+T.length)%T.length;var t=T[active];
      main.innerHTML=face(t,active,true)+'<button type="button" class="sdt-play" id="sdt-play" '+(t.video?'aria-label="Play video"':'disabled aria-label="Video coming soon"')+'>'+PLAY+'</button>';
      [].forEach.call(bub.children,function(b){b.setAttribute("aria-current",+b.dataset.i===active)});
      host.querySelector("#sdt-k").textContent=t.video?"Now showing":"Coming soon";
      host.querySelector("#sdt-n").textContent=label(t,active);
      host.querySelector("#sdt-r").textContent=t.role||(t.video?"":"Our next client video lands here.");
      host.querySelector("#sdt-c").textContent=String(active+1).padStart(2,"0")+" / "+String(T.length).padStart(2,"0");
      var v=main.querySelector("video"),pb=main.querySelector("#sdt-play");
      if(v){pb.addEventListener("click",function(){if(v.paused){v.play();pb.innerHTML=PAUSE;pb.setAttribute("aria-label","Pause video")}else{v.pause();pb.innerHTML=PLAY;pb.setAttribute("aria-label","Play video")}});
        v.addEventListener("ended",function(){pb.innerHTML=PLAY});v.addEventListener("click",function(){pb.click()})}
    }
    bub.addEventListener("click",function(e){var b=e.target.closest(".sdt-b");if(b)show(+b.dataset.i)});
    host.querySelector("#sdt-prev").addEventListener("click",function(){show(active-1)});
    host.querySelector("#sdt-next").addEventListener("click",function(){show(active+1)});
    show(0);
  }
  function mount(){
    var host=document.querySelector("[data-sd-testimonials]");
    if(host){build(host);return true}
    var faq=document.getElementById("faq");
    if(faq&&faq.parentNode){host=document.createElement("div");host.setAttribute("data-sd-testimonials","");faq.parentNode.insertBefore(host,faq);build(host);
      setTimeout(function(){window.dispatchEvent(new Event("resize"))},60);return true}
    return false;
  }
  function start(){if(mount())return;var n=0,iv=setInterval(function(){if(mount()||++n>80)clearInterval(iv)},100)}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
