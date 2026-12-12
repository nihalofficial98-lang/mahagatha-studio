/* EP11 The Eight Minute Heist - Louvre */
/* ---- props ---- */
function eiffel(x,y,s){g.save();g.translate(x,y);g.scale(s,s);poly([[-60,0],[-14,-200],[0,-260],[14,-200],[60,0],[36,0],[0,-120],[-36,0]],'#7a6a5a',5);line([-26,-120],[26,-120],6,INK);line([-12,-200],[12,-200],5,INK);g.restore()}
function paris(t){grad(0,780,'#8fd2ee','#fff1c4');for(let i=0;i<3;i++)blob(((i*260+t*14)%900)-90,150+i*70,80,26,'rgba(255,255,255,.8)',0,0);eiffel(610,800,1.15);grad(780,H,'#d8cdb2','#b7a984');for(let i=0;i<9;i++)line([0,830+i*60],[W,830+i*60],3,'rgba(90,70,40,.18)')}
function louvre(x,y,s){g.save();g.translate(x,y);g.scale(s,s);
  poly([[-330,-250],[-280,-330],[280,-330],[330,-250]],'#6c7c92',7);for(let i=-3;i<=3;i++)rrect(i*80-16,-318,32,50,6,'#8d9db3',4);
  rrect(-320,-250,640,250,4,'#eadfc4',7);
  for(let i=-4;i<=4;i++){rrect(i*70-20,-220,40,70,[20,20,2,2],'#7fb0cf',4);if(i)rrect(i*70-20,-120,40,70,[20,20,2,2],'#7fb0cf',4)}
  rrect(-34,-90,68,90,[34,34,0,0],'#5a4a3a',5);g.restore()}
function pyramid(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);const q=g.createLinearGradient(0,-190,0,0);q.addColorStop(0,'#e4f8ff');q.addColorStop(1,'#78c0e4');
  poly([[-170,0],[0,-190],[170,0]],q,7);
  for(let i=1;i<6;i++){const h=i*32,e=170*(1-h/190);line([-e,-h],[e,-h],3,'rgba(255,255,255,.8)')}
  for(let i=-2;i<=2;i++)line([0,-190],[i*68,0],3,'rgba(255,255,255,.8)');
  const sh=((t||0)*.6)%1;line([-120+sh*240,-10],[-20+sh*160,-120],12,'rgba(255,255,255,.55)');g.restore()}
function flagFR(x,y,s){g.save();g.translate(x,y);g.scale(s,s);rrect(-60,-40,120,80,4,'#fff',5);g.fillStyle='#2a4aa8';g.fillRect(-58,-38,38,76);g.fillStyle='#d6283a';g.fillRect(20,-38,38,76);stroke(5);g.strokeRect(-60,-40,120,80);g.restore()}
function thief(x,y,s,o={}){person(x,y,s,Object.assign({coat:'#ffd21a',pants:'#2a2a38',hair:null,mouth:'smirk',brow:-.4},o));
  g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);
  line([-40,-165],[40,-165],9,'#dfe6ea');line([-40,-135],[40,-135],9,'#dfe6ea');line([-22,-205],[-22,-87],7,'#dfe6ea');line([22,-205],[22,-87],7,'#dfe6ea');
  blob(0,-304,46,30,'#ffd21a',0,6);rrect(-54,-292,108,14,6,'#ffb800',5);g.restore()}
