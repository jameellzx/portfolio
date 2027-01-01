const WA_NUMBER = "96569945114";
const IG = "https://www.instagram.com/";
const VIDEOS = {
  wall: [
    {id:"jarib-winner", dir:"ads", g:"jarib", win:true, ig:"p/DbCtTpFKKY-/"},
    {id:"jarib-coach", dir:"ads", g:"jarib", ig:"p/DaAN8o5K_0M/"},
    {id:"jarib-parents", dir:"ads", g:"jarib", ig:"p/DZ7xdMuKIK0/"},
    {id:"doki-3steps", dir:"ads", g:"doki", ig:"p/DbGWOVuOCgR/"},
    {id:"doki-gift", dir:"ads", g:"doki", ig:"p/DbGZL-YO8Mj/"},
    {id:"doki-broke", dir:"ads", g:"doki", ig:"p/DbG0lbQO1HJ/"},
    {id:"sparts-launch", dir:"ads", g:"sparts", spec:true},
    {id:"sparts-dream", dir:"ads", g:"sparts", spec:true},
    {id:"sparts-coffee", dir:"ads", g:"sparts", spec:true},
    {id:"fullout-demo", dir:"ads", g:"fullout", spec:true},
    {id:"fullout-booking", dir:"ads", g:"fullout", spec:true}
  ],
  vwall: [
    {id:"tv-reel", dir:"edits", g:"edits", tag:"reel", ig:"reel/DhLGRruIa57/"},
    {id:"nick-company", dir:"edits", g:"edits", tag:"reel"},
    {id:"nick-film", dir:"edits", g:"edits", tag:"reel"},
    {id:"capsule-machine", dir:"motion", g:"motion", tag:"own"},
    {id:"dream-walk", dir:"motion", g:"motion", tag:"own"},
    {id:"jameel-ai-opener", dir:"motion", g:"motion", tag:"own", wide:true},
    {id:"stop-the-scroll", dir:"motion", g:"motion", tag:"own"},
    {id:"tyre-guide", dir:"motion", g:"motion", tag:"own", wide:true},
    {id:"chapter-card", dir:"motion", g:"motion", tag:"own", wide:true},
    {id:"fullout-plasma", dir:"motion", g:"motion", tag:"spec"},
    {id:"fullout-xmoney", dir:"motion", g:"motion", tag:"spec"},
    {id:"moon-boy", dir:"films", g:"films", tag:"film", wide:true},
    {id:"grug-wheel", dir:"films", g:"films", tag:"film", wide:true},
    {id:"orpheus", dir:"films", g:"films", tag:"film", wide:true},
    {id:"laundromat", dir:"films", g:"films", tag:"film"},
    {id:"wrong-number", dir:"films", g:"films", tag:"film", wide:true},
    {id:"shadow-ahead", dir:"films", g:"films", tag:"film", wide:true},
    {id:"sunk-cost", dir:"films", g:"films", tag:"film", wide:true},
    {id:"window", dir:"films", g:"films", tag:"film", wide:true},
    {id:"the-knee", dir:"films", g:"films", tag:"film", wide:true},
    {id:"clay", dir:"films", g:"films", tag:"film"},
    {id:"four-legs", dir:"films", g:"films", tag:"film"},
    {id:"forever-ad", dir:"films", g:"films", tag:"film"},
    {id:"the-hole", dir:"films", g:"films", tag:"film", wide:true},
    {id:"paper-fairies", dir:"films", g:"films", tag:"film", wide:true},
    {id:"81-minutes", dir:"films", g:"films", tag:"film"},
    {id:"wrong-moment", dir:"films", g:"films", tag:"film", wide:true},
    {id:"night-shift", dir:"films", g:"films", tag:"film"},
    {id:"old-cartoon", dir:"films", g:"films", tag:"film", wide:true},
    {id:"the-idea", dir:"motion", g:"films", tag:"film"}
  ]
};
const SITES = [
  ["chips-snack","Chips Snack","food"],["glow","Glow Spa","spa"],["petpad","Pet Pad Store","pets"],
  ["epitome","Epitome Furniture","furniture"],["glowly-skin","Glowly Skin","skincare"],["bloom-florist","Bloom Florist","florist"],
  ["oral-care","Oral Care","health"],["hair-dryer","Hair Dryer","electronics"],["yoga-studio","Yoga Studio","fitness"],
  ["baby-toys","Baby Toy Store","kids"],["natural-beauty","Natural Beauty","beauty"],["routine-skincare","Routine Skincare","skincare"],
  ["essential-furniture","Essential by Design","furniture"],["fashion-store","Fashion Store","fashion"],["minimalist-fashion","Minimalist Magic","fashion"]
];
const I18N = @@I18N@@;
let lang = "en";
try{ const s = localStorage.getItem("jh-lang"); if(s==="ar"||s==="en") lang = s; }catch(e){}
{ const q = new URLSearchParams(location.search).get("lang"); if(q==="ar"||q==="en") lang = q; }

