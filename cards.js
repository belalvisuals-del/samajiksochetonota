(function(){
"use strict";
var BN="০১২৩৪৫৬৭৮৯";
function bn(n){return String(Math.round(n)).replace(/[0-9]/g,function(d){return BN[d];});}
var reduced=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(window.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect){
  CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h){ this.rect(x,y,w,h); return this; };
}

/* ---------- shared poster/card artwork ---------- */
var DISPLAY_FONT="'Noto Sans Bengali','Ekushey Lal Sabuj Normal','Noto Serif Bengali',serif";
var BODY_FONT="'Noto Sans Bengali','Ekushey Lal Sabuj Normal','Noto Serif Bengali',serif";
/* card font selector: numerals always stay Noto Sans (unicode-range digits only) */
var FONT_STACKS={
  lal:{d:"'Noto Sans Bengali','Ekushey Lal Sabuj Normal','Noto Serif Bengali',serif",
       b:"'Noto Sans Bengali','Ekushey Lal Sabuj Normal','Noto Serif Bengali',serif"},
  ador:{d:"'Noto Sans Bengali','Li Ador Noirrit','Ekushey Lal Sabuj Normal',serif",
        b:"'Noto Sans Bengali','Li Ador Noirrit','Ekushey Lal Sabuj Normal',serif"},
  serif:{d:"'Noto Sans Bengali','Noto Serif Bengali',serif",
         b:"'Noto Sans Bengali','Noto Serif Bengali',serif"},
  combo:{d:"'Noto Sans Bengali','Ekushey Lal Sabuj Normal','Noto Serif Bengali',serif",
         b:"'Noto Sans Bengali','Noto Serif Bengali',serif"}
};
var cardFontMode="lal";
function applyCardFont(mode){
  if(!FONT_STACKS[mode]) mode="lal";
  cardFontMode=mode;
  DISPLAY_FONT=FONT_STACKS[mode].d;
  BODY_FONT=FONT_STACKS[mode].b;
}
var ART_SRC={logo:"assets/brand-logo.png",bird:"assets/art-bird.jpg",nest:"assets/art-nest.jpg",sound:"assets/art-sound.jpg",lantern:"assets/art-lantern.jpg",mosque:"assets/art-mosque.jpg",fireworks:"assets/art-fireworks.jpg",baby:"assets/art-baby.jpg",elder:"assets/art-elder.jpg",student:"assets/art-student.jpg",rooftop:"assets/art-rooftop.jpg"};
var ART={},artRedraws=[];
var artReady=Promise.all(Object.keys(ART_SRC).map(function(k){
  return new Promise(function(res){
    var im=new Image();
    im.onload=function(){ ART[k]=im; artRedraws.forEach(function(f){try{f();}catch(e){}}); res(); };
    im.onerror=function(){ res(); };
    im.src=ART_SRC[k];
  });
}));
function onArtReady(fn){ artRedraws.push(fn); }
function ensureDisplayFont(){
  var jobs=[artReady];
  if(document.fonts&&document.fonts.load){
    jobs.push(document.fonts.load("400 80px 'Ekushey Lal Sabuj Normal'","পাখির জন্য শান্ত রাত"));
    jobs.push(document.fonts.load("700 80px 'Ekushey Lal Sabuj Normal'","পাখির জন্য শান্ত রাত"));
    jobs.push(document.fonts.load("400 80px 'Li Ador Noirrit'","পাখির জন্য শান্ত রাত"));
    jobs.push(document.fonts.load("700 80px 'Li Ador Noirrit'","পাখির জন্য শান্ত রাত"));
    jobs.push(document.fonts.load("400 40px 'Noto Serif Bengali'","শান্ত রাত"));
    jobs.push(document.fonts.load("500 40px 'Noto Serif Bengali'","শান্ত রাত"));
    jobs.push(document.fonts.load("600 40px 'Noto Serif Bengali'","শান্ত রাত"));
    jobs.push(document.fonts.load("700 40px 'Noto Serif Bengali'","থার্টি-ফার্স্ট নাইট"));
    jobs.push(document.fonts.load("400 40px 'Noto Sans Bengali'","০১২৩৪৫৬৭৮৯0123456789"));
    jobs.push(document.fonts.load("700 40px 'Noto Sans Bengali'","০১২৩৪৫৬৭৮৯0123456789:×%+"));
    jobs.push(document.fonts.load("900 40px 'Noto Sans Bengali'","০১২৩৪৫৬৭৮৯0123456789"));
  }
  return Promise.allSettled(jobs).then(function(){
    return document.fonts?document.fonts.ready:null;
  }).catch(function(){});
}
function rrPath(x,px,py,w,h,r){
  r=Math.min(r,w/2,h/2);
  x.beginPath();
  x.moveTo(px+r,py); x.lineTo(px+w-r,py); x.quadraticCurveTo(px+w,py,px+w,py+r);
  x.lineTo(px+w,py+h-r); x.quadraticCurveTo(px+w,py+h,px+w-r,py+h);
  x.lineTo(px+r,py+h); x.quadraticCurveTo(px,py+h,px,py+h-r);
  x.lineTo(px,py+r); x.quadraticCurveTo(px,py,px+r,py); x.closePath();
}
function seeded(seed){ var s=seed; return function(){ s=(s*16807)%2147483647; return s/2147483647; }; }
function paintNightBackdrop(x,W,H,bg,bg2,accent,ink,seed){
  var g=x.createLinearGradient(0,0,W*.35,H);
  g.addColorStop(0,bg2); g.addColorStop(.58,bg); g.addColorStop(1,bg);
  x.fillStyle=g; x.fillRect(0,0,W,H);
  var glow=x.createRadialGradient(W*.5,H*.31,30,W*.5,H*.31,W*.72);
  glow.addColorStop(0,"rgba(255,214,150,.20)"); glow.addColorStop(.48,"rgba(255,214,150,.055)"); glow.addColorStop(1,"rgba(255,214,150,0)");
  x.fillStyle=glow; x.fillRect(0,0,W,H);
  var rnd=seeded(seed||41),i;
  x.fillStyle=ink;
  for(i=0;i<115;i++){
    x.globalAlpha=.16+rnd()*.72;
    x.beginPath(); x.arc(rnd()*W,rnd()*H*.68,.8+rnd()*2.3,0,6.29); x.fill();
  }
  x.globalAlpha=1;
  var vg=x.createRadialGradient(W/2,H/2,W*.28,W/2,H/2,W*.86);
  vg.addColorStop(0,"rgba(0,0,0,0)"); vg.addColorStop(1,"rgba(0,0,0,.34)");
  x.fillStyle=vg; x.fillRect(0,0,W,H);
}
function paintCrescent(x,cx,cy,r,color,cutColor){
  x.save();
  var glow=x.createRadialGradient(cx,cy,r*.2,cx,cy,r*2.5);
  glow.addColorStop(0,"rgba(246,231,190,.34)"); glow.addColorStop(1,"rgba(246,231,190,0)");
  x.fillStyle=glow; x.beginPath(); x.arc(cx,cy,r*2.5,0,6.29); x.fill();
  x.fillStyle=color; x.beginPath();
  x.arc(cx,cy,r,0,6.29); x.arc(cx+r*.46,cy-r*.34,r*.86,0,6.29);
  x.fill("evenodd");
  x.restore();
}
function paintBranch(x,cx,cy,s,leaf,flip){
  x.save(); x.translate(cx,cy); x.scale((flip?-1:1)*s,s); x.lineCap="round";
  x.strokeStyle="#4b2e20"; x.lineWidth=17;
  x.beginPath(); x.moveTo(-250,58); x.quadraticCurveTo(-70,8,238,42); x.stroke();
  x.strokeStyle="#684026"; x.lineWidth=8;
  x.beginPath(); x.moveTo(-218,48); x.quadraticCurveTo(-60,4,205,34); x.stroke();
  x.strokeStyle="#4b2e20"; x.lineWidth=9;
  x.beginPath(); x.moveTo(-116,24); x.quadraticCurveTo(-170,-28,-228,-44); x.stroke();
  x.beginPath(); x.moveTo(112,28); x.quadraticCurveTo(166,-18,226,-28); x.stroke();
  var leaves=[[-226,-52,-.7],[-184,-30,-.25],[-138,-54,-.9],[150,-34,.45],[202,-42,.85],[238,-14,.25],[-70,42,.7],[72,52,.35]];
  leaves.forEach(function(p,i){
    x.save(); x.translate(p[0],p[1]); x.rotate(p[2]);
    x.fillStyle=i%2?leaf:"#2f7a4d";
    x.beginPath(); x.moveTo(0,0); x.quadraticCurveTo(24,-24,58,-8); x.quadraticCurveTo(28,16,0,0); x.fill();
    x.strokeStyle="rgba(251,246,231,.34)"; x.lineWidth=2.4;
    x.beginPath(); x.moveTo(4,-1); x.quadraticCurveTo(28,-8,52,-8); x.stroke();
    x.restore();
  });
  x.restore();
}
function paintDetailedBird(x,cx,cy,s,body,belly,accent,opts){
  opts=opts||{};
  x.save(); x.translate(cx,cy); x.scale((opts.flip?-1:1)*s,s); x.lineCap="round"; x.lineJoin="round";
  /* layered tail feathers */
  var tails=[[-92,22,-205,-34],[-96,38,-218,8],[-88,52,-196,54],[-72,62,-158,88]];
  tails.forEach(function(p,i){
    x.fillStyle=i%2?body:accent; x.globalAlpha=i%2?.96:.72;
    x.beginPath(); x.moveTo(p[0],p[1]);
    x.quadraticCurveTo((p[0]+p[2])/2,p[1]-18,p[2],p[3]);
    x.quadraticCurveTo((p[0]+p[2])/2,p[1]+22,p[0]+16,p[1]+18);
    x.closePath(); x.fill();
  });
  x.globalAlpha=1;
  /* body + breast */
  var bg=x.createLinearGradient(-110,-80,110,90);
  bg.addColorStop(0,body); bg.addColorStop(1,belly);
  x.fillStyle=bg;
  x.beginPath();
  x.moveTo(-104,18);
  x.bezierCurveTo(-92,-58,-18,-96,48,-76);
  x.bezierCurveTo(112,-56,126,12,82,58);
  x.bezierCurveTo(38,102,-62,96,-104,18);
  x.fill();
  x.fillStyle=belly; x.globalAlpha=.92;
  x.beginPath(); x.ellipse(42,38,58,42,-.28,0,6.29); x.fill(); x.globalAlpha=1;
  /* wing with feather separations */
  x.fillStyle=accent;
  x.beginPath();
  x.moveTo(-58,-38);
  x.bezierCurveTo(8,-66,62,-34,58,10);
  x.bezierCurveTo(30,58,-48,58,-84,22);
  x.bezierCurveTo(-96,-4,-84,-26,-58,-38);
  x.fill();
  x.strokeStyle="rgba(20,35,48,.34)"; x.lineWidth=4;
  [-34,-8,18].forEach(function(off,i){
    x.beginPath(); x.moveTo(-66+off*.35,-18+i*18);
    x.quadraticCurveTo(-8,4+i*15,42,10+i*13); x.stroke();
  });
  x.strokeStyle="rgba(255,255,255,.38)"; x.lineWidth=3;
  x.beginPath(); x.moveTo(-58,-34); x.quadraticCurveTo(0,-58,48,-28); x.stroke();
  /* head, cheek, beak, eye */
  x.fillStyle=body; x.beginPath(); x.arc(82,-62,47,0,6.29); x.fill();
  x.fillStyle=belly; x.globalAlpha=.9; x.beginPath(); x.ellipse(96,-42,30,24,-.25,0,6.29); x.fill(); x.globalAlpha=1;
  x.fillStyle=accent;
  x.beginPath(); x.moveTo(120,-72); x.lineTo(174,-52); x.lineTo(118,-34); x.quadraticCurveTo(132,-52,120,-72); x.fill();
  x.strokeStyle="rgba(90,45,20,.45)"; x.lineWidth=3;
  x.beginPath(); x.moveTo(124,-54); x.lineTo(164,-52); x.stroke();
  if(opts.sleeping){
    x.strokeStyle="#142331"; x.lineWidth=5;
    x.beginPath(); x.arc(94,-68,11,.15*Math.PI,.85*Math.PI); x.stroke();
  }else{
    x.fillStyle="#fff"; x.beginPath(); x.arc(94,-70,11,0,6.29); x.fill();
    x.fillStyle="#142331"; x.beginPath(); x.arc(97,-70,6,0,6.29); x.fill();
    x.fillStyle="#fff"; x.beginPath(); x.arc(99,-73,2.2,0,6.29); x.fill();
  }
  /* feet */
  x.strokeStyle="#5c3a2e"; x.lineWidth=6;
  x.beginPath(); x.moveTo(8,88); x.lineTo(2,116); x.moveTo(48,84); x.lineTo(50,116); x.stroke();
  x.lineWidth=4;
  x.beginPath();
  x.moveTo(2,116); x.lineTo(-18,124); x.moveTo(2,116); x.lineTo(4,128); x.moveTo(2,116); x.lineTo(22,124);
  x.moveTo(50,116); x.lineTo(30,124); x.moveTo(50,116); x.lineTo(52,128); x.moveTo(50,116); x.lineTo(72,124);
  x.stroke();
  x.restore();
}
/* ---------- artwork poster system (fb cards + studio) ---------- */
function hexA(hex,a){
  var n=parseInt(hex.slice(1),16);
  return "rgba("+((n>>16)&255)+","+((n>>8)&255)+","+(n&255)+","+a+")";
}
function drawCover(x,img,dx,dy,dw,dh,focusY){
  if(!img||!img.width) return false;
  var scale=Math.max(dw/img.width,dh/img.height);
  var sw=dw/scale,sh=dh/scale;
  var sx=(img.width-sw)/2;
  var sy=(img.height-sh)*(focusY==null?.25:focusY);
  x.drawImage(img,sx,sy,sw,sh,dx,dy,dw,dh);
  return true;
}
function wrapCanvas(x,text,maxW){
  var lines=[];
  String(text||"").split("\n").forEach(function(part){
    var words=part.split(/\s+/).filter(Boolean),line="";
    words.forEach(function(w){
      var t=line?line+" "+w:w;
      if(x.measureText(t).width>maxW&&line){lines.push(line);line=w;}else line=t;
    });
    if(line)lines.push(line);
  });
  return lines;
}
function drawBrandMark(x,cx,cy,size,accent,ink){
  /* supplied emblem: globe + three people + amber megaphone (transparent PNG) */
  var h=size,w=size*1.22,img=ART.logo;
  if(img&&img.width){
    x.save();
    x.shadowColor="rgba(0,0,0,.35)";x.shadowBlur=Math.max(2,size*.06);x.shadowOffsetY=Math.max(1,size*.03);
    x.drawImage(img,cx-w/2,cy-h/2,w,h);
    x.restore();
    return;
  }
  /* fallback while the logo loads: simple amber megaphone */
  accent=accent||"#f0a04b";
  x.save();x.translate(cx,cy);x.scale(size/96,size/96);
  x.fillStyle=accent;x.strokeStyle=accent;x.lineCap="round";
  x.beginPath();x.moveTo(-30,-8);x.lineTo(18,-30);x.lineTo(18,30);x.lineTo(-30,10);x.closePath();x.fill();
  x.fillRect(-38,-10,10,22);
  x.lineWidth=7;
  [[30,-26,44,-36],[34,0,50,0],[30,26,44,36]].forEach(function(r){
    x.beginPath();x.moveTo(r[0],r[1]);x.lineTo(r[2],r[3]);x.stroke();
  });
  x.restore();
}
function paintBadge(x,text,cy,accent,align,scale){
  scale=scale||1;
  x.save();
  x.font="700 "+Math.round(36*scale)+"px "+BODY_FONT;
  var m=x.measureText(text),pad=Math.round(34*scale),mark=Math.round(50*scale),gap=Math.round(16*scale);
  var tw=Math.min(m.width,900-pad*2-mark-gap);
  var w=pad*2+mark+gap+tw,h=Math.round(72*scale);
  var left=align==="left"?84:(1080-w)/2;
  x.save();x.shadowColor="rgba(0,0,0,.4)";x.shadowBlur=20;x.shadowOffsetY=7;
  x.fillStyle="rgba(4,14,26,.86)";rrPath(x,left,cy-h/2,w,h,h/2);x.fill();x.restore();
  x.strokeStyle="rgba(251,246,231,.3)";x.lineWidth=1.6;
  rrPath(x,left+1,cy-h/2+1,w-2,h-2,h/2-1);x.stroke();
  /* emblem logo at the left of the badge */
  drawBrandMark(x,left+pad+mark/2,cy,mark,accent,"#fbf6e7");
  x.fillStyle="#fbf6e7";x.textAlign="left";x.textBaseline="alphabetic";
  /* centre on the real glyph box, not the font's em box */
  x.fillText(text,left+pad+mark+gap,cy+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2,tw);
  x.restore();
}
function paintPoster(x,W,H,o){
  var bg=o.bg,accent=o.accent,ink=o.ink||"#fbf6e7";
  var g=x.createLinearGradient(0,0,0,H);
  g.addColorStop(0,o.bg2||bg);g.addColorStop(1,bg);
  x.fillStyle=g;x.fillRect(0,0,W,H);
  var img=ART[o.art];
  var panel=o.layout!=="overlay";
  var artH=H>=1440?724:(H>1200?676:548);
  if(panel){
    if(!drawCover(x,img,0,0,W,artH+110,o.focusY)) paintNightBackdrop(x,W,H,bg,o.bg2||bg,accent,ink,53);
    var fade=x.createLinearGradient(0,artH-150,0,artH+84);
    fade.addColorStop(0,hexA(bg,0));fade.addColorStop(.55,hexA(bg,.62));fade.addColorStop(1,hexA(bg,1));
    x.fillStyle=fade;x.fillRect(0,artH-150,W,H-artH+150);
    var glow=x.createRadialGradient(W/2,artH+40,20,W/2,artH+40,W*.62);
    glow.addColorStop(0,hexA(accent,.16));glow.addColorStop(1,hexA(accent,0));
    x.fillStyle=glow;x.fillRect(0,artH-120,W,H-artH+120);
  }else{
    if(!drawCover(x,img,0,0,W,H,o.focusY)) paintNightBackdrop(x,W,H,bg,o.bg2||bg,accent,ink,53);
    var shade=x.createLinearGradient(0,0,0,H);
    shade.addColorStop(0,"rgba(3,10,20,.34)");shade.addColorStop(.3,"rgba(3,10,20,0)");
    shade.addColorStop(.56,hexA(bg,.58));shade.addColorStop(.78,hexA(bg,.92));shade.addColorStop(1,hexA(bg,.98));
    x.fillStyle=shade;x.fillRect(0,0,W,H);
  }
  var topShade=x.createLinearGradient(0,0,0,220);
  topShade.addColorStop(0,"rgba(4,14,26,.55)");topShade.addColorStop(1,"rgba(4,14,26,0)");
  x.fillStyle=topShade;x.fillRect(0,0,W,220);
  if(o.tag&&!o.hideText) paintBadge(x,o.tag,96,accent,o.align);
  if(o.hideText) return;
  var left=o.align==="left";
  var tx=left?84:W/2,maxW=W-176;
  x.textAlign=left?"left":"center";x.textBaseline="alphabetic";
  /* measure from the bottom up so nothing overlaps */
  var footY=H-70;
  var orgY=o.org?footY-66:footY;
  var subSize=41;
  x.font="500 "+subSize+"px "+BODY_FONT;
  var subLines=o.sub?wrapCanvas(x,o.sub,maxW-24):[];
  while(subLines.length>3&&subSize>32){subSize-=2;x.font="500 "+subSize+"px "+BODY_FONT;subLines=wrapCanvas(x,o.sub,maxW-24);}
  subLines=subLines.slice(0,3);
  var subLH=subSize*1.52;
  var subLastY=(o.org?orgY:footY)-116;
  var subFirstY=subLastY-(subLines.length-1)*subLH;
  var headSize=Math.round((panel?104:110)*(o.headScale||1));
  x.font="700 "+headSize+"px "+DISPLAY_FONT;
  var headLines=wrapCanvas(x,o.headline,maxW);
  var headTopLimit=panel?artH+58:H*.46;
  while(headSize>52&&(headLines.length>3||(subFirstY-46-(headLines.length-1)*headSize*1.3)-headSize<headTopLimit)){
    headSize-=6;x.font="700 "+headSize+"px "+DISPLAY_FONT;headLines=wrapCanvas(x,o.headline,maxW);
  }
  headLines=headLines.slice(0,3);
  var headLH=headSize*1.3;
  var headLastY=subLines.length?subFirstY-56:(o.org?orgY:footY)-116;
  var headFirstY=headLastY-(headLines.length-1)*headLH;
  x.font="700 "+headSize+"px "+DISPLAY_FONT;
  x.shadowColor="rgba(0,0,0,.45)";x.shadowBlur=20;x.shadowOffsetY=5;
  headLines.forEach(function(line,i){
    x.fillStyle=(headLines.length>1&&i===headLines.length-1)?accent:ink;
    x.fillText(line,tx,headFirstY+i*headLH,maxW);
  });
  x.shadowColor="transparent";x.shadowBlur=0;x.shadowOffsetY=0;
  if(subLines.length){
    x.font="500 "+subSize+"px "+BODY_FONT;
    x.fillStyle="rgba(251,246,231,.9)";
    subLines.forEach(function(line,i){x.fillText(line,tx,subFirstY+i*subLH,maxW);});
  }
  if(o.org){
    x.fillStyle=ink;x.font="700 41px "+BODY_FONT;
    x.fillText(o.org,tx,orgY,maxW);
  }
  if(o.foot){
    x.fillStyle=accent;x.font="700 36px "+BODY_FONT;
    if(o.foot.indexOf("সামাজিক সচেতনতা")===0){
      var fw=Math.min(x.measureText(o.foot).width,maxW-82);
      var fx=left?tx+82:tx-fw/2+41;
      drawBrandMark(x,fx-41,footY-13,52,accent,ink);
      x.textAlign="left";x.fillText(o.foot,fx,footY,maxW-82);x.textAlign=left?"left":"center";
    }else{
      x.fillText(o.foot,tx,footY,maxW);
    }
  }
}
function drawLineIcon(x,kind,cx,cy,s,color){
  x.save();x.translate(cx,cy);x.scale(s,s);
  x.strokeStyle=color;x.fillStyle=color;x.lineWidth=4.6;x.lineCap="round";x.lineJoin="round";
  if(kind===0){ /* firework burst, crossed */
    for(var i=0;i<8;i++){
      var a=i*Math.PI/4;
      x.beginPath();x.moveTo(Math.cos(a)*9,Math.sin(a)*9);x.lineTo(Math.cos(a)*25,Math.sin(a)*25);x.stroke();
      x.beginPath();x.arc(Math.cos(a)*31,Math.sin(a)*31,3,0,6.29);x.fill();
    }
    x.strokeStyle="#ff6a4d";x.lineWidth=5.4;
    x.beginPath();x.arc(0,0,38,0,6.29);x.stroke();
    x.beginPath();x.moveTo(-27,-27);x.lineTo(27,27);x.stroke();
  }else if(kind===1){ /* sky lantern, crossed */
    x.beginPath();x.moveTo(-19,-26);x.quadraticCurveTo(0,-36,19,-26);x.lineTo(14,22);
    x.quadraticCurveTo(0,30,-14,22);x.closePath();x.stroke();
    x.beginPath();x.moveTo(0,-31);x.lineTo(0,26);x.moveTo(-17,-8);x.quadraticCurveTo(0,0,17,-8);x.stroke();
    x.beginPath();x.ellipse(0,12,5.5,9,0,0,6.29);x.fill();
    x.strokeStyle="#ff6a4d";x.lineWidth=5.4;
    x.beginPath();x.arc(0,0,38,0,6.29);x.stroke();
    x.beginPath();x.moveTo(-27,-27);x.lineTo(27,27);x.stroke();
  }else{ /* crescent + star */
    x.beginPath();x.arc(-4,0,27,0,6.29);x.arc(7,-9,22,0,6.29);x.fill("evenodd");
    x.save();x.translate(24,-20);x.rotate(Math.PI/4);x.fillRect(-6,-6,12,12);x.restore();
    x.beginPath();x.arc(26,14,3.4,0,6.29);x.fill();
  }
  x.restore();
}

/* ---------- facebook ready cards (12, lazy-rendered, filterable) ---------- */
(function(){
  var gallery=document.getElementById("fbGallery"); if(!gallery) return;
  var orgInput=document.getElementById("fbOrg");
  var format="portrait",filter="all";
  var cards=[
    {cat:"ongikar",slogan:"এবার থার্টি-ফার্স্ট নাইট\nহোক শান্ত রাত",sub:"আতশবাজি নয় — পাখি, শিশু আর প্রতিবেশীর শান্তিই হোক উদ্‌যাপন।",art:"bird",layout:"panel",focusY:.02,bg:"#081c36",bg2:"#17436f",accent:"#f0a04b",ink:"#fbf6e7"},
    {cat:"pakhi",slogan:"পাখির বাসা ভাঙবেন না",sub:"এক রাতের শব্দে ছানা হারায়, বাসা খালি হয়ে যায়।",art:"nest",layout:"overlay",focusY:.12,bg:"#07271c",bg2:"#14532d",accent:"#e9b44c",ink:"#f6f0e2"},
    {cat:"ongikar",slogan:"শব্দ নয়, শান্তি",sub:"শিশু, বৃদ্ধ আর রোগীর ঘুম ভাঙিয়ে আনন্দ হয় না।",art:"sound",layout:"panel",focusY:0,bg:"#0b1026",bg2:"#232a4a",accent:"#f0a04b",ink:"#f7efdb"},
    {cat:"manush",slogan:"ফানুস নয়, নিরাপত্তা",sub:"ভেসে যাওয়া ফানুস ছাদে-দোকানে আগুন ধরাতে পারে।",art:"lantern",layout:"overlay",focusY:.04,bg:"#380d16",bg2:"#7a2432",accent:"#f2b04e",ink:"#f7ecdc"},
    {cat:"islami",slogan:"প্রতিবেশীকে কষ্ট দেব না",sub:"প্রকৃত মুসলিম সে-ই, যার হাত ও জিহ্বা থেকে অন্যরা নিরাপদ থাকে।",art:"mosque",layout:"panel",focusY:.3,bg:"#06231f",bg2:"#14524a",accent:"#ffb37a",ink:"#fbf6e7"},
    {cat:"islami",slogan:"আতশবাজি নয়,\nদোয়া আর ঘুম",sub:"নতুন বছর শুরু হোক প্রশান্তিতে — পরিবারের সঙ্গে, ফজরের আলোয়।",art:"fireworks",layout:"overlay",focusY:.06,bg:"#1d1030",bg2:"#4a2a5e",accent:"#f2b04e",ink:"#faf0e2"},
    {cat:"manush",slogan:"শিশুর ঘুম\nভাঙাবেন না",sub:"আতশবাজির শব্দে শিশু চমকে ওঠে, কান্নায় কাটে সারারাত। ওর ঘুমটা শান্ত রাখুন।",art:"baby",layout:"panel",focusY:.08,bg:"#0a1f33",bg2:"#17436f",accent:"#f0a04b",ink:"#fbf6e7"},
    {cat:"manush",slogan:"বৃদ্ধ ও রোগীর\nকষ্ট বুঝুন",sub:"অসুস্থ মানুষের কাছে এক রাতের শব্দ মানেই সারারাতের যন্ত্রণা।",art:"elder",layout:"overlay",focusY:.06,bg:"#07271c",bg2:"#14532d",accent:"#e9b44c",ink:"#f6f0e2"},
    {cat:"manush",slogan:"পরীক্ষার্থীর রাত\nনষ্ট করবেন না",sub:"কাল পরীক্ষা — আজ রাতের পড়া আর ঘুম, দুটোই দরকার। শব্দ থামান।",art:"student",layout:"panel",focusY:.04,bg:"#0b1026",bg2:"#232a4a",accent:"#f0a04b",ink:"#f7efdb"},
    {cat:"manush",slogan:"ছাদ তালাবদ্ধ রাখুন",sub:"থার্টি-ফার্স্ট রাতে ছাদে ওঠা ঠেকান — ফানুস আর আতশবাজির ঝুঁকি কমান।",art:"rooftop",layout:"overlay",focusY:.04,bg:"#06231f",bg2:"#14524a",accent:"#f2b04e",ink:"#fbf6e7"},
    {cat:"pakhi",slogan:"সকালে পাখির জন্য\nপানি রাখুন",sub:"বারান্দা বা ছাদে এক বাটি পানি — ছোট্ট কাজ, প্রাণের জন্য বড় উপকার।",art:"nest",layout:"panel",focusY:.42,bg:"#07271c",bg2:"#1d5c40",accent:"#ffb37a",ink:"#f6f0e2"},
    {cat:"ongikar",slogan:"নতুন বছর হোক\nদোয়া দিয়ে শুরু",sub:"আতশবাজি নয় — পরিবারের সঙ্গে দোয়া আর প্রশান্তিতে শুরু হোক নতুন বছর।",art:"mosque",layout:"overlay",focusY:.08,bg:"#06231f",bg2:"#14524a",accent:"#f0a04b",ink:"#fbf6e7"}
  ];
  function draw(cv,c){
    var W=1080,H={square:1080,portrait:1350,tall:1440}[format]||1350;
    if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;}
    var x=cv.getContext("2d");
    paintPoster(x,W,H,{
      art:c.art,focusY:c.focusY,layout:c.layout,
      bg:c.bg,bg2:c.bg2,accent:c.accent,ink:c.ink,
      tag:"থার্টি-ফার্স্ট নাইট সচেতনতা",
      headline:c.slogan,sub:c.sub,
      org:orgInput.value.trim(),
      foot:"সামাজিক সচেতনতা"
    });
  }
  var items=[];
  cards.forEach(function(c,idx){
    var item=document.createElement("div");item.className="fb-item";
    item.setAttribute("data-cat",c.cat);
    var cv=document.createElement("canvas");
    cv.width=1080;cv.height=1350;
    cv.setAttribute("role","img");
    cv.setAttribute("aria-label","ফেসবুক কার্ড: "+c.slogan.replace(/\n/g," "));
    var row=document.createElement("div");row.className="btn-row";
    var dl=document.createElement("button");dl.type="button";dl.className="btn brick";dl.textContent="PNG ডাউনলোড";
    var cp=document.createElement("button");cp.type="button";cp.className="btn ghost";cp.textContent="ক্যাপশন কপি";
    var an=document.createElement("button");an.type="button";an.className="btn ghost";an.textContent="অ্যানিমেশন দেখুন";
    an.addEventListener("click",function(){ setAnimCard(idx,true); });
    var it={cv:cv,c:c,idx:idx,item:item,drawn:false};
    dl.addEventListener("click",function(){
      ensureDisplayFont().then(function(){ draw(cv,c); it.drawn=true; exportFb(); });
    });
    function exportFb(){
      cv.toBlob(function(b){ b?saveFile(b,"shanto-raat-card-"+(idx+1)+"-"+cv.width+"x"+cv.height+".png"):toast("ছবি বানানো যায়নি।"); },"image/png");
    }
    cp.addEventListener("click",function(){
      var org=orgInput.value.trim();
      var caption=c.slogan.replace(/\n/g," ")+"\n\n"+c.sub+"\n\nআসুন, এই থার্টি-ফার্স্ট নাইটে আতশবাজি ও ফানুস থেকে বিরত থাকি — পাখি, শিশু, বৃদ্ধ ও রোগীদের শান্তির জন্য।"+
        (org?"\n\n— "+org:"")+"\n\n#শান্তরাত #থার্টিফার্স্টনাইট #শব্দদূষণবন্ধকরুন #পাখিবাঁচান #সামাজিকসচেতনতা";
      copy(caption);
    });
    row.appendChild(dl);row.appendChild(an);row.appendChild(cp);
    item.appendChild(cv);item.appendChild(row);
    gallery.appendChild(item);
    items.push(it);
  });
  function drawItem(it){ draw(it.cv,it.c); it.drawn=true; }
  function drawVisible(){
    items.forEach(function(it){
      if(it.drawn && !it.item.hidden) drawItem(it);
    });
  }
  /* lazy: render each card only as it nears the viewport */
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){
          var it=items.filter(function(i){return i.item===en.target;})[0];
          if(it&&!it.drawn) drawItem(it);
        }
      });
    },{rootMargin:"700px 0px"});
    items.forEach(function(it){ io.observe(it.item); });
  }else{
    items.forEach(drawItem);
  }
  var orgTimer=null;
  orgInput.addEventListener("input",function(){
    clearTimeout(orgTimer); orgTimer=setTimeout(drawVisible,180);
  });
  document.querySelectorAll("#fbFormatRow [data-fbformat]").forEach(function(b){
    b.addEventListener("click",function(){
      document.querySelectorAll("#fbFormatRow [data-fbformat]").forEach(function(o){o.setAttribute("aria-pressed","false");});
      b.setAttribute("aria-pressed","true");
      format=b.getAttribute("data-fbformat");
      var fH={square:1080,portrait:1350,tall:1440}[format]||1350;
      items.forEach(function(it){ it.drawn=false; it.cv.width=1080; it.cv.height=fH; });
      animBaseCache={}; setAnimCard(animIdx,false);
      drawVisible();
      items.forEach(function(it){
        if(!it.item.hidden && it.item.getBoundingClientRect().top<window.innerHeight+700) drawItem(it);
      });
    });
  });
  document.querySelectorAll("#fbFilterRow [data-fbfilter]").forEach(function(b){
    b.addEventListener("click",function(){
      document.querySelectorAll("#fbFilterRow [data-fbfilter]").forEach(function(o){o.setAttribute("aria-pressed","false");});
      b.setAttribute("aria-pressed","true");
      filter=b.getAttribute("data-fbfilter");
      items.forEach(function(it){
        it.item.hidden=!(filter==="all"||it.c.cat===filter);
        if(!it.item.hidden&&!it.drawn) drawItem(it);
      });
      if(window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });
  document.addEventListener("cardfontchange",drawVisible);
  ensureDisplayFont().then(drawVisible);
  onArtReady(drawVisible);

  /* ---------- animated card player + video export ---------- */
  var animCv=document.getElementById("animCanvas");
  var animIdx=0,animBaseCache={},animStart=performance.now(),animVisible=false,animRaf=null;
  var ANIM_LOOP=6;
  function animH(){ return {square:1080,portrait:1350,tall:1440}[format]||1350; }
  function animBase(c,H){
    var key=c.slogan+"|"+H;
    if(animBaseCache[key]) return animBaseCache[key];
    var cv=document.createElement("canvas");cv.width=1080;cv.height=H;
    paintPoster(cv.getContext("2d"),1080,H,{
      art:c.art,focusY:c.focusY,layout:c.layout,bg:c.bg,bg2:c.bg2,
      accent:c.accent,ink:c.ink,hideText:true,headline:"",sub:"",org:"",foot:""
    });
    animBaseCache[key]=cv;
    return cv;
  }
  function easeOut(t){ return 1-Math.pow(1-Math.min(1,Math.max(0,t)),3); }
  function drawBird(x,bx,by,s,flap,color){
    x.save();x.translate(bx,by);x.scale(s,s);x.fillStyle=color;x.strokeStyle=color;
    x.lineWidth=5;x.lineCap="round";
    var w=Math.sin(flap)*16;
    x.beginPath();x.moveTo(-34,-w);x.quadraticCurveTo(-14,6,0,0);x.quadraticCurveTo(14,6,34,-w);x.stroke();
    x.beginPath();x.ellipse(0,3,13,6.5,0,0,6.29);x.fill();
    x.beginPath();x.arc(13,-1,5.5,0,6.29);x.fill();
    x.beginPath();x.moveTo(-11,4);x.lineTo(-26,10);x.lineTo(-10,10);x.closePath();x.fill();
    x.restore();
  }
  function drawAnimFrame(x,W,H,c,t){
    var base=animBase(c,H);
    var kb=1.035-0.035*easeOut(t/ANIM_LOOP);
    var bw=W*kb,bh=H*kb;
    x.fillStyle=c.bg;x.fillRect(0,0,W,H);
    x.drawImage(base,(W-bw)/2,(H-bh)/2,bw,bh);
    /* twinkling stars */
    var rnd=seeded(1234);
    for(var i=0;i<70;i++){
      var sx=rnd()*W,sy=rnd()*H*.5,sr=.9+rnd()*2.1,ph=rnd()*6.28;
      x.globalAlpha=.25+.65*Math.abs(Math.sin(t*1.6+ph));
      x.fillStyle="#fbf6e7";x.beginPath();x.arc(sx,sy,sr,0,6.29);x.fill();
    }
    x.globalAlpha=1;
    /* soft pulsing glow */
    var glow=x.createRadialGradient(W*.78,H*.16,20,W*.78,H*.16,W*.5);
    glow.addColorStop(0,"rgba(246,231,190,"+(.10+.05*Math.sin(t*1.4))+")");
    glow.addColorStop(1,"rgba(246,231,190,0)");
    x.fillStyle=glow;x.fillRect(0,0,W,H);
    /* birds flying across */
    for(var b=0;b<3;b++){
      var speed=(W+360)/ANIM_LOOP;
      var bx=-180+((t*speed)+b*430)%(W+360);
      var by=H*(.13+b*.055)+Math.sin(t*2+b*1.9)*16;
      drawBird(x,bx,by,1.15-b*.18,t*9+b*2.1,"rgba(8,18,32,.88)");
    }
    /* text reveal, mirroring paintPoster layout */
    var accent=c.accent,ink=c.ink,panel=c.layout!=="overlay";
    var org=orgInput.value.trim();
    x.save();
    x.globalAlpha=easeOut(t/.6);
    paintBadge(x,"থার্টি-ফার্স্ট নাইট সচেতনতা",96,accent,"center");
    x.restore();
    var tx=W/2,maxW=W-176;
    x.textAlign="center";x.textBaseline="alphabetic";
    var footY=H-70,orgY=org?footY-66:footY;
    var subSize=41;
    x.font="500 "+subSize+"px "+BODY_FONT;
    var subLines=wrapCanvas(x,c.sub,maxW-24);
    while(subLines.length>3&&subSize>32){subSize-=2;x.font="500 "+subSize+"px "+BODY_FONT;subLines=wrapCanvas(x,c.sub,maxW-24);}
    subLines=subLines.slice(0,3);
    var subLH=subSize*1.52;
    var subLastY=(org?orgY:footY)-116;
    var subFirstY=subLastY-(subLines.length-1)*subLH;
    var artH=H>=1440?724:(H>1200?676:548);
    var headSize=panel?104:110;
    x.font="700 "+headSize+"px "+DISPLAY_FONT;
    var headLines=wrapCanvas(x,c.slogan,maxW);
    var headTopLimit=panel?artH+58:H*.46;
    while(headSize>52&&(headLines.length>3||(subFirstY-46-(headLines.length-1)*headSize*1.3)-headSize<headTopLimit)){
      headSize-=6;x.font="700 "+headSize+"px "+DISPLAY_FONT;headLines=wrapCanvas(x,c.slogan,maxW);
    }
    headLines=headLines.slice(0,3);
    var headLH=headSize*1.3;
    var headLastY=subLines.length?subFirstY-56:(org?orgY:footY)-116;
    var headFirstY=headLastY-(headLines.length-1)*headLH;
    x.font="700 "+headSize+"px "+DISPLAY_FONT;
    x.shadowColor="rgba(0,0,0,.45)";x.shadowBlur=20;x.shadowOffsetY=5;
    headLines.forEach(function(line,i2){
      var p=easeOut((t-(.3+i2*.38))/.75);
      x.globalAlpha=p;
      x.fillStyle=(headLines.length>1&&i2===headLines.length-1)?accent:ink;
      x.fillText(line,tx,headFirstY+i2*headLH+(1-p)*38,maxW);
    });
    x.shadowColor="transparent";x.shadowBlur=0;x.shadowOffsetY=0;
    x.font="500 "+subSize+"px "+BODY_FONT;
    x.fillStyle="rgba(251,246,231,.92)";
    subLines.forEach(function(line,i2){
      var p=easeOut((t-(1.55+i2*.28))/.65);
      x.globalAlpha=p;
      x.fillText(line,tx,subFirstY+i2*subLH+(1-p)*26,maxW);
    });
    if(org){
      x.globalAlpha=easeOut((t-2.3)/.6);
      x.fillStyle=ink;x.font="700 41px "+BODY_FONT;
      x.fillText(org,tx,orgY,maxW);
    }
    var foot="সামাজিক সচেতনতা";
    x.globalAlpha=easeOut((t-2.55)/.6);
    x.fillStyle=accent;x.font="700 36px "+BODY_FONT;
    var fw=Math.min(x.measureText(foot).width,maxW-82);
    drawBrandMark(x,tx-fw/2,footY-13,52,accent,ink);
    x.textAlign="left";x.fillText(foot,tx-fw/2+41,footY,maxW-82);
    x.globalAlpha=1;x.textAlign="center";
    /* gentle loop fade */
    var fadeA=0;
    if(t<.35) fadeA=1-t/.35;
    if(t>ANIM_LOOP-.35) fadeA=(t-(ANIM_LOOP-.35))/.35;
    if(fadeA>0){ x.fillStyle="rgba(4,12,22,"+(fadeA*.55)+")"; x.fillRect(0,0,W,H); }
  }
  function animFrame(now){
    animRaf=null;
    if(!animVisible||document.hidden) return;
    var H=animH();
    if(animCv.height!==H) animCv.height=H;
    var t=((now-animStart)/1000)%ANIM_LOOP;
    drawAnimFrame(animCv.getContext("2d"),1080,H,cards[animIdx],t);
    if(!reduced) animRaf=requestAnimationFrame(animFrame);
  }
  function kickAnim(){
    if(reduced){
      var H=animH(); if(animCv.height!==H) animCv.height=H;
      drawAnimFrame(animCv.getContext("2d"),1080,H,cards[animIdx],4);
      return;
    }
    if(animRaf===null&&animVisible) animRaf=requestAnimationFrame(animFrame);
  }
  function setAnimCard(idx,scroll){
    animIdx=(idx+cards.length)%cards.length;
    animStart=performance.now();
    document.getElementById("animTitle").textContent=
      "কার্ড "+bn(animIdx+1)+"/"+bn(cards.length)+" — "+cards[animIdx].slogan.replace(/\n/g," ");
    kickAnim();
    if(scroll) document.getElementById("animPanel").scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});
  }
  document.getElementById("animPrev").addEventListener("click",function(){setAnimCard(animIdx-1,false);});
  document.getElementById("animNext").addEventListener("click",function(){setAnimCard(animIdx+1,false);});
  if("IntersectionObserver" in window){
    new IntersectionObserver(function(en){
      animVisible=en[0].isIntersecting;
      if(animVisible) kickAnim();
    },{threshold:.15}).observe(animCv);
  }else{ animVisible=true; kickAnim(); }
  document.addEventListener("visibilitychange",function(){ if(!document.hidden) kickAnim(); });
  document.addEventListener("cardfontchange",function(){ animStart=performance.now(); kickAnim(); });
  onArtReady(function(){ animBaseCache={}; kickAnim(); });
  setAnimCard(0,false);

  /* video recording (canvas.captureStream + MediaRecorder) */
  var recording=false;
  function pickMime(){
    var list=["video/mp4;codecs=avc1.640028,mp4a.40.2","video/mp4",
      "video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"];
    for(var i=0;i<list.length;i++){
      if(window.MediaRecorder&&MediaRecorder.isTypeSupported(list[i])) return list[i];
    }
    return "";
  }
  function recordVideo(W,H,durationMs,renderFrame,baseName,doneMsg){
    var msg=document.getElementById("animMsg");
    var prog=document.getElementById("animProgress");
    var fill=document.getElementById("animProgFill");
    var ptext=document.getElementById("animProgText");
    if(recording) return;
    if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream){
      msg.textContent="দুঃখিত, এই ব্রাউজারে ভিডিও বানানো যাচ্ছে না। PNG কার্ড ডাউনলোড করে পোস্ট করুন।";
      return;
    }
    recording=true;
    var btns=[document.getElementById("animDownload"),document.getElementById("animSlideshow")];
    btns.forEach(function(b){b.disabled=true;});
    prog.hidden=false;fill.style.width="0%";
    msg.textContent="";
    var cv=document.createElement("canvas");cv.width=W;cv.height=H;
    var x=cv.getContext("2d");
    var mime=pickMime();
    var ext=mime.indexOf("mp4")>=0?"mp4":"webm";
    var stream=cv.captureStream(30);
    var rec;
    try{
      rec=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:7000000}:{videoBitsPerSecond:7000000});
    }catch(e){
      recording=false;prog.hidden=true;
      btns.forEach(function(b){b.disabled=false;});
      msg.textContent="দুঃখিত, এই ব্রাউজারে ভিডিও বানানো যাচ্ছে না। PNG কার্ড ডাউনলোড করে পোস্ট করুন।";
      return;
    }
    var chunks=[];
    rec.ondataavailable=function(e){ if(e.data&&e.data.size) chunks.push(e.data); };
    rec.onstop=function(){
      recording=false;prog.hidden=true;
      btns.forEach(function(b){b.disabled=false;});
      var blob=new Blob(chunks,{type:mime||"video/webm"});
      msg.textContent=doneMsg+" ("+ext.toUpperCase()+", "+(blob.size/1048576).toFixed(1)+" MB)";
      saveFile(blob,baseName+"-"+W+"x"+H+"."+ext);
    };
    ensureDisplayFont().then(function(){
      var t0=performance.now();
      rec.start(250);
      (function frame(now){
        var elapsed=now-t0;
        var pct=Math.min(100,Math.round(elapsed/durationMs*100));
        fill.style.width=pct+"%";
        ptext.textContent="ভিডিও তৈরি হচ্ছে… "+bn(pct)+"% — এই পেজটা খোলা রাখুন।";
        renderFrame(x,Math.min(elapsed,durationMs)/1000);
        if(elapsed<durationMs) requestAnimationFrame(frame);
        else rec.stop();
      })(t0);
    });
  }
  document.getElementById("animDownload").addEventListener("click",function(){
    var c=cards[animIdx],H=animH();
    recordVideo(1080,H,5500,function(x,t){
      drawAnimFrame(x,1080,H,c,Math.min(t,ANIM_LOOP-.01));
    },"shanto-raat-animated-card-"+(animIdx+1),"অ্যানিমেটেড কার্ডের ভিডিও তৈরি");
  });
  document.getElementById("animSlideshow").addEventListener("click",function(){
    var W=1080,H=1350,per=1.15,fade=.32,endDur=1.7;
    var bases=cards.map(function(c){
      var cv=document.createElement("canvas");cv.width=W;cv.height=H;
      paintPoster(cv.getContext("2d"),W,H,{
        art:c.art,focusY:c.focusY,layout:c.layout,bg:c.bg,bg2:c.bg2,
        accent:c.accent,ink:c.ink,tag:"থার্টি-ফার্স্ট নাইট সচেতনতা",
        headline:c.slogan,sub:c.sub,org:orgInput.value.trim(),
        foot:"সামাজিক সচেতনতা"
      });
      return cv;
    });
    var total=cards.length*per+endDur;
    recordVideo(W,H,Math.round(total*1000),function(x,t){
      x.fillStyle="#06101f";x.fillRect(0,0,W,H);
      if(t>=cards.length*per){
        var et=t-cards.length*per;
        var g=x.createLinearGradient(0,0,0,H);
        g.addColorStop(0,"#123a63");g.addColorStop(1,"#04101f");
        x.fillStyle=g;x.fillRect(0,0,W,H);
        var rnd=seeded(77);
        for(var i=0;i<90;i++){
          x.globalAlpha=.3+.6*Math.abs(Math.sin(et*1.8+i));
          x.fillStyle="#fbf6e7";
          x.beginPath();x.arc(rnd()*W,rnd()*H*.7,.9+rnd()*2,0,6.29);x.fill();
        }
        x.globalAlpha=easeOut(et/.7);
        drawBrandMark(x,W/2,H*.35,252,"#f0a04b","#fbf6e7");
        x.textAlign="center";
        x.fillStyle="#fbf6e7";x.font="700 104px "+DISPLAY_FONT;
        x.fillText("সামাজিক সচেতনতা",W/2,H*.55,W-150);
        x.fillStyle="#f0a04b";x.font="700 62px "+DISPLAY_FONT;
        x.fillText("এবার হোক শান্ত রাত",W/2,H*.55+104);
        x.fillStyle="rgba(251,246,231,.85)";x.font="500 40px "+BODY_FONT;
        x.fillText("samajiksochetonota.vercel.app",W/2,H*.55+190);
        x.globalAlpha=1;
        for(var b=0;b<3;b++){
          var bx=-180+((et*420)+b*430)%(W+360);
          drawBird(x,bx,H*.16+b*60+Math.sin(et*2+b)*14,1.1-b*.16,et*9+b*2,"rgba(251,246,231,.85)");
        }
        return;
      }
      var idx=Math.min(cards.length-1,Math.floor(t/per));
      var local=t-idx*per;
      var zoom=1+.03*easeOut(local/per);
      var bw=W*zoom,bh=H*zoom;
      x.drawImage(bases[idx],(W-bw)/2,(H-bh)/2,bw,bh);
      if(local>per-fade&&idx<cards.length-1){
        x.globalAlpha=easeOut((local-(per-fade))/fade);
        x.drawImage(bases[idx+1],0,0,W,H);
        x.globalAlpha=1;
      }
      for(var b2=0;b2<2;b2++){
        var bx2=-180+((t*380)+b2*520)%(W+360);
        drawBird(x,bx2,H*(.1+b2*.05)+Math.sin(t*2+b2*2)*14,1.05-b2*.15,t*9+b2*2.2,"rgba(8,18,32,.85)");
      }
    },"shanto-raat-all-cards-video","সব কার্ডের একসাথে ভিডিও তৈরি");
  });
})();
/* ---------- poster studio ---------- */
(function(){
  var cv=document.getElementById("posterCanvas");
  if(!cv) return;
  var x=cv.getContext("2d");
  var state={tpl:"bird",theme:"navy",motif:"bird",layout:"center",format:"portrait",size:100};
  var themes={
    navy:{bg:"#081c36",bg2:"#123a63",accent:"#f0a04b",ink:"#fbf6e7",sub:"rgba(251,246,231,.85)",soft:"rgba(251,246,231,.16)"},
    green:{bg:"#0a2e20",bg2:"#1d5c40",accent:"#e9b44c",ink:"#f6f0e2",sub:"rgba(246,240,226,.85)",soft:"rgba(246,240,226,.16)"},
    night:{bg:"#0b0e1a",bg2:"#232a4a",accent:"#e9b44c",ink:"#f7efdb",sub:"rgba(247,239,219,.85)",soft:"rgba(247,239,219,.16)"},
    maroon:{bg:"#3d1019",bg2:"#7a2432",accent:"#f2b04e",ink:"#f7ecdc",sub:"rgba(247,236,220,.88)",soft:"rgba(247,236,220,.18)"}
  };
  var templates={
    bird:{headline:"পাখির জন্য শান্ত রাত",sub:"আতশবাজির শব্দে পাখি বাসা ছাড়ে, ছানা হারায়। এই থার্টি-ফার্স্ট নাইট হোক শান্তির রাত।",motif:"bird",tag:"থার্টি-ফার্স্ট নাইট সচেতনতা"},
    noise:{headline:"শব্দদূষণ বন্ধ করুন",sub:"এক রাতের শব্দে শিশু, বৃদ্ধ ও রোগীর সারারাতের কষ্ট। আনন্দ হোক সবার জন্য নিরাপদ।",motif:"waves",tag:"শব্দদূষণ বিরোধী প্রচারণা"},
    lantern:{headline:"ফানুস নয়, নিরাপত্তা",sub:"ভেসে যাওয়া ফানুস ছাদে-গাছে আগুন ধরাতে পারে। ঝুঁকি নয়, সচেতনতাই হোক উদ্‌যাপন।",motif:"lantern",tag:"অগ্নি-নিরাপত্তা সচেতনতা"},
    neighbor:{headline:"প্রতিবেশীকে কষ্ট দেব না",sub:"প্রকৃত মুসলিম সে-ই, যার হাত ও জিহ্বা থেকে অন্যরা নিরাপদ থাকে। শান্ত রাতই সুন্দর রাত।",motif:"mosque",tag:"ইসলামের দৃষ্টিতে"}
  };
  var slogans=[
    "শব্দ নয়, শান্তি চাই","পাখির বাসা, আমাদের দায়িত্ব","ফানুস নয়, নিরাপত্তা",
    "প্রতিবেশীর ঘুম, আমার আমানত","অপচয় নয়, উপকার হোক","শান্ত রাত, সুন্দর সকাল",
    "আতশবাজি থামাও, প্রাণ বাঁচাও","নতুন বছর হোক প্রশান্তির"
  ];
  var sloganRow=document.getElementById("sloganRow");
  slogans.forEach(function(s){
    var b=document.createElement("button");
    b.type="button"; b.className="chip"; b.textContent=s;
    b.addEventListener("click",function(){
      document.getElementById("posterHeadline").value=s;
      draw();
    });
    sloganRow.appendChild(b);
  });
  function wrapText(text,maxW){
    var words=text.split(/\s+/).filter(Boolean), lines=[], line="";
    words.forEach(function(w){
      var test=line?line+" "+w:w;
      if(x.measureText(test).width>maxW&&line){ lines.push(line); line=w; }
      else line=test;
    });
    if(line) lines.push(line);
    return lines;
  }
  function draw(){
    var W=1080,H={square:1080,portrait:1350,tall:1440}[state.format]||1350;
    if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;}
    var th=themes[state.theme];
    var artMap={bird:"bird",waves:"sound",lantern:"lantern",mosque:"mosque",baby:"baby",elder:"elder",student:"student",rooftop:"rooftop"};
    var focusMap={bird:.02,waves:0,lantern:.02,mosque:.3,baby:.08,elder:.06,student:.04,rooftop:.04};
    paintPoster(x,W,H,{
      art:artMap[state.motif]||"bird",
      focusY:focusMap[state.motif],
      bg:th.bg,bg2:th.bg2,accent:th.accent,ink:th.ink,
      tag:templates[state.tpl].tag,
      headline:document.getElementById("posterHeadline").value.trim()||"শান্ত রাত চাই",
      sub:document.getElementById("posterSub").value.trim(),
      org:document.getElementById("posterOrg").value.trim()||"সামাজিক সচেতনতা",
      foot:document.getElementById("posterDate").value.trim()||"সামাজিক সচেতনতা",
      layout:state.layout==="bottom"?"overlay":"panel",
      align:state.layout==="left"?"left":"center",
      headScale:state.size/100
    });
  }
  function pressGroup(rowId,attr,fn){
    var row=document.getElementById(rowId);
    row.querySelectorAll("["+attr+"]").forEach(function(b){
      b.addEventListener("click",function(){
        row.querySelectorAll("["+attr+"]").forEach(function(o){ o.setAttribute("aria-pressed","false"); });
        b.setAttribute("aria-pressed","true");
        fn(b.getAttribute(attr));
      });
    });
  }
  pressGroup("tplRow","data-tpl",function(v){
    state.tpl=v;
    var t=templates[v];
    document.getElementById("posterHeadline").value=t.headline;
    document.getElementById("posterSub").value=t.sub;
    state.motif=t.motif;
    document.querySelectorAll("#motifRow [data-motif]").forEach(function(o){
      o.setAttribute("aria-pressed",o.getAttribute("data-motif")===t.motif?"true":"false");
    });
    draw();
  });
  pressGroup("themeRow","data-theme",function(v){ state.theme=v; draw(); });
  pressGroup("motifRow","data-motif",function(v){ state.motif=v; draw(); });
  pressGroup("layoutRow","data-layout",function(v){ state.layout=v; draw(); });
  pressGroup("formatRow","data-format",function(v){ state.format=v; draw(); });
  ["posterHeadline","posterSub","posterOrg","posterDate"].forEach(function(id){
    document.getElementById(id).addEventListener("input",draw);
  });
  document.getElementById("headlineSize").addEventListener("input",function(e){
    state.size=+e.target.value; draw();
  });
  document.getElementById("btnPosterDownload").addEventListener("click",function(){
    ensureDisplayFont().then(function(){ draw(); exportPoster(); });
  });
  function exportPoster(){
    cv.toBlob(function(b){ b?saveFile(b,"sochetonota-poster-"+cv.width+"x"+cv.height+".png"):toast("ছবি বানানো যায়নি।"); },"image/png");
  }
  document.getElementById("btnCaption").addEventListener("click",function(){
    var headline=document.getElementById("posterHeadline").value.trim();
    var sub=document.getElementById("posterSub").value.trim();
    var org=document.getElementById("posterOrg").value.trim();
    var caption=headline+"\n\n"+sub+"\n\nআসুন, এই থার্টি-ফার্স্ট নাইটে আতশবাজি ও ফানুস থেকে বিরত থাকি — পাখি, শিশু, বৃদ্ধ ও রোগীদের শান্তির জন্য।"+
      (org?"\n\n— "+org:"")+
      "\n\n#শান্তরাত #থার্টিফার্স্টনাইট #শব্দদূষণবন্ধকরুন #পাখিবাঁচান #সামাজিকসচেতনতা";
    copy(caption);
  });
  document.addEventListener("cardfontchange",draw);
  ensureDisplayFont().then(draw);
  onArtReady(draw);
  draw();
})();

