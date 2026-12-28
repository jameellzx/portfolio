// carousels: slow continuous glide (loops forever), arrows, mouse drag, touch swipe.
// Each list is rendered twice; when the glide passes the first copy it jumps back by one copy, invisibly.
document.querySelectorAll(".carousel").forEach(c=>{
  const tr=c.querySelector(".track-x"), prev=c.querySelector(".prev"), next=c.querySelector(".next");
  const rtl=()=>document.documentElement.dir==="rtl";
  const vis=()=>[...tr.children].filter(el=>el.offsetParent);
  const step=()=>{ const v=vis(); return v.length>1 ? Math.abs(v[1].offsetLeft-v[0].offsetLeft) : 300; };
  const half=()=>{ const v=vis(), k=v.findIndex(el=>el.hasAttribute("data-clone")); return k>0 ? Math.abs(v[k].offsetLeft-v[0].offsetLeft) : 0; };
  const setX=p=>{ tr.scrollLeft = rtl() ? -p : p; };
  const getX=()=>Math.abs(tr.scrollLeft);
  const calm=matchMedia("(prefers-reduced-motion:reduce)");
  const speed=()=>calm.matches ? 20 : 28;            // pixels per second; reduced motion glides slower, never stops
  let arrow=0, pos=0, hold=0, hover=false, down=false, moved=false, sx=0, sp=0, last=performance.now();
  const pause=(ms=4000)=>{ hold=performance.now()+ms; };
  const wrap=()=>{ const h=half(); if(h>0){ while(pos>=h) pos-=h; while(pos<0) pos+=h; } };
  const nudge=dir=>{ pause(); arrow=performance.now()+800; pos=getX(); const h=half(); if(h>0 && pos>=h){ pos-=h; setX(pos); } if(dir<0 && pos<step()) { pos+=half(); setX(pos); }
    tr.scrollBy({left:(rtl()?-1:1)*dir*step(), behavior:"smooth"}); };
  prev.addEventListener("click",()=>nudge(-1));
  next.addEventListener("click",()=>nudge(1));
  tr.addEventListener("reset",()=>{ pos=0; setX(0); });
  new MutationObserver(()=>{ pos=0; setX(0); }).observe(tr,{childList:true});
  c.addEventListener("pointerenter",e=>{ if(e.pointerType==="mouse") hover=true; }); c.addEventListener("pointerleave",()=>hover=false);
  tr.addEventListener("touchstart",()=>pause(),{passive:true});
  tr.addEventListener("scroll",()=>{ const h=half(); if(h>0 && getX()>=h+2 && !down && performance.now()>arrow){ pos=getX()-h; setX(pos); } },{passive:true});
  // mouse drag (touch scrolls natively)
  tr.addEventListener("pointerdown",e=>{ if(e.pointerType!=="mouse"||e.button!==0) return; down=true; moved=false; sx=e.clientX; sp=getX(); pause(); });
  window.addEventListener("pointermove",e=>{ if(!down) return; const dx=e.clientX-sx; if(Math.abs(dx)>5){ moved=true; tr.classList.add("dragging"); }
    if(moved){ pos=sp-(rtl()?-dx:dx); if(pos<0){ pos+=half(); sp+=half(); } setX(pos); } });
  window.addEventListener("pointerup",()=>{ if(!down) return; down=false; tr.classList.remove("dragging"); pos=getX(); wrap(); setX(pos); pause(2500); });
  tr.addEventListener("click",e=>{ if(moved){ e.preventDefault(); e.stopPropagation(); moved=false; } },true);
  tr.addEventListener("dragstart",e=>e.preventDefault());
  const frame=now=>{
    const dt=Math.min(64, now-last); last=now;
    const r=tr.getBoundingClientRect(), onScreen=r.bottom>0 && r.top<innerHeight;
    const idle=!c.querySelector(":focus-visible") && !hover && !down && !document.hidden && now>=hold && onScreen && !tr.querySelector(".playing");
    if(idle){
      if(Math.abs(getX()-pos)>3) pos=getX();          // user scrolled it: carry on from there
      pos+=speed()*dt/1000; wrap(); setX(pos);
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
});
// case studies: swipe on phones, dots show which card is in view
(()=>{
  const box=document.querySelector(".cases"), dots=document.querySelector(".case-dots"), cards=[...box.querySelectorAll(".case")];
  cards.forEach((c,i)=>{ const b=document.createElement("button"); b.setAttribute("aria-label",`Case study ${i+1}`);
    b.addEventListener("click",()=>c.scrollIntoView({behavior:"smooth",block:"nearest",inline:"start"})); dots.append(b); });
  const mark=()=>{ const x=Math.abs(box.scrollLeft), w=cards[0].offsetWidth||1, k=Math.min(cards.length-1,Math.round(x/w));
    [...dots.children].forEach((d,i)=>d.classList.toggle("on",i===k)); };
  box.addEventListener("scroll",mark,{passive:true}); mark();
})();
const lb=document.getElementById("lb"), lbInner=document.getElementById("lbInner"),
      lbFrame=document.getElementById("lbFrame"), lbHint=document.getElementById("lbHint"), lbImg=document.getElementById("lbImg");
// show edge fades + a swipe hint whenever the screenshot is wider than the screen
function lbEdges(){
  const max=lbInner.scrollWidth-lbInner.clientWidth, x=Math.abs(lbInner.scrollLeft);
  const atStart=x<4, atEnd=x>max-4, rtl=document.dir==="rtl";
  lbFrame.classList.toggle("more-l", max>4 && (rtl?!atEnd:!atStart));
  lbFrame.classList.toggle("more-r", max>4 && (rtl?!atStart:!atEnd));
  return max>4;
}
function lbOpen(src){
  lbHint.classList.remove("show","gone");
  lbImg.onload=()=>{ lbInner.scrollLeft=0; if(lbEdges()) lbHint.classList.add("show"); };
  lbImg.src=src; lb.showModal();
}
lbInner.addEventListener("scroll",()=>{
  lbEdges();
  if(lbHint.classList.contains("show") && !lbHint.classList.contains("gone")) setTimeout(()=>lbHint.classList.add("gone"),900);
},{passive:true});
document.querySelectorAll(".shot").forEach(b=>b.addEventListener("click",()=>{ lb.classList.remove("photo-mode"); lbOpen(b.dataset.src); }));
document.querySelectorAll(".gimg").forEach(b=>b.addEventListener("click",()=>{ lb.classList.add("photo-mode"); lbOpen(b.dataset.src); }));
document.getElementById("lbClose").addEventListener("click",()=>lb.close());
lb.addEventListener("click",e=>{ if(e.target===lb) lb.close(); });
// reveal + count-up
const io = new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting) return;
  e.target.classList.add("in"); io.unobserve(e.target);
  const big = e.target.querySelector(".big[data-count]");
  if(big && !big.dataset.done){
    const end=+big.dataset.count, t0=performance.now(), dur=1400;
    const tick=now=>{ const k=Math.max(0,Math.min(1,(now-t0)/dur)), v=end*(1-Math.pow(1-k,3));
      big.textContent=fmt(big, k<1 ? (big.dataset.dec? v : Math.round(v)) : end);
      if(k<1) requestAnimationFrame(tick); else big.dataset.done=1; };
    requestAnimationFrame(tick);
  }
}),{threshold:.15});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));
document.getElementById("yr").textContent = new Date().getFullYear();
applyLang();
