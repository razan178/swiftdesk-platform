/* Lite mode: if this device can't keep the page smooth, switch off the heavy
   WebGL backgrounds (threads, silk, grainient) and show a still glow instead.
   Strong devices keep every effect. Choice is remembered for the visit. */
(function(){
  var root=document.documentElement;
  function lite(){root.classList.add("lite");try{sessionStorage.setItem("sd-lite","1")}catch(e){}}
  try{if(sessionStorage.getItem("sd-lite")==="1"){lite();return}}catch(e){}
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){lite();return}
  var mem=navigator.deviceMemory,cores=navigator.hardwareConcurrency;
  if((mem&&mem<=2)||(cores&&cores<=2)){lite();return}
  /* measure ~1.2s of frames once the intro has finished */
  setTimeout(function(){
    if(document.hidden)return;
    var n=0,slow=0,last=performance.now(),start=last;
    (function tick(t){var d=t-last;last=t;n++;if(d>28)slow++;
      if(t-start<1200){requestAnimationFrame(tick);return}
      var avg=(t-start)/n;if(avg>24||slow/n>.35)lite();
    })(last);requestAnimationFrame(function(t){last=t;start=t});
  },2600);
})();