/* ---------- pledge card ---------- */
var pledgeList=["আতশবাজি ফোটাব না","ফানুস ওড়াব না","প্রতিবেশীর ঘুম ভাঙাব না","পরিবারকে শান্ত রাতে রাজি করাব","বাজির টাকা উপকারে দেব","পোস্টার শেয়ার করে সচেতন করব","মাদক-অশ্লীলতা থেকে দূরে থাকব","নতুন বছর দোয়া দিয়ে শুরু করব","সকালে পাখির জন্য পানি রাখব"];
var picked=pledgeList.slice(0,3);
var pledgeWrap=document.getElementById("pledgeWrap");
pledgeWrap.innerHTML=pledgeList.map(function(p,i){
  return '<button class="pledge" type="button" aria-pressed="'+(i<3?"true":"false")+'" data-p="'+i+'">'+p+'</button>';
}).join("");
document.getElementById("pledgeCount").textContent="(৩/৩ বেছে নিয়েছেন)";
pledgeWrap.querySelectorAll("[data-p]").forEach(function(btn){
  btn.addEventListener("click",function(){
    var p=pledgeList[+btn.getAttribute("data-p")];
    var idx=picked.indexOf(p);
    if(idx>=0){ picked.splice(idx,1); btn.setAttribute("aria-pressed","false"); }
    else{
      if(picked.length>=3){
        var first=picked.shift();
        pledgeWrap.querySelectorAll("[data-p]").forEach(function(b){
          if(pledgeList[+b.getAttribute("data-p")]===first)b.setAttribute("aria-pressed","false");
        });
      }
      picked.push(p); btn.setAttribute("aria-pressed","true");
    }
    document.getElementById("pledgeCount").textContent="("+bn(picked.length)+"/৩ বেছে নিয়েছেন)";
    drawCard();
  });
});
document.getElementById("nameInput").addEventListener("input",drawCard);

