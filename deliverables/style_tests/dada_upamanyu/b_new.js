/* ===== Dada + folk-painting scroll (new characters) ===== */
const rnd=mk;
let BD={sents:[{s:0,e:4,text:''},{s:4,e:8,text:''}],dur:8,tail:3};
const OUT='#1c100a',SKN='#d99a5b';
const bease=x=>x<=0?0:x>=1?1:x*x*(3-2*x),blerp=(a,b,k)=>a+(b-a)*k,bcl=(x,a,b)=>Math.max(a,Math.min(b,x));
function ol(fn,fill,lw){g.fillStyle=fill;fn();g.fill();g.strokeStyle=OUT;g.lineWidth=lw||5;g.lineJoin='round';fn();g.stroke()}
const ell=(x,y,rx,ry,r)=>()=>{g.beginPath();g.ellipse(x,y,rx,ry,r||0,0,7)};
const poly=pts=>()=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()};
function arm(x0,y0,x1,y1,w,col){g.lineCap='round';g.strokeStyle=OUT;g.lineWidth=w+8;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle=col||SKN;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()}
function pface(x,y,r,closed,mouth){ol(ell(x,y,r,r*1.1),SKN);
 [-1,1].forEach(s=>{const ex=x+s*r*.42,ey=y-r*.05;if(closed){g.strokeStyle=OUT;g.lineWidth=4;g.beginPath();g.arc(ex,ey,r*.2,.2,2.9);g.stroke()}else{ol(ell(ex,ey,r*.26,r*.15),'#fff',3);g.fillStyle=OUT;g.beginPath();g.arc(ex,ey,r*.09,0,7);g.fill()}g.strokeStyle=OUT;g.lineWidth=5;g.beginPath();g.moveTo(ex-r*.26,ey-r*.26);g.quadraticCurveTo(ex,ey-r*.38,ex+r*.26,ey-r*.26);g.stroke()});
 g.strokeStyle=OUT;g.lineWidth=4;g.beginPath();g.moveTo(x-r*.2,y+r*.42);g.quadraticCurveTo(x,y+r*.42+(mouth==null?6:mouth),x+r*.2,y+r*.42);g.stroke()}
function pBoy(x,y,s,pose,t,arms,closed){g.save();g.translate(x,y);g.scale(s,s);const sit=pose=='sit';
 if(sit){ol(poly([[-78,0],[-46,-38],[46,-38],[78,0]]),'#f0b323');ol(poly([[-34,-38],[-30,-112],[30,-112],[34,-38]]),SKN)}
 else{ol(poly([[-26,0],[-22,-80],[22,-80],[26,0],[7,0],[0,-52],[-7,0]]),'#f0b323');ol(poly([[-32,-80],[-28,-152],[28,-152],[32,-80]]),SKN)}
 const ty=sit?-112:-152;g.strokeStyle='#fff';g.lineWidth=4;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-18,ty+18+i*12);g.lineTo(18,ty+18+i*12);g.stroke()}
 if(arms=='pray'){arm(-30,ty+6,-6,ty+36,18);arm(30,ty+6,6,ty+36,18);ol(ell(0,ty+40,12,14),SKN,3)}
 else if(arms=='bowl'){arm(-30,ty+6,-50,ty+60,18);arm(30,ty+6,70,ty+34,18);ol(ell(80,ty+34,28,11),'#8a5a2a',4);g.fillStyle='#2a160c';g.beginPath();g.ellipse(80,ty+32,21,6,0,0,7);g.fill()}
 else if(arms=='up'){arm(-30,ty+6,-72,ty-44,18);arm(30,ty+6,72,ty-44,18)}
 else{arm(-30,ty+6,-40,ty+64,18);arm(30,ty+6,40,ty+64,18)}
 const hy=ty-40;ol(()=>{g.beginPath();g.arc(0,hy-4,38,Math.PI*1.02,Math.PI*1.98)},'#1a0f0a',3);pface(0,hy,34,closed,6);ol(ell(3,hy-48,13,13),'#1a0f0a',3);
 g.strokeStyle='#fff';g.lineWidth=3;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-12,hy-22+i*5);g.lineTo(12,hy-22+i*5);g.stroke()}g.restore()}
