/* EP01 The Fake Funeral - Timothy Dexter */
/* ---- props ---- */
function dex(x,y,s,o={}){person(x,y,s,Object.assign({coat:'#6a2a8a',pants:'#e8dcb0',hat:'top',hair:null,mouth:'smirk',stache:0},o));
  g.save();g.translate(x,y);g.scale(s,s);line([-34,-198],[34,-96],16,INK);line([-34,-198],[34,-96],9,'#ffd23c');
  [-150,-130,-110].forEach(yy=>blob(-12,yy,5,5,'#ffd23c',0,3));g.restore()}
function wife(x,y,s,o={}){person(x,y,s,Object.assign({coat:'#d65a8a',hair:'#5a2a1a',mouth:'flat',hat:null},o));
  g.save();g.translate(x,y);g.scale(s,s);poly([[-40,-120],[40,-120],[78,-8],[-78,-8]],'#e8789e',6);line([-40,-120],[40,-120],10,'#a83a62');g.restore()}
function tears(x,y,r,t,n=2){for(let k=0;k<n;k++){const sd=k*2-1;for(let i=0;i<3;i++){const p=((t*1.6+i/3+k*.3)%1);blob(x+sd*r*.36+sd*p*r*.2,y+r*.1+p*r*1.1,5,8,'#5ac8fa',0,2)}}}
function xface(x,y,r){blob(x,y,r,r*1.04,'#f6dcae',0,6);[-1,1].forEach(k=>{const ex=x+k*r*.36,ey=y-r*.08;line([ex-9,ey-9],[ex+9,ey+9],6,INK);line([ex+9,ey-9],[ex-9,ey+9],6,INK)});g.beginPath();g.ellipse(x,y+r*.45,r*.2,r*.1,0,0,7);g.fillStyle='#6b1d1d';g.fill();stroke(4);g.stroke()}
function pan(x,y,s,rot,steam,t){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);line([40,0],[160,0],14,INK);line([40,0],[160,0],8,'#8a5a2a');
  blob(0,0,62,62,'#c8782e',0,6);blob(0,0,46,46,'#e39a48',0,4);for(let i=0;i<6;i++){const a=i*1.05;blob(Math.cos(a)*30,Math.sin(a)*30,4,4,'#a85a1e',0,0)}blob(-18,-18,10,7,'rgba(255,255,255,.5)',-.6,0);
  if(steam)for(let i=0;i<3;i++){const p=((t||0)*1.2+i/3)%1;blob(-20+i*20+Math.sin(p*9+i)*6,-70-p*70,10+p*8,10+p*8,'rgba(255,255,255,'+(.8-p*.8)+')',0,0)}g.restore()}
function coalPile(x,y,s){g.save();g.translate(x,y);g.scale(s,s);for(let i=0;i<46;i++){const r=rnd(i+40),lx=(rnd(i)-.5)*300,ly=-Math.max(0,150-Math.abs(lx)*.7)*rnd(i+7);blob(lx,ly-10,22+r*14,16+r*10,i%5?'#26262c':'#44444c',r*3,4)}g.restore()}
function coffin(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);poly([[-170,-24],[-120,-70],[120,-70],[170,-24],[120,30],[-120,30]],'#7a4a24',8);
  poly([[-140,-24],[-106,-54],[106,-54],[140,-24],[106,12],[-106,12]],'#9a6232',4);line([-40,-24],[40,-24],8,'#ffd23c');line([0,-44],[0,0],8,'#ffd23c');
  if(o.lid){g.save();g.translate(o.lid*30,-o.lid*60);g.rotate(-o.lid*.5);poly([[-170,-120],[-120,-166],[120,-166],[170,-120],[120,-76],[-120,-76]],'#5a3416',8);g.restore()}g.restore()}
