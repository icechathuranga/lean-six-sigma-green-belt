/* Lean Six Sigma Green Belt — shared script.
   Progress + theme persist in localStorage and are shared across every page. */
(function(){
"use strict";

var PKEY="lss_progress_v1", TKEY="lss_theme", LKEY="lss_last", TOTAL=26;

/* curriculum (weeks == episode numbers 1..26) */
var MODULES=[
 {n:0,name:"Foundations",phase:"Warm-up",weeks:"Weeks 1–3",file:"lessons/00-foundations.html",eps:[
   {w:1,t:"What is Six Sigma & why it exists",d:"Variation, defects and the cost of poor quality — the whole idea in plain words."},
   {w:2,t:"What is Lean, and the belts",d:"Lean vs Six Sigma, and where a Green Belt fits in the ladder."},
   {w:3,t:"The DMAIC roadmap + sigma levels",d:"The five steps, plus DPMO and the famous sigma table (with a worked example)."}]},
 {n:1,name:"Lean Basics",phase:"Lean",weeks:"Weeks 4–6",file:"lessons/01-lean-basics.html",eps:[
   {w:4,t:"Value and the 8 wastes (DOWNTIME)",d:"Train your eyes to see waste everywhere, with office examples."},
   {w:5,t:"5S and visual management",d:"The simplest Lean tool — and a quick first win you can run on a folder."},
   {w:6,t:"Value Stream Mapping, flow & pull",d:"Map a whole process end-to-end and expose where the time really goes."}]},
 {n:2,name:"Define",phase:"D",weeks:"Weeks 7–10",file:"lessons/02-define.html",eps:[
   {w:7,t:"Voice of the Customer & CTQ",d:"Turn a vague complaint into a sharp, measurable requirement."},
   {w:8,t:"The Project Charter",d:"The one-page agreement that stops a project drifting."},
   {w:9,t:"SIPOC & high-level process map",d:"A bird's-eye view that aligns everyone on the boundaries."},
   {w:10,t:"Stakeholders + Define gate",d:"Who supports, who resists, and how to bring them along."}]},
 {n:3,name:"Measure",phase:"M",weeks:"Weeks 11–15",file:"lessons/03-measure.html",eps:[
   {w:11,t:"Detailed process mapping",d:"Swimlanes, hand-offs, and the Gemba walk — map it as it really is."},
   {w:12,t:"Data types & operational definitions",d:"Continuous vs discrete, and how to measure so everyone agrees."},
   {w:13,t:"Data collection plan & sampling",d:"Gather data you can trust without measuring everything."},
   {w:14,t:"Descriptive statistics (mean, σ)",d:"Summarise a pile of numbers — and why spread beats average."},
   {w:15,t:"MSA & capability (Cpk) baseline",d:"Trust your ruler, then state how good the process is today."}]},
 {n:4,name:"Analyze",phase:"A",weeks:"Weeks 16–19",file:"lessons/04-analyze.html",eps:[
   {w:16,t:"5 Whys & Fishbone",d:"Drill from symptom to root cause without guessing."},
   {w:17,t:"Pareto & graphs",d:"Find the 'vital few' causes behind most of the problem."},
   {w:18,t:"Hypothesis testing in plain English",d:"Is that improvement real, or just luck? The p-value, demystified."},
   {w:19,t:"FMEA & Analyze gate",d:"Rank risks, and lock in a root cause proven with data."}]},
 {n:5,name:"Improve",phase:"I",weeks:"Weeks 20–22",file:"lessons/05-improve.html",eps:[
   {w:20,t:"Generating & choosing solutions",d:"Brainstorm widely, then pick quick wins with impact vs effort."},
   {w:21,t:"Poka-yoke, kaizen & piloting",d:"Make errors impossible, and test the fix safely before rollout."},
   {w:22,t:"DOE intro & rollout planning",d:"When to run a smart experiment, and how to roll out for real."}]},
 {n:6,name:"Control",phase:"C",weeks:"Weeks 23–24",file:"lessons/06-control.html",eps:[
   {w:23,t:"Control plan, standard work, SPC",d:"Lock the gain in with a control plan and a real control chart."},
   {w:24,t:"Sustain, hand off & close",d:"Prove the gain held, hand it to the owner, and close cleanly."}]},
 {n:7,name:"Capstone Project",phase:"Apply",weeks:"Weeks 25–26",file:"lessons/07-capstone.html",eps:[
   {w:25,t:"Your project: Define → Measure → Analyze",d:"Pick a small real process and take it halfway through DMAIC."},
   {w:26,t:"Your project: Improve → Control → Present",d:"Finish it, prove the result, and tell the story. You're a Green Belt."}]}
];

/* ---- storage helpers (all guarded) ---- */
function loadSet(){try{var s=localStorage.getItem(PKEY);return new Set(s?JSON.parse(s):[]);}catch(e){return new Set();}}
function saveSet(set){try{localStorage.setItem(PKEY,JSON.stringify([].concat.apply([],[Array.from(set)])));}catch(e){}}
var done=loadSet();

/* ---- progress bar (present in every header) ---- */
function updateBar(){
  var n=done.size, pct=Math.round(n/TOTAL*100);
  var f=document.getElementById("fill"), t=document.getElementById("progTxt");
  if(f) f.style.width=pct+"%";
  if(t) t.textContent=n+" / "+TOTAL+" weeks";
}

/* ---- week checkboxes (hub + lesson pages share class .week-cb[data-week]) ---- */
function syncWeekBoxes(){
  var boxes=document.querySelectorAll(".week-cb");
  for(var i=0;i<boxes.length;i++){
    (function(cb){
      var w=parseInt(cb.getAttribute("data-week"),10);
      cb.checked=done.has(w);
      reflectEp(cb);
      cb.addEventListener("change",function(){
        if(cb.checked) done.add(w); else done.delete(w);
        saveSet(done); updateBar();
        // reflect every box for the same week on this page
        var same=document.querySelectorAll('.week-cb[data-week="'+w+'"]');
        for(var j=0;j<same.length;j++){ same[j].checked=cb.checked; reflectEp(same[j]); }
        refreshModuleCounts();
      });
    })(boxes[i]);
  }
}
function reflectEp(cb){
  var ep=cb.closest(".ep"); if(ep) ep.classList.toggle("done",cb.checked);
  var lab=cb.closest(".ep-check"); if(lab) lab.classList.toggle("done",cb.checked);
}
function refreshModuleCounts(){
  document.querySelectorAll("details.module").forEach(function(det){
    var m=MODULES[parseInt(det.getAttribute("data-mod"),10)]; if(!m) return;
    var c=m.eps.filter(function(e){return done.has(e.w);}).length;
    var sub=det.querySelector(".m-sub"); if(sub) sub.textContent=m.weeks+" · "+c+"/"+m.eps.length+" done";
  });
}

/* ---- render the hub curriculum (only where #curriculum exists) ---- */
function renderHub(){
  var root=document.getElementById("curriculum"); if(!root) return;
  root.innerHTML="";
  MODULES.forEach(function(m){
    var d=document.createElement("details");
    d.className="module"; d.setAttribute("data-mod",m.n); if(m.n===0) d.open=true;
    var dc=m.eps.filter(function(e){return done.has(e.w);}).length;
    d.innerHTML=
      '<summary>'+
        '<div class="m-badge">'+m.n+'</div>'+
        '<div class="m-meta"><h3><a href="'+m.file+'">'+m.name+'</a></h3>'+
          '<div class="m-sub">'+m.weeks+' · '+dc+'/'+m.eps.length+' done</div></div>'+
        '<div class="m-phase">'+m.phase+'</div><div class="chev">▶</div>'+
      '</summary>'+
      '<div class="m-body">'+ m.eps.map(function(e){
        return '<div class="ep'+(done.has(e.w)?' done':'')+'">'+
          '<div class="wk"><input type="checkbox" class="cb week-cb" data-week="'+e.w+'" id="hub-w'+e.w+'" aria-label="Mark week '+e.w+' complete">'+
          '<label for="hub-w'+e.w+'">Week '+e.w+'</label></div>'+
          '<div class="ep-txt"><h4><a href="'+m.file+'#ep-'+e.w+'">'+e.t+'</a></h4><p>'+e.d+'</p></div></div>';
      }).join("") + '</div>';
    root.appendChild(d);
  });
}

/* ---- "continue where you left off" ---- */
function recordVisit(){
  if(window.LSS_PAGE && /^lessons\//.test(window.LSS_PAGE.href)){
    try{localStorage.setItem(LKEY,JSON.stringify(window.LSS_PAGE));}catch(e){}
  }
}
function renderContinue(){
  var el=document.getElementById("continue"); if(!el) return;
  var last=null; try{var s=localStorage.getItem(LKEY); if(s) last=JSON.parse(s);}catch(e){}
  if(last&&last.href){
    el.innerHTML='<a class="btn" href="'+last.href+'">▶ Continue: '+last.title+'</a>';
  }
}

/* ---- generic persisted checklist checkboxes (capstone etc.) ---- */
function persistChecks(){
  var page=(window.LSS_PAGE&&window.LSS_PAGE.href)||location.pathname;
  var boxes=document.querySelectorAll("input[data-persist]");
  boxes.forEach(function(cb,idx){
    var key="lss_chk:"+page+":"+idx;
    try{cb.checked=localStorage.getItem(key)==="1";}catch(e){}
    cb.addEventListener("change",function(){try{localStorage.setItem(key,cb.checked?"1":"0");}catch(e){}});
  });
}

/* ---- reset ---- */
function wireReset(){
  var r=document.getElementById("reset"); if(!r) return;
  r.addEventListener("click",function(){
    done=new Set(); saveSet(done);
    document.querySelectorAll(".week-cb").forEach(function(cb){cb.checked=false; reflectEp(cb);});
    renderHub(); syncWeekBoxes(); refreshModuleCounts(); updateBar();
  });
}

/* ---- theme toggle ---- */
function wireTheme(){
  try{var t=localStorage.getItem(TKEY); if(t) document.documentElement.setAttribute("data-theme",t);}catch(e){}
  var btn=document.getElementById("theme"); if(!btn) return;
  btn.addEventListener("click",function(){
    var cur=document.documentElement.getAttribute("data-theme");
    var dark=window.matchMedia&&window.matchMedia("(prefers-color-scheme:dark)").matches;
    var next=cur?(cur==="dark"?"light":"dark"):(dark?"light":"dark");
    document.documentElement.setAttribute("data-theme",next);
    try{localStorage.setItem(TKEY,next);}catch(e){}
  });
}

/* ---- active nav highlight ---- */
function markNav(){
  if(!window.LSS_PAGE) return;
  var links=document.querySelectorAll(".nav-menu a");
  links.forEach(function(a){
    var href=a.getAttribute("href")||"";
    if(href.replace(/^(\.\.\/)+/,"")===window.LSS_PAGE.href) a.setAttribute("aria-current","page");
  });
}

/* ---- control chart (only where svg.spc exists) ---- */
function drawChart(){
  var svg=document.querySelector("svg.spc"); if(!svg) return;
  var data=[6.4,5.4,6.5,5.9,6.6,7.5,5.6,5.2,7.8,7.7,6.0,7.6,5.1,5.1,4.7,5.3,6.7,11.4,5.8,5.1,4.6,7.1,5.7,7.0,6.0];
  var CL=6.31,UCL=10.21,LCL=2.41,n=data.length,L=52,R=636,T=28,B=262,yMax=12,NS="http://www.w3.org/2000/svg";
  function x(i){return L+(i/(n-1))*(R-L);} function y(v){return B-(v/yMax)*(B-T);}
  function mk(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);return e;}
  for(var v=0;v<=12;v+=2){svg.appendChild(mk("line",{class:"grid",x1:L,y1:y(v),x2:R,y2:y(v)}));
    var g=mk("text",{class:"axis",x:L-8,y:y(v)+3.5,"text-anchor":"end"});g.textContent=v;svg.appendChild(g);}
  for(var i=0;i<n;i+=4){var xl=mk("text",{class:"axis",x:x(i),y:B+18,"text-anchor":"middle"});xl.textContent="D"+(i+1);svg.appendChild(xl);}
  svg.appendChild(mk("line",{class:"lim",x1:L,y1:y(UCL),x2:R,y2:y(UCL)}));
  svg.appendChild(mk("line",{class:"lim",x1:L,y1:y(LCL),x2:R,y2:y(LCL)}));
  svg.appendChild(mk("line",{class:"cl",x1:L,y1:y(CL),x2:R,y2:y(CL)}));
  var a1=mk("text",{class:"lim-lab",x:R,y:y(UCL)-6,"text-anchor":"end"});a1.textContent="UCL 10.2";svg.appendChild(a1);
  var a2=mk("text",{class:"lim-lab",x:R,y:y(LCL)+14,"text-anchor":"end"});a2.textContent="LCL 2.4";svg.appendChild(a2);
  var a3=mk("text",{class:"cl-lab",x:R,y:y(CL)-6,"text-anchor":"end"});a3.textContent="CL 6.3";svg.appendChild(a3);
  svg.appendChild(mk("polyline",{class:"line",points:data.map(function(v,i){return x(i)+","+y(v);}).join(" ")}));
  data.forEach(function(v,i){var bad=v>UCL||v<LCL;
    svg.appendChild(mk("circle",{class:"pt"+(bad?" pt-bad":""),cx:x(i),cy:y(v),r:bad?6:4}));
    if(bad){var f=mk("text",{class:"flag",x:x(i)-8,y:y(v)-12,"text-anchor":"end"});f.textContent="Day "+(i+1)+" ↑";svg.appendChild(f);}
  });
}

/* ---- audio: show duration when ready, "coming soon" when missing ---- */
function fmtDur(d){ var m=Math.floor(d/60), s=Math.floor(d%60); return m+":"+(s<10?"0":"")+s; }
function wireAudio(){
  var list=document.querySelectorAll("audio");
  for(var i=0;i<list.length;i++){
    (function(a){
      var block=a.closest(".audio-block")||a.parentNode, shown=false;
      function soon(){
        if(shown) return; shown=true;
        a.hidden=true;
        var lab=block.querySelector(".audio-label"); if(lab) lab.hidden=true;
        var chip=document.createElement("span");
        chip.className="audio-soon"; chip.textContent="🎧 Audio coming soon";
        block.appendChild(chip);
      }
      function dur(){
        if(!isFinite(a.duration)||a.duration<=0) return;
        var lab=block.querySelector(".audio-label");
        if(lab && !lab.getAttribute("data-dur")){
          lab.setAttribute("data-dur","1");
          lab.textContent=lab.textContent+" · "+fmtDur(a.duration);
        }
      }
      // NETWORK_NO_SOURCE === 3  (file missing / unplayable); may already be set
      // before this script attached, so check immediately as well as on events.
      if(a.error || a.networkState===3){ soon(); return; }
      if(a.readyState>=1) dur();
      a.addEventListener("error", soon);
      a.addEventListener("loadedmetadata", dur);
      // Safety net: if nothing loaded and the source has no data, mark coming soon.
      setTimeout(function(){ if(!shown && a.readyState<1 && (a.error||a.networkState===3)) soon(); }, 4000);
    })(list[i]);
  }
}

/* ---- boot ---- */
/* ---- play all: chain episodes, auto-advance ---- */
function wirePlayAll(){
  var btn=document.getElementById("play-all"); if(!btn) return;
  var auds=Array.prototype.slice.call(document.querySelectorAll("audio"));
  var bar=btn.closest(".pod-playbar");
  if(!auds.length){ if(bar) bar.hidden=true; return; }
  var now=document.getElementById("now-playing");
  var active=false, idx=0;
  function label(a){
    var ep=a.closest(".pod-ep");
    var n=ep&&ep.querySelector(".pod-num"), t=ep&&ep.querySelector(".pod-title");
    return (n?n.textContent.trim()+" · ":"")+(t?t.textContent.trim():"Episode");
  }
  function playable(a){ return !(a.error||a.networkState===3); }
  function show(on){
    active=on;
    btn.textContent=on?"⏸  Pause":"▶  Play all episodes";
    btn.setAttribute("aria-pressed",on?"true":"false");
    btn.classList.toggle("is-playing",on);
    if(now) now.hidden=!on;
  }
  function only(cur){ for(var k=0;k<auds.length;k++){ if(auds[k]!==cur && !auds[k].paused) auds[k].pause(); } }
  function playAt(i){
    while(i<auds.length && !playable(auds[i])) i++;
    if(i>=auds.length){ show(false); if(now) now.textContent=""; idx=0; return; }
    idx=i; var a=auds[i]; only(a);
    if(now) now.textContent="Now playing — "+label(a);
    try{ a.scrollIntoView({behavior:"smooth",block:"center"}); }catch(e){}
    var p=a.play(); if(p&&p.catch) p.catch(function(){ show(false); });
  }
  for(var i=0;i<auds.length;i++){ (function(a,i){
    a.addEventListener("ended",function(){ if(active) playAt(i+1); });
    a.addEventListener("play",function(){ idx=i; only(a); if(active&&now) now.textContent="Now playing — "+label(a); });
    a.addEventListener("pause",function(){ if(active && !a.ended && idx===i) show(false); });
  })(auds[i],i); }
  btn.addEventListener("click",function(){
    if(active){ if(auds[idx]) auds[idx].pause(); show(false); }
    else { show(true); playAt(idx); }
  });
}

function init(){
  wireTheme(); renderHub(); syncWeekBoxes(); refreshModuleCounts(); updateBar();
  renderContinue(); recordVisit(); persistChecks(); wireReset(); markNav(); drawChart(); wireAudio(); wirePlayAll();
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init); else init();
})();
