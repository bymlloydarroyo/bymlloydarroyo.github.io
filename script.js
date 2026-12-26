const BASE="https://marksueportfolio.wordpress.com/wp-content/uploads/";
const POSTERS=["2026/01/zoning-laws-in-the-philippines-what-every-property-owner-should-know.png","2026/01/the-future-of-smart-cities-in-the-philippines-are-we-ready.jpg","2026/01/november-2025-licensure-exam-passers.png","2026/01/1.png","2026/01/3.png","2026/01/getting-the-best-deal-for-your-property.png","2026/01/balancing-profit-and-social-responsibility.png","2026/01/causes-and-possible-solutions.png","2026/01/why-a-license-to-sell-is-non-negotiable-in-property-sales-2.png","2026/01/estate-planning-how-to-pass-on-your-property-to-your-heirs.png","2026/01/common-real-estate-scams-in-the-philippines-how-to-avoid-them.png","2026/01/home-renovation-tips-that-can-increase-your-propertys-resale-value-3.png","2026/01/the-rise-of-smart-homes-in-the-philippines-should-you-invest.png","2024/07/2-1-1.jpg","2024/07/updated-3-1.jpg","2024/07/1-1-1.jpg","2024/07/how-to-legally-evict-tenants-in-the-philippines-1.png","2024/07/best-ways-to-market-your-property-online-offline-1.png","2024/07/what-is-a-deed-of-sale-and-why-is-it-important-1.png","2024/07/dealing-with-squatters-your-legal-rights-as-a-property-owner-1.png","2024/07/how-to-handle-property-disputes-with-neighbors-or-family-members.png","2024/07/what-is-blockchain-and-how-does-it-work-in-real-estate-1.png","2024/07/can-foreigners-buy-property-in-the-philippines-1.png","2024/07/understanding-property-taxes-in-the-philippines-a-guide-for-homeowners-and-investors.png","2024/07/why-more-filipinos-are-choosing-condo-living.png","2024/07/the-philippine-real-estate-market-in-2025-growth-challenges-and-whats-next.jpg","2024/07/feb-4-1.jpg"];
const LOGOS=["2024/07/1-4.png","2024/07/2-5.png","2024/07/2-6.png"];
const title=(p,cat,n)=>`${cat} ${n}`;
const ALL=[...POSTERS.map((p,i)=>({src:BASE+p,cat:"Posters",title:title(p,"Poster",i+1)})),...LOGOS.map((p,i)=>({src:BASE+p,cat:"Logos",title:title(p,"Logo",i+1)}))];
const $=id=>document.getElementById(id);
const grid=$("grid"),chips=$("chips"),root=document.documentElement;
let view=ALL,io;
// theme
$("year").textContent=new Date().getFullYear();
// gallery
function render(cat){
  view=cat==="All"?ALL:ALL.filter(i=>i.cat===cat);
  grid.innerHTML="";$("count").textContent=`${view.length} works`;
  io&&io.disconnect();
  io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -6% 0px"});
  view.forEach((it,i)=>{
    const b=document.createElement("button");b.className="card"+(it.cat==="Logos"?" logo":"");b.style.transitionDelay=(i%4)*70+"ms";
    b.setAttribute("aria-label","View "+it.title);
    const im=new Image();im.src=it.src;im.alt=it.title;im.loading="lazy";im.decoding="async";
    im.onload=()=>{im.classList.add("ok");b.style.animation="none"};
    const sp=document.createElement("span");sp.textContent=it.title;
    b.append(im,sp);b.onclick=()=>open(i);grid.appendChild(b);io.observe(b);
  });
}
["All","Posters","Logos"].forEach((c,i)=>{
  const b=document.createElement("button");b.textContent=c;b.setAttribute("aria-pressed",i===0);
  b.onclick=()=>{[...chips.children].forEach(x=>x.setAttribute("aria-pressed",x===b));render(c)};
  chips.appendChild(b);
});
render("All");
// lightbox
const lb=$("lb"),st=$("stage"),img=$("img");
let idx=0,z=1,x=0,y=0,last=null,sx=0,sy=0,moved=0,t0=0,tap=0,down=false;
const apply=()=>{img.style.transform=`translate(${x}px,${y}px) scale(${z})`;$("zl").textContent=Math.round(z*100)+"%";st.classList.toggle("z",z>1)};
const setZ=n=>{z=Math.min(6,Math.max(1,n));if(z===1)x=y=0;apply()};
function show(i){
  idx=(i+view.length)%view.length;const it=view[idx];
  img.src=it.src;img.alt=it.title;$("cap").textContent=it.title;$("cnt").textContent=`${idx+1} / ${view.length}`;$("orig").href=it.src;
  z=1;x=y=0;apply();
  [1,-1].forEach(d=>{new Image().src=view[(idx+d+view.length)%view.length].src});
}
function open(i){last=document.activeElement;lb.hidden=false;document.body.style.overflow="hidden";show(i);$("x").focus()}
function close(){lb.hidden=true;document.body.style.overflow="";last&&last.focus()}
$("x").onclick=close;$("prev").onclick=()=>show(idx-1);$("next").onclick=()=>show(idx+1);
$("zi").onclick=()=>setZ(z*1.4);$("zo").onclick=()=>setZ(z/1.4);$("zr").onclick=()=>setZ(1);
st.addEventListener("wheel",e=>{e.preventDefault();setZ(z*(e.deltaY<0?1.15:.87))},{passive:false});
st.addEventListener("pointerdown",e=>{down=true;sx=e.clientX;sy=e.clientY;moved=0;t0=Date.now();st.setPointerCapture(e.pointerId);st.classList.add("drag")});
st.addEventListener("pointermove",e=>{if(!down)return;const dx=e.clientX-sx,dy=e.clientY-sy;moved+=Math.abs(dx)+Math.abs(dy);sx=e.clientX;sy=e.clientY;if(z>1){x+=dx;y+=dy;apply()}});
st.addEventListener("pointerup",e=>{
  down=false;st.classList.remove("drag");
  if(moved<8){const n=Date.now();if(n-tap<320){setZ(z>1?1:2.5);tap=0}else tap=n}
});
let swx=0;st.addEventListener("touchstart",e=>{swx=e.touches[0].clientX},{passive:true});
st.addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-swx;if(z===1&&Math.abs(d)>70)show(idx+(d<0?1:-1))},{passive:true});
addEventListener("keydown",e=>{if(lb.hidden)return;({Escape:close,ArrowLeft:()=>show(idx-1),ArrowRight:()=>show(idx+1),"+":()=>setZ(z*1.4),"=":()=>setZ(z*1.4),"-":()=>setZ(z/1.4),0:()=>setZ(1)})[e.key]?.()});