function stone(x,y,s,txt,txt2){g.save();g.translate(x,y);g.scale(s,s);rrect(-80,-240,160,240,10,'#b8b8b0',8);blob(0,-240,80,70,'#b8b8b0',0,8);rrect(-76,-240,152,40,0,'#b8b8b0',0);
  font(34,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('R.I.P.',0,-215);g.fillText(txt,0,-160);if(txt2){font(28,800);g.fillText(txt2,0,-118)}
  line([-60,-4],[60,-4],5,'#6f6f68');blob(-95,-12,24,14,'#5aa04a',0,4);blob(98,-10,26,14,'#5aa04a',0,4);g.restore()}
function lunchbox(x,y,s,rot,writ){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.beginPath();g.arc(0,-60,52,Math.PI,0);g.lineWidth=12;g.strokeStyle=INK;g.stroke();g.lineWidth=6;g.strokeStyle='#999';g.stroke();
  rrect(-110,-60,220,130,16,'#e03a3a',8);rrect(-110,-60,220,30,12,'#c42a2a',6);rrect(-20,-34,40,26,5,'#ffd23c',5);
  if(writ>0){font(52,900);g.fillStyle='#111';g.textAlign='center';g.textBaseline='middle';g.save();g.beginPath();g.rect(-100,10-30,200*writ,80);g.clip();g.fillText('LORD',0,34);g.restore()}g.restore()}
function cane(x,y,s,ang){g.save();g.translate(x,y);g.rotate(ang);g.scale(s,s);line([0,0],[0,260],16,INK);line([0,0],[0,260],9,'#8a5a2a');blob(0,-6,26,26,'#ffd23c',0,6);blob(-7,-13,7,7,'#fff0a0',0,0);g.restore()}
function palm(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(30,-140,10,-260);g.lineWidth=30;g.strokeStyle=INK;g.stroke();g.lineWidth=20;g.strokeStyle='#a8743a';g.stroke();
  for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.55+Math.sin(t*2+i)*.05;g.beginPath();g.moveTo(10,-260);g.quadraticCurveTo(10+Math.cos(a)*70,-260+Math.sin(a)*60,10+Math.cos(a)*130,-260+Math.sin(a)*90+50);g.lineWidth=22;g.strokeStyle=INK;g.stroke();g.lineWidth=14;g.strokeStyle='#3ea04a';g.stroke()}
  blob(2,-250,12,12,'#6a3a1a',0,4);blob(22,-248,12,12,'#6a3a1a',0,4);g.restore()}
function sun(x,y,r,t){for(let i=0;i<12;i++){const a=i/12*6.28+t*.5;line([x+Math.cos(a)*(r+8),y+Math.sin(a)*(r+8)],[x+Math.cos(a)*(r+34),y+Math.sin(a)*(r+34)],8,'#ff9a2a')}blob(x,y,r,r,'#ffd23c',0,6);line([x-26,y+14],[x+26,y+14],0,INK);blob(x-18,y-8,5,7,INK,0,0);blob(x+18,y-8,5,7,INK,0,0);g.beginPath();g.arc(x,y+6,18,.2,Math.PI-.2);stroke(5);g.stroke()}
function helmet(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.ellipse(0,-296,56,40,0,Math.PI,0);g.fillStyle='#ffd23c';g.fill();stroke(6);g.stroke();blob(0,-298,12,12,'#fff',0,4);g.restore()}
function sign(x,y,s,rot,txt){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);line([0,0],[0,120],10,INK);line([0,0],[0,120],5,'#8a5a2a');rrect(-80,-70,160,80,8,'#fff7e0',6);font(36,900);g.fillStyle='#c4161c';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,-30);g.restore()}
function mourners(t,y0,sc,n,cry,col){for(let i=0;i<n;i++){const x=70+i*(580/Math.max(1,n-1)),bob=Math.sin(t*6+i*1.7)*(cry?4:1);
  person(x,y0+(i%2)*40,sc,{coat:col||['#222','#2a2a3a','#33262a'][i%3],pants:'#111',hat:i%3==0?'top':null,hair:i%3?'#3a2a1a':null,mouth:cry?'open':'flat',brow:cry?1:0,bob,armUp:cry?.9:0,blink:cry&&Math.sin(t*5+i)>.5});
  if(cry)tears(x,y0+(i%2)*40-262*sc,52*sc,t+i*.2,2)}}
