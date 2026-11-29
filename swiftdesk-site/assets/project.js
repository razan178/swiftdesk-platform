/* SwiftDesk "Start a project" popup: 3 steps, saves to Supabase, opens WhatsApp. */
(function(){
  var C=window.SD_CONFIG||{whatsapp:"923435171933"};
  var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(m){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]})};
  var pills=function(name,opts,multi){return '<div class="sdp-pills" role="group" data-name="'+name+'"'+(multi?' data-multi="1"':'')+'>'+opts.map(function(o){return '<button type="button" class="sdp-pill" aria-pressed="false" data-v="'+esc(o)+'">'+esc(o)+'</button>'}).join("")+'</div>'};
  var INDUSTRIES=["Accounting & Finance","Poultry & Agriculture","Healthcare & Clinics","Home Services","Construction","Real Estate","Education & Training","Fitness & Sports","IT & Technology","Retail & E-commerce","Restaurant & Food","Other"];
  var TIMES=["10:00 AM","11:30 AM","1:00 PM","3:00 PM","5:00 PM","7:00 PM","9:00 PM"];

  var html='<div class="sdp" id="sdp" hidden role="dialog" aria-modal="true" aria-labelledby="sdp-title">'+
  '<div class="sdp-back" data-close></div>'+
  '<form class="sdp-card" id="sdp-form" novalidate data-lenis-prevent>'+
   '<div class="sdp-glow"></div>'+
   '<div class="sdp-head">'+
    '<button type="button" class="sdp-x" data-close aria-label="Close"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 3l10 10M13 3 3 13"/></svg></button>'+
    '<span class="sdp-eye">Start a project</span>'+
    '<h2 class="sdp-title" id="sdp-title">Let’s build something <em>swift.</em></h2>'+
    '<div class="sdp-steps" aria-hidden="true"><div class="sdp-step on"><i></i>01 · You</div><div class="sdp-step"><i></i>02 · Project</div><div class="sdp-step"><i></i>03 · Meeting</div></div>'+
   '</div>'+
   '<div class="sdp-body" data-lenis-prevent>'+
    /* step 1 */
    '<div class="sdp-pane on" data-step="0">'+
     '<div class="sdp-row"><label>Your name <b>*</b><input name="name" autocomplete="name" required maxlength="120"></label>'+
     '<label>WhatsApp number <b>*</b><input name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="+92 3xx xxxxxxx" required maxlength="40"></label></div>'+
     '<div class="sdp-row"><label>Email<input name="email" type="email" autocomplete="email" maxlength="160" placeholder="optional"></label>'+
     '<label>Business name<input name="business" autocomplete="organization" maxlength="160"></label></div>'+
     '<label>Industry<select name="industry"><option value="">Choose your industry</option>'+INDUSTRIES.map(function(i){return '<option>'+esc(i)+'</option>'}).join("")+'</select></label>'+
     '<label>Current website (if any)<input name="site" type="url" inputmode="url" placeholder="https://" maxlength="300"></label>'+
    '</div>'+
    /* step 2 */
    '<div class="sdp-pane" data-step="1">'+
     '<div class="sdp-lbl">What do you need? <b>*</b>'+pills("need",["Business website","E-commerce store","Landing page","Portfolio","Redesign","Not sure yet"])+'</div>'+
     '<div class="sdp-lbl">Package'+pills("package",["Launch","Business","Store","Help me choose"])+'</div>'+
     '<div class="sdp-lbl">Must-have features'+pills("features",["WhatsApp button","Online booking","Online payments","Blog / CMS","Urdu + English","Logo & branding","SEO setup","Product catalog"],true)+'</div>'+
     '<div class="sdp-row"><label>Budget<select name="budget"><option value="">Select a range</option><option>Under PKR 30,000</option><option>PKR 30,000 – 60,000</option><option>PKR 60,000 – 120,000</option><option>PKR 120,000+</option><option>Not sure yet</option></select></label>'+
     '<label>Launch by<select name="deadline"><option value="">When do you need it?</option><option>As soon as possible</option><option>Within 2 weeks</option><option>Within a month</option><option>Flexible</option></select></label></div>'+
     '<div class="sdp-lbl">Content (text, photos, logo) ready?'+pills("content",["Yes, all ready","Some of it","No, please help"])+'</div>'+
     '<label>Tell us about the project<textarea name="message" maxlength="3000" placeholder="What does your business do, who are your customers, and what should the website achieve?"></textarea></label>'+
    '</div>'+
    /* step 3 */
    '<div class="sdp-pane" data-step="2">'+
     '<div class="sdp-lbl">Pick a date for our first meeting <b>*</b><div class="sdp-dates" id="sdp-dates"></div></div>'+
     '<div class="sdp-lbl">Preferred time (Pakistan time) <b>*</b>'+pills("time",TIMES)+'</div>'+
     '<div class="sdp-lbl">Meet on'+pills("mtype",["WhatsApp call","Google Meet","Zoom"])+'</div>'+
     '<p class="sdp-note">A 30 to 45 minute call. We go through your goals, pages and features, then send a fixed quote with dates. Payment: <b style=\"color:#ffc94d\">45% advance</b>, 35% after build approval, 20% on launch.</p>'+
    '</div>'+
    /* done */
    '<div class="sdp-done" id="sdp-done">'+
     '<div class="sdp-check"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>'+
     '<h3>Meeting requested!</h3><p>We opened WhatsApp with your request. Just tap send and we’ll confirm your slot.</p>'+
     '<dl class="sdp-summary" id="sdp-sum"></dl>'+
     '<a class="sdp-btn sdp-next" id="sdp-wa" href="#" target="_blank" rel="noopener">Open WhatsApp again</a>'+
    '</div>'+
    '<p class="sdp-err" id="sdp-err" role="alert"></p>'+
   '</div>'+
   '<div class="sdp-foot" id="sdp-foot"><button type="button" class="sdp-btn sdp-prev" id="sdp-prev" hidden>← Back</button><span class="sdp-count" id="sdp-count">Step 1 of 3</span><button type="submit" class="sdp-btn sdp-next" id="sdp-next">Continue →</button></div>'+
  '</form></div>';

  function init(){
    if(document.getElementById("sdp"))return;
    document.body.insertAdjacentHTML("beforeend",html);
    var root=document.getElementById("sdp"),form=document.getElementById("sdp-form"),panes=[].slice.call(root.querySelectorAll(".sdp-pane")),
        stepsUI=[].slice.call(root.querySelectorAll(".sdp-step")),next=document.getElementById("sdp-next"),prev=document.getElementById("sdp-prev"),
        err=document.getElementById("sdp-err"),count=document.getElementById("sdp-count"),step=0,lastFocus=null,sel={features:[]};

    /* date chips: next 12 days, Pakistan date */
    var days=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],mon=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],out="";
    for(var i=1;i<=12;i++){var d=new Date(Date.now()+i*864e5);var iso=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
      out+='<button type="button" class="sdp-date" aria-pressed="false" data-v="'+iso+'" aria-label="'+days[d.getDay()]+' '+d.getDate()+' '+mon[d.getMonth()]+'"><small>'+days[d.getDay()]+'</small><b>'+d.getDate()+'</b><small>'+mon[d.getMonth()]+'</small></button>'}
    document.getElementById("sdp-dates").innerHTML=out;

    root.addEventListener("click",function(e){
      if(e.target.closest("[data-close]")){close();return}
      var p=e.target.closest(".sdp-pill");
      if(p){var g=p.parentNode,n=g.dataset.name;
        if(g.dataset.multi){var on=p.getAttribute("aria-pressed")!=="true";p.setAttribute("aria-pressed",on);sel[n]=[].slice.call(g.querySelectorAll('[aria-pressed=true]')).map(function(x){return x.dataset.v})}
        else{[].forEach.call(g.children,function(x){x.setAttribute("aria-pressed",x===p)});sel[n]=p.dataset.v}
        err.textContent="";return}
      var dt=e.target.closest(".sdp-date");
      if(dt){[].forEach.call(dt.parentNode.children,function(x){x.setAttribute("aria-pressed",x===dt)});sel.date=dt.dataset.v;sel.dateLabel=dt.getAttribute("aria-label");err.textContent=""}
    });
    prev.addEventListener("click",function(){go(step-1)});
    form.addEventListener("submit",function(e){e.preventDefault();if(!valid())return;if(step<2)go(step+1);else submit()});
    root.addEventListener("keydown",function(e){
      if(e.key==="Tab"){var f=[].slice.call(root.querySelectorAll("button,input,select,textarea,a[href]")).filter(function(x){return x.offsetParent!==null&&!x.disabled});
        if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
    });

    function val(n){var el=form.elements[n];return el?el.value.trim():""}
    function valid(){
      err.textContent="";[].forEach.call(form.querySelectorAll("[aria-invalid]"),function(x){x.removeAttribute("aria-invalid")});
      if(step===0){var bad=null;
        if(!val("name")){form.elements.name.setAttribute("aria-invalid","true");bad=bad||form.elements.name}
        if(val("phone").replace(/\D/g,"").length<7){form.elements.phone.setAttribute("aria-invalid","true");bad=bad||form.elements.phone}
        if(bad){err.textContent="Please add your name and a WhatsApp number we can reach.";bad.focus();return false}}
      if(step===1&&!sel.need){err.textContent="Pick what you need so we can prepare for the call.";return false}
      if(step===2&&(!sel.date||!sel.time)){err.textContent="Choose a date and a time for the meeting.";return false}
      return true}
    function go(n){
      step=Math.max(0,Math.min(2,n));
      panes.forEach(function(p,i){p.classList.toggle("on",i===step)});
      stepsUI.forEach(function(s,i){s.classList.toggle("on",i===step);s.classList.toggle("done",i<step)});
      prev.hidden=step===0;count.textContent="Step "+(step+1)+" of 3";
      next.innerHTML=step===2?"Book my meeting →":"Continue →";
      root.querySelector(".sdp-body").scrollTop=0;
      var f=panes[step].querySelector("input,button");if(f&&step===0)f.focus();
    }
    function submit(){
      var d={name:val("name"),phone:val("phone"),email:val("email"),business:val("business"),industry:val("industry"),site:val("site"),
        need:sel.need,package:sel.package||"",features:sel.features||[],budget:val("budget"),deadline:val("deadline"),content:sel.content||"",
        message:val("message"),date:sel.date,dateLabel:sel.dateLabel,time:sel.time,mtype:sel.mtype||"WhatsApp call"};
      var lines=["Hi SwiftDesk, I'd like to start a project.","","Name: "+d.name,"WhatsApp: "+d.phone];
      if(d.email)lines.push("Email: "+d.email);if(d.business)lines.push("Business: "+d.business);if(d.industry)lines.push("Industry: "+d.industry);if(d.site)lines.push("Current site: "+d.site);
      lines.push("","Need: "+d.need);if(d.package)lines.push("Package: "+d.package);if(d.features.length)lines.push("Features: "+d.features.join(", "));
      if(d.budget)lines.push("Budget: "+d.budget);if(d.deadline)lines.push("Launch by: "+d.deadline);if(d.content)lines.push("Content ready: "+d.content);
      if(d.message)lines.push("Details: "+d.message);
      lines.push("","Meeting: "+d.dateLabel+" at "+d.time+" (PKT), "+d.mtype);
      var text=lines.join("\n"),wa="https://wa.me/"+C.whatsapp+"?text="+encodeURIComponent(text);
      try{window.open(wa,"_blank","noopener")}catch(x){}
      if(C.supabaseKey){try{fetch(C.supabaseUrl+"/rest/v1/leads",{method:"POST",keepalive:true,headers:{"apikey":C.supabaseKey,"Authorization":"Bearer "+C.supabaseKey,"Content-Type":"application/json","Prefer":"return=minimal"},
        body:JSON.stringify({source:"project-popup",name:d.name.slice(0,120),phone:d.phone.slice(0,40),email:d.email.slice(0,160)||null,business:d.business.slice(0,160)||null,need:(d.need||"").slice(0,60),
          message:(d.message||"").slice(0,4000)||null,page:location.href.slice(0,500),meeting_date:d.date,meeting_time:d.time,meeting_type:d.mtype,
          details:{industry:d.industry,site:d.site,package:d.package,features:d.features,budget:d.budget,deadline:d.deadline,content:d.content}})}).catch(function(){})}catch(x){}}
      document.getElementById("sdp-wa").href=wa;
      document.getElementById("sdp-sum").innerHTML="<dt>Meeting</dt><dd>"+esc(d.dateLabel)+", "+esc(d.time)+" PKT</dd><dt>On</dt><dd>"+esc(d.mtype)+"</dd><dt>Project</dt><dd>"+esc(d.need+(d.package?" · "+d.package:""))+"</dd>";
      panes.forEach(function(p){p.classList.remove("on")});stepsUI.forEach(function(s){s.classList.add("done");s.classList.remove("on")});
      document.getElementById("sdp-done").classList.add("on");document.getElementById("sdp-foot").style.display="none";err.textContent="";document.getElementById("sdp-wa").focus();
    }
    function open(){
      lastFocus=document.activeElement;root.hidden=false;document.documentElement.classList.add("sdp-lock");
      if(window.lenis&&window.lenis.stop)window.lenis.stop();
      document.getElementById("sdp-done").classList.remove("on");document.getElementById("sdp-foot").style.display="";go(0);
    }
    function close(){root.hidden=true;document.documentElement.classList.remove("sdp-lock");if(window.lenis&&window.lenis.start)window.lenis.start();if(lastFocus&&lastFocus.focus)lastFocus.focus()}
    document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!root.hidden)close()});
    window.sdOpenProject=open;
    /* every "Start a project" button or link opens the popup (capture phase, before other handlers) */
    document.addEventListener("click",function(e){var el=e.target.closest&&e.target.closest("a,button");if(!el||root.contains(el))return;
      if(/^\s*start a project/i.test(el.textContent||"")||el.getAttribute("href")==="#start"||el.hasAttribute("data-open-project")){e.preventDefault();e.stopPropagation();open()}},true);
    /* any link to #start opens the popup too */
    document.addEventListener("click",function(e){var a=e.target.closest('a[href="#start"],[data-open-project]');if(a){e.preventDefault();open()}});
    if(location.hash==="#start")open();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