function liftTruck(x,y,s,bounce=0){g.save();g.translate(x,y+bounce);g.scale(s,s);
  rrect(-125,-125,175,90,8,'#f0f0f4',6);rrect(-125,-80,175,16,0,'#ffd21a',0);font(22,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('FURNITURE LIFT',-38,-100);
  rrect(50,-145,82,110,12,'#c4161c',6);rrect(66,-128,50,40,6,'#bfe4f2',4);
  [[-72,0],[85,0]].forEach(([wx])=>{blob(wx,-30,30,30,'#222',0,6);blob(wx,-30,11,11,'#999',0,3)});
  blob(-100,-132,12,12,'#8a8a92',0,5);g.restore()}
function ladder(a,b,w=28){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L*w/2,ny=dx/L*w/2,n=Math.max(1,Math.floor(L/36));
  const rails=c=>{[1,-1].forEach(k=>line([a[0]+nx*k,a[1]+ny*k],[b[0]+nx*k,b[1]+ny*k],c[0],c[1]))};
  const rungs=c=>{for(let i=1;i<=n;i++){const k=i/(n+1),px=a[0]+dx*k,py=a[1]+dy*k;line([px+nx,py+ny],[px-nx,py-ny],c[0],c[1])}};
  rails([13,INK]);rungs([9,INK]);rails([7,'#b8bcc4']);rungs([4,'#9aa0a8']);
  rrect(b[0]-34,b[1]-8,68,16,5,'#8a8a92',5)}
function guard(x,y,s,t){person(x,y,s,{coat:'#2a3a6a',pants:'#1a2240',hair:null,mouth:'flat',look:1,armUp:.9,bob:Math.sin(t*3)*2});
  g.save();g.translate(x,y);g.scale(s,s);blob(0,-306,48,22,'#1f2c52',0,6);rrect(-52,-296,104,12,5,'#141c3a',5);blob(0,-312,7,7,'#ffd23c',0,3);
  rrect(42,-188,26,32,4,'#fff',4);line([68,-180],[78,-176],5,INK);
  for(let i=0;i<2;i++){const p=((t*.9)+i*.5)%1;blob(55+Math.sin(p*8+i)*5,-200-p*30,6,6,'rgba(255,255,255,'+(.8-p*.8)+')',0,0)}
  g.restore()}
function crown(x,y,s,t=0,glow=1){g.save();g.translate(x,y);g.scale(s,s);
  if(glow){for(let i=0;i<4;i++){const a=t*2+i*1.57,r=60+Math.sin(t*5+i)*8;line([Math.cos(a)*r*.6,-50+Math.sin(a)*r*.6],[Math.cos(a)*r,-50+Math.sin(a)*r],4,'rgba(255,240,150,.9)')}}
  poly([[-50,-30],[-50,-82],[-25,-52],[0,-98],[25,-52],[50,-82],[50,-30]],'#ffd23c',6);rrect(-54,-34,108,36,8,'#f2b81c',6);
  blob(-26,-16,8,8,'#e0322a',0,3);blob(0,-16,9,9,'#2de2ff',0,3);blob(26,-16,8,8,'#3ac86a',0,3);
  blob(-50,-86,7,7,'#fff7c0',0,3);blob(0,-102,8,8,'#fff7c0',0,3);blob(50,-86,7,7,'#fff7c0',0,3);g.restore()}
function glassCase(x,y,w,h,o={}){const t=o.t||0;rrect(x-w/2-6,y-40,w+12,40,6,'#6a5a4a',6);
  if(!o.empty&&!o.nocrown)crown(x,y-40,w/170,t,o.glow===undefined?1:o.glow);
  rrect(x-w/2,y-h,w,h-40,12,'rgba(190,230,250,.30)',6);
  g.save();g.beginPath();g.roundRect(x-w/2,y-h,w,h-40,12);g.clip();line([x-w/2+10,y-h+16],[x-w/2+w*.45,y-h+(h-40)*.5],10,'rgba(255,255,255,.5)');g.restore();
  if(o.crack>0){const k=o.crack;line([x,y-h+20],[x-30*k,y-h+(h-40)*.45*k],5,INK);line([x,y-h+20],[x+34*k,y-h+(h-40)*.5*k],5,INK);line([x-30*k,y-h+(h-40)*.45*k],[x-60*k,y-h+(h-40)*.7*k],4,INK)}
  if(o.empty){font(w*.5,900);g.fillStyle='rgba(43,26,16,.55)';g.textAlign='center';g.textBaseline='middle';g.fillText('?',x,y-h/2-10)}}
function stopwatch(x,y,s,mins){g.save();g.translate(x,y);g.scale(s,s);rrect(-18,-196,36,44,6,'#c9ccd0',6);rrect(-70,-170,28,24,6,'#c9ccd0',5);
  blob(0,0,150,150,'#e8e8ee',0,9);blob(0,0,124,124,'#fff',0,5);
  for(let i=0;i<12;i++){const a=i/12*6.283;line([Math.cos(a)*100,Math.sin(a)*100],[Math.cos(a)*116,Math.sin(a)*116],5,INK)}
  const a=mins/8*6.283-1.5708;line([0,0],[Math.cos(a)*92,Math.sin(a)*92],9,'#d6283a');blob(0,0,11,11,INK,0,0);
  font(58,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText(Math.min(8,Math.floor(mins))+':00',0,56);g.restore()}
function parkingMeter(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);line([0,0],[0,-230],16,INK);line([0,0],[0,-230],9,'#7a8896');
  rrect(-62,-400,124,176,28,'#56687a',7);rrect(-44,-376,88,54,8,Math.floor(t*3)%2?'#e8f0a0':'#c4d880',5);font(26,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('WAIT..',0,-349);
  rrect(-8,-300,16,40,4,'#222',3);rrect(-50,-470,100,64,8,'#2a5ab8',6);font(54,900);g.fillStyle='#fff';g.fillText('P',0,-437);g.restore()}
function scooter(x,y,s,t,dir=1,bag=1){g.save();g.translate(x,y);g.scale(s*dir,s);
  blob(-52,-24,24,24,'#222',0,6);blob(52,-24,24,24,'#222',0,6);blob(-52,-24,8,8,'#999',0,2);blob(52,-24,8,8,'#999',0,2);
  rrect(-62,-40,124,14,7,'#2a9a9a',6);line([48,-34],[62,-140],10,INK);line([48,-34],[62,-140],5,'#9aa0a8');line([50,-142],[84,-146],9,INK);
  thief(-6,-34,.36,{walk:0,armUp:.1,dir:1});
  if(bag){blob(-40,-150,22,26,'#7a5a3a',0,5);line([-40,-176],[-34,-186],5,INK)}
  g.restore()}
function monaLisa(x,y,s){g.save();g.translate(x,y);g.scale(s,s);rrect(-150,-210,300,420,10,'#c99a2a',9);
  const q=g.createLinearGradient(0,-190,0,190);q.addColorStop(0,'#7a8a5a');q.addColorStop(1,'#4a4a2a');g.fillStyle=q;g.fillRect(-130,-190,260,380);stroke(5);g.strokeRect(-130,-190,260,380);
  blob(0,-60,70,96,'#2a1a10',0,0);blob(0,150,118,86,'#3a2a1a',0,4);blob(0,85,26,24,'#d9b27a',0,0);blob(0,-60,50,60,'#d9b27a',0,3);
  blob(-18,-72,6,4,INK,0,0);blob(18,-72,6,4,INK,0,0);g.beginPath();g.arc(0,-34,15,.25,Math.PI-.25);g.lineWidth=4;g.strokeStyle=INK;g.stroke();
  blob(-36,128,30,20,'#d9b27a',0,4);blob(26,134,28,20,'#d9b27a',0,4);g.restore()}
function bulletGlass(x,y,w,h,t){rrect(x-w/2,y-h/2,w,h,14,'rgba(190,232,255,.32)',12);g.save();g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,14);g.clip();
  for(let i=0;i<4;i++)line([x-w/2+i*90-40,y+h/2],[x-w/2+i*90+120,y-h/2],18,'rgba(255,255,255,.25)');g.restore();
  for(let i=0;i<3;i++){const p=((t*1.3+i*.33)%1),by=y-h*.3+i*h*.3;if(p<.5){const bx=x-w/2-120+p*2*(120+8);blob(bx,by,12,7,'#c9a050',0,3)}else{const q=(p-.5)*2;blob(x-w/2-4-q*90,by-q*q*60+q*30,12,7,'#c9a050',q*4,3);if(q<.35){const r=20+q*60;line([x-w/2,by-r],[x-w/2+8,by+r],0,INK);blob(x-w/2+4,by,r*.6,r*.6,'rgba(255,255,255,.7)',0,0)}}}}
function cop(x,y,s,o={}){person(x,y,s,Object.assign({coat:'#27408b',pants:'#1a2a5a',hair:null,mouth:'smirk',brow:-.3},o));
  g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);blob(0,-306,50,20,'#1a2a5a',0,6);rrect(-56,-296,112,12,5,'#10183a',5);blob(0,-310,8,8,'#ffd23c',0,3);blob(-18,-172,9,9,'#ffd23c',0,3);g.restore()}