var cardThemes={
  navy:{bg:"#07182e",bg2:"#123a63",accent:"#f0a04b"},
  green:{bg:"#06231a",bg2:"#14532d",accent:"#e9b44c"},
  night:{bg:"#0b0e1a",bg2:"#232a4a",accent:"#e9b44c"},
  maroon:{bg:"#380d16",bg2:"#7a2432",accent:"#f2b04e"}
};
var cardThemeName="navy",cardLayoutName="banner",cardFormatH=1350;
function drawCard(){
  var c=document.getElementById("cardCanvas"),x=c.getContext("2d");
  if(c.height!==cardFormatH) c.height=cardFormatH;
  var W=1080,H=c.height;
  var th=cardThemes[cardThemeName]||cardThemes.navy;
  var bg=th.bg,accent=th.accent,ink="#fbf6e7";
  var sc=H/1350;
  var g=x.createLinearGradient(0,0,0,H);
  g.addColorStop(0,th.bg2);g.addColorStop(.45,bg);g.addColorStop(1,bg);
  x.fillStyle=g;x.fillRect(0,0,W,H);
  /* balanced spacing: badge 56-128, name 672, intro 724, rows 756-1106,
     slogan 1196, brand 1272, bottom padding ~65 (at 1080x1350) */
  var nameY=Math.round(672*sc),introY=Math.round(724*sc);
  var rowsTop=Math.round(756*sc),rowH=Math.round(106*sc),gap=Math.round(20*sc);
  var sloganY=Math.round(1196*sc),brandY=Math.round(1272*sc);
  if(cardLayoutName==="overlay"){
    if(!drawCover(x,ART.bird,0,0,W,H,.04)) paintNightBackdrop(x,W,H,bg,th.bg2,accent,ink,97);
    var shade=x.createLinearGradient(0,0,0,H);
    shade.addColorStop(0,"rgba(3,10,20,.30)");
    shade.addColorStop(Math.max(.1,(nameY-330)/H),"rgba(3,10,20,0)");
    shade.addColorStop(Math.max(.2,(nameY-120)/H),hexA(bg,.62));
    shade.addColorStop(Math.min(.98,(rowsTop+40)/H),hexA(bg,.94));
    shade.addColorStop(1,hexA(bg,.98));
    x.fillStyle=shade;x.fillRect(0,0,W,H);
  }else if(cardLayoutName==="minimal"){
    paintNightBackdrop(x,W,H,bg,th.bg2,accent,ink,97);
    paintCrescent(x,W-196,Math.round(238*sc),Math.round(68*sc),"#f6e7bd");
    paintBranch(x,W/2,nameY-Math.round(178*sc),.95*sc,"#2f7a4d",false);
    paintDetailedBird(x,W/2,nameY-Math.round(278*sc),.82*sc,"#2e5f7a","#f3e2c2",accent,{sleeping:true});
  }else{
    if(!drawCover(x,ART.bird,0,0,W,nameY+Math.round(30*sc),0)) paintNightBackdrop(x,W,nameY,bg,th.bg2,accent,ink,97);
    var fade=x.createLinearGradient(0,nameY-Math.round(282*sc),0,nameY-Math.round(54*sc));
    fade.addColorStop(0,hexA(bg,0));fade.addColorStop(.55,hexA(bg,.8));fade.addColorStop(1,hexA(bg,1));
    x.fillStyle=fade;x.fillRect(0,nameY-Math.round(282*sc),W,H-nameY+Math.round(282*sc));
    var glow=x.createRadialGradient(W/2,nameY-30,20,W/2,nameY-30,W*.66);
    glow.addColorStop(0,hexA(accent,.15));glow.addColorStop(1,hexA(accent,0));
    x.fillStyle=glow;x.fillRect(0,0,W,H);
  }
  var topShade2=x.createLinearGradient(0,0,0,Math.round(215*sc));
  topShade2.addColorStop(0,"rgba(4,14,26,.55)");topShade2.addColorStop(1,"rgba(4,14,26,0)");
  x.fillStyle=topShade2;x.fillRect(0,0,W,Math.round(215*sc));
  paintBadge(x,"থার্টি-ফার্স্ট নাইট · আমার অঙ্গীকার",Math.round(92*sc),accent,"center",sc);
  var name=document.getElementById("nameInput").value.trim()||"আপনার নাম";
  x.textAlign="center";x.textBaseline="alphabetic";
  var nameSize=Math.round(110*sc);
  x.font="700 "+nameSize+"px "+DISPLAY_FONT;
  while(x.measureText(name).width>W-168&&nameSize>54){nameSize-=6;x.font="700 "+nameSize+"px "+DISPLAY_FONT;}
  x.fillStyle=ink;
  x.shadowColor="rgba(0,0,0,.5)";x.shadowBlur=22;x.shadowOffsetY=6;
  x.fillText(name,W/2,nameY);
  x.shadowColor="transparent";x.shadowBlur=0;x.shadowOffsetY=0;
  x.fillStyle="rgba(251,246,231,.9)";x.font="500 "+Math.round(42*sc)+"px "+BODY_FONT;
  x.fillText("এই রাতে আমি অঙ্গীকার করছি —",W/2,introY);
  var defaults=["আতশবাজি ফোটাব না","ফানুস ওড়াব না","প্রতিবেশীর ঘুম ভাঙাব না"];
  var list=picked.length?picked.slice(0,3):defaults;
  while(list.length<3)list.push(defaults[list.length]);
  list.forEach(function(pl,i2){
    var y=rowsTop+i2*(rowH+gap);
    var rowG=x.createLinearGradient(84,y,W-84,y+rowH);
    rowG.addColorStop(0,"rgba(255,255,255,.14)");rowG.addColorStop(1,"rgba(255,255,255,.045)");
    x.fillStyle=rowG;rrPath(x,84,y,W-168,rowH,Math.round(30*sc));x.fill();
    x.strokeStyle="rgba(251,246,231,.1)";x.lineWidth=1.4;
    rrPath(x,85,y+1,W-170,rowH-2,Math.round(30*sc));x.stroke();
    x.fillStyle=hexA(accent,.18);x.beginPath();x.arc(158,y+rowH/2,39*sc,0,6.29);x.fill();
    drawLineIcon(x,i2,158,y+rowH/2,.8*sc,accent);
    x.textAlign="left";x.textBaseline="middle";x.fillStyle=ink;
    var fs=Math.round(46*sc);x.font="600 "+fs+"px "+BODY_FONT;
    while(x.measureText(pl).width>W-404&&fs>30){fs-=2;x.font="600 "+fs+"px "+BODY_FONT;}
    x.fillText(pl,232,y+rowH/2+2,W-404);
    x.fillStyle=accent;x.font="700 "+Math.round(36*sc)+"px "+BODY_FONT;x.textAlign="right";
    x.fillText(bn(i2+1),W-118,y+rowH/2+2);
    x.textBaseline="alphabetic";
  });
  x.textAlign="center";x.fillStyle=ink;
  x.font="700 "+Math.round(76*sc)+"px "+DISPLAY_FONT;
  x.shadowColor="rgba(0,0,0,.4)";x.shadowBlur=16;x.shadowOffsetY=4;
  var s1="শব্দ নয়, ",s2="শান্তি চাই।";
  var sw=x.measureText(s1).width+x.measureText(s2).width;
  x.textAlign="left";
  x.fillText(s1,W/2-sw/2,sloganY);
  x.fillStyle=accent;
  x.fillText(s2,W/2-sw/2+x.measureText(s1).width,sloganY);
  x.shadowColor="transparent";x.shadowBlur=0;x.shadowOffsetY=0;
  var brand="সামাজিক সচেতনতা";
  x.font="700 "+Math.round(38*sc)+"px "+BODY_FONT;
  var bw=Math.min(x.measureText(brand).width,W-260);
  var logoW=Math.round(66*sc),brandGap=Math.round(16*sc);
  var brandX=W/2-(logoW+brandGap+bw)/2;
  drawBrandMark(x,brandX+logoW/2,brandY-Math.round(14*sc),Math.round(54*sc),accent,ink);
  x.textAlign="left";x.fillStyle="rgba(251,246,231,.88)";
  x.fillText(brand,brandX+logoW+brandGap,brandY,W-260);
  x.textAlign="center";
}
ensureDisplayFont().then(drawCard);
onArtReady(drawCard);
drawCard();
document.getElementById("btnDownload").addEventListener("click",function(){
  ensureDisplayFont().then(function(){ drawCard(); exportCard(); });
});
function exportCard(){
  var c=document.getElementById("cardCanvas");
  c.toBlob(function(b){ b?saveFile(b,"shanto-raat-ongikar-card-"+c.width+"x"+c.height+".png"):toast("ছবি বানানো যায়নি।"); },"image/png");
}