function pMother(x,y,s,arms,t){g.save();g.translate(x,y);g.scale(s,s);
 ol(poly([[-60,0],[-34,-150],[34,-150],[60,0]]),'#c8362b');g.strokeStyle='#e8a317';g.lineWidth=8;g.beginPath();g.moveTo(-60,-6);g.lineTo(60,-6);g.stroke();g.lineWidth=5;for(let i=0;i<4;i++){g.beginPath();g.moveTo(-40+i*26,-40);g.lineTo(-36+i*26,-110);g.stroke()}
 if(arms=='point'){arm(-30,-130,-122,-190,18,SKN);arm(30,-130,40,-70,18,SKN)}
 else{arm(-30,-130,-56,-84,18,SKN);arm(30,-130,56,-84,18,SKN);ol(ell(0,-76,30,26),'#a8683a',4);g.fillStyle='#2a160c';g.beginPath();g.ellipse(0,-90,22,6,0,0,7);g.fill()}
 const hy=-186;ol(ell(0,hy,38,42),'#c8362b');ol(ell(0,hy+4,26,30),SKN,3);[-1,1].forEach(q=>{ol(ell(q*10,hy,6,4),'#fff',2);g.fillStyle=OUT;g.beginPath();g.arc(q*10,hy,2.2,0,7);g.fill()});g.fillStyle='#c8362b';g.beginPath();g.arc(0,hy-14,3.5,0,7);g.fill();
 g.strokeStyle=OUT;g.lineWidth=3;g.beginPath();g.moveTo(-6,hy+14);g.quadraticCurveTo(0,hy+17,6,hy+14);g.stroke();g.strokeStyle='#e8a317';g.lineWidth=6;g.beginPath();g.ellipse(0,hy,38,42,0,Math.PI*.1,Math.PI*.9);g.stroke();g.restore()}
function pElephant(x,y,s,t,indra){g.save();g.translate(x,y);g.scale(s,s);const WH='#ece8e0';
 [-90,-50,60,100].forEach(lx=>ol(()=>{g.beginPath();g.rect(lx-17,-70,34,70)},WH));ol(ell(0,-130,150,90),WH);
 ol(poly([[-92,-190],[92,-190],[104,-110],[-104,-110]]),'#c8362b');g.strokeStyle='#e8a317';g.lineWidth=8;g.beginPath();g.moveTo(-104,-110);g.lineTo(104,-110);g.stroke();for(let i=-3;i<=3;i++)ol(ell(i*28,-150,8,8),'#e8a317',3);
 ol(ell(160,-170,60,64),WH);ol(ell(128,-168,38,56,-.2),'#d8d2c8');
 g.lineCap='round';g.strokeStyle=OUT;g.lineWidth=40;g.beginPath();g.moveTo(200,-150);g.quadraticCurveTo(250,-90+Math.sin(t*2)*10,214,-30);g.stroke();g.strokeStyle=WH;g.lineWidth=30;g.beginPath();g.moveTo(200,-150);g.quadraticCurveTo(250,-90+Math.sin(t*2)*10,214,-30);g.stroke();
 g.strokeStyle=OUT;g.lineWidth=16;g.beginPath();g.moveTo(190,-130);g.quadraticCurveTo(250,-120,262,-170);g.stroke();g.strokeStyle='#fff8e8';g.lineWidth=9;g.beginPath();g.moveTo(190,-130);g.quadraticCurveTo(250,-120,262,-170);g.stroke();
 ol(ell(176,-186,7,7),'#fff',2);g.fillStyle=OUT;g.beginPath();g.arc(178,-186,3.5,0,7);g.fill();ol(poly([[140,-226],[160,-262],[180,-226]]),'#e8a317');
 if(indra){ol(poly([[-30,-190],[-24,-290],[30,-290],[36,-190]]),'#e8b383');ol(poly([[-34,-190],[40,-190],[46,-160],[-40,-160]]),'#f0b323');ol(ell(2,-330,30,34),'#e8b383');
  ol(poly([[-24,-352],[-26,-392],[-10,-374],[2,-404],[14,-374],[30,-392],[28,-352]]),'#e8a317');[-1,1].forEach(q=>{ol(ell(2+q*11,-332,5,3),'#fff',2);g.fillStyle=OUT;g.beginPath();g.arc(2+q*11,-332,1.8,0,7);g.fill()});
  arm(30,-270,80,-330,16,'#e8b383');g.strokeStyle=OUT;g.lineWidth=14;g.beginPath();g.moveTo(80,-330);g.lineTo(80,-420);g.stroke();g.strokeStyle='#e8e8f4';g.lineWidth=8;g.beginPath();g.moveTo(80,-330);g.lineTo(80,-420);g.stroke();
  [-18,0,18].forEach(vx=>ol(poly([[80+vx-6,-420],[80+vx,-452+Math.abs(vx)*.6],[80+vx+6,-420]]),'#e8e8f4',3))}
 g.restore()}
