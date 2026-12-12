/* EP13 The Cocaine Bear */
function cloud(x,y,s){blob(x,y,70*s,32*s,'#fff',0,0);blob(x-40*s,y+8*s,46*s,24*s,'#fff',0,0);blob(x+44*s,y+6*s,50*s,24*s,'#fff',0,0)}
function skyBG(t){grad(0,H,'#7fcdf2','#e8f7ff');cloud(((t*30)%900)-100,220,1.2);cloud(((t*18+400)%900)-100,520,.9);cloud(((t*24+700)%900)-100,860,1.1)}
function tree(x,y,s){g.save();g.translate(x,y);g.scale(s,s);rrect(-14,-110,28,110,4,'#6a4426',6);blob(0,-150,70,66,'#2f7a3a',0,6);blob(-40,-120,44,38,'#3a8a44',0,6);blob(42,-122,44,38,'#3a8a44',0,6);g.restore()}
function forestBG(t){grad(0,640,'#a8dcf0','#eaf7dc');blob(150,650,300,110,'#7fb86a',0,0);blob(580,660,300,120,'#6fae5a',0,0);grad(640,H,'#5f9a42','#34692a');
  for(let i=0;i<6;i++)tree(60+i*120+(i%2)*20,720+(i%3)*18,.8);}
function bag(x,y,s,rot,o={}){g.save();g.translate(x,y);g.rotate(rot||0);g.scale(s,s);
  g.beginPath();g.arc(0,-30,30,Math.PI,0);g.lineWidth=10;g.strokeStyle=INK;g.stroke();g.lineWidth=5;g.strokeStyle='#8a8a7a';g.stroke();
  rrect(-48,-32,96,66,22,'#3c5a3a',6);line([-44,-8],[44,-8],5,'#2a3e28');
  rrect(-26,-4,52,32,5,'#fff',4);font(13,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('WHITE',0,6);g.fillText('POWDER',0,19);
  if(o.puff){for(let i=0;i<5;i++){const p=((o.t||0)*1.4+i/5)%1;blob(-20+i*10+Math.sin(i*3)*8,-36-p*50,8+p*10,8+p*10,'rgba(255,255,255,'+(.9-p*.8)+')',0,0)}}
  g.restore()}
function plane(x,y,s,t,o={}){g.save();g.translate(x,y+Math.sin(t*5)*6);g.rotate(o.tilt||0);g.scale(s,s);
  poly([[-120,-30],[-170,-90],[-140,-92],[-84,-34]],'#c4161c',6); // tail
  poly([[-100,10],[-150,22],[-84,0]],'#c4161c',5);
  blob(0,0,130,44,'#f2f2ea',0,7);rrect(-60,-8,80,24,6,'#c4161c',0);
  blob(60,-12,30,18,'#9fd8f2',-.1,5);blob(-20,-18,22,14,'#9fd8f2',0,5);
  if(o.door!==false){rrect(-6,-4,40,36,4,'#2a2a30',5)}
  poly([[-30,12],[40,12],[10,60],[-50,60]],'#d9d9cf',6); // wing
  blob(128,2,10,14,'#555',0,4);for(let i=0;i<2;i++){const a=t*40+i*Math.PI;line([132,2],[132+Math.sin(a)*8,2+Math.cos(a)*50],7,'rgba(60,60,60,.55)')}
  g.restore()}
function chute(x,y,s,k,rot){g.save();g.translate(x,y);g.rotate(rot||0);g.scale(s,s);
  [[-86,-130],[-30,-150],[30,-150],[86,-130]].forEach(p=>line([0,0],[p[0]*k,p[1]*k-10],4,INK));
  g.beginPath();g.ellipse(0,-150*k-10,100*k,80*k,0,Math.PI,0);g.closePath();g.fillStyle='#f2f2ea';g.fill();stroke(7);g.stroke();
  g.save();g.clip();[-1,0,1].forEach(i=>{g.beginPath();g.ellipse(i*56*k,-150*k-10,26*k,80*k,0,0,7);g.fillStyle='#e0402a';g.fill()});g.restore();
  g.beginPath();g.ellipse(0,-150*k-10,100*k,80*k,0,Math.PI,0);g.closePath();stroke(7);g.stroke();g.restore()}
function smuggler(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);
  rrect(-66,-206,52,112,12,'#c4161c',6);rrect(-62,-216,44,18,5,'#9a1010',5); // parachute pack
  g.restore();
  person(x,y,s,{coat:'#d9772a',pants:'#d9772a',hat:null,hair:'#3a2418',mouth:o.mouth||'smirk',brow:o.brow===undefined?-.5:o.brow,bob:o.bob||0,armUp:o.armUp,point:o.point,dir:o.dir,walk:o.walk||0});
  g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);const hy=-262+(o.bob||0);
  [-1,1].forEach(k=>blob(k*19,hy-4,17,12,'#15151a',0,4));line([-4,hy-4],[4,hy-4],5,INK);
  line([-30,-196],[-6,-110],6,'#8a5a1a');line([30,-196],[6,-110],6,'#8a5a1a'); // straps
  rrect(-40,-125,80,12,3,'#8a5a1a',4);
  if(o.xeyes){[-1,1].forEach(k=>{line([k*19-8,hy-12],[k*19+8,hy+4],5,'#fff');line([k*19+8,hy-12],[k*19-8,hy+4],5,'#fff')})}
  g.restore()}
