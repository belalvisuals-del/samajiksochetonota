const $=id=>document.getElementById(id);
const bn=n=>String(n).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]);
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
let toastT;const toast=m=>{const t=$("toast");t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,3500)};

/* save and copy: works on a normal host and inside Claude */
const dlCap=window.claude?.use?claude.use("downloads"):null;
async function saveFile(blob,filename){
  try{
    if(dlCap){const d=await dlCap;if(!d)return toast("এই ভিউতে ডাউনলোড বন্ধ আছে।");await d.save({filename,data:blob})}
    else{const a=el("a");a.href=URL.createObjectURL(blob);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)}
    toast("ফাইল তৈরি হয়েছে।")
  }catch(e){toast(e&&e.code==="declined"?"ডাউনলোড বাতিল হয়েছে।":"ডাউনলোড করা যায়নি, আবার চেষ্টা করুন।")}
}
async function copy(text){try{await navigator.clipboard.writeText(text);toast("ক্যাপশন কপি হয়েছে। ফেসবুকে পেস্ট করুন।")}catch(e){toast("এখানে কপি করা যায়নি।")}}
const TAGS="#শান্তরাত #থার্টিফার্স্টনাইট #শব্দদূষণবন্ধকরুন #পাখিবাঁচান #সামাজিকসচেতনতা";

/* nav */
const links=[...document.querySelectorAll(".links a")];
addEventListener("scroll",()=>{
  const h=document.documentElement;$("prog").style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%";
  let cur;links.forEach(a=>{const s=document.querySelector(a.getAttribute("href"));if(s.getBoundingClientRect().top<200)cur=a});
  links.forEach(a=>a.classList.toggle("on",a===cur));
},{passive:true});

/* countdown to the midnight that ends 31 December */
const now0=new Date(),target=new Date(now0.getFullYear()+(now0.getMonth()===0&&now0.getDate()===1?0:1),0,1);
function tick(){
  let s=Math.max(0,Math.floor((target-Date.now())/1000));
  if(!s)$("countNote").textContent="নতুন বছর শুভ হোক। শান্ত থাকুন, অন্যকে শান্তিতে থাকতে দিন।";
  $("count").replaceChildren(...[["দিন",s/86400|0],["ঘণ্টা",(s/3600|0)%24],["মিনিট",(s/60|0)%60],["সেকেন্ড",s%60]].map(([l,v])=>{const d=el("div");d.append(el("b",0,bn(v)),el("span",0,l));return d}));
}
tick();setInterval(tick,1000);
$("sound").onclick=()=>{const v=$("heroV");v.muted=!v.muted;v.play().catch(()=>{});$("sound").textContent=v.muted?"🔈 শব্দ চালু করুন":"🔊 শব্দ বন্ধ করুন"};
new IntersectionObserver(([e])=>{const v=$("heroV");e.isIntersecting&&!still?v.play().catch(()=>{}):v.pause()}).observe($("top"));

/* harm rows */
[["০১","পাখি মরে","শব্দে বাসা ছেড়ে পালায়, ছানা একা পড়ে মরে।","অন্ধকারে দিশেহারা হয়ে অনেক পাখি আর বাসায় ফেরে না। ডিম-ছানা ঠান্ডায়, ক্ষুধায় মারা যায়। কুকুর-বিড়ালও আতঙ্কে ছোটে।","nest",["পাখি","ছানা","কুকুর-বিড়াল"]],
["০২","মানুষ কষ্ট পায়","শিশু, বৃদ্ধ আর রোগীর সারারাতের ঘুম ভাঙে।","শিশু চমকে কাঁদে, হৃদরোগীর বুক ধড়ফড় করে, পরীক্ষার্থীর মনোযোগ ভাঙে। যাদের বিশ্রাম সবচেয়ে দরকার, কষ্টটা তাদেরই বেশি।","elder",["শিশু","বৃদ্ধ","রোগী","পরীক্ষার্থী"]],
["০৩","আগুন লাগে","ফানুস কোথায় পড়বে কেউ জানে না। ছাদে, গাছে, দোকানে আগুন।","জ্বলন্ত ফানুস আর বাজির স্ফুলিঙ্গ থেকে প্রতি বছর আগুন ও পোড়ার দুর্ঘটনা ঘটে। সঙ্গে ধোঁয়া, ময়লা আর হাজার টাকার অপচয় তো আছেই।","lantern",["ঘরবাড়ি","দোকান","গাছ","আপনার টাকা"]]].forEach(([n,t,s,m,a,who])=>{
  const d=el("article","harm"),f=el("figure"),img=el("img"),txt=el("div"),w=el("div","who");
  img.src=`assets/art-${a}.jpg`;img.alt=t;img.loading="lazy";f.append(img);who.forEach(x=>w.append(el("span",0,x)));
  txt.append(el("div","num",n),el("h3",0,t),el("p","big",s),el("p","more",m),w);d.append(f,txt);$("flips").append(d)});