// ---- bold concept interactions ----
const rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
function split(n,c){[...n.childNodes].forEach(k=>{if(k.nodeType===3){const f=document.createDocumentFragment();k.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.append(t);return}const w=document.createElement("span");w.className="w";const i=document.createElement("span");i.textContent=t;i.style.setProperty("--i",c.n++);w.append(i);f.append(w)});k.replaceWith(f)}else split(k,c)})}
document.querySelectorAll(".wh h2,.cs-text h2,.end h2").forEach(e=>e.setAttribute("data-split",""));
document.querySelectorAll(".tag,.sub,.cta,.chips,.wh p,.cs-text p:last-child,.hint,.big,.soc").forEach((e,i)=>{e.setAttribute("data-reveal","");e.style.setProperty("--d",(i%3)*.12+"s")});
document.querySelectorAll("[data-split]").forEach(e=>split(e,{n:0}));
let rvIO;function initReveal(){rvIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("inview");rvIO.unobserve(e.target)}}),{threshold:.15,rootMargin:"0px 0px -8% 0px"});document.querySelectorAll("[data-split],[data-reveal]").forEach(e=>rvIO.observe(e))}
const ld=$("ld"),wp=$("wp"),ln=$("ln");
function start(){ld.classList.add("out");wp.classList.add("out");document.body.classList.remove("lock");setTimeout(()=>{document.body.classList.add("ready");initReveal()},350);setTimeout(()=>{ld.remove();wp.remove()},1500)}
if(rm){ld.remove();wp.remove();document.body.classList.remove("lock");document.body.classList.add("ready");initReveal()}
else{let n=0,loaded=document.readyState==="complete";addEventListener("load",()=>loaded=true);
  const t=setInterval(()=>{n+=loaded?9:Math.random()*4+1;if(!loaded&&n>90)n=90;if(n>=100){n=100;clearInterval(t);setTimeout(start,250)}ln.textContent=Math.floor(n)},40)}