function bear(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);const t=o.t||0,B='#2b211c',L='#3d302a',SN='#a37c58';
  // feet
  [-1,1].forEach(k=>{blob(k*58,-16,44,24,B,0,7);[-1,0,1].forEach(j=>blob(k*58+j*18,-8,6,5,'#a37c58',0,0)); });
  // body
  blob(0,-112,102,112,B,0,8);blob(0,-100,66,82,L,0,0);
  // arms
  const ar=o.arms||0; // 0 down, 1 up holding to mouth
  [-1,1].forEach(k=>{const ax=k*(96-ar*34),ay=-130-ar*80;blob(ax,ay,32,60,B,k*(.3-ar*.4),7);blob(ax+k*2,ay+(ar?-44:50),22,18,L,0,5)});
  // head
  g.save();g.translate(0,-250+(o.hy||0));g.rotate(o.tilt||0);
  [-1,1].forEach(k=>{blob(k*58,-62,28,28,B,0,7);blob(k*58,-62,15,15,'#c98a70',0,0)});
  blob(0,0,82,74,B,0,8);
  blob(0,22,46,36,SN,0,6);
  const ey=-14,ex=30;
  [-1,1].forEach(k=>{
    if(o.eyes==='x'){line([k*ex-10,ey-10],[k*ex+10,ey+10],6,'#fff');line([k*ex+10,ey-10],[k*ex-10,ey+10],6,'#fff')}
    else if(o.eyes==='wired'){g.beginPath();g.arc(k*ex,ey,17,0,7);g.fillStyle='#fff';g.fill();stroke(4);g.stroke();g.beginPath();g.arc(k*ex+Math.sin(t*30+k)*3,ey+Math.cos(t*27)*3,4,0,7);g.fillStyle=INK;g.fill()}
    else if(o.eyes==='shut'){line([k*ex-10,ey],[k*ex+10,ey],6,'#fff')}
    else if(o.eyes==='glass'){g.beginPath();g.arc(k*ex,ey,13,0,7);g.fillStyle='#e8a020';g.fill();stroke(4);g.stroke();g.beginPath();g.arc(k*ex,ey,5,0,7);g.fillStyle=INK;g.fill()}
    else{g.beginPath();g.arc(k*ex,ey,12,0,7);g.fillStyle='#fff';g.fill();stroke(3);g.stroke();g.beginPath();g.arc(k*ex+(o.look||0),ey+2,6,0,7);g.fillStyle=INK;g.fill()}
    const bw=o.brow===undefined?0:o.brow;line([k*(ex-14),ey-24-bw*4],[k*(ex+12),ey-20+bw*8],7,'#6a5648')});
  blob(0,8,19,13,INK,0,4);blob(-5,5,5,3,'#fff',0,0);
  if(o.powder){[[-10,12],[8,13],[0,6],[-16,8],[14,8],[4,16]].forEach(p=>blob(p[0],p[1],5,4,'#fff',0,0))}
  if(o.chew){const m=Math.abs(Math.sin(t*10))*10;blob(0,34,13,4+m,'#5a1d1d',0,4)}
  else if(o.smile){g.beginPath();g.arc(0,26,14,.2,Math.PI-.2);stroke(5);g.stroke()}
  else{g.beginPath();g.moveTo(0,22);g.lineTo(0,30);stroke(5);g.stroke()}
  g.restore();
  if(o.halo){g.beginPath();g.ellipse(0,-340+(o.hy||0),50,12,0,0,7);g.lineWidth=10;g.strokeStyle=INK;g.stroke();g.lineWidth=6;g.strokeStyle='#ffd23c';g.stroke()}
  g.restore()}