function ground(y,c0,c1){grad(y,H,c0||'#8fcf6a',c1||'#5a9a42')}
function dollars(t,n){for(let i=0;i<n;i++){const x=70+(i*113)%580,y=((t*220+i*190)%1300)-100;g.save();g.translate(x,y);g.rotate(Math.sin(t*3+i)*.4);font(56,900);g.textAlign='center';g.textBaseline='middle';g.lineWidth=8;g.strokeStyle=INK;g.strokeText('$',0,0);g.fillStyle='#4ac86a';g.fillText('$',0,0);g.restore()}}

/* ---- HOOK ---- */
const HSH=[[0,1.25,h1],[1.25,99,h2]];
function h1(u,d,t){blobBG('#2a1a3a','#5a3a6a');
  const k=eo(seg(t,0,.3));g.save();g.translate(0,(1-k)*300);coffin(360,860,1.6,{lid:eo(seg(t,.2,.7))});
  dex(360+0,820-40*eo(seg(t,.3,.7)),1.1,{mouth:'smirk',armUp:.4,bob:Math.sin(t*10)*3});g.restore();
  gold('FAKE FUNERAL',360,250,120,eb(seg(t,.05,.35)),-.03);
  card('HIS OWN FUNERAL','',360,420,eb(seg(t,.6,.9)))}
function h2(u,d,t){blobBG('#3a3a4a','#1a1a24');ground(900,'#4a5a4a','#2a3a2a');
  mourners(t,860,.9,5,1);
  stone(360,520,.8,'DEXTER');
  gold('WHO WILL CRY?',360,220,130,eb(seg(t,1.5,1.8)),.03);
  card('HE IS WATCHING','',360,350,eb(seg(t,1.95,2.25)))}

/*STORY*/
const SH=[[0,3.3,s1],[3.3,5.4,s2],[5.4,7.1,s3],[7.1,9.0,s4],[9.0,11.85,s5],[11.85,14.7,s6],[14.7,18.1,s7],[18.1,20.65,s8],[20.65,22.2,s9],[22.2,24.9,s10],[24.9,27.35,s11],[27.35,28.95,s12],[28.95,30.5,s13],[30.5,32.15,s14],[32.15,34.0,s15],[34.0,37.0,s16],[37.0,38.3,s17],[38.3,39.5,s18],[39.5,41.55,s19],[41.55,43.4,s20],[43.4,99,s21]];

function s1(u,d,t){blobBG('#fbe6b0','#e8c98a');ground(880,'#c89a5a','#a87a3a');
  for(let i=0;i<4;i++)rrect(60+i*170,700-((i*37)%60),130,200,6,['#a4573a','#b86a4a'][i%2],6);
  dex(360,880,1.45,{mouth:'smile',bob:Math.sin(t*6)*3,armUp:.5+.5*Math.sin(t*5)});
  gold('TIMOTHY DEXTER',360,200,125,eb(seg(t,.4,.7)),-.03);
  card('LEATHER SELLER','',360,330,eb(seg(t,1.7,2.0)));card('MASSACHUSETTS','',360,430,eb(seg(t,2.3,2.6)))}
function s2(u,d,t){blobBG('#9fb4c8','#dfe3e6');ground(900,'#8a8a82','#6a6a62');
  dex(200,900,1.1,{mouth:'grim',brow:.8,walk:0});
  for(let i=0;i<4;i++){const x=400+i*95,j=Math.abs(Math.sin(t*9+i))*14;person(x,900-j,.8,{coat:['#7a8a4a','#8a5a3a','#3a5a7a','#8a3a3a'][i],hat:i%2?'bicorne':null,hair:'#4a3a2a',mouth:'open',brow:-.7,point:1})}
  card('THE LOCALS','',480,260,eb(seg(t,3.5,3.8)));
  gold('FAIL!',360,430,170,eb(seg(t,4.2,4.5)),.05);stamp('FAIL',360,620,eb(seg(t,4.6,4.9)),-.1)}