const $ = id => document.getElementById(id);
function stopAll(except){
  document.querySelectorAll(".reel video").forEach(o=>{ if(o!==except){ o.pause(); o.closest(".reel").classList.remove("playing"); } });
  if($("heroVid")!==except) $("heroVid").pause();
}
function toggleReel(v){
  const card=v.closest(".reel");
  if(!v.paused){ v.pause(); card.classList.remove("playing"); return; }
  stopAll(v); v.muted=false; card.classList.add("playing");
  const p=v.play(); if(p) p.catch(e=>{ if(e.name==="NotAllowedError"){ v.muted=true; v.play().catch(()=>{}); } });
}
function renderSites(){
  const t = I18N[lang];
  const one = clone => SITES.map(([id,name,cat])=>`
    <a class="site" ${clone?'data-clone aria-hidden="true" tabindex="-1"':''} href="https://jameellzx.github.io/websites-examples/${id}/" target="_blank" rel="noopener">
      <div class="site-shot"><img src="sites/${id}.webp" alt="${name} demo website" loading="lazy"></div>
      <div class="site-meta"><b>${name}</b><span class="pill">${t.demo} · ${t.cat[cat]}</span></div>
    </a>`).join("");
  $("siteGrid").innerHTML = one(false) + one(true);
}
function renderWall(id){
  const t = I18N[lang], wall = $(id);
  const one = clone => VIDEOS[id].map(a=>{
    const [title,desc] = t.vid[a.id], pill = a.dir==="ads" ? (a.win?t.win+" · ":"")+t["f_"+a.g]+(a.spec?" · "+t.vtag.spec:"") : t.vtag[a.tag], src=`videos/${a.dir}/${a.id}`;
    return `<div class="reel${a.wide?' wide':''}" data-g="${a.g}" ${clone?'data-clone aria-hidden="true"':''}>
      <div class="phone" style="position:relative">
        <video src="${src}.mp4" poster="${src}.jpg" playsinline preload="none" loop ${clone?'tabindex="-1"':'tabindex="0"'} role="button" aria-label="${title}"></video>
        <div class="play"><span><svg viewBox="0 0 10 12"><path d="M0 0l10 6-10 6z"/></svg></span></div>
      </div>
      <div class="reel-meta"><span class="pill ${a.win?'win':''}">${pill}</span><h4>${title}</h4><p>${desc}</p>${a.ig?`<a href="${IG}${a.ig}" target="_blank" rel="noopener" ${clone?'tabindex="-1"':''}>${t.on_ig}</a>`:''}</div>
    </div>`;}).join("");
  wall.innerHTML = one(false) + one(true);
  wall.querySelectorAll("video").forEach(v=>{
    v.addEventListener("click",()=>toggleReel(v));
    v.addEventListener("play",()=>v.closest(".reel").classList.add("playing"));
    v.addEventListener("pause",()=>v.closest(".reel").classList.remove("playing"));
    v.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); toggleReel(v); } });
  });
  applyFilter(id);
}
const filterBox = id => document.querySelector(`.filters[data-for="${id}"]`);
function applyFilter(id){
  const f=filterBox(id).querySelector(".on").dataset.f, wall=$(id);
  wall.querySelectorAll(".reel").forEach(a=>a.classList.toggle("hide", f!=="all" && a.dataset.g!==f));
  fitTrack(wall); wall.dispatchEvent(new Event("reset"));
}
// a short list that fits on the screen is shown once, centred, instead of looping
function fitTrack(tr){
  tr.classList.remove("fits"); tr.parentElement.classList.remove("fits");
  const v=[...tr.children].filter(el=>el.offsetParent), k=v.findIndex(el=>el.hasAttribute("data-clone"));
  const fits = k>0 && Math.abs(v[k].offsetLeft-v[0].offsetLeft) <= tr.clientWidth;
  tr.classList.toggle("fits",fits); tr.parentElement.classList.toggle("fits",fits);
}
let fitTimer; addEventListener("resize",()=>{ clearTimeout(fitTimer); fitTimer=setTimeout(()=>document.querySelectorAll(".track-x").forEach(fitTrack),150); });
function applyLang(){
  const t = I18N[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang==="ar" ? "rtl" : "ltr";
  document.title = t.title;
  document.querySelectorAll("[data-i18n]").forEach(el=>{ el.textContent=t[el.dataset.i18n]; });
  document.querySelectorAll("[data-i18n-html]").forEach(el=>{ el.innerHTML=t[el.dataset.i18nHtml]; });
  $("lang").textContent = t.lang_btn;
  const href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t.wa_msg)}`;
  document.querySelectorAll(".wa-link").forEach(a=>{a.href=href;a.target="_blank";a.rel="noopener";});
  $("track").innerHTML = [...t.marquee,...t.marquee,...t.marquee,...t.marquee].map(w=>`<span>${w}</span>`).join("");
  document.querySelectorAll(".stat .big").forEach(el=>{ if(el.dataset.done) el.textContent = fmt(el, +el.dataset.count); });
  renderWall("wall"); renderWall("vwall"); renderSites();
}
function fmt(el,n){
  const d=+(el.dataset.dec||0), p=el.dataset.prefix||"";
  let s=el.dataset.suffix||""; if(lang==="ar" && s===" KD") s=" د.ك";
  return p + n.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d}) + s;
}
$("lang").addEventListener("click",()=>{
  lang = lang==="en" ? "ar" : "en";
  try{ localStorage.setItem("jh-lang", lang); }catch(e){}
  if(location.search) history.replaceState(null,"",location.pathname+location.hash);
  applyLang();
});
(()=>{
  const hv=$("heroVid"), btn=$("heroPlay"), draw=()=>btn.classList.toggle("hide", !hv.paused);
  const toggle=()=>{ if(!hv.paused) return hv.pause(); stopAll(hv); hv.muted=false; hv.play().catch(()=>{}); };
  btn.addEventListener("click",toggle); hv.addEventListener("click",toggle);
  hv.addEventListener("play",draw); hv.addEventListener("pause",draw);
  hv.addEventListener("ended",()=>{ hv.currentTime=0; hv.load(); draw(); });
})();
document.querySelectorAll(".filt").forEach(b=>b.addEventListener("click",()=>{
  const box=b.parentElement; stopAll();
  box.querySelectorAll(".filt").forEach(x=>x.classList.remove("on")); b.classList.add("on"); applyFilter(box.dataset.for);
}));
@@TAIL@@
document.fonts && document.fonts.ready.then(()=>document.querySelectorAll(".track-x").forEach(fitTrack));
