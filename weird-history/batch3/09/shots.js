/* EP09 The Running Robot */
const RCOL=['#e8504a','#3aa0e8','#f2b632','#4cc27a','#a35be0','#f27ab0'];
function mmss(s){s=Math.max(0,Math.round(s));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function hms(s){s=Math.max(0,Math.round(s));return Math.floor(s/3600)+':'+String(Math.floor(s%3600/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
/* robot: origin at feet */
function robot(x,y,s,o={}){
  const C=o.col||'#cfd6e0',D='#8a96a8',ph=o.run||0,sw=Math.sin(ph)*24,t=o.t||0,k0=o.face||'happy';
  g.save();g.translate(x,y);g.rotate(o.rot||0);g.scale(s*(o.dir||1),s);
  [-1,1].forEach(k=>{const d=k*sw;line([k*18,-90],[k*18+d,-16],18,INK);line([k*18,-90],[k*18+d,-16],11,D);rrect(k*18+d-8,-20,36,18,7,'#3a4252',5)});
  // arms
  [-1,1].forEach(k=>{const up=(k>0?(o.armUp||0):0),a=k*sw*.8,hx=k*66+a*.5,hy=-135-up*110;
    line([k*44,-192],[hx,hy],16,INK);line([k*44,-192],[hx,hy],10,D);blob(hx,hy,12,12,'#3a4252',0,4)});
  rrect(-46,-212,92,128,20,C,6);
  rrect(-30,-192,60,52,8,o.bib||'#fff',5);font(36,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText(o.num||'07',0,-165);
  line([-46,-120],[46,-120],5,D);blob(-24,-104,6,6,'#ff5a4a',0,3);blob(0,-104,6,6,'#ffd23c',0,3);blob(24,-104,6,6,'#4be07a',0,3);
  rrect(-12,-228,24,20,4,D,4);
  const hy=o.hy||0;
  line([0,-296+hy],[0,-326+hy],6,INK);blob(0,-330+hy,8,8,Math.sin(t*10)>0?'#ff3a3a':'#a02020',0,4);
  [-1,1].forEach(k=>blob(k*54,-262+hy,9,16,D,0,5));
  rrect(-50,-298+hy,100,76,18,C,6);rrect(-40,-286+hy,80,40,14,'#14233a',5);
  if(k0==='x'){[-1,1].forEach(k=>{line([k*18-8,-272+hy],[k*18+8,-256+hy],6,'#2de2ff');line([k*18+8,-272+hy],[k*18-8,-256+hy],6,'#2de2ff')})}
  else if(k0==='dizzy'){[-1,1].forEach(k=>{g.beginPath();g.arc(k*18,-264+hy,9,0,7);g.lineWidth=4;g.strokeStyle='#2de2ff';g.stroke();blob(k*18+Math.cos(t*14)*4,-264+hy+Math.sin(t*14)*4,3,3,'#2de2ff',0,0)})}
  else if(k0==='sad'){[-1,1].forEach(k=>{rrect(k*18-8,-270+hy,16,12,5,'#2de2ff',0)});line([-26,-288+hy],[-10,-282+hy],4,'#2de2ff');line([26,-288+hy],[10,-282+hy],4,'#2de2ff')}
  else{const bl=Math.sin(t*3)>.95;[-1,1].forEach(k=>{rrect(k*18-8,-274+hy,16,bl?4:18,6,'#2de2ff',0)})}
  rrect(-18,-236+hy,36,10,4,'#5a6578',3);for(let i=-1;i<=1;i++)line([i*9,-234+hy],[i*9,-228+hy],2,'#cfd6e0');
  g.restore()}
function stopwatch(x,y,s,txt,o={}){g.save();g.translate(x,y);g.scale(s,s);
  rrect(-18,-170,36,34,8,'#c9ccd0',6);rrect(-40,-190,80,24,8,'#9aa0a8',6);
  blob(0,0,130,130,o.col||'#e8504a',0,8);blob(0,0,104,104,'#fff7e0',0,6);
  for(let i=0;i<12;i++){const a=i/12*6.283;line([Math.cos(a)*86,Math.sin(a)*86],[Math.cos(a)*98,Math.sin(a)*98],5,INK)}
  const ang=(o.hand||0)*6.283-1.57;line([0,0],[Math.cos(ang)*80,Math.sin(ang)*80],7,'#c4161c');blob(0,0,9,9,INK,0,0);
  rrect(-84,-56,168,46,8,'#14233a',5);font(o.fs||40,900);g.fillStyle='#4aff8a';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,-32);
  g.restore()}
function clockLED(x,y,s,txt,label,col='#14233a',fg='#4aff8a'){g.save();g.translate(x,y);g.scale(s,s);
  rrect(-190,-70,380,140,18,col,8);font(76,900);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,4);
  if(label){font(26,900);g.fillStyle='#fff';g.fillText(label,0,-92)}g.restore()}
function remoteCtl(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);
  line([14,-60],[14,-110],6,INK);blob(14,-114,7,7,Math.sin(t*12)>0?'#ff3a3a':'#a02020',0,3);
  rrect(-40,-60,80,130,20,'#2c2c34',6);blob(-14,-30,13,13,'#4be07a',0,4);blob(16,-30,13,13,'#ff5a4a',0,4);
  line([-20,20],[20,20],10,'#555a60');line([0,0],[0,40],10,'#555a60');g.restore()}
function barrier(x,y,w,s=1){g.save();g.translate(x,y);g.scale(s,s);
  line([-w/2+20,0],[-w/2+20,-70],12,INK);line([w/2-20,0],[w/2-20,-70],12,INK);
  rrect(-w/2,-130,w,60,8,'#fff',7);g.save();g.beginPath();g.roundRect(-w/2,-130,w,60,8);g.clip();for(let i=-2;i<w/50+2;i++)poly([[-w/2+i*50,-70],[-w/2+i*50+25,-70],[-w/2+i*50+55,-130],[-w/2+i*50+30,-130]],'#d01c1c',0);g.restore();rrect(-w/2,-130,w,60,8,0,7);
  g.restore()}
function trackBG(u,sp=1){grad(0,560,'#8fd2ee','#e6f6ff');
  for(let i=0;i<3;i++)blob(120+i*270+(u*8*sp)%40,160+i*40,60,24,'#fff',0,0);
  grad(560,H,'#e0714a','#b8482e');
  for(let k=0;k<4;k++){const y=640+k*110;line([0,y],[W,y],6,'rgba(255,255,255,.7)')}
  for(let i=0;i<10;i++){const x=((i*140-u*220*sp)%1100+1100)%1100-120;rrect(x,568,70,14,6,'rgba(255,255,255,.7)',0)}}
function startLine(x,h=420){for(let r=0;r<6;r++)for(let c=0;c<2;c++)rrect(x+c*28,H*0+640+r*50-30,28,50,0,(r+c)%2?'#fff':'#14141c',3)}
function couch(x,y,s){g.save();g.translate(x,y);g.scale(s,s);
  rrect(-170,-210,340,150,26,'#7a3aa8',8);rrect(-190,-140,60,130,22,'#6a2e96',7);rrect(130,-140,60,130,22,'#6a2e96',7);
  rrect(-140,-90,280,80,16,'#9a52c8',6);[-150,150].forEach(lx=>line([lx,-10],[lx,20],10,INK));g.restore()}
function chips(x,y,s){g.save();g.translate(x,y);g.scale(s,s);poly([[-40,0],[40,0],[50,-90],[-50,-90]],'#e8504a',6);font(24,900);g.fillStyle='#fff';g.textAlign='center';g.fillText('CHIPS',0,-40);for(let i=0;i<3;i++)poly([[-30+i*24,-90],[-18+i*24,-114],[-6+i*24,-90]],'#f2c24a',4);g.restore()}
function dumbbell(x,y,s,rot){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);line([-70,0],[70,0],16,INK);line([-70,0],[70,0],9,'#9aa0a8');[-1,1].forEach(k=>{rrect(k*70-18,-44,36,88,8,'#3a4252',6);rrect(k*70+(k>0?18:-34),-30,16,60,5,'#3a4252',5)});g.restore()}
function sweat(x,y,t){for(let i=0;i<3;i++){const p=((t*1.6+i*.33)%1);const dx=x+i*22-22,dy=y+p*50;g.save();g.globalAlpha=1-p;g.beginPath();g.moveTo(dx,dy-16);g.quadraticCurveTo(dx+12,dy+4,dx,dy+8);g.quadraticCurveTo(dx-12,dy+4,dx,dy-16);g.fillStyle='#6ad0ff';g.fill();stroke(3);g.stroke();g.restore()}}
function crossOut(x,y,w,k){if(k<=0)return;line([x-w/2,y-4],[x-w/2+w*k,y-4+0],10,'#d01c1c');line([x-w/2,y+10],[x-w/2+w*k,y+10],10,'#d01c1c')}
function pagoda(x,y,s){g.save();g.translate(x,y);g.scale(s,s);
  for(let i=0;i<4;i++){const w=210-i*38,yy=-i*74;rrect(-w/2+14,yy-60,w-28,60,3,'#c4161c',6);poly([[-w/2-14,yy-58],[w/2+14,yy-58],[w/2-8,yy-84],[-w/2+8,yy-84]],'#3a8a5a',6)}
  line([0,-300],[0,-350],6,INK);blob(0,-354,8,8,'#ffd23c',0,3);g.restore()}
function moneyBag(x,y,s){g.save();g.translate(x,y);g.scale(s,s);blob(0,-50,62,56,'#c9a050',0,7);rrect(-24,-122,48,30,8,'#c9a050',6);line([-26,-96],[26,-96],8,'#c4161c');font(60,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('$',0,-48);g.restore()}
function sparkle(x,y,r,t){const a=.5+.5*Math.sin(t*10);g.save();g.translate(x,y);g.rotate(t*2);poly([[0,-r*a],[r*.25,-r*.25],[r*a,0],[r*.25,r*.25],[0,r*a],[-r*.25,r*.25],[-r*a,0],[-r*.25,-r*.25]],'#fff6a0',3);g.restore()}
function bolt(x,y,s,col='#ffd23c'){g.save();g.translate(x,y);g.scale(s,s);poly([[10,-100],[-40,10],[-4,10],[-20,100],[44,-20],[6,-20],[30,-100]],col,7);g.restore()}

/* ---------- HOOK ---------- */
const HSH=[[0,2.5,h1],[2.5,99,h2]];
function h1(u,d,t){trackBG(t,1.6);
  robot(380,1010,1.5,{run:t*14,t,num:'07',armUp:0});
  for(let i=0;i<4;i++)line([60,700+i*60],[200-i*8,700+i*60],7,'rgba(255,255,255,.7)');
  gold('ROBOT',360,200,200,eb(seg(t,.12,.42)),-.03);
  card('HALF MARATHON',0,360,330,eb(seg(t,.74,1.04)));
  card('RAN IT',0,540,800,eb(seg(t,1.38,1.66)))}
function h2(u,d,t){trackBG(t,1.2);
  // finish tape + banner
  line([40,640],[680,640],8,'#ff3fa4');
  rrect(60,380,600,70,10,'#14141c',6);font(44,900);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText('FINISH',360,416);
  line([70,450],[70,900],12,INK);line([650,450],[650,900],12,INK);
  const rx=lerp(150,420,eo(seg(t,2.5,4.3)));
  robot(rx,1000,1.45,{run:t*12,t,num:'07',armUp:.9});
  person(580,1010,.9,{coat:'#6c8ab5',pants:'#3a3a52',mouth:'shock',brow:1,look:-1,walk:t*7});
  sweat(590,760,t);
  gold('FASTER',360,230,190,eb(seg(t,1.38,1.68)),.03);
  card('THAN ANY HUMAN',0,360,330,eb(seg(t,1.98,2.28)));
  stamp('NO SWEAT',360,560,.62,-.08*eb(seg(t,4.0,4.3)));}

/*STORY*/
const SH=[[0,4.4,s1],[4.4,6.1,s2],[6.1,8.05,s3],[8.05,9.65,s4],[9.65,11.35,s5],[11.35,13.15,s6],[13.15,15.25,s7],[15.25,17.75,s8],[17.75,20.15,s9],[20.15,21.75,s10],[21.75,23.75,s11],[23.75,25.45,s12],[25.45,26.95,s13],[26.95,30.5,s14],[30.5,33.1,s15],[33.1,36.4,s16],[36.4,38.95,s17],[38.95,41.45,s18],[41.45,43.8,s19],[43.8,99,s20]];

function s1(u,d,t){grad(0,H,'#ffd9a0','#f3a65a');
  g.fillStyle='#fff2b0';g.beginPath();g.arc(560,230,64,0,7);g.fill();
  skyline();pagoda(210,1040,1.0);
  calendar(560,520,2026);rrect(450,400,220,50,12,'#e8504a',7);font(40,900);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText('APRIL',560,426);
  robot(520,1030,.7,{t,run:0,num:'01'});
  gold('BEIJING',360,230,190,eb(seg(t,1.52,1.82)),-.03);
  card('APRIL 2026',0,360,380,eb(seg(t,.2,.5)));
  card('ROBOT HALF MARATHON',0,360,860,eb(seg(t,2.44,2.74)))}
function s2(u,d,t){trackBG(t,0);startLine(330);
  for(let i=0;i<14;i++){const row=Math.floor(i/5),x=70+(i%5)*135+row*40,y=980-row*120;robot(x,y,.62-row*.07,{col:RCOL[i%6],num:String(10+i*7),t:t+i,hy:Math.sin(t*5+i)*2})}
  gold('100+',360,200,230,eb(seg(t,4.64,4.94)),.03);
  card('ROBOTS ENTERED',0,360,380,eb(seg(t,5.3,5.6)))}
function s3(u,d,t){trackBG(t,0);
  const k=eb(seg(t,6.58,6.95));
  robot(280,1000+0,1.35,{rot:k*1.45,face:k>.5?'x':'happy',t,num:'42',run:(1-k)*3});
  // dust puff
  if(k>.8){for(let i=0;i<5;i++)blob(130+i*40+Math.sin(t*9+i)*6,1020-(i%2)*22,22+i*3,15,'rgba(255,255,255,.8)',0,0)}
  if(k>.8)for(let i=0;i<4;i++){blob(520+i*30,950-i*60,16,16,'#ffd23c',0,4);}
  card('FACE FIRST',0,360,260,eb(seg(t,7.08,7.38)));
  stamp('SPLAT',420,520,.8,.12*k);
  card('AT THE START',0,360,800,eb(seg(t,7.5,7.8)))}
function s4(u,d,t){trackBG(t,0);
  barrier(560,860,420,1.2);
  const k=eo(seg(t,8.1,8.95)),bump=seg(t,8.9,9.1);
  robot(lerp(100,390,k)-bump*20,1000,1.35,{run:(1-bump)*t*10,face:bump>0?'dizzy':'happy',t,num:'31',hy:bump*6});
  if(bump>0)for(let i=0;i<4;i++)sparkle(480+i*40,900-i*26,22,t+i);
  gold('BARRIER',360,220,200,eb(seg(t,9.0,9.3)),-.03);
  card('WALKED INTO',0,360,400,eb(seg(t,8.32,8.62)))}
function s5(u,d,t){blobBG('#8fd2ee','#e8f6ff');grad(900,H,'#9a8a6a','#7a6a4a');
  const cx=Math.sin(t*9)*8;
  person(330+cx,1000,1.6,{coat:'#6c8ab5',pants:'#3a3a52',mouth:'open',brow:1,walk:t*10,bob:Math.abs(Math.sin(t*9))*4});
  sweat(370,560,t);sweat(300,600,t+.5);
  card('THAT IS ALSO ME',0,360,300,eb(seg(t,10.04,10.34)));
  gold('SAME',470,520,100,eb(seg(t,10.5,10.8)),.1)}
function s6(u,d,t){blobBG('#2a1a5a','#6a3aa8');
  for(let i=0;i<12;i++){const a=i/12*6.28+t*.3;line([360,640],[360+Math.cos(a)*900,640+Math.sin(a)*900],26,'rgba(255,255,255,.10)')}
  bolt(130,560,1.1);bolt(600,520,.9,'#2de2ff');
  robot(360,1010,1.7,{run:t*5,t,num:'01',armUp:1,col:'#ffe27a',bib:'#ffd23c'});
  sparkle(210,820,34,t);sparkle(520,760,28,t+1);
  gold('LIGHTNING',360,200,180,eb(seg(t,12.48,12.78)),-.03);
  card('THE WINNER',0,360,340,eb(seg(t,11.46,11.76)))}
function s7(u,d,t){blobBG('#ffe9b0','#ffc76a');
  const v=3026*eo(seg(t,13.15,14.9));
  stopwatch(360,620,1.75,mmss(v).slice(0,5)+':'+String(Math.floor((v*7)%100)).padStart(2,'0'),{hand:(v/60)%1,fs:44});
  robot(130,1000,.8,{run:t*14,t,num:'01',armUp:.9});
  card('REPORTEDLY',0,360,240,eb(seg(t,13.2,13.5)));
  gold('50 MIN',360,980-150,170,eb(seg(t,14.24,14.54)),.03)}
function s8(u,d,t){blobBG('#d6e6ff','#9fb8e8');
  const v=3440*eo(seg(t,15.3,16.9));
  clockLED(360,560,1.1,mmss(v),'HUMAN WORLD RECORD');
  person(200,1010,1.1,{coat:'#c4161c',pants:'#14141c',mouth:'open',medal:1,walk:t*12,bob:Math.abs(Math.sin(t*12))*3});
  trophyS(540,960,1.0);
  card('ABOUT 57 MINUTES',0,360,330,eb(seg(t,16.46,16.76)));
  gold('57:20',360,800-60,200,eb(seg(t,16.46,16.76)),-.03)}
function trophyS(x,y,s){g.save();g.translate(x,y);g.scale(s,s);rrect(-40,-30,80,30,6,'#8a5a1a',6);line([0,-30],[0,-90],14,INK);line([0,-30],[0,-90],8,'#e8b83c');
  g.beginPath();g.moveTo(-60,-200);g.lineTo(60,-200);g.quadraticCurveTo(54,-100,0,-90);g.quadraticCurveTo(-54,-100,-60,-200);g.fillStyle='#ffd23c';g.fill();stroke(7);g.stroke();
  [-1,1].forEach(k=>{g.beginPath();g.arc(k*62,-170,22,k>0?-1.2:2.0,k>0?1.2:4.3,k<0);g.lineWidth=7;g.strokeStyle=INK;g.stroke()});g.restore()}
function s9(u,d,t){trackBG(t,1.4);
  robot(300,1010,1.55,{run:t*14,t,num:'18',armUp:.4});
  for(let i=0;i<4;i++)line([40,700+i*70],[170-i*10,700+i*70],7,'rgba(255,255,255,.7)');
  stamp('ONE CATCH',360,250,.62,-.05*eb(seg(t,17.82,18.1)));
  card('RAN ON ITS OWN',0,360,420,eb(seg(t,19.2,19.5)))}
function s10(u,d,t){trackBG(t,.9);
  const rx=360+Math.sin(t*3)*10;
  person(150,1000,1.0,{coat:'#4a5a6a',pants:'#14141c',mouth:'smirk',pt:0,armUp:.9,bob:Math.sin(t*5)*2});
  remoteCtl(250,760,1.1,t);
  g.save();g.globalAlpha=.7;for(let i=0;i<3;i++){g.beginPath();g.arc(264,650,26+i*22,-1.1,-.2);g.lineWidth=6;g.strokeStyle='#2de2ff';g.stroke()}g.restore();
  robot(540,1010,1.3,{run:t*10,t,num:'22'});
  line([264,646],[rx+170,740],4,'rgba(43,26,16,.4)');
  card('STEERED BY A REMOTE',0,360,300,eb(seg(t,20.66,20.96)))}
function s11(u,d,t){blobBG('#c9d6ee','#8ea6d6');grad(880,H,'#6a7a9a','#4a5a7a');
  person(180,1000,1.35,{coat:'#4a5a6a',pants:'#14141c',mouth:'smirk',armUp:.8,bob:Math.sin(t*4)*3});
  remoteCtl(310,700,1.3,t);
  robot(540,1000,1.35,{run:t*12,t,num:'22',col:'#ffb0b0'});
  [0,1,2].forEach(i=>line([310,620],[540+(i-1)*14,640+i*6],3,'rgba(43,26,16,.35)'));
  gold('A DRIVER',360,240,190,eb(seg(t,23.0,23.3)),-.03);
  card('A FEW HAD',0,360,400,eb(seg(t,22.22,22.5)))}
function s12(u,d,t){trackBG(t,1.4);
  const k=eo(seg(t,23.8,25.0));
  robot(lerp(60,500,k),980,1.25,{run:t*14,t,num:'22',armUp:.7});
  person(lerp(330,230,k)*0+260-k*130,1000,.9,{coat:'#8a3a8a',pants:'#3a3a52',mouth:'open',brow:1,walk:t*10,look:1});
  sweat(250-k*130,740,t);
  card('STILL BETTER',0,360,260,eb(seg(t,23.96,24.26)));
  gold('THAN YOU',360,420,170,eb(seg(t,24.66,24.96)),.04)}
function s13(u,d,t){blobBG('#2a0a0a','#7a1a1a');
  for(let i=0;i<8;i++){const a=i/8*6.28+t;blob(360+Math.cos(a)*300,640+Math.sin(a)*400,24,24,'rgba(255,60,40,.18)',0,0)}
  robot(360,1010,1.7,{t,face:'sad',num:'66',col:'#9aa3b4',run:Math.sin(t*3)*0});
  gold('SCARY',360,300,260,eb(seg(t,26.02,26.32)),-.03);
  stamp('WARNING',360,520,.7,.1*eb(seg(t,26.3,26.6)))}
function s14(u,d,t){blobBG('#fff0c8','#f8d58a');
  calendar(190,430,2025);rrect(80,310,220,60,16,'#5a8ac8',7);font(40,900);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText('1 YEAR AGO',190,342);
  clockLED(500,760,.9,hms(9600),'BEST ROBOT');
  robot(200,1010,1.3,{run:t*5,t,face:'sad',num:'05',col:'#b8c0cc'});
  sweat(0,0,0);
  gold('1 YEAR',390,220,190,eb(seg(t,27.24,27.54)),-.03);
  card('OVER 2 HOURS',0,360,520,eb(seg(t,29.24,29.54)))}
function s15(u,d,t){blobBG('#ffe9b0','#ffc76a');
  const k=eo(seg(t,30.6,32.4));
  calendar(180,380,k>.5?2026:2025);
  line([300,380],[420,380],14,INK);poly([[420,350],[470,380],[420,410]],INK,0);
  clockLED(500,700,.88,hms(lerp(9600,3026,k)),'RACE TIME');
  robot(360,1010,1.35,{run:t*(5+k*10),t,num:'01',armUp:k});
  gold('2X FASTER',360,230,170,eb(seg(t,31.9,32.2)),.03);
  card('ONE YEAR',0,360,880,eb(seg(t,30.74,31.04)))}
function s16(u,d,t){blobBG('#c9ecd0','#7ac08a');
  robot(360,1010,1.35,{run:t*13,t,num:'01',armUp:.5});
  const ks=[eo(seg(t,33.52,33.9)),eo(seg(t,34.36,34.72)),eo(seg(t,35.62,35.98))];
  card('CRAMP',0,170,260,eb(seg(t,33.26,33.52)));crossOut(170,260,200,ks[0]);
  card('CRYING',0,560,420,eb(seg(t,34.12,34.38)));crossOut(560,420,230,ks[1]);
  card('LUNCH BREAK',0,360,600,eb(seg(t,35.02,35.5)));crossOut(360,600,330,ks[2])}
function s17(u,d,t){blobBG('#2a3550','#50648a');
  rrect(60,880,600,260,10,'#8a5a3a',8);
  person(360,900,1.5,{hair:'#1a1a1a',glasses:1,coat:'#14141c',pants:'#14141c',mouth:'shock',brow:1,bob:Math.sin(t*6)*2,look:Math.sin(t*3)});
  g.save();g.translate(360,720);g.rotate(Math.sin(t*3)*.03);rrect(-150,-80,300,200,6,'#f4f0e2',7);font(30,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('RESULT',0,-50);for(let i=0;i<3;i++)line([-120,-10+i*30],[120-i*30,-10+i*30],8,'rgba(43,26,16,.3)');robot(80,70,.14,{num:'1'});g.restore();
  card('YOUR BOSS',0,360,220,eb(seg(t,36.56,36.86)));
  stamp('x2',560,420,.9,.15*eb(seg(t,38.0,38.25)))}
function s18(u,d,t){grad(0,H,'#e8c98a','#b8885a');
  for(let i=0;i<8;i++){const x=((i*170-t*40)%1200+1200)%1200-240;poly([[x,800],[x+90,640+(i%3)*30],[x+180,800]],'#c9985a',6)}
  grad(780,H,'#c99a5a','#9a6a3a');
  person(360,1000,1.4,{coat:'#8a6a3a',pants:'#5a4020',mouth:'flat',brow:0,walk:t*3,bob:Math.sin(t*3)*2});
  for(let i=0;i<4;i++)blob(250+((t*60+i*70)%180),1010,12+i*2,7,'rgba(255,255,255,.6)',0,0);
  gold('MILLIONS',360,230,200,eb(seg(t,39.52,39.82)),-.03);
  card('OF YEARS',0,360,420,eb(seg(t,40.24,40.54)))}
function s19(u,d,t){blobBG('#d6f2e6','#8ad0b0');
  moneyBag(550,900,1.5);
  robot(210,1010,1.5,{run:t*12,t,num:'01',armUp:1});
  calendar(540,420,1);
  card('ONE YEAR',0,360,230,eb(seg(t,42.2,42.5)));
  gold('A BUDGET',360,700-60,170,eb(seg(t,43.1,43.4)),.03)}
function s20(u,d,t){blobBG('#ffe0e8','#f0a0b8');
  dumbbell(120,880+Math.sin(t*3)*0,1.0,-.2);
  couch(380,940,1.45);
  person(380,880,1.2,{coat:'#6c8ab5',pants:'#3a3a52',mouth:'smirk',brow:-.4,bob:Math.sin(t*3)*2});
  rrect(215,745,330,120,16,'#9a52c8',6);
  chips(590,780,1.0);
  g.save();g.globalAlpha=.8;font(60,900);g.fillStyle='#fff';g.textAlign='center';g.fillText('z',560,520-((t*40)%30));g.fillText('Z',600,490-((t*40)%30));g.restore();
  gold('EXCUSE?',360,230,200,eb(seg(t,44.6,44.9)),-.03);
  card('SKIPPING THE GYM',0,360,400,eb(seg(t,45.12,45.42)))}