function patrolCar(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);
  rrect(-140,-95,280,70,22,'#f4f4f8',7);rrect(-80,-150,150,66,20,'#f4f4f8',7);rrect(-66,-138,56,44,8,'#bfe4f2',4);rrect(2,-138,56,44,8,'#bfe4f2',4);rrect(-140,-62,280,14,0,'#2a5ab8',0);
  const on=Math.floor(t*6)%2;blob(-18,-160,14,14,on?'#ff2a2a':'#7a1a1a',0,4);blob(18,-160,14,14,on?'#7a8ad8':'#2a5aff',0,4);
  if(on)for(let i=0;i<6;i++){const a=i/6*6.28;line([-18+Math.cos(a)*20,-160+Math.sin(a)*20],[-18+Math.cos(a)*34,-160+Math.sin(a)*34],4,'#ff2a2a')}
  font(26,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('POLICE',0,-52);
  [-80,85].forEach(wx=>{blob(wx,-24,28,28,'#222',0,6);blob(wx,-24,10,10,'#999',0,3)});g.restore()}
function windowArch(x,y,s,open){g.save();g.translate(x,y);g.scale(s,s);rrect(-110,-330,220,330,[110,110,6,6],'#9a8a6a',8);rrect(-90,-310,180,300,[90,90,4,4],'#7fb0cf',6);
  line([0,-310],[0,-10],6,INK);line([-90,-170],[90,-170],6,INK);
  const w=60*(1-open);poly([[-90,-310],[-90+w,-300],[-90+w,-20],[-90,-10]],'#6a8a4a',6);poly([[90,-310],[90-w,-300],[90-w,-20],[90,-10]],'#6a8a4a',6);
  rrect(-125,0,250,20,4,'#cdbf9c',6);g.restore()}