function pShiva(x,y,s,t,halo){g.save();g.translate(x,y);g.scale(s,s);
 if(halo){ol(ell(0,-250,150,150),'#f6d36a',6);g.strokeStyle='#e8a317';g.lineWidth=6;for(let i=0;i<16;i++){const a=i/16*6.283+t*.2;g.beginPath();g.moveTo(Math.cos(a)*158,-250+Math.sin(a)*158);g.lineTo(Math.cos(a)*190,-250+Math.sin(a)*190);g.stroke()}}
 const B='#8ea8cc';ol(poly([[-64,0],[-50,-130],[50,-130],[64,0]]),'#e07a1c');g.strokeStyle=OUT;g.lineWidth=7;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(i*14,-122);g.lineTo(i*15+(i%2?5:-5),-70+Math.abs(i)*4);g.stroke()}
 ol(poly([[-54,-130],[-72,-250],[-52,-300],[52,-300],[72,-250],[54,-130]]),B);g.strokeStyle='#fff';g.lineWidth=5;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-34,-250+i*16);g.lineTo(34,-250+i*16);g.stroke()}
 g.fillStyle='#5a2a12';for(let i=0;i<9;i++){const a=.3+i*.28;g.beginPath();g.arc(Math.cos(a)*36,-300+Math.sin(a)*34,6,0,7);g.fill()}
 g.strokeStyle=OUT;g.lineWidth=18;g.beginPath();g.arc(0,-306,40,.3,2.85);g.stroke();g.strokeStyle='#2f7a4a';g.lineWidth=11;g.beginPath();g.arc(0,-306,40,.3,2.85);g.stroke();ol(ell(-34,-282,14,10,.5),'#2f7a4a',3);
 arm(-54,-286,-110,-340,26,B);ol(ell(-112,-344,15,18),B,4);arm(54,-286,100,-230,26,B);
 g.lineCap='round';g.strokeStyle=OUT;g.lineWidth=12;g.beginPath();g.moveTo(104,-120);g.lineTo(104,-520);g.stroke();g.strokeStyle='#d9a93a';g.lineWidth=6;g.beginPath();g.moveTo(104,-120);g.lineTo(104,-520);g.stroke();
 [[OUT,12],['#d9a93a',6]].forEach(([c,w])=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(80,-500);g.quadraticCurveTo(80,-546,104,-546);g.quadraticCurveTo(128,-546,128,-500);g.moveTo(104,-546);g.lineTo(104,-576);g.stroke()});ol(ell(104,-218,15,15),B,4);
 ol(ell(0,-346,40,44),B);ol(()=>{g.beginPath();g.arc(0,-356,43,Math.PI*1.04,Math.PI*1.96)},'#1a0f0a',3);ol(ell(2,-410,16,26),'#1a0f0a',3);g.strokeStyle='#f6f0d8';g.lineWidth=6;g.beginPath();g.arc(2,-420,15,.8,5.5);g.stroke();
 g.strokeStyle='#1a0f0a';g.lineWidth=11;[-1,1].forEach(q=>{g.beginPath();g.moveTo(q*36,-360);g.quadraticCurveTo(q*60,-330,q*54,-290);g.stroke()});
 [-1,1].forEach(q=>{g.strokeStyle=OUT;g.lineWidth=5;g.beginPath();g.arc(q*16,-346,8,.15,3.0);g.stroke()});g.fillStyle='#c8362b';g.beginPath();g.ellipse(0,-368,3.5,8,0,0,7);g.fill();
 g.strokeStyle=OUT;g.lineWidth=4;g.beginPath();g.moveTo(-8,-326);g.quadraticCurveTo(0,-318,8,-326);g.stroke();g.restore()}