/* ---------- card design options: font / theme / layout / size ---------- */
function wirePress(rowId,attr,fn){
  var row=document.getElementById(rowId); if(!row) return;
  row.querySelectorAll("["+attr+"]").forEach(function(b){
    b.addEventListener("click",function(){
      row.querySelectorAll("["+attr+"]").forEach(function(o){o.setAttribute("aria-pressed","false");});
      b.setAttribute("aria-pressed","true");
      fn(b.getAttribute(attr));
    });
  });
}
wirePress("cardThemeRow","data-cardtheme",function(v){cardThemeName=v;drawCard();});
wirePress("cardLayoutRow","data-cardlayout",function(v){cardLayoutName=v;drawCard();});
wirePress("cardFormatRow","data-cardformat",function(v){cardFormatH=+v;drawCard();});
document.querySelectorAll(".font-row [data-fontmode]").forEach(function(b){
  b.addEventListener("click",function(){
    var mode=b.getAttribute("data-fontmode");
    document.querySelectorAll(".font-row [data-fontmode]").forEach(function(o){
      o.setAttribute("aria-pressed",o.getAttribute("data-fontmode")===mode?"true":"false");
    });
    applyCardFont(mode);
    drawCard();
    document.dispatchEvent(new Event("cardfontchange"));
    ensureDisplayFont().then(function(){
      drawCard();
      document.dispatchEvent(new Event("cardfontchange"));
    });
  });
});