function wallBG(c0,c1){grad(0,H,c0,c1);for(let r=0;r<18;r++)for(let k=0;k<7;k++){const ox=(r%2)*50;line([k*110+ox,r*72],[k*110+ox+100,r*72],2,'rgba(90,70,40,.12)')}}
function museumBG(){grad(0,H,'#2a1a3a','#4a2a58');for(let i=0;i<3;i++){const x=120+i*240;poly([[x-20,0],[x+20,0],[x+140,900],[x-140,900]],'rgba(255,240,170,.13)',0)}grad(900,H,'#3a2a2a','#2a1a1a')}
function sack(x,y,s,fill){g.save();g.translate(x,y);g.scale(s,s);blob(0,-60,70,80,'#8a6a42',0,7);rrect(-24,-150,48,24,6,'#6a4a2a',5);line([-30,-128],[30,-128],7,'#d6c07a');font(54,900);g.fillStyle='#2a1a10';g.textAlign='center';g.textBaseline='middle';g.fillText('$',0,-58);g.restore()}
function sweat(x,y,t){const p=(t*1.5)%1;blob(x,y+p*30,7,10,'#5ac8fa',0,3)}

/* ---- HOOK ---- */
const HSH=[[0,2.4,h1],[2.4,99,h2]];
function h1(u,d,t){paris(t);louvre(360,810,1.05);pyramid(360,930,1.1,t);
  for(let i=0;i<4;i++){const dx=(1-eo(seg(t,0,.9)))*-560;thief(110+i*135+dx,945+Math.abs(Math.sin(t*12+i))*-8,.62,{walk:t*14+i,mouth:'smirk'})}
  gold('THIEVES',360,200,150,eb(seg(t,.05,.3)),-.03);card('MOST FAMOUS MUSEUM','',360,330,eb(seg(t,.84,1.1)),'#ffe27a')}