function s3(u,d,t){blobBG('#8fd0ee','#e8f6ff');grad(760,H,'#4aa3c8','#1f6f96');for(let i=0;i<10;i++)line([((i*97+t*40)%800)-40,820+i*38],[((i*97+t*40)%800)+30,820+i*38],4,'rgba(255,255,255,.4)');
  const sx=lerp(-120,360,eo(seg(t,5.4,6.8)));ship(sx,800,1.6,t);
  pan(sx-100,720,.55,-.3,0,t);pan(sx,740,.55,.2,0,t);pan(sx+100,720,.55,-.1,0,t);
  card('WARMING PANS','',360,260,eb(seg(t,5.6,5.9)));gold('CARIBBEAN?',360,420,140,eb(seg(t,6.48,6.75)),.04)}
function s4(u,d,t){blobBG('#bfd8f0','#e8f2fb');ground(860,'#d8e4ee','#b8c8d8');
  for(let i=0;i<18;i++){const x=(i*83+t*30)%760-20,y=((t*90+i*77)%900)+40;blob(x,y,7,7,'#fff',0,2)}
  rrect(130,560,460,200,16,'#a8683a',8);rrect(130,470,60,300,10,'#8a4f26',8);rrect(150,500,420,90,30,'#5a8ad0',7);rrect(160,500,110,70,28,'#fff',5);
  blob(500,530,48,40,'#f6dcae',0,6);xface(500,530,40);
  g.save();g.translate(0,0);pan(360,640,.8,0,1,t);g.restore();
  gold('HOT PANS',360,230,150,eb(seg(t,7.2,7.5)),-.04);card('FOR COLD BEDS','',360,370,eb(seg(t,8.1,8.4)))}
function s5(u,d,t){blobBG('#7fd4f0','#fff1c4');sun(580,200,60,t);grad(860,H,'#2fb4d8','#1a7aa0');
  blob(360,860,300,80,'#f0d890',0,8);palm(230,850,1.1,t);palm(500,860,.9,t+1);
  const k=eo(seg(t,9.8,11.3));pan(360,780,2.4*k+.01,0,1,t);
  card('THE CARIBBEAN','',360,200,eb(seg(t,9.26,9.55)));gold('GIANT PAN',360,360,160,eb(seg(t,10.88,11.18)),.03)}
function s6(u,d,t){blobBG('#c8e8c0','#f8f0c0');dollars(t,10);
  person(220,880,1.2,{coat:'#2a4a8a',pants:'#1a1a2a',hat:'bicorne',hair:null,mouth:'smile',stache:1,armUp:.8});
  const ph=eo(seg(t,12.3,13.0));for(let i=0;i<3;i++){const gg=g;g.save();g.translate(480,680+i*70);g.rotate(.1*i);line([0,0],[0,-120],10,INK);line([0,0],[0,-120],5,'#8a5a2a');blob(0,6,34,24,'#c8c8d0',0,6);g.restore()}
  card('A CAPTAIN','',220,300,eb(seg(t,12.0,12.3)));card('SUGAR LADLES','',480,360,eb(seg(t,12.8,13.1)));gold('MONEY!',360,500,170,eb(seg(t,14.08,14.35)),-.05)}
function s7(u,d,t){blobBG('#8a9aaa','#c8ced4');ground(900,'#5a5a60','#3a3a40');
  coalPile(200,900,1.4);coalPile(520,900,1.1);
  const sx=lerp(900,500,eo(seg(t,14.8,16.2)));ship(sx,600,1.1,t);for(let i=0;i<3;i++)blob(sx-50+i*50,560,22,16,'#26262c',0,5);
  card('SHIP COAL','',360,200,eb(seg(t,15.42,15.7)));gold('NEWCASTLE',360,360,150,eb(seg(t,15.94,16.3)),.03);card('A CITY FULL OF COAL','',360,500,eb(seg(t,17.0,17.3)))}
function s8(u,d,t){blobBG('#3a3a44','#14141c');ground(900,'#2a2a30','#14141a');coalPile(560,900,.9);
  [150,330].forEach((x,i)=>{const j=Math.abs(Math.sin(t*8+i))*16;person(x,900-j,1,{coat:'#4a4a52',pants:'#222',hair:null,mouth:'open',brow:-1,armUp:1});helmet(x,900-j,1);sign(x+70,700-j,.9,.2+i*.1,['STRIKE','NO WORK'][i])});
  stamp('STRIKE',360,300,eb(seg(t,18.7,19.0)),-.08);card('THE MINERS','',360,180,eb(seg(t,18.22,18.5)));
  dollars(t,6);gold('MORE MONEY',360,520,130,eb(seg(t,20.08,20.35)),.04)}
