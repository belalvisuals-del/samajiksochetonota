/* night story, hero fireflies, sounds and scroll motion */
(function(){
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const R=i=>{const x=Math.sin(i*91.7)*43758.5453;return x-Math.floor(x)};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const fit=cv=>{const d=Math.min(2,devicePixelRatio||1),w=cv.clientWidth*d|0,h=cv.clientHeight*d|0;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}return[w,h,d]};
const watch=(el,fn)=>new IntersectionObserver(([e])=>fn(e.isIntersecting)).observe(el);
const glow=(g,x,y,r,c)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};

/* ---------- story ---------- */
const ST=[
 ["সন্ধ্যা ৭টা","পাখিরা বাসায় ফিরছে, চাঁদ উঠছে, জানালায় উষ্ণ আলো। শহরটা এখনো শান্ত।",[35,95,90,5]],
 ["রাত ১১:৫৯","ছাদে মানুষ জড়ো হয়েছে কাউন্টডাউনের অপেক্ষায়। অথচ বাসায় পাখি ঘুমিয়ে, শিশু ঘুমিয়ে, বৃদ্ধ বিশ্রামে, ছাত্র পড়ার টেবিলে।",[45,92,85,10]],
 ["রাত ১২টা: বাজি","আতশবাজি ফুটল! পাখিরা আতঙ্কে বাসা ছেড়ে পালাচ্ছে। শিশু কেঁদে উঠেছে, হৃদরোগী বুকে হাত দিয়েছেন, ফানুস ভেসে যাচ্ছে গাছের দিকে।",[98,12,15,78]],
 ["পরের সকাল","ধোঁয়ার আস্তরণ, রাস্তায় আতশবাজির আবর্জনা, আর গাছে খালি বাসা। উৎসব শেষ, কিন্তু কষ্টের রেশ রয়ে গেছে।",[40,35,45,20]],
 ["শান্ত রাত","একই রাত, অন্য সিদ্ধান্ত। পাখি বাসায় ঘুমিয়ে, শিশু নিশ্চিন্তে, পরিবার একসঙ্গে। ভোর আসছে প্রশান্তি নিয়ে।",[25,98,97,2]]];