function h2(u,d,t){blobBG('#ffe9b8','#ffc87a');stopwatch(360,610,1.25,eo(seg(t,2.4,4.6))*8);
  for(let i=0;i<4;i++)thief(100+i*173,945,.62,{walk:0,bob:Math.sin(t*6+i)*3,armUp:.3+.4*Math.abs(Math.sin(t*4+i))});
  gold('8 MINUTES',360,190,140,eb(seg(t,2.46,2.74)),.03);card('SAFETY VESTS','',360,320,eb(seg(t,3.74,4.0)),'#ffd21a')}

/*STORY*/
const SH=[[0,2.0,s1],[2.0,4.3,s2],[4.3,6.4,s3],[6.4,7.7,s4],[7.7,10.3,s5],[10.3,12.0,s6],[12.0,14.3,s7],[14.3,17.4,s8],[17.4,19.85,s9],[19.85,21.7,s10],[21.7,24.35,s11],[24.35,28.75,s12],[28.75,31.1,s13],[31.1,33.05,s14],[33.05,35.75,s15],[35.75,37.45,s16],[37.45,39.8,s17],[39.8,99,s18]];
function s1(u,d,t){blobBG('#ffe9b8','#ffc87a');calendar(360,640+Math.sin(t*3)*6,2025);
  gold('OCT 19',360,300,170,eb(seg(t,.16,.42)),-.04);gold('2025',360,900,130,eb(seg(t,1.1,1.4)),.03)}
function s2(u,d,t){blobBG('#d8ecff','#f6fbff');
  for(let i=0;i<4;i++){const k=eb(seg(t,2.04+i*.1,2.34+i*.1));thief(110+i*167,930+(1-k)*400,.8,{walk:0,bob:Math.sin(t*6+i)*3,mouth:'smirk'})}
  gold('4 THIEVES',360,200,140,eb(seg(t,2.28,2.56)),-.03);card('YELLOW SAFETY VESTS','',360,330,eb(seg(t,2.82,3.1)),'#ffd21a')}
function s3(u,d,t){paris(t);louvre(360,790,1.05);pyramid(560,940,.9,t);
  const tx=lerp(-200,150,eo(seg(t,4.3,5.5)));liftTruck(tx,940,1,Math.sin(t*18)*2*(1-seg(t,5.3,5.6)));
  gold('LOUVRE',360,190,150,eb(seg(t,4.34,4.62)),-.03);flagFR(560,320,1);card('PARIS','',360,310,eb(seg(t,4.74,5.0)),'#fff7e0')}
function s4(u,d,t){blobBG('#d8e8d0','#a8c8a0');
  const tx=lerp(-60,120,eo(seg(t,6.4,6.9)));thief(tx,940,1,{walk:t*10,armUp:.2});thief(tx-130,940,.9,{walk:t*10+2});
  guard(520,940,1.05,t);sweat(560,520,t);
  gold('NOBODY STOPPED',360,200,120,eb(seg(t,6.48,6.78)),.03);card('THE GUARD','',520,330,eb(seg(t,6.78,7.05)),'#fff7e0')}
function s5(u,d,t){blobBG('#c8e4ff','#f0f8ff');flagFR(150,260,1.4);
  const k=eb(seg(t,7.82,8.1));gold('FRANCE',360,220,150,k,-.03);
  guard(500,940,1,t);thief(200,940,1.1,{walk:0,mouth:'smirk',point:.6,bob:Math.sin(t*5)*3});
  card('NOBODY ARGUES','',360,420,eb(seg(t,8.44,8.7)),'#ffe27a');
  stamp('VEST = BOSS',360,640,eb(seg(t,9.62,9.9)),-.06)}
function s6(u,d,t){blobBG('#ffd9a0','#f3c488');rrect(0,200,W,720,0,'#eadfc4',0);for(let i=0;i<8;i++)line([0,260+i*90],[W,260+i*90],2,'rgba(90,70,40,.15)');
  rrect(40,420,640,30,6,'#8a7a5a',7);for(let i=0;i<14;i++)line([60+i*46,380],[60+i*46,420],7,INK);line([40,380],[680,380],8,INK);
  const T=[120,930],P=[T[0]-95,T[1]-125],e=eo(seg(t,10.3,11.6)),tip=[lerp(P[0]+60,420,e),lerp(P[1]-40,440,e)];
  ladder(P,tip);liftTruck(T[0]+60,T[1],1);const k=.2+.7*e;person(lerp(P[0],tip[0],k),lerp(P[1],tip[1],k)+6,.2,{coat:'#ffd21a',pants:'#2a2a38',walk:t*10,hat:null});
  gold('BALCONY',360,190,150,eb(seg(t,11.28,11.56)),.03);card('THE LIFT GOES UP','',360,320,eb(seg(t,10.46,10.74)),'#ffe27a')}