function s9(u,d,t){blobBG('#ffe9a8','#f3a65a');
  for(let i=0;i<14;i++){const a=i/14*6.28+t*.6;line([360,520],[360+Math.cos(a)*600,520+Math.sin(a)*600],26,'rgba(255,255,255,.25)')}
  dex(360,900,1.5,{mouth:'smile',armUp:.8,bob:Math.sin(t*8)*4});
  poly([[270,560],[290,500],[325,540],[360,490],[395,540],[430,500],[450,560]],'#ffd23c',6);
  gold('LORD',360,260,260,eb(seg(t,21.32,21.6)),-.04);card('HE NAMED HIMSELF','',360,420,eb(seg(t,20.8,21.1)))}
function s10(u,d,t){blobBG('#d8e8f8','#a8c0d8');ground(880,'#c8b898','#a89878');
  lunchbox(400,820,1.7,-.04,seg(t,24.56,25.0));
  dex(160,880,1.2,{mouth:'smirk',armUp:.9+0*t});
  stamp('NO TITLE',360,230,eb(seg(t,22.46,22.78)),-.05);card('HE WROTE IT HIMSELF','',360,380,eb(seg(t,23.6,23.9)));
  gold('LUNCHBOX',360,520,120,eb(seg(t,24.56,24.85)),.03)}
function s11(u,d,t){blobBG('#2a2a4a','#5a4a7a');
  dex(360,900,1.5,{mouth:'grim',brow:.6,bob:Math.sin(t*4)*3,look:Math.sin(t*3)});
  for(let i=0;i<5;i++){font(110,900);g.fillStyle='#ffd23c';g.textAlign='center';g.strokeStyle=INK;g.lineWidth=10;const x=90+i*135,y=300+Math.sin(t*3+i)*30+(i%2)*60;g.strokeText('?',x,y);g.fillText('?',x,y)}
  card('HE GOT CURIOUS','',360,190,eb(seg(t,25.76,26.05)));gold('WHO WILL MISS ME?',360,560,110,eb(seg(t,26.4,26.7)),-.03)}
function s12(u,d,t){blobBG('#8a9aaa','#c8ced4');ground(900,'#6a8a5a','#4a6a3a');
  stone(240,900,1.3,'YOU','LATE');
  const k=eo(seg(t,27.5,28.0));g.save();g.translate(540,900);xface(0,-380+Math.sin(t*3)*8,70);rrect(-45,-300,90,160,24,'#b5a468',6);g.restore();
  card('MOST PEOPLE','',360,200,eb(seg(t,27.42,27.7)));gold('BY DYING',360,400,160,eb(seg(t,28.24,28.55)),.04)}
function s13(u,d,t){blobBG('#f8f0d8','#e8d8a8');
  rrect(110,330,500,600,18,'#fff7e0',8);rrect(290,300,140,60,12,'#8a8a90',6);
  font(46,900);g.fillStyle=INK;g.textAlign='center';g.fillText('RESULTS',360,420);
  [['TOTAL MISSED',29.6],['LOVE',29.9],['TEARS',30.1]].forEach(([w,a],i)=>{line([150,480+i*90],[560,480+i*90],4,'rgba(0,0,0,.3)');if(t>a){font(40,900);g.fillStyle='#c4161c';g.textAlign='left';g.fillText(w+'   ?',160,470+i*90)}});
  dex(570,1000,.9,{mouth:'smirk',armUp:.7});
  card('EARLY RESULTS','',360,190,eb(seg(t,29.56,29.85)));gold('DEXTER',360,1000,0,0)}