function tombstone(x,y,s,txt,sub){g.save();g.translate(x,y);g.scale(s,s);rrect(-80,-190,160,190,50,'#b8b8b0',8);font(34,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('R.I.P.',0,-130);if(txt){font(24,900);g.fillText(txt,0,-86)}if(sub){font(22,800);g.fillText(sub,0,-58)}
  [-1,1].forEach(k=>{blob(k*50,-4,26,12,'#5f9a42',0,0)});g.restore()}
function powderBag(x,y,s,rot){g.save();g.translate(x,y);g.rotate(rot||0);g.scale(s,s);poly([[-30,-40],[30,-40],[40,30],[-40,30]],'#f4f4ee',5);poly([[-14,-40],[14,-40],[8,-58],[-8,-58]],'#f4f4ee',5);line([-14,-40],[14,-40],6,'#c4161c');g.restore()}
function shopBG(){grad(0,H,'#b8734f','#8d4a33');bricks(0,H,11)}
function cinemaBG(t){grad(0,H,'#1c1233','#3a1f55');for(let i=0;i<30;i++){const x=rnd(i)*W,y=rnd(i+4)*H;blob(x,y,2+rnd(i+8)*2,2+rnd(i+8)*2,'rgba(255,255,255,'+(.4+.5*Math.abs(Math.sin(t*3+i)))+')',0,0)}}

/* ---------- HOOK (no names) ---------- */
const HSH=[[0,2.28,h1],[2.28,99,h2]];
function h1(u,d,t){skyBG(t);const px=lerp(130,500,seg(t,0,2.3));plane(px,420,.95,t);
  for(let i=0;i<5;i++){const st=.5+i*.3,dt=t-st;if(dt>0){bag(px-20-dt*40+i*4,470+dt*dt*520,.8,dt*3+i)}}
  gold('DRUG SMUGGLER',360,190,130,eb(seg(t,.3,.6)),-.03);card('THREW "COCAINE" OUT','',360,330,eb(seg(t,.9,1.2)))}
function h2(u,d,t){skyBG(t);grad(780,H,'#5f9a42','#34692a');
  const fy=lerp(150,760,seg(t,2.4,4.2));const ox=190+Math.sin(t*4)*20;
  if(t<4.3){chute(ox,fy,.55,seg(t,2.9,3.4)*.9+.1,Math.sin(t*4)*.15);smuggler(ox,fy+250*.0+190,.55,{mouth:'shock',brow:1,armUp:1,bob:Math.sin(t*20)*2})}
  const bp=eo(seg(t,4.1,4.6));bear(500,lerp(1300,930,bp),1.45,{t:t,chew:t>4.6,eyes:'wired',powder:1,arms:.7});
  for(let i=0;i<7;i++)tree(30+i*110,800+(i%2)*16,.85);
  if(t<4.2)gold('JUMPED OUT',360,190,140,eb(seg(t,2.38,2.64)),.03);
  else gold('COCAINE BEAR',360,190,130,eb(seg(t,4.34,4.6)),-.03)}

/*STORY*/
const SH=[[0,1.64,s1],[1.64,4.76,s2],[4.76,7.0,s3],[7.0,10.66,s4],[10.66,13.26,s5],[13.26,15.46,s6],[15.46,18.58,s7],[18.58,20.26,s8],[20.26,22.24,s9],[22.24,25.24,s10],[25.24,26.54,s11],[26.54,28.52,s12],[28.52,30.34,s13],[30.34,34.16,s14],[34.16,35.14,s15],[35.14,99,s16]];

function s1(u,d,t){blobBG('#ffe9b0','#f3b86a');calendar(360,520+Math.sin(t*3)*6,1985);rrect(250,380,220,60,10,'#c4161c',0);font(46,900);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText('SEPTEMBER',360,408);
  gold('SEPTEMBER 1985',360,250,120,eb(seg(t,.2,.5)),-.03);card('GEORGIA, USA','',360,830,eb(seg(t,.9,1.2)))}
function s2(u,d,t){blobBG('#bfe6f7','#fff1c4');
  smuggler(360,860,1.45,{bob:Math.sin(t*5)*3,walk:t*6});
  card('ANDREW THORNTON','',360,250,eb(seg(t,1.7,2.0)));
  card('FORMER NARCOTICS OFFICER','',360,350,eb(seg(t,2.7,3.0)));
  g.save();g.translate(560,500+Math.sin(t*3)*5);g.rotate(.2);poly([[-44,-50],[44,-50],[44,10],[0,56],[-44,10]],'#c9ccd0',6);font(40,900);g.fillStyle=INK;g.textAlign='center';g.fillText('COP',0,-8);g.restore();
  stamp('SMUGGLER',360,560,eb(seg(t,4.02,4.3))*.8,-.08)}
function s3(u,d,t){skyBG(t);const px=lerp(-80,520,seg(u,0,1.6));plane(px,520+Math.sin(t*3)*10,1.1,t);
  for(let i=0;i<4;i++){const dt=u-.9-i*.25;if(dt>0)bag(px-10-dt*30,560+dt*dt*300,.7,dt*2+i)}
  blob(360,1130,420,70,'#7fb86a',0,6);for(let i=0;i<5;i++)tree(60+i*150,1130+(i%2)*10,.6);
  gold('GEORGIA',360,200,150,eb(seg(t,6.26,6.56)),-.03);card('PLANE FULL OF COCAINE','',360,320,eb(seg(t,5.0,5.3)))}
function s4(u,d,t){blobBG('#c9d3dc','#8fa0b0');bars(.85);
  person(250,900,1.2,{coat:'#2a3a6a',pants:'#2a3a6a',hat:'cap',mouth:'grim',brow:-.6,point:.8});
  [[540,860],[620,930]].forEach((a,i)=>person(a[0],a[1],.8,{coat:'#a8322a',pants:'#6a3a1a',mouth:'open',brow:1,armUp:.8,bob:Math.sin(t*9+i)*3}));
  cuffs(460,700+Math.sin(t*4)*8,.9,t);
  card('YEARS ARRESTING SMUGGLERS','',360,230,eb(seg(t,7.3,7.6)));
  if(t>8.86){g.fillStyle='rgba(20,60,20,.78)';g.fillRect(0,420,W,520);for(let i=0;i<10;i++){const p=((t-8.9)*.9+i/10)%1;g.save();g.translate(70+i*64,460+p*460);g.rotate(Math.sin(t*3+i));rrect(-30,-16,60,32,4,'#c9e6b8',4);font(18,900);g.fillStyle='#2a5a2a';g.textAlign='center';g.fillText('$',0,1);g.restore()}}
  gold('PAID BETTER',360,330,150,eb(seg(t,9.86,10.1)),.03)}
function s5(u,d,t){blobBG('#f7ecd0','#e3cd95');rrect(70,260,580,560,14,'#fffaf0',7);rrect(300,230,120,50,10,'#8a8a8a',6);
  font(40,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('THE PLAN',360,330);
  const k=eo(seg(t,11.3,12.1));plane(170,500,.5,t);bag(170+k*10,600+k*100,.6,k*2);g.setLineDash([12,10]);g.beginPath();g.moveTo(190,600);g.quadraticCurveTo(300,780,480,730);g.lineWidth=6;g.strokeStyle='#c4161c';g.stroke();g.setLineDash([]);
  blob(500,720,40,18,'#7fb86a',0,4);bag(500,700,.5,0);font(34,900);g.fillStyle=INK;g.fillText('1. THROW',200,440);g.fillText('2. COLLECT',470,800);
  if(u>1.4)smuggler(560,1060,.6,{mouth:'smile',brow:-.5,bob:Math.sin(t*6)*2});
  card('THROW BAGS OUT','',360,150,eb(seg(t,10.7,11.0)));gold('COLLECT LATER',360,900,100,eb(seg(t,12.24,12.5)),-.03)}
function s6(u,d,t){skyBG(t);const fy=lerp(220,880,eo(seg(u,0,2.2)));
  chute(360+Math.sin(t*3)*30,fy,.0001,.01,0);
  smuggler(360+Math.sin(t*3)*20,fy+300,.9,{mouth:'shock',brow:1,armUp:1,bob:Math.sin(t*18)*3});
  bag(130,lerp(300,800,eo(seg(u,0,2.2))),.9,t*3);bag(600,lerp(200,700,eo(seg(u,0,2.2))),.8,-t*2);
  gold('JUMPED TOO',360,170,150,eb(seg(t,13.8,14.05)),.03);card('PARACHUTE: OPTIONAL','',360,300,eb(seg(t,14.2,14.5)))}
function s7(u,d,t){forestBG(t);
  tombstone(190,900,1.4,'THE SMUGGLER','1985');
  smuggler(190,1080,0,{});
  const k=eb(seg(t,16.3,16.7));bag(520,1000-k*0,1.2,0);g.save();g.translate(520,960);blob(0,0,150,44,'#fff',0,7);blob(0,-26,130,36,'#f4f0ff',0,6);g.restore();
  powderBag(500,900,1.2,Math.sin(t*3)*.1);powderBag(570,930,1.0,.4);powderBag(440,930,1.0,-.4);
  gold('TENNESSEE',360,180,150,eb(seg(t,15.46,15.76)),-.03);card('FOUND DEAD','',360,310,eb(seg(t,14.86,15.1)));
  card('THE COCAINE LANDED SOFTER','',360,440,eb(seg(t,16.3,16.6)))}
function s8(u,d,t){forestBG(t);for(let i=0;i<8;i++){const dt=u-i*.15;if(dt>0){const yy=Math.min(900+(i%3)*30,100+dt*dt*1200);bag(80+i*80,yy,.65,dt*2)}}
  gold('A FOREST',360,200,150,eb(seg(t,19.56,19.86)),.03);card('BAGS EVERYWHERE','',360,320,eb(seg(t,18.6,18.9)))}
function s9(u,d,t){forestBG(t);
  const sn=Math.sin(u*5)*.06;bag(210,930,1.3,.2,{puff:1,t:t});
  bear(450,960,1.5,{t:t,hy:50,tilt:-.25+sn,eyes:'normal',look:-3,smile:0});
  card('A BLACK BEAR','',360,210,eb(seg(t,20.3,20.6)));gold('FOUND THEM',360,330,130,eb(seg(t,20.72,21.0)),-.03)}
function s10(u,d,t){blobBG('#ffe9b0','#f3b86a');const n=Math.floor(40*eo(seg(t,22.3,23.3)));
  for(let i=0;i<40;i++){if(i<n){const x=70+(i%8)*82,y=400+Math.floor(i/8)*92;g.save();g.translate(x,y);rrect(-26,-30,52,60,8,'#e8e8e0',5);rrect(-26,-30,52,18,8,'#c4161c',5);font(14,900);g.fillStyle=INK;g.textAlign='center';g.fillText('X',0,12);g.restore()}}
  bear(560,1000,.9,{t:t,eyes:'wired',powder:1,chew:1,arms:.8});
  font(110,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';
  gold(String(Math.max(n,1)),170,230+0,170,1,0);
  card('ABOUT 40 CONTAINERS','',360,150,eb(seg(t,22.3,22.6)));
  card('NOT A SNACK','',360,860,eb(seg(t,23.4,23.7)))}
function s11(u,d,t){blobBG('#ffd6e0','#f59ab5');for(let i=0;i<10;i++){const p=((t*.6+i/10)%1);heart(60+i*66,1000-p*800,.5+.3*(i%3),'#e0405a')}
  bear(360,930,1.5,{t:t,eyes:'wired',powder:1,smile:1,arms:0,hy:0});
  g.save();g.translate(520,700+Math.sin(t*6)*6);g.beginPath();g.arc(0,0,26,0,7);g.lineWidth=14;g.strokeStyle=INK;g.stroke();g.lineWidth=8;g.strokeStyle='#ffd23c';g.stroke();poly([[-12,-30],[0,-52],[12,-30],[0,-22]],'#9fe8ff',5);g.restore();
  gold('COMMITMENT',360,200,140,eb(seg(t,25.62,25.9)),-.03)}
function s12(u,d,t){blobBG('#dfe6ee','#a9b6c4');rrect(160,640,400,300,10,'#6a4a2a',8);rrect(200,670,320,40,6,'#8a6a3a',4);
  person(360,640,1.25,{coat:'#3a4a6a',pants:'#2a2a3a',glasses:1,mouth:'grim',brow:-.5,hair:'#555',mic:1,bob:Math.sin(t*4)*2});
  rrect(110,150,500,100,10,'#fffaf0',7);font(40,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('CAUSE: OVERDOSE',360,200);
  stamp('OFFICIALS SAY',360,420,eb(seg(t,26.54,26.85))*.62,-.07)}
function s13(u,d,t){blobBG('#fff1c4','#f7c95f');
  g.save();g.translate(360,520);rrect(-210,-250,420,500,12,'#fffaf0',8);g.fillStyle='#c4161c';g.beginPath();g.arc(0,-60,150,0,7);g.fill();g.beginPath();g.arc(0,-60,100,0,7);g.fillStyle='#fffaf0';g.fill();g.restore();
  font(90,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('JUST',360,360);g.fillText('SAY NO',360,640);
  bear(360,1000,1.1,{t:t,eyes:'x',halo:1,smile:0,arms:0});
  gold('NO',360,180,200,eb(seg(t,29.74,30.0)),.03);card('EVEN THE BEAR COULD NOT','',360,860,eb(seg(t,28.6,28.9)))}
function s14(u,d,t){shopBG();rrect(60,300,600,640,20,'#5a3a22',10);rrect(90,330,540,580,12,'#cfe8f2',8);
  g.save();g.beginPath();g.rect(90,330,540,580);g.clip();grad(330,910,'#e6f2f8','#c8dce8');
  bear(360,900+Math.sin(t*2)*0,1.3,{t:t,eyes:'glass',smile:1,arms:0,hy:0});
  const sw=Math.sin(t*3)*.12;g.save();g.translate(430,700);g.rotate(sw);line([0,-60],[0,0],4,INK);rrect(-100,0,200,64,8,'#fffaf0',5);font(28,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('Pablo Eskobear',0,34);g.restore();
  [[160,420],[520,460]].forEach(a=>{line([a[0],a[1]],[a[0]+80,a[1]+120],18,'rgba(255,255,255,.4)')});g.restore();
  rrect(110,170,500,100,12,'#2a2a30',8);font(46,900);g.fillStyle='#ffd23c';g.textAlign='center';g.textBaseline='middle';g.fillText('GIFT SHOP',360,222);
  rrect(540,930,130,50,8,'#c4161c',5);font(26,900);g.fillStyle='#fff';g.fillText('OPEN',605,956);
  card('KENTUCKY','',360,100,eb(seg(t,32.1,32.4)));gold('STUFFED',360,1090-80,110,eb(seg(t,30.64,30.9)),-.03);card('PABLO ESKOBEAR','',360,1180,eb(seg(t,32.82,33.1)))}
function s15(u,d,t){cinemaBG(t);g.save();g.translate(360,540);g.rotate(Math.sin(t*3)*.03-.03);rrect(-230,-380,460,720,14,'#14101f',9);rrect(-214,-364,428,688,8,'#7a1a2a',0);grad(0,0,'#000','#000');
  bear(0,200,1.0,{t:t,eyes:'wired',powder:1,smile:1});font(70,900);g.fillStyle='#ffd23c';g.textAlign='center';g.textBaseline='middle';g.fillText('COCAINE',0,-300);g.fillText('BEAR',0,-228);font(26,900);g.fillStyle='#fff';g.fillText('A MOVIE. SERIOUSLY.',0,290);g.restore();
  gold('A MOVIE',360,160,170,eb(seg(t,34.56,34.8)),.03);card('SHE GOT A','',360,1000+1000,1)}
function s16(u,d,t){blobBG('#efe9db','#d8cfb8');const z=1+eo(seg(u,.8,3.0))*1.0;
  g.save();g.translate(360,860);g.scale(z,z);g.translate(-360,-860);
  rrect(90,160,540,900,8,'#fffdf5',7);font(30,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('THE COCAINE BEAR',360,220);
  for(let i=0;i<14;i++)line([130,280+i*38],[590-(i%4)*40,280+i*38],7,'rgba(43,26,16,.28)');
  line([130,880],[590,880],3,'rgba(43,26,16,.5)');
  smuggler(180,880,.2,{mouth:'grim',brow:.6});font(15,800);g.textAlign='left';g.fillStyle=INK;g.fillText('* the man who dropped the drugs',215,860);
  g.restore();
  card('FOOTNOTE','',360,130,eb(seg(t,36.6,36.9)));gold('FOOTNOTE',360,1130,0.1,0,0)}