// process lines
const sts=[...document.querySelectorAll(".st")],pc=$("pc");
const so=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const k=sts.indexOf(e.target);sts.forEach((s,i)=>{s.classList.toggle("on",i<=k);s.classList.toggle("cur",i===k)});pc.textContent="0"+(k+1)}),{rootMargin:"-42% 0px -42% 0px"});
sts.forEach(s=>so.observe(s));
// draggable ID badge
const bs=$("bs"),bd=$("bd"),bin=$("bin"),l1=$("ln1"),l2=$("ln2");
let bx=0,by=0,vx=0,vy=0,drag=false,ox=0,oy=0,mv=0,vis=false,rot=0;
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)requestAnimationFrame(tick)}).observe(bs);
bd.addEventListener("pointerdown",e=>{drag=true;mv=0;ox=e.clientX-bx;oy=e.clientY-by;bd.setPointerCapture(e.pointerId)});
bd.addEventListener("pointermove",e=>{if(!drag)return;const nx=Math.max(-150,Math.min(150,e.clientX-ox)),ny=Math.max(-60,Math.min(180,e.clientY-oy));vx=nx-bx;vy=ny-by;mv+=Math.abs(vx)+Math.abs(vy);bx=nx;by=ny});
bd.addEventListener("pointerup",()=>{drag=false;if(mv<8)bd.classList.toggle("flip")});
bd.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();bd.classList.toggle("flip")}});bd.tabIndex=0;
function tick(){
  if(!drag){vx+=-bx*.04;vy+=-by*.04;vx*=.93;vy*=.93;bx+=vx;by+=vy}
  rot+=((Math.max(-40,Math.min(40,bx*.14+vx*.8)))-rot)*.2;
  bd.style.transform=`translate(${bx}px,${by}px) rotate(${rot}deg)`;
  const w=bs.clientWidth,ax=w/2,top=150+by,cx=w/2+bx;
  l1.setAttribute("x1",ax);l1.setAttribute("y1",-40);l1.setAttribute("x2",cx);l1.setAttribute("y2",top+8);
  l2.setAttribute("x1",ax);l2.setAttribute("y1",-40);l2.setAttribute("x2",cx);l2.setAttribute("y2",top+8);
  if(vis&&(drag||Math.abs(bx)+Math.abs(by)+Math.abs(vx)+Math.abs(vy)>.05||Math.abs(rot)>.05))requestAnimationFrame(tick);else vis&&setTimeout(()=>requestAnimationFrame(tick),200);
}

// cursor trail (mouse devices only)
if(!rm&&matchMedia("(hover: hover) and (pointer: fine)").matches){
  const cv=document.createElement("canvas");cv.id="trail";cv.setAttribute("aria-hidden","true");document.body.appendChild(cv);
  const cx=cv.getContext("2d");let W,H,dpr=Math.min(devicePixelRatio||1,2);
  const fit=()=>{W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+"px";cv.style.height=H+"px";cx.setTransform(dpr,0,0,dpr,0,0)};fit();addEventListener("resize",fit);
  const N=22,pts=Array.from({length:N},()=>({x:-100,y:-100}));let mx=-100,my=-100,on=false;
  addEventListener("pointermove",e=>{mx=e.clientX;my=e.clientY;on=true});
  document.addEventListener("pointerleave",()=>on=false);
  (function loop(){
    cx.clearRect(0,0,W,H);let px=mx,py=my;
    pts.forEach((p,i)=>{p.x+=(px-p.x)*(.42-i*.012);p.y+=(py-p.y)*(.42-i*.012);px=p.x;py=p.y;
      const t=1-i/N;cx.globalAlpha=on?t*.85:0;cx.fillStyle=i%5===0?"#0c0c0c":"#e10a1f";cx.beginPath();cx.arc(p.x,p.y,2+t*9,0,6.283);cx.fill()});
    requestAnimationFrame(loop)})();
}

// scale the live preview of the project site to fit its frame
const vp=document.querySelector(".vp"),fr=vp&&vp.querySelector("iframe");
if(fr){const fit=()=>{fr.style.transform=`scale(${vp.clientWidth/1280})`};fit();new ResizeObserver(fit).observe(vp)}