function s7(u,d,t){wallBG('#e4d8bc','#c9ba96');windowArch(360,520,1.05,eo(seg(t,12.1,12.6)));
  const e=eo(seg(t,12.2,13.0));thief(lerp(600,360,e),lerp(900,520,e),.5*(1-.4*e),{walk:t*8,hat:null});
  rrect(0,780,W,150,0,'#6a5a4a',0);glassCase(360,930,300,230,{crack:eo(seg(t,13.1,13.6)),t});
  if(t>13.1&&t<13.8)for(let i=0;i<10;i++){const a=i*.9+t*20;line([420,830],[420+Math.cos(a)*50*(i%3+1)/2,830+Math.sin(a)*30*(i%3+1)/2],4,'#ffd23c')}
  card('WINDOW','',200,150,eb(seg(t,12.58,12.86)),'#ffe27a');card('CUT OPEN THE GLASS','',360,260,eb(seg(t,13.1,13.4)),'#fff7e0')}
function s8(u,d,t){museumBG();
  glassCase(150,850,190,330,{t});glassCase(360,850,190,330,{t:t+1});glassCase(570,850,190,330,{t:t+2});
  const c=eo(seg(t,14.9,16.6));crown(360,lerp(600,300,c),1.5,t);
  gold('$100 MILLION',360,200,130,eb(seg(t,15.74,16.02)),-.03);card('CROWN JEWELS','',360,330,eb(seg(t,14.92,15.2)),'#ffe27a')}
function s9(u,d,t){paris(t);
  for(let i=0;i<3;i++){const x=lerp(-200-i*220,900,seg(t,17.4,19.85)*1.0+0),y=900-i*70;scooter(x,y,1.1-i*.1,t+i,1,i%2===0)}
  for(let i=0;i<6;i++)line([((t*900+i*190)%900)-60,420+i*60],[((t*900+i*190)%900)+80,420+i*60],5,'rgba(255,255,255,.7)');
  card('REPORTEDLY','',360,200,eb(seg(t,18.1,18.4)),'#fff7e0');gold('SCOOTERS',360,340,150,eb(seg(t,19.08,19.36)),.03)}
function s10(u,d,t){blobBG('#ffe9b8','#ffc87a');stopwatch(360,640,1.5,eo(seg(t,19.88,21.0))*8+0);
  card('THE WHOLE THING','',360,190,eb(seg(t,19.88,20.15)),'#fff7e0');gold('8 MINUTES',360,330,140,eb(seg(t,20.78,21.06)),-.03)}