function milk(top,t,amp){ol(()=>{g.beginPath();g.moveTo(80,top);for(let x=80;x<=1000;x+=20)g.lineTo(x,top+Math.sin(x*.03+t*2)*amp);g.lineTo(1000,1470);g.lineTo(80,1470);g.closePath()},'#fff8ea',6);g.strokeStyle='#8fb4e0';g.lineWidth=4;for(let r=0;r<3;r++){g.beginPath();for(let x=80;x<=1000;x+=20){const y=top+40+r*46+Math.sin(x*.03+t*2+r)*amp;x==80?g.moveTo(x,y):g.lineTo(x,y)}g.stroke()}}
function lotus(x,y,s,t){g.save();g.translate(x,y+Math.sin(t*1.5+x)*3);g.scale(s,s);for(let i=-2;i<=2;i++){g.save();g.rotate(i*.34);ol(ell(0,-26,12,28),'#f08aa8',3);g.restore()}ol(ell(0,-8,10,6),'#e8a317',3);g.restore()}
function pCow(x,y,s,flip,t){g.save();g.translate(x,y);g.scale(s*(flip||1),s);ol(poly([[-50,0],[-46,-50],[-34,-50],[-32,0]]),'#f4f0e8',4);ol(poly([[34,0],[38,-50],[50,-50],[52,0]]),'#f4f0e8',4);ol(ell(0,-80,70,44),'#f4f0e8');ol(ell(-20,-84,16,12),'#2a2420',3);ol(ell(70,-100,34,28,.3),'#f4f0e8');g.strokeStyle=OUT;g.lineWidth=5;g.beginPath();g.moveTo(66,-124);g.quadraticCurveTo(74,-146,90,-146);g.stroke();ol(ell(86,-96,4,4),'#fff',2);g.fillStyle=OUT;g.beginPath();g.arc(87,-96,2,0,7);g.fill();g.beginPath();g.moveTo(-70,-92);g.quadraticCurveTo(-100,-80,-94,-30);g.stroke();g.restore()}
function cloud(x,y,s){g.save();g.translate(x,y);g.scale(s,s);[[0,0,70,44],[-60,12,50,34],[64,14,56,36]].forEach(([a,b,c,d])=>ol(ell(a,b,c,d),'#fffaf0',4));g.restore()}
function banner(txt,x,y){ol(poly([[x-250,y-56],[x+250,y-56],[x+296,y],[x+250,y+56],[x-250,y+56],[x-296,y]]),'#f6e3b0',6);g.font='bold 80px FreeSans, sans-serif';g.textAlign='center';g.fillStyle=OUT;g.fillText(txt,x,y+26)}
function bubble(x,y,w,h,txt,tx,ty){ol(ell(x,y,w,h),'#fffaf0',5);ol(poly([[x-20,y+h-14],[tx,ty],[x+24,y+h-16]]),'#fffaf0',5);g.font='bold 66px FreeSans, sans-serif';g.textAlign='center';g.fillStyle=OUT;g.fillText(txt,x,y+22)}
function ground(col){g.fillStyle=col;g.fillRect(90,1230,900,210);g.strokeStyle=OUT;g.lineWidth=5;g.beginPath();g.moveTo(90,1230);g.lineTo(990,1230);g.stroke()}
function rays(col,cx,cy,t,n){g.save();g.translate(cx,cy);for(let i=0;i<n;i++){g.rotate(Math.PI*2/n);g.fillStyle=typeof col=='function'?col(i):col;g.beginPath();g.moveTo(0,0);g.lineTo(900,-44);g.lineTo(900,44);g.closePath();g.fill()}g.restore()}
function lingamIcon(x,y,s,t,gl){g.save();g.translate(x,y);g.scale(s,s);if(gl)glow2(0,-30,150,'rgba(255,230,140,.6)');ol(poly([[-60,0],[60,0],[70,24],[-70,24]]),'#a8a8b0',4);ol(ell(0,-40,28,50),'#1c1c24',4);g.restore()}
function glow2(x,y,r,col){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col);q.addColorStop(1,'rgba(255,230,140,0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
const PANEL=[null,
 (p,t)=>{g.fillStyle='#c8362b';g.fillRect(90,160,900,1280);rays(i=>i%2?'#e8a317':'#d9531e',540,780,t,24);ol(ell(540,780,176,176),'#f6d36a',6);pBoy(540,1340,3.6,'stand',t,'pray',false);banner('उपमन्यु',540,330)},
 (p,t)=>{g.fillStyle='#e8c27a';g.fillRect(90,160,900,1280);cloud(240,300,.8);ground('#5a8a3a');ol(poly([[130,1010],[360,800],[590,1010]]),'#8a5a2a');for(let i=0;i<8;i++){g.strokeStyle=OUT;g.lineWidth=3;g.beginPath();g.moveTo(200+i*30,945-i*4);g.lineTo(160+i*40,1008);g.stroke()}ol(poly([[160,1010],[560,1010],[560,1240],[160,1240]]),'#d9a56a');ol(poly([[300,1100],[420,1100],[420,1240],[300,1240]]),'#3a2210');
  pMother(810,1300,2.2,'pot',t);pBoy(590,1320,2.5,'stand',t,'bowl',false);for(let i=0;i<3;i++){const u=((t*.9+i/3)%1);g.fillStyle='rgba(120,180,240,'+(1-u)+')';g.beginPath();g.ellipse(578+i*10,858+u*80,5,8,0,0,7);g.fill()}},
 (p,t)=>{g.fillStyle='#4a78c8';g.fillRect(90,160,900,1280);cloud(300,320,1);cloud(780,250,.8);ol(poly([[500,1240],[800,560],[1100,1240]]),'#3f8a4a');ol(poly([[660,1240],[860,830],[1090,1240]]),'#2f6a3a');lingamIcon(830,830,.9,t,true);ground('#5a8a3a');pMother(310,1310,2.5,'point',t);pBoy(640,1330,2.3,'stand',t,'down',false)},
 (p,t)=>{g.fillStyle='#27408b';g.fillRect(90,160,900,1280);rays(i=>'rgba(246,211,106,'+(.2+.1*Math.sin(t*3+i))+')',540,820,t,20);const s=blerp(1.7,2.2,p);lingamIcon(540,980,s,t,true);ol(poly([[420,1060],[420,820]]),'#d9a93a',6);pBoy(540,1400,2.2,'stand',t,'pray',false)},
 (p,t)=>{g.fillStyle='#1e2a5a';g.fillRect(90,160,900,1280);const R=rnd(3);for(let i=0;i<40;i++){g.fillStyle='rgba(255,243,216,'+(.4+.6*Math.abs(Math.sin(t+i)))+')';g.beginPath();g.arc(120+R()*840,180+R()*500,2+R()*2,0,7);g.fill()}const a=t*.5;ol(ell(280,330+Math.sin(a)*30,70,70),'#f6d36a',5);ol(ell(800,350-Math.sin(a)*30,56,56),'#f4f0e8',5);ground('#2f5a3a');
  ol(poly([[470,1240],[500,820],[590,820],[620,1240]]),'#6a3a1a');ol(ell(540,700,300,210),'#2f7a4a');ol(ell(400,780,150,110),'#3a8a56');ol(ell(700,790,160,110),'#3a8a56');pBoy(540,1300,2.6,'sit',t,'pray',true);
  for(let i=0;i<8;i++){const a2=i/8*6.283+t*.4,fx=540+Math.cos(a2)*260,fy=1280+Math.sin(a2)*40;g.fillStyle='rgba(255,150,40,.95)';g.beginPath();g.moveTo(fx,fy-44);g.quadraticCurveTo(fx+16,fy-10,fx,fy);g.quadraticCurveTo(fx-16,fy-10,fx,fy-44);g.fill()}},
 (p,t)=>{g.fillStyle='#e8a317';g.fillRect(90,160,900,1280);rays(i=>i%2?'rgba(255,255,255,.16)':'rgba(255,255,255,0)',540,780,t,18);cloud(240,320,1.1);cloud(820,560,.9);ground('#5a8a3a');const e=bease(p*1.3);pElephant(blerp(80,400,e),blerp(500,800,e),1.35,t,true);pBoy(810,1330,2.5,'stand',t,'pray',false);bubble(300,300,210,84,'वर माँगो',320,420)},
 (p,t)=>{g.fillStyle='#e8a317';g.fillRect(90,160,900,1280);rays(i=>i%2?'rgba(255,255,255,.16)':'rgba(255,255,255,0)',540,780,t,18);cloud(820,330,.9);ground('#5a8a3a');pElephant(400,800,1.35,t,true);pBoy(800,1330,2.5,'stand',t,'pray',false);
  ol(ell(710,1010,10,10),'#fffaf0',4);ol(ell(745,960,16,16),'#fffaf0',4);ol(ell(800,730,150,130),'#fffaf0',5);lingamIcon(800,770,.9,t,true)},
 (p,t)=>{g.fillStyle='#e8a317';g.fillRect(90,160,900,1280);const f=bease((p-.36)/.14);
  if(p<.42){rays(i=>i%2?'rgba(255,255,255,.16)':'rgba(255,255,255,0)',540,780,t,18);ground('#5a8a3a');pElephant(400,800,1.35,t,true);pBoy(800,1330,2.5,'stand',t,'pray',false)}
  else{g.fillStyle='#4a78c8';g.fillRect(90,160,900,1280);rays(i=>i%2?'rgba(255,255,255,.18)':'rgba(255,255,255,0)',540,700,t,18);milk(blerp(1440,1130,bease((p-.5)/.45)),t,10);pShiva(540,1180,blerp(1.0,1.45,f),t,true);pBoy(210,1380,1.8,'stand',t,'pray',false)}
  const k=Math.max(0,1-Math.abs(p-.42)/.07);if(k>0){g.fillStyle='rgba(255,255,255,'+k+')';g.fillRect(90,160,900,1280)}},
 (p,t)=>{g.fillStyle='#4a78c8';g.fillRect(90,160,900,1280);rays(i=>i%2?'rgba(255,255,255,.18)':'rgba(255,255,255,0)',540,520,t,18);cloud(250,300,1);cloud(830,300,.9);pShiva(540,760,1.05,t,true);milk(860,t,12);pCow(210,980,1.2,1,t);pCow(880,990,1.1,-1,t);[260,420,660,800].forEach((x,i)=>lotus(x,1020+(i%2)*40,1.2,t));
  pBoy(540,1200,2.5,'stand',t,'up',false);milk(1090,t+1,10);ol(ell(180,1150,36,14),'#8a5a2a',4);g.fillStyle='#fff8ea';g.beginPath();g.ellipse(180,1146,28,8,0,0,7);g.fill()}
];
function wrapB(txt,maxw,font){g.font=font;const w=txt.split(' ');const L=[];let l='';w.forEach(x=>{const tt=l?l+' '+x:x;if(g.measureText(tt).width>maxw&&l){L.push(l);l=x}else l=tt});if(l)L.push(l);return L}
function rodB(y){g.fillStyle='#5a2a12';g.fillRect(50,y,980,26);g.fillStyle='#d9a93a';g.fillRect(30,y-6,24,38);g.fillRect(1026,y-6,24,38)}
function scrollDraw(u,drawContent,t){const top=800-640*u,bot=800+640*u;g.fillStyle='#3a1010';g.fillRect(0,0,W,H);const q=g.createRadialGradient(540,800,200,540,800,1100);q.addColorStop(0,'rgba(120,40,20,.5)');q.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=q;g.fillRect(0,0,W,H);
 g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=34;g.fillStyle='#f0dfb6';g.fillRect(90,top,900,bot-top);g.restore();
 g.save();g.beginPath();g.rect(90,top,900,bot-top);g.clip();drawContent();g.restore();
 if(u>.3){g.strokeStyle='#7a1e16';g.lineWidth=10;g.strokeRect(110,top+20,860,bot-top-40);g.strokeStyle='#27408b';g.lineWidth=4;g.strokeRect(124,top+34,832,bot-top-68);g.fillStyle='#e8a317';[[110,top+20],[970,top+20],[110,bot-20],[970,bot-20]].forEach(([cx,cy])=>{g.beginPath();g.arc(cx,cy,14,0,7);g.fill();g.strokeStyle=OUT;g.lineWidth=3;g.stroke()})}
 rodB(top-26);rodB(bot);}
function subRibbon(txt,a){const f='bold 56px FreeSans, sans-serif';const L=wrapB(txt,820,f);const hh=Math.max(150,50+L.length*74);g.save();g.globalAlpha=a;ol(poly([[90,1500],[990,1500],[990,1500+hh],[90,1500+hh]]),'#f6e3b0',6);g.font=f;g.textAlign='center';g.fillStyle=OUT;L.forEach((s,i)=>g.fillText(s,540,1500+60+i*74));g.restore()}
function subStroke(txt,y1){const f='bold 54px FreeSans, sans-serif';const L=wrapB(txt,920,f);g.font=f;g.textAlign='center';g.lineJoin='round';L.forEach((s,i)=>{const y=y1-(L.length-1-i)*72;g.strokeStyle='rgba(0,0,0,.92)';g.lineWidth=14;g.strokeText(s,540,y);g.fillStyle='#fff3d6';g.fillText(s,540,y)})}
function dadaView(t,talk){g.drawImage(bgc,0,0);rg(210,1560,1100,[[0,'rgba(255,190,90,.42)'],[.4,'rgba(255,140,50,.13)'],[1,'rgba(0,0,0,0)']]);sage(t,talk);const fk=1+.08*Math.sin(t*23)+.05*Math.sin(t*37);rg(210,1580,1100*fk,[[0,'rgba(255,210,120,.52)'],[.3,'rgba(255,150,60,.16)'],[1,'rgba(0,0,0,.6)']]);diya(t);const q=g.createRadialGradient(W/2,H/2,520,W/2,H/2,1250);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.72)');g.fillStyle=q;g.fillRect(0,0,W,H)}
function frame(t){g=og;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;const S=BD.sents,n=S.length,end=BD.dur;
 let i=0;for(let k=0;k<n;k++){if(t>=(k==0?0:S[k].s-.12))i=k}
 const st=i==0?0:S[i].s-.12,en=i==n-1?end:S[i+1].s-.12,p=bcl((t-st)/(en-st),0,1),li=t-st;
 // scroll openness
 const openStart=S[0].e-1.1,openEnd=S[1].s-.05;let u=0;
 if(t>=openStart&&t<end+.05)u=bease((t-openStart)/(openEnd-openStart));
 if(t>=end+.15)u=1-bease((t-end-.15)/1.1);
 const talk=t>.1&&t<S[0].e+.2;
 if(u<1)dadaView(t,talk);
 if(u>0){scrollDraw(u,()=>{if(i>=1&&t<end+.2){const sw=.5;if(li<sw&&i>=2){const e=bease(li/sw);g.save();g.translate(-900*e,0);PANEL[i-1](1,t);g.restore();g.save();g.translate(900*(1-e),0);PANEL[i](p,t);g.restore()}else PANEL[Math.min(i,n-1)](p,t)}else if(t>=end+.2){PANEL[n-1](1,t)}},t)}
 // subtitles
 if(i==0&&u<.6)subStroke(S[0].text,1780);
 if(u>.95&&t<end+.2){const s=S[Math.max(1,i)];subRibbon(s.text,bcl((t-(s.s-.1))/.25,0,1))}
 if(t>end+1.4&&t<end+BD.tail-.2){const a=bcl((t-end-1.4)/.4,0,1);}
 // grain
 g.save();g.globalAlpha=.06;const R=rnd(Math.floor(t*24)+1);for(let k=0;k<900;k++){g.fillStyle=R()>.5?'#fff':'#000';g.fillRect(R()*W,R()*H,2,2)}g.restore();
 if(t<.4){g.fillStyle='rgba(0,0,0,'+(1-t/.4)+')';g.fillRect(0,0,W,H)}const fo=end+BD.tail-t;if(fo<.8){g.fillStyle='rgba(0,0,0,'+(1-fo/.8)+')';g.fillRect(0,0,W,H)}
 mg.save();mg.clearRect(0,0,W,H);mg.drawImage(off,0,0);mg.restore()}
frame(0);