/* floating call to action, hidden where it would be in the way */
const seen=new Set;const fabIO=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target));$("fab").hidden=seen.size>0});
[$("top"),$("card"),$("cards"),document.querySelector("footer")].forEach(e=>fabIO.observe(e));

/* video chapters */
[[0,"০:০০","আতশবাজিতে পাখিদের আতঙ্ক"],[15,"০:১৫","ভয়ে পাখি ঘরে ঢুকে পড়েছে"],[40,"০:৪০","ঝাঁকে ঝাঁকে দিশেহারা পাখি"],[93,"১:৩৩","ফানুস থেকে দোকানে আগুন"]].forEach(([s,l,t])=>{
  const b=el("button","btn",l+" · "+t);b.onclick=()=>{const v=$("realV");v.currentTime=s;v.play().catch(()=>{})};$("chap").append(b)});

/* islam, alternatives */
[["প্রতিবেশীর হক","রাতের নীরবতা ভেঙে শিশু, বৃদ্ধ ও রোগীকে কষ্ট দেওয়া প্রতিবেশীর হকের পরিপন্থী।"],["অপচয় থেকে বিরত থাকা","কয়েক মিনিটের শব্দের জন্য অর্থ পুড়িয়ে ফেলা অপচয়; সেই অর্থ কারও উপকারে লাগতে পারত।"],["প্রাণীর প্রতি দয়া","পাখি-প্রাণীও আল্লাহর সৃষ্টি। আতঙ্কে বাসা ছাড়া, ছানা হারানো, এ কষ্টের দায় আমাদেরই।"],["মাদক ও অশ্লীলতা থেকে দূরে","উৎসবের নামে মাদক আর অশালীন আচরণ নিজের ও সমাজের ক্ষতি ডেকে আনে।"],["সময়ের মূল্য","বছরের শেষ রাত আত্মসমালোচনা, কৃতজ্ঞতা আর নতুন সংকল্পের জন্য সবচেয়ে সুন্দর সময়।"],["শান্ত বিকল্প","পরিবারের সঙ্গে খাওয়া, দোয়া, পুরনো বছরের হিসাব আর নতুন বছরের পরিকল্পনা, এতেই প্রশান্তি।"]].forEach(([h,p],i)=>{const d=el("div","tile"),k=el("span","ico");k.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${[`<path d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-5h4v5"/>`, `<circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M9 9.5h4.5a2 2 0 0 1 0 4H9"/><path d="M5 19 19 5"/>`, `<path d="M12 20s-8-4.6-8-10.4C4 6.8 6 5 8.3 5c1.6 0 3 .9 3.7 2.2C12.700 5.900 14.100 5 15.700 5 18 5 20 6.8 20 9.6 20 15.4 12 20 12 20z"/>`, `<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.700 7-5.500 7-10V6z"/><path d="m9 12 2 2 4-4"/>`, `<path d="M6 3h12M6 21h12M7 3c0 5 10 6.500 10 9s-10 4-10 9M17 3c0 5-10 6.500-10 9s10 4 10 9"/>`, `<path d="M19 14.500A8 8 0 0 1 9.500 5 8 8 0 1 0 19 14.500z"/><path d="M17 4v4M15 6h4"/>`][i]}</svg>`;d.append(k,el("h3",0,h),el("p",0,p));$("islamG").append(d)});
const todos=[["পরিবারের সঙ্গে সময়","একসঙ্গে খাওয়া, গল্প, পুরনো বছরের স্মৃতি। এটাই সবচেয়ে সুন্দর উদ্‌যাপন।"],["দোয়া ও আত্মসমালোচনা","বছরের ভুলগুলো ভাবুন, ক্ষমা চান, নতুন বছরের জন্য সুন্দর সংকল্প করুন।"],["বাজির টাকা উপকারে দিন","যে টাকায় বাজি কিনতেন, তা দিয়ে কারও ওষুধ, বই বা খাবারের ব্যবস্থা করুন।"],["প্রতিবেশীকে শুভেচ্ছা","শব্দে ঘুম ভাঙানোর বদলে হাসিমুখে শুভেচ্ছা। সম্পর্কটাই মজবুত হবে।"],["ঘুম আর ফজর ঠিক রাখুন","তাড়াতাড়ি ঘুমিয়ে নতুন বছরের প্রথম সকালটা শুরু করুন প্রশান্ত মনে।"],["সকালে পাখির জন্য পানি","বারান্দা বা ছাদে এক বাটি পানি। ছোট্ট কাজ, প্রাণের জন্য বড়।"]];
const countTodo=()=>{const c=document.querySelectorAll(".todo[aria-pressed=true]").length;$("todoN").textContent=bn(c)+"/"+bn(todos.length)+" বেছে নিয়েছেন";$("todoTrack").firstElementChild.style.width=c/todos.length*100+"%"};
todos.forEach(([h,p])=>{const b=el("button","todo");b.setAttribute("aria-pressed","false");b.append(el("b",0,h),el("p",0,p));b.onclick=()=>{b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true");countTodo()};$("todos").append(b)});countTodo();

/* the lane */
const names=["আপনার বাসা","পাশের বাসা","শিশুর বাসা","বৃদ্ধের বাসা","রোগীর বাসা","ছাত্রের বাসা","গাছের পাশের বাসা","শেষ বাসা"];
const msgs=["এখন সব বাসাতেই শব্দ। আপনার বাসাটা আগে শান্ত করুন।","একটা বাসা শান্ত হলো। পাশের বাসার মানুষটা ভাবছে, আমরাও কি থামব?","দুইটা বাসা শান্ত। বাকিরাও সাহস পাচ্ছে।","তিনটা বাসা শান্ত। গলির শিশুটা একটু ঘুমাতে পারছে।","অর্ধেক গলি শান্ত!","বেশিরভাগ বাসা শান্ত। অল্প শব্দ এখন নিজে থেকেই থেমে যাচ্ছে।","আর মাত্র দুইটা বাসা। শান্তিটাই এখন গলির নিয়ম হয়ে গেছে।","একটা বাসা বাকি। সেও দেখছে, সবাই থেমে গেছে।","পুরো গলি শান্ত! শুরুটা হয়েছিল একটা বাসা থেকে, আপনার বাসা থেকে।"];
const levels=["খুব বেশি","বেশি","বেশি","মাঝারি","মাঝারি","কম","কম","প্রায় নেই","নীরব"];
function lane(){const c=document.querySelectorAll(".house[aria-pressed=true]").length;$("laneVal").textContent="গলির শব্দ: "+levels[c]+" · "+bn(c)+"/৮ বাসা শান্ত";$("laneMsg").textContent=msgs[c];$("lane").style.backgroundColor=`color-mix(in srgb,#10403c ${c*12.5}%,#0d1f3a)`}
names.forEach(n=>{const b=el("button","house");b.setAttribute("aria-pressed","false");b.setAttribute("aria-label",n+" শান্ত করুন");
  b.innerHTML=`<svg viewBox="0 0 80 96" aria-hidden="true"><path class="wave" d="M20 16q20-18 40 0M29 24q11-10 22 0" fill="none" stroke-width="3"/><path d="M6 52 40 26l34 26v42H6z" fill="#1b3559"/><rect class="win" x="18" y="58" width="18" height="18" rx="2"/><rect class="win" x="46" y="58" width="16" height="36" rx="2"/><text class="zz" x="56" y="22">z z</text></svg>${n}`;
  b.onclick=()=>{b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true");lane()};$("houses").append(b)});
$("laneReset").onclick=()=>{document.querySelectorAll(".house").forEach(b=>b.setAttribute("aria-pressed","false"));lane()};lane();

/* ---------- card painting, shared by pledge, gallery, poster and video ---------- */
const imgs={};
const art=n=>imgs[n]||(imgs[n]=new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=`assets/art-${n}.jpg`}));
const FONTS={"লাল সবুজ":["LalSabuj","LalSabuj"],"নোটো সেরিফ":["NSerif","NSerif"],"কম্বিনেশন":["LalSabuj","NSans"]};
const SIZES={"লম্বা ১০৮০×১৩৫০":1350,"৩:৪ · ১০৮০×১৪৪০":1440,"বর্গাকার ১০৮০×১০৮০":1080};
const THEMES=[["রাত নীল","#081c36","#17436f","#f0a04b"],["সবুজ","#07271c","#14532d","#e9b44c"],["মেরুন","#380d16","#7a2432","#f2b04e"],["বেগুনি","#1d1030","#4a2a5e","#ffb37a"]];
const fontsReady=Promise.all(["LalSabuj","NSerif","NSans","BnNum"].flatMap(f=>[400,700].map(w=>document.fonts.load(`${w} 40px ${f}`,"শান্ত রাত ০১২")))).catch(()=>{});

function lines(x,text,max){const out=[];text.split("\n").forEach(par=>{let l="";par.split(/\s+/).forEach(w=>{const n=l?l+" "+w:w;if(l&&x.measureText(n).width>max){out.push(l);l=w}else l=n});out.push(l)});return out}
/* o: {art,head,sub,items,foot,tag,theme,font,layout,align,scale,h}; t = seconds for animation */
function paint(cv,o,img,t){
  const W=1080,H=o.h;if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
  const x=cv.getContext("2d"),[,bg,bg2,acc]=o.theme,[fh,fb]=FONTS[o.font],moving=t!=null;
  const gr=x.createLinearGradient(0,0,0,H);gr.addColorStop(0,bg2);gr.addColorStop(1,bg);x.fillStyle=gr;x.fillRect(0,0,W,H);
  const left=o.align==="বামে",tx=left?80:W/2,max=W-160;
  /* measure the text block first so it always fits */
  let k=(o.scale||1)*(H<1200?.82:1),blocks,total;
  const build=()=>{const b=[];const add=(text,font,size,color,gap,lh)=>{x.font=`${font[0]} ${size}px BnNum,${font[1]},NSerif`;lines(x,text,max).forEach((l,i)=>b.push({l,f:x.font,c:color,h:size*lh,gap:i?0:gap}))};
    if(o.tag)add(o.tag,[700,fb],30*Math.max(k,.85),acc,0,1.5);
    add(o.head,[700,fh],(o.items?64:92)*k,"#fbf6e7",18,1.3);
    if(o.sub)add(o.sub,[400,fb],38*k,"#dfe6f2",22,1.55);
    (o.items||[]).forEach((s,i)=>add("✓  "+s,[700,fb],38*k,i%2?"#fbf6e7":"#ffe3bd",i?6:26,1.5));
    return b};
  for(let n=0;n<14;n++){blocks=build();total=blocks.reduce((s,b)=>s+b.h+b.gap,0);if(total<=H*(o.layout==="পুরো ছবি"?.72:.55))break;k*=.93}
  const foot=96,room=H-foot-total-36;
  let y=room;
  if(img&&o.layout!=="শান্ত রাত"){
    const full=o.layout==="পুরো ছবি",ih=full?H:Math.max(360,room+90),zoom=moving?1+.04*Math.min(t/6,1):1;
    const s=Math.max(W/img.width,ih/img.height)*zoom,dw=img.width*s,dh=img.height*s;
    x.save();x.beginPath();x.rect(0,0,W,ih);x.clip();x.drawImage(img,(W-dw)/2,(ih-dh)*.12,dw,dh);x.restore();
    const from=full?Math.max(0,room-260):ih-240,f=x.createLinearGradient(0,from,0,full?H:ih);
    f.addColorStop(0,bg+"00");f.addColorStop(full?.42:1,full?bg+"e8":bg2);if(full)f.addColorStop(1,bg);x.fillStyle=f;x.fillRect(0,from,W,full?H-from:ih-from+1);
  }else{
    x.fillStyle="#fbf6e7";x.beginPath();x.arc(850,170,78,0,7);x.fill();x.fillStyle=bg2;x.beginPath();x.arc(815,148,70,0,7);x.fill();
    x.fillStyle="#fff";for(let i=0;i<110;i++){x.globalAlpha=.25+.55*Math.abs(Math.sin((t||0)*2+i));x.fillRect(rnd(i)*W,rnd(i+300)*H*.7,3,3)}x.globalAlpha=1;
    y=Math.max(60,(H-foot-total)/2+40);
  }
  if(moving){x.strokeStyle="#fbf6e7";x.lineWidth=5;for(let i=0;i<5;i++){const bx=((t*130+i*95)%1300)-100,by=150+i*38+Math.sin(t*2+i)*24,f=Math.sin(t*10+i)*12;x.beginPath();x.moveTo(bx-24,by-f);x.quadraticCurveTo(bx-12,by-18,bx,by);x.quadraticCurveTo(bx+12,by-18,bx+24,by-f);x.stroke()}}
  x.textAlign=left?"left":"center";x.textBaseline="top";
  blocks.forEach((b,i)=>{y+=b.gap;const p=moving?Math.max(0,Math.min(1,(t-.4-i*.28)/.6)):1;x.globalAlpha=p;x.font=b.f;x.fillStyle=b.c;x.shadowColor="#000a";x.shadowBlur=12;x.fillText(b.l,tx,y+(1-p)*30,max);y+=b.h});
  x.globalAlpha=1;x.shadowBlur=0;x.fillStyle=acc;x.fillRect(0,H-foot,W,foot);x.fillStyle="#14100a";x.textAlign="center";x.textBaseline="middle";x.font=`700 34px BnNum,${fb},NSerif`;x.fillText(o.foot,W/2,H-foot/2,W-80);
}
const toBlob=cv=>new Promise(r=>cv.toBlob(r,"image/png"));
const png=async(cv,name)=>{const b=await toBlob(cv);b?saveFile(b,name):toast("ছবি বানানো যায়নি। সাইটটি সার্ভার থেকে খুলুন।")};
function chips(id,names,active,onPick,style){const box=$(id);names.forEach((n,i)=>{const b=el("button",style?"dot":"btn",style?"":n);if(style){b.style.background=style(i);b.setAttribute("aria-label",n)}b.setAttribute("aria-pressed",i===active);
  b.onclick=()=>{[...box.children].forEach(c=>c.setAttribute("aria-pressed",c===b));onPick(i,n)};box.append(b)})}
const themeDot=i=>`linear-gradient(135deg,${THEMES[i][2]} 55%,${THEMES[i][3]} 55%)`;
const tn=THEMES.map(t=>t[0]),fn=Object.keys(FONTS),sn=Object.keys(SIZES),layouts=["ছবি উপরে","পুরো ছবি","শান্ত রাত"];