function s11(u,d,t){blobBG('#dff0ff','#fff3d0');grad(860,H,'#8a8a92','#6a6a72');stopwatch(190,640,.95,8);parkingMeter(540,900,1.0,t);
  font(60,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('VS',360,640);
  card('LESS TIME THAN','',360,170,eb(seg(t,22.0,22.28)),'#fff7e0');gold('PARKING',360,300,150,eb(seg(t,23.02,23.3)),.03);card('NEAR THE LOUVRE','',360,420,eb(seg(t,23.7,23.98)),'#ffe27a')}
function s12(u,d,t){paris(t);
  const sx=lerp(-200,950,seg(t,24.4,27.6));const jump=t>25.78&&t<26.0?Math.sin((t-25.78)/.22*3.14)*10:0;
  scooter(sx,880-jump,1.2,t,1,1);sweat(sx+60,560,t);
  const dr=seg(t,25.78,26.3);const cx=lerp(200,330,eo(dr)),cy=lerp(780,905,eb(Math.min(1,dr*1.2)))-(t>26.3?Math.abs(Math.sin((t-26.3)*8))*20*Math.max(0,1-(t-26.3)):0);
  if(t>25.78)crown(cx,cy,1.0,t);
  card('DROPPED A CROWN','',360,190,eb(seg(t,25.42,25.7)),'#fff7e0');gold('OOPS',360,330,150,eb(seg(t,26.6,26.9)),-.04);card('IN A HURRY','',360,450,eb(seg(t,27.58,27.86)),'#ffe27a')}
function s13(u,d,t){wallBG('#c9b48a','#a8946a');monaLisa(300,460,1.1);bulletGlass(300,460,350,490,t);
  card('MONA LISA','',360,130,eb(seg(t,28.92,29.2)),'#ffe27a');gold('BULLETPROOF',360,840,120,eb(seg(t,29.86,30.14)),.03)}
function s14(u,d,t){wallBG('#d8cca8','#b8a67a');windowArch(230,820,.95,.6+.1*Math.sin(t*3));
  line([200,520],[200,640],0,INK);const sw=Math.sin(t*3)*14;poly([[110,520],[150,520],[130+sw,740],[96+sw,740]],'#c4161c',5);
  rrect(330,720,160,24,6,'#8a6a42',6);crown(410,720,1.2,t);
  person(580,930,.95,{coat:'#b8a47a',pants:'#a8946a',mouth:'flat',hair:null,look:-1});
  card('ROYAL JEWELS','',360,150,eb(seg(t,31.22,31.5)),'#ffe27a');gold('GUARDED BY HOPE',360,260,110,eb(seg(t,32.04,32.32)),-.03);
  rrect(540,520,90,60,4,'#fff7e0',5);font(26,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('HOPE',585,552);line([585,580],[585,640],4,INK)}
function s15(u,d,t){blobBG('#c8d4f0','#e8ecf8');patrolCar(190,940,1.15,t);
  cop(500,940,1,{walk:0,mouth:'smirk'});thief(640,940,.9,{walk:0,mouth:'grim',armUp:.9,hat:null});cuffs(600,560,1,t);
  card('SEVERAL SUSPECTS','',360,170,eb(seg(t,33.4,33.68)),'#fff7e0');gold('ARRESTED',360,320,150,eb(seg(t,33.98,34.26)),-.04)}
function s16(u,d,t){museumBG();
  glassCase(150,850,190,330,{empty:1,t});glassCase(360,850,190,330,{empty:1,t});glassCase(570,850,190,330,{empty:1,t});
  card('MOST OF THE JEWELS','',360,170,eb(seg(t,35.84,36.12)),'#fff7e0');stamp('MISSING',360,500,eb(seg(t,36.82,37.05)),-.08)}
function s17(u,d,t){blobBG('#c8e4ff','#f0f8ff');grad(820,H,'#4aa3c8','#1f6f96');for(let i=0;i<8;i++)line([60+i*90,860+(i%3)*40],[110+i*90,860+(i%3)*40],4,'rgba(255,255,255,.4)');
  castle(360,830,1.5);rrect(300,560,120,140,6,'#fff7e0',0);monaLisa(360,640,.38);
  for(let i=0;i<3;i++){const x=150+i*210;mini(x,830,'#2a3a6a',1.6,'#1f2c52')}
  gold('FORTRESS',360,180,160,eb(seg(t,38.12,38.4)),-.03);card('ONE PAINTING','',360,320,eb(seg(t,39.14,39.42)),'#ffe27a')}
function s18(u,d,t){wallBG('#d8cca8','#b8a67a');windowArch(360,760,1.15,.5+.4*Math.sin(t*2)*.5+.3);
  crown(360,770+0,1.1,t);thief(130,940,.8,{walk:0,armUp:.9,mouth:'smirk',bob:Math.sin(t*6)*3});thief(600,940,.8,{walk:0,dir:-1,armUp:.9,mouth:'smirk',bob:Math.sin(t*6+2)*3});
  card('THE CROWNS','',360,150,eb(seg(t,40.04,40.32)),'#ffe27a');gold('BY A WINDOW',360,270,150,eb(seg(t,40.66,40.94)),-.03)}