const SKY=[["#1b2458","#6b4a80","#f09a63"],["#040a1f","#0e1c42","#27406c"],["#0d0a24","#2a1440","#6a2c46"],["#7c92ab","#c2c6c8","#f3d3a2"],["#04122b","#0c3350","#2b7a72"]].map(s=>s.map(hex));
const sc=$("scene"),g=sc.getContext("2d");
let stage=0,on=false,last=0,t=0,auto=null,flee=0,nextShot=0;
const w=[1,0,0,0,0],shots=[],sparks=[];
function setStage(i){
  stage=i;$("status").textContent=ST[i][1];$("status").animate?.([{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none"}],500);
  [...$("steps").children].forEach((b,j)=>b.setAttribute("aria-pressed",j===i));
  ["শব্দের মাত্রা","পাখির নিরাপত্তা","মানুষের শান্তি","আগুনের ঝুঁকি"].forEach((l,j)=>{const v=ST[i][2][j],bad=j===0||j===3?v>50:v<50,bar=$("meters").children[j];
    bar.querySelector("span").textContent=l;bar.querySelector("b").textContent=bn(v);const f=bar.querySelector("i");f.style.setProperty("--w",v+"%");f.style.setProperty("--c",bad?"var(--fire)":"var(--leaf)")});
  if(still){w.fill(0);w[i]=1;flee=i===2||i===3?1:0;render(0)}
}
ST.forEach((s,i)=>{const b=el("button","btn",s[0]);b.onclick=()=>{stop();setStage(i)};$("steps").append(b)});
for(let j=0;j<4;j++){const d=el("div","bar");d.innerHTML="<span></span><b></b><i></i>";$("meters").append(d)}
const ORDER=[0,1,2,3,4],DUR=6000;
function stop(){auto=null;$("play").textContent="▶ পুরো রাত চালান";$("playBar").style.width="0"}
$("play").onclick=()=>{if(auto)return stop();auto={s:performance.now(),i:-1};$("play").textContent="■ থামান"};
function shoot(x,y){shots.push({x,y:1,ty:y,c:["#ffcf6b","#ff6f61","#8fe3ff","#dd9cff","#b4f58a"][Math.random()*5|0]})}
sc.onclick=e=>{const r=sc.getBoundingClientRect();if(stage!==2){stop();setStage(2)}shoot((e.clientX-r.left)/r.width,clamp((e.clientY-r.top)/r.height,.08,.5))};

function bird(x,y,s,flap,col){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;const f=Math.sin(flap)*13;
  g.beginPath();g.ellipse(0,0,11,5.5,0,0,7);g.fill();g.beginPath();g.arc(10,-3,5,0,7);g.fill();
  if(flap===0){g.beginPath();g.moveTo(-8,-2);g.lineTo(-23,5);g.lineTo(-7,4);g.fill();g.fillStyle="rgba(10,20,40,.35)";g.beginPath();g.ellipse(-2,0,8,3.5,.25,0,7);g.fill();g.fillStyle="#f2a649";g.beginPath();g.moveTo(14,-5);g.lineTo(21,-2);g.lineTo(14,0);g.fill();g.restore();return}
  g.beginPath();g.moveTo(-3,-2);g.quadraticCurveTo(-12,-14-f,-30,-f);g.quadraticCurveTo(-14,-5-f*.3,4,1);g.fill();
  g.beginPath();g.moveTo(3,-2);g.quadraticCurveTo(12,-14-f,30,-f);g.quadraticCurveTo(14,-5-f*.3,-4,1);g.fill();g.restore()}
function person(x,y,s,arms){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=g.strokeStyle="#050a18";g.lineWidth=4;g.lineCap="round";
  g.beginPath();g.arc(0,-30,7,0,7);g.fill();g.fillRect(-7,-22,14,22);const a=arms?18+Math.sin(t*9+x)*6:-12;
  g.beginPath();g.moveTo(-6,-18);g.lineTo(-17,-18-a);g.moveTo(6,-18);g.lineTo(17,-18-a);g.stroke();g.restore()}

function render(dt){
  const[W,H]=fit(sc);if(!W)return;t+=dt;
  const k=still?1:1-Math.exp(-dt*2.4);w.forEach((v,i)=>w[i]=lerp(v,i===stage?1:0,k));
  flee=lerp(flee,stage===2||stage===3?1:0,still?1:1-Math.exp(-dt*(stage===2?1.6:.9)));
  const[eve,mid,boom,morn,calm]=w,night=1-morn;
  const col=n=>`rgb(${[0,1,2].map(c=>w.reduce((s,v,i)=>s+v*SKY[i][n][c],0)|0)})`;
  /* world is 1000 wide, height follows the canvas, ground at bottom */
  const u=W/1000,h=H/u;g.setTransform(u,0,0,u,0,0);
  const sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,col(0));sky.addColorStop(.55,col(1));sky.addColorStop(1,col(2));g.fillStyle=sky;g.fillRect(0,0,1000,h);
  g.fillStyle="#fff";for(let i=0;i<130;i++){g.globalAlpha=night*(.25+.6*Math.abs(Math.sin(t*1.3+i)))*(1-eve*.6);g.beginPath();g.arc(R(i)*1000,R(i+400)*h*.6,.6+R(i+9)*1.4,0,7);g.fill()}
  g.globalAlpha=1;
  const mx=820-eve*120,my=h*(.17+eve*.12);glow(g,mx,my,150,`rgba(255,240,200,${.25*night+.3*morn})`);
  g.save();if(morn<.5){g.beginPath();g.rect(0,0,1000,h);g.arc(mx+16,my-11,30,0,7);g.clip("evenodd")}g.fillStyle=morn>.5?"#fff1bd":"#fbf3da";g.beginPath();g.arc(mx,my,34,0,7);g.fill();g.restore();
  /* clouds */
  g.fillStyle=`rgba(255,255,255,${.05+morn*.18})`;for(let i=0;i<5;i++){const x=(R(i)*1200+t*(6+i*2))%1300-150,y=h*(.1+R(i+3)*.3);g.beginPath();for(let j=0;j<4;j++)g.ellipse(x+j*34,y+Math.sin(j*2)*8,48,17,0,0,7);g.fill()}
  /* far skyline with a mosque */
  g.fillStyle=`rgba(8,18,44,${.5-morn*.2})`;for(let i=0;i<16;i++){const bh=60+R(i+20)*110;g.fillRect(i*66,h-90-bh,58,bh+90)}
  g.beginPath();g.arc(600,h-200,52,Math.PI,0);g.fill();g.fillRect(548,h-200,104,130);[530,664].forEach(x=>{g.fillRect(x,h-285,9,210);g.beginPath();g.arc(x+4.5,h-285,9,0,7);g.fill()});
  /* buildings and windows */
  const roofs=[];
  [[300,190],[405,150],[700,215],[805,165],[900,240]].forEach(([x,bh],i)=>{const sh=boom*Math.sin(t*40+i)*1.2,bx=x+sh,by=h-bh-30;roofs.push([bx,by]);
    g.fillStyle=morn>.5?"#5a6478":"#0a1430";g.fillRect(bx,by,92,bh+30);g.fillStyle="rgba(255,255,255,.07)";g.fillRect(bx-4,by-6,100,6);
    for(let r=0;r<(bh-20)/34;r++)for(let c=0;c<3;c++){const s=R(i*50+r*5+c);const lit=clamp((s<.55?1:0)*(eve+mid*.8+calm*.45)+(s<.85?1:0)*boom);
      g.fillStyle="#16233f";g.fillRect(bx+12+c*26,by+14+r*34,16,20);
      if(lit>.05){g.globalAlpha=lit*(boom>.5&&s>.3?.6+.4*Math.sin(t*14+s*50):1);g.fillStyle="#ffc66e";g.fillRect(bx+12+c*26,by+14+r*34,16,20);g.fillStyle="#5a3315";g.fillRect(bx+19+c*26,by+14+r*34,2,20);g.globalAlpha=1}}});
  /* crowd on the roofs */
  const crowd=clamp(mid+boom);if(crowd>.02){g.globalAlpha=crowd;roofs.forEach(([x,y],i)=>{for(let p=0;p<3;p++)person(x+18+p*28,y-6,.65+R(i+p)*.15,boom>.4)});g.globalAlpha=1}
  /* ground */
  g.fillStyle=morn>.5?"#3f4a40":"#061018";g.fillRect(0,h-34,1000,34);
  /* tree and nest */
  const leaf=morn>.5?"#476352":"#0f3a2e",nx=150,ny=h-205,sway=Math.sin(t*(1+boom*9))*(2+boom*4);
  g.strokeStyle="#2a1c18";g.lineCap="round";g.lineWidth=22;g.beginPath();g.moveTo(95,h-30);g.quadraticCurveTo(80,h-140,100,h-230);g.stroke();g.lineWidth=9;g.beginPath();g.moveTo(92,h-150);g.quadraticCurveTo(130,h-180,195,h-188);g.stroke();
  g.fillStyle=leaf;[[60,-245,52],[115,-285,62],[175,-260,46],[40,-190,40],[210,-235,30]].forEach(([x,y,r],i)=>{g.beginPath();g.arc(x+sway*(1+i*.2),h+y,r,0,7);g.fill()});
  g.strokeStyle="#b98d55";g.lineWidth=3.5;for(let i=0;i<5;i++){g.beginPath();g.ellipse(nx+10,ny+14+i*3,32-i*3,9,0,.1,3.04);g.stroke()}
  if(flee>.3){g.fillStyle="#e8f0e8";[0,13,26].forEach(x=>{g.beginPath();g.ellipse(nx-3+x,ny+12,6,8,0,0,7);g.fill()})}
  /* birds: nest <-> sky */
  for(let i=0;i<9;i++){const home=[nx-12+(i%3)*24,ny+4-(i/3|0)*16],out=[120+R(i+2)*820+Math.sin(t*2.4+i*2)*40,h*(.1+R(i+7)*.42)+Math.cos(t*3+i)*20];
    let x,y,fly;
    if(eve>.5&&flee<.3){const p=still?1:(t*.11+i*.11)%1;x=lerp(1060,home[0],p);y=lerp(h*(.12+R(i)*.2),home[1],p*p);fly=p<.94}
    else{const p=clamp(flee*1.5-i*.05),e=p*p*(3-2*p);x=lerp(home[0],out[0],e);y=lerp(home[1],out[1],e)-Math.sin(e*3.14)*60;fly=e>.03}
    if(i>2&&!fly)continue;
    bird(x,y,fly?.8:.9,fly?t*(13+flee*6)+i:0,morn>.5?"#1d2b3c":i%2?"#9fd0ea":"#f4e7c8");
    if(!fly&&(mid+calm)>.5&&i===1){g.fillStyle="#fbf3da";g.font="700 18px sans-serif";g.fillText("z",x+24,y-16-(t*10%20));g.fillText("z",x+36,y-30-(t*10%20))}}
  /* sky lanterns */
  if(boom>.02){g.globalAlpha=boom;[0,1,2].forEach(i=>{const p=(t*.035+i*.33)%1,x=760-p*(520+i*40)+Math.sin(t+i)*14,y=h*(.62-.3*Math.sin(p*2.6))+i*24;glow(g,x,y,70,"rgba(255,140,40,.5)");g.fillStyle="#ffad4a";g.beginPath();g.moveTo(x-13,y+17);g.bezierCurveTo(x-28,y-28,x+28,y-28,x+13,y+17);g.fill();g.fillStyle="#fff2b0";g.beginPath();g.ellipse(x,y+17,6,3+Math.random()*2,0,0,7);g.fill()});g.globalAlpha=1}
  /* fireworks */
  if(stage===2&&t>nextShot&&!still){shoot(.15+Math.random()*.75,.1+Math.random()*.3);nextShot=t+.45}
  for(let i=shots.length-1;i>=0;i--){const s=shots[i];s.y-=dt*1.5;const x=s.x*1000;g.strokeStyle="#ffe6b0";g.lineWidth=2;g.beginPath();g.moveTo(x,s.y*h);g.lineTo(x,s.y*h+26);g.stroke();
    if(s.y<=s.ty){for(let j=0;j<64;j++){const a=j/64*6.283,v=(j%2?150:95)*(.8+Math.random()*.4);sparks.push({x,y:s.ty*h,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:s.c})}glow(g,x,s.ty*h,260,"rgba(255,230,190,.45)");shots.splice(i,1)}}
  g.globalCompositeOperation="lighter";g.lineWidth=3.6;
  for(let i=sparks.length-1;i>=0;i--){const p=sparks[i];p.l-=dt*.75;if(p.l<=0){sparks.splice(i,1);continue}p.vx*=1-dt*1.3;p.vy=p.vy*(1-dt*1.3)+70*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
    g.globalAlpha=p.l;g.strokeStyle=p.c;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*.09,p.y-p.vy*.09);g.stroke()}
  g.globalAlpha=1;g.globalCompositeOperation="source-over";
  /* street lamps */
  [262,668].forEach(x=>{g.fillStyle="#1c2740";g.fillRect(x,h-120,5,90);glow(g,x+2,h-122,48,`rgba(255,200,110,${.6*night})`);g.fillStyle="#ffdd9a";g.beginPath();g.arc(x+2,h-122,6,0,7);g.fill()});
  /* morning smoke and litter */
  if(morn>.02){for(let i=0;i<16;i++)glow(g,(R(i)*1100+t*14)%1100-50,h*(.45+R(i+5)*.5),120,`rgba(220,214,205,${.3*morn})`);
    g.globalAlpha=morn;for(let i=0;i<90;i++){g.fillStyle=["#c0532f","#e9b44c","#7b4f9e","#ddd"][i%4];g.fillRect(R(i+50)*1000,h-32+R(i+80)*26,9,4)}g.globalAlpha=1}
  /* calm fireflies */
  const fl=clamp(calm+mid*.4+eve*.3);for(let i=0;i<34;i++){const x=R(i+60)*1000+Math.sin(t*.7+i)*28,y=h-40-R(i+90)*190+Math.cos(t*.9+i*2)*18;g.globalAlpha=fl*Math.abs(Math.sin(t*1.4+i));glow(g,x,y,9,"rgba(215,255,140,1)")}
  g.globalAlpha=1;
}
watch(sc,v=>on=v);setStage(0);render(0);
new ResizeObserver(()=>render(0)).observe(sc);

/* ---------- hero fireflies follow the pointer ---------- */
const fc=$("flies"),f=fc.getContext("2d");let heroOn=true,px=null,py=null;
watch($("top"),v=>heroOn=v);
$("top").addEventListener("pointermove",e=>{const r=fc.getBoundingClientRect();px=(e.clientX-r.left)/r.width;py=(e.clientY-r.top)/r.height});
$("top").addEventListener("pointerleave",()=>px=null);
const flies=Array.from({length:55},(_,i)=>({x:R(i),y:R(i+3),vx:0,vy:0}));
function drawFlies(s){const[W,H,d]=fit(fc);f.clearRect(0,0,W,H);
  flies.forEach((p,i)=>{p.vx+=Math.sin(s*.8+i*3)*.00004;p.vy+=Math.cos(s*.7+i*5)*.00004;
    if(px!==null){const dx=px-p.x,dy=py-p.y,q=Math.hypot(dx,dy);if(q<.3&&q>.03){p.vx+=dx*.0004;p.vy+=dy*.0004}}
    p.vx*=.97;p.vy*=.97;p.x=(p.x+p.vx+1)%1;p.y=(p.y+p.vy+1)%1;
    f.globalAlpha=.25+.75*Math.abs(Math.sin(s*1.5+i));glow(f,p.x*W,p.y*H,(6+R(i+8)*7)*d,"rgba(255,215,130,.95)")});f.globalAlpha=1}

/* ---------- sounds (synthesised, quiet) and waveform ---------- */
const wv=$("wave"),v=wv.getContext("2d");let ac,an,amp=0,kind="";
document.querySelectorAll("[data-snd]").forEach(b=>b.onclick=()=>{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return toast("এই ব্রাউজারে শব্দ চালানো যাচ্ছে না।");
  ac=ac||new AC();ac.resume();if(!an){an=ac.createAnalyser();an.fftSize=1024;an.connect(ac.destination)}
  kind=b.dataset.snd;const dur=1.6,n=ac.sampleRate*dur|0,buf=ac.createBuffer(1,n,ac.sampleRate),d=buf.getChannelData(0);let prev=0;
  for(let i=0;i<n;i++){const s=i/ac.sampleRate,noise=Math.random()*2-1;
    if(kind==="boom"){prev=prev*.9+noise*.1;d[i]=(prev*2.2+(s<.5?0:noise*(Math.random()<.02?1:0)))*Math.exp(-s*2.6)*.8}
    else if(kind==="road"){prev=prev*.96+noise*.04;d[i]=(prev*1.4+Math.sin(s*520)*.04)*Math.sin(Math.PI*s/dur)*.6}
    else d[i]=(Math.sin(s*1100)+.5*Math.sin(s*2300))*.05*Math.max(0,Math.sin(s*17))}
  const src=ac.createBufferSource();src.buffer=buf;src.connect(an);src.start();amp=1;
  if(kind==="boom"&&!still)$("db").animate?.([0,-9,8,-6,4,-2,0].map(x=>({transform:`translateX(${x}px)`})),500)});
function drawWave(s){const[W,H]=fit(wv);v.clearRect(0,0,W,H);v.lineWidth=2.5;v.strokeStyle=kind==="boom"?"#ee6a4d":kind==="road"?"#f2a649":"#6cc596";v.beginPath();
  if(an&&amp>.05){const a=new Uint8Array(an.fftSize);an.getByteTimeDomainData(a);a.forEach((q,i)=>v.lineTo(i/a.length*W,H/2+(q-128)/128*H));amp*=.985}
  else for(let x=0;x<=W;x+=6)v.lineTo(x,H/2+Math.sin(x*.02+s*2)*H*.06);v.stroke()}
let waveOn=false;watch(wv,q=>waveOn=q);

/* ---------- loop ---------- */
(function loop(ts){
  const dt=Math.min(.05,(ts-last)/1000||0);last=ts;
  if(auto){const i=Math.floor((ts-auto.s)/DUR);if(i>=ORDER.length){stop()}else{if(i!==auto.i){auto.i=i;setStage(ORDER[i])}$("playBar").style.width=clamp((ts-auto.s)/(DUR*ORDER.length))*100+"%"}}
  if(!still){if(on)render(dt);if(heroOn)drawFlies(ts/1000);if(waveOn)drawWave(ts/1000)}
  requestAnimationFrame(loop)})(performance.now());
if(still)drawWave(0);

/* ---------- headline, marquee, scroll motion, tilt ---------- */
const h1=document.querySelector(".hero h1"),em=h1.querySelector("em");let n=0;
const words=s=>s.trim().split(/\s+/).map(x=>{const e=el("span","w",x);e.style.animationDelay=em?`${n++*.14}s,1.4s`:"0s";return e});
const a=words(h1.firstChild.textContent),b=words(em.textContent);em.replaceChildren(...b);h1.replaceChildren(...a,em);
const mq="শব্দ নয়, শান্তি চাই ✦ ফানুস নয়, নিরাপত্তা ✦ পাখির বাসা, আমাদের দায়িত্ব ✦ প্রতিবেশীর ঘুম, আমার আমানত ✦ অপচয় নয়, উপকার হোক ✦ ";
$("mq").textContent=mq.repeat(4);
if(!still){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
    const i=[...e.target.parentNode.children].indexOf(e.target);
    e.target.animate?.([{opacity:0,translate:"0 44px"},{opacity:1,translate:"0 0"}],{duration:800,delay:(i%4)*90,easing:"cubic-bezier(.2,.9,.3,1)",fill:"backwards"})}),{threshold:.1});
  document.querySelectorAll("h2,.lead,.harm,.path a,.ayah,.mihrab,.tile,.todo,.house,.bar,blockquote,.stage,video.real,.maker canvas,.anim-panel").forEach(e=>{if(e.getBoundingClientRect().top>innerHeight)io.observe(e)});
  document.querySelectorAll(".flip").forEach(c=>{c.onpointermove=e=>{if(e.pointerType!=="mouse")return;const r=c.getBoundingClientRect();c.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*10+"deg");c.style.setProperty("--rx",-((e.clientY-r.top)/r.height-.5)*10+"deg")};
    c.onpointerleave=()=>{c.style.removeProperty("--rx");c.style.removeProperty("--ry")}});
}
})();