function s14(u,d,t){blobBG('#2a1a3a','#5a3a6a');ground(900,'#3a3a4a','#22222a');
  const k=eo(seg(t,30.5,31.0));g.save();g.translate(0,(1-k)*400);coffin(360,860,1.9,{});
  [-1,1].forEach(s=>{blob(360+s*250,780,16,50,'#fff7e0',0,5);blob(360+s*250,730+Math.sin(t*14+s)*3,10,16,'#ff9a2a',0,3)});g.restore();
  gold('HIS OWN FUNERAL',360,300,120,eb(seg(t,31.1,31.4)),-.03);card('SO HE HELD','',360,170,eb(seg(t,30.54,30.85)))}
function s15(u,d,t){blobBG('#3a3a4a','#1a1a24');ground(900,'#4a5a4a','#2a3a2a');
  mourners(t,880,.85,5,0);
  
  card('FAMILY AND FRIENDS','',360,200,eb(seg(t,32.62,32.9)));stamp('IT IS FAKE',360,400,eb(seg(t,33.46,33.75)),-.08)}
function s16(u,d,t){blobBG('#3a3a4a','#1a1a24');ground(900,'#4a5a4a','#2a3a2a');
  coffin(250,880,1.2);wife(520,900,1.4,{mouth:'open',brow:1,bob:Math.sin(t*5)*2,blink:Math.sin(t*4)>.7});
  gold('NOT HIS WIFE',360,230,120,eb(seg(t,34.44,34.74)),-.03);card('ONE MOURNER','',360,380,eb(seg(t,35.76,36.06)));
  heart(520,520+Math.sin(t*5)*6,1.2,'#e0405a');card('HE COULD TRUST','',360,470,eb(seg(t,36.3,36.6)))}
function s17(u,d,t){blobBG('#4a4a5a','#22222a');ground(900,'#4a5a4a','#2a3a2a');
  mourners(t,880,.9,5,1);coffin(360,640,.8);gold('THEY CRIED',360,230,150,eb(seg(t,37.46,37.75)),.03);card('THE CROWD','',360,370,eb(seg(t,37.12,37.4)))}
function s18(u,d,t){blobBG('#d8d0e0','#a8a0b8');ground(900,'#8a8a98','#6a6a78');
  wife(360,900,1.6,{mouth:'flat',brow:-.8,bob:Math.sin(t*4)*2});
  gold('NO TEARS',360,220,150,eb(seg(t,38.78,39.05)),-.03);card('HIS WIFE','',360,380,eb(seg(t,38.5,38.78)))}
function s19(u,d,t){blobBG('#8a2a2a','#3a0a0a');
  const sw=Math.sin(seg(t,40.5,41.2)*Math.PI)*.6;
  dex(220,900,1.5,{mouth:'open',brow:-1,armUp:1});cane(300,420,1.3,-.5+sw);
  [[560,600],[610,660],[520,680]].forEach(([x,y],i)=>{const p=eb(seg(t,40.98,41.2));font(60,900);g.fillStyle='#ffd23c';g.textAlign='center';g.strokeStyle=INK;g.lineWidth=8;g.strokeText('*',x,y-p*20);g.fillText('*',x,y-p*20)});
  stamp('REPORTEDLY',360,200,.6*eb(seg(t,39.92,40.22)),-.06);card('HIS CANE','',360,330,eb(seg(t,40.88,41.15)))}
function s20(u,d,t){blobBG('#8a9aaa','#c8ced4');ground(900,'#6a8a5a','#4a6a3a');
  stone(360,900,1.7,'DEXTER','1806');gold('1806',360,230,200,eb(seg(t,42.42,42.7)),.03);card('HE DIED FOR REAL','',360,380,eb(seg(t,41.72,42.0)))}
function s21(u,d,t){blobBG('#2a1a3a','#5a3a6a');ground(900,'#3a3a4a','#22222a');
  const o=eo(seg(t,43.4,44.0));coffin(360,860,1.7,{lid:o});
  g.save();g.translate(360,820-60*o);dex(0,0,.9,{mouth:'smirk',armUp:.5,bob:Math.sin(t*8)*3});g.restore();
  card('THE FUNERAL','',200,200,eb(seg(t,44.86,45.15)));card('THE PRANK?','',520,300,eb(seg(t,45.44,45.72)));gold('REHEARSAL?',360,430,120,eb(seg(t,46.16,46.45)),-.03)}