/* ---------- pledge card caption copy ---------- */
(function(){
  var btn=document.getElementById("btnCardCaption"); if(!btn) return;
  btn.addEventListener("click",function(){
    var name=document.getElementById("nameInput").value.trim();
    var list=picked.length?picked:["আতশবাজি ফোটাব না","ফানুস ওড়াব না","প্রতিবেশীর ঘুম ভাঙাব না"];
    var caption="এই থার্টি-ফার্স্ট নাইটে আমার অঙ্গীকার:\n"+
      list.map(function(p,i){ return bn(i+1)+". "+p; }).join("\n")+
      "\n\nএক রাতের শব্দে পাখি বাসা হারায়, শিশু-বৃদ্ধ-রোগীর ঘুম ভাঙে। আসুন, নতুন বছরটা শুরু করি শান্তিতে।"+
      (name?"\n\n— "+name:"")+
      "\n\n#শান্তরাত #থার্টিফার্স্টনাইট #শব্দদূষণবন্ধকরুন #পাখিবাঁচান #সামাজিকসচেতনতা";
    var ok=document.getElementById("cardCopyOk");
    function done(){ ok.textContent="ক্যাপশন কপি হয়েছে — ফেসবুকে পেস্ট করুন।"; }
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(caption).then(done,function(){ fallback(); });
    }else fallback();
    function fallback(){
      var ta=document.createElement("textarea");
      ta.value=caption; ta.style.position="fixed"; ta.style.opacity="0";
      document.body.appendChild(ta); ta.select();
      try{ document.execCommand("copy"); done(); }
      catch(e){ ok.textContent="কপি করা যায়নি — লেখাটা নিজে লিখে নিন।"; }
      ta.remove();
    }
  });
})();


})();
