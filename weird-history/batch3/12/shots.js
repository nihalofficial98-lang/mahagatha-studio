/* EP12 The Hippo Empire */
/* ---- props ---- */
function hippo(x,y,s,o={}){
  g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);
  const C=o.col||'#9a8fc4',L='#c9c1e6',t=o.t||0,mo=o.mouth||0,bob=o.bob||0,a=mo*.55;
  if(o.truck){[-72,84].forEach(wx=>{blob(wx,-34,36,36,'#222',0,7);blob(wx,-34,15,15,'#bbb',0,4)})}
  else[-78,-40,44,84].forEach(lx=>{rrect(lx-18,-62,36,62,14,C,6);for(let k=-1;k<=1;k++)blob(lx+k*10,-4,5,6,L,0,3)});
  g.beginPath();g.moveTo(-122,-112);g.quadraticCurveTo(-156,-124+Math.sin(t*8)*8,-150,-92);g.lineWidth=12;g.strokeStyle=INK;g.stroke();g.lineWidth=6;g.strokeStyle=C;g.stroke();
  blob(0,-104,128,82,C,0,7);blob(-10,-66,86,30,L,0,0);
  if(o.truck){rrect(-120,-196,118,44,8,'#d9532c',7);line([-100,-196],[-100,-152],5,INK);line([-60,-196],[-60,-152],5,INK);line([-20,-196],[-20,-152],5,INK)}
  const hx=115,hy=-118+bob;
  // mouth inside + jaw
  if(mo>.03){poly([[hx-5,hy+46],[hx+110,hy+46],[hx-5+Math.cos(a)*118,hy+46+Math.sin(a)*118]],'#5a1530',0)}
  g.save();g.translate(hx-5,hy+46);g.rotate(a);
  blob(52,2,68,24,C,0,7);if(mo>.03){blob(52,-10,48,9,'#e8788a',0,0);poly([[20,-20],[27,-44],[35,-20]],'#fff',4);poly([[80,-20],[87,-44],[95,-20]],'#fff',4)}
  g.restore();
  // skull + muzzle
  blob(hx,hy,70,58,C,0,7);blob(hx+52,hy+12,64,36,C,0,7);
  if(mo>.2){poly([[hx+30,hy+40],[hx+37,hy+62],[hx+45,hy+40]],'#fff',4);poly([[hx+100,hy+40],[hx+107,hy+62],[hx+115,hy+40]],'#fff',4)}
  // nostril bumps
  blob(hx+98,hy-14,12,10,C,0,5);blob(hx+98,hy-14,5,4,INK,0,0);blob(hx+68,hy-24,11,9,C,0,5);blob(hx+68,hy-24,4,3,INK,0,0);
  // ears (tiny)
  blob(hx-56,hy-46,11,15,C,-.5,5);blob(hx-56,hy-46,5,8,'#f0a8b8',-.5,0);
  // eyes on bumps
  [-8,28].forEach((ex,i)=>{blob(hx+ex,hy-50,19,17,C,0,6);
    if(o.shades){rrect(hx+ex-17,hy-60,34,18,6,'#111',3)}
    else if(o.cute){blob(hx+ex,hy-50,12,13,'#fff',0,3);blob(hx+ex+2,hy-49,8,9,INK,0,0);blob(hx+ex+4,hy-53,3,3,'#fff',0,0)}
    else{blob(hx+ex,hy-50,11,11,'#fff',0,3);blob(hx+ex+3,hy-49,(o.angry?3:5),(o.angry?3:5),INK,0,0)}});
  if(o.angry){line([hx-26,hy-76],[hx+12,hy-64],9,INK);line([hx+10,hy-70],[hx+46,hy-82],9,INK)}
  if(o.cute){blob(hx+70,hy+8,14,8,'#f59ab0',0,0);g.beginPath();g.arc(hx+60,hy+22,14,.2,Math.PI-.2);g.lineWidth=5;g.strokeStyle=INK;g.stroke()}
  if(o.crown){const cx=hx-10,cy=hy-98;poly([[cx-34,cy+14],[cx-34,cy-24],[cx-16,cy-2],[cx,cy-34],[cx+16,cy-2],[cx+34,cy-24],[cx+34,cy+14]],'#ffd23c',6);blob(cx,cy-34,5,5,'#c4161c',0,3)}
  if(o.bow){const cx=hx+10,cy=hy-98;poly([[cx,cy],[cx-34,cy-20],[cx-34,cy+20]],'#e0405a',5);poly([[cx,cy],[cx+34,cy-20],[cx+34,cy+20]],'#e0405a',5);blob(cx,cy,9,9,'#c0213f',0,4)}
  if(o.steam){for(let i=0;i<3;i++){const p=((t*1.6+i/3)%1);blob(hx+110+p*40,hy-30-p*60,10+p*14,10+p*14,'rgba(255,255,255,'+(.85-p*.8)+')',0,0)}}
  if(o.flower){const cx=hx-30,cy=hy-98;for(let i=0;i<5;i++){const q=i/5*6.28;blob(cx+Math.cos(q)*13,cy+Math.sin(q)*13,9,9,'#ff7aa8',0,3)}blob(cx,cy,7,7,'#ffd23c',0,3)}
  g.restore()}
// hippo standing in water: body hidden below a rippling water line
function hippoSwim(x,y,s,t,o={}){hippo(x,y,s,Object.assign({t:t,bob:Math.sin(t*3+x)*2},o));
  g.save();g.translate(x,y-34*s);g.beginPath();g.ellipse(0,0,190*s,30*s,0,0,7);g.fillStyle='rgba(58,127,168,.93)';g.fill();stroke(4);g.stroke();
  for(let i=0;i<3;i++)line([-120*s+i*80*s+Math.sin(t*3+i)*8,2*s+i*4],[-80*s+i*80*s+Math.sin(t*3+i)*8,2*s+i*4],3,'rgba(255,255,255,.6)');g.restore()}
function lord(x,y,s,o={}){person(x,y,s,Object.assign({coat:'#ff7a1a',pants:'#f4f0e0',hair:'#1a1a1a',stache:1,mouth:'smirk',brow:-.5},o));
  g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);const hy=-262+(o.bob||0);
  [[-22,-170,'#ffd23c'],[14,-140,'#2de2a0'],[-12,-112,'#ff3fa4'],[26,-185,'#fff']].forEach(([fx,fy,c])=>blob(fx,fy,9,9,c,0,3));
  [-1,1].forEach(k=>blob(k*19,hy-4,18,12,'#111',0,4));line([-4,hy-6],[4,hy-6],5,INK);blob(-24,hy-9,5,3,'rgba(255,255,255,.5)',0,0);blob(14,hy-9,5,3,'rgba(255,255,255,.5)',0,0);
  g.beginPath();g.arc(0,-212,28,.15,Math.PI-.15);g.lineWidth=9;g.strokeStyle=INK;g.stroke();g.lineWidth=5;g.strokeStyle='#ffd23c';g.stroke();blob(0,-182,8,8,'#ffd23c',0,3);
  g.restore()}
function palm(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(24,-120,6,-240);g.lineWidth=26;g.strokeStyle=INK;g.stroke();g.lineWidth=16;g.strokeStyle='#a87a3a';g.stroke();
  for(let i=0;i<6;i++){const q=-Math.PI*(.1+.16*i)+Math.sin(t*2+i)*.05;g.save();g.translate(6,-240);g.rotate(q+Math.PI*.05);blob(60,0,66,16,i%2?'#2f9a4a':'#3fb85a',0,5);g.restore()}g.restore()}
function ground(y,c0,c1){grad(y,H,c0||'#8fcf6a',c1||'#5a9a42')}
function jungle(t){grad(0,H,'#8fd8ee','#e9f7d0');blob(110,230,140,44,'rgba(255,255,255,.8)',0,0);blob(560,170,120,36,'rgba(255,255,255,.8)',0,0);
  [[60,640],[240,660],[430,630],[640,650]].forEach(([hx,hy],i)=>blob(hx,hy,170,150,['#3f9a4a','#2f8a42'][i%2],0,0));palm(80,720,.9,t);palm(650,720,.8,t+1)}
function riverBG(t){jungle(t);grad(700,H,'#4aa3c8','#1f6f96');for(let i=0;i<14;i++){const xx=((i*130+t*50)%900)-90;line([xx,730+i*38],[xx+70,730+i*38],4,'rgba(255,255,255,.4)')}}
function zooGate(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);
  for(let i=-5;i<=5;i++)if(Math.abs(i)>2)line([i*52,-8],[i*52,-130],8,INK),line([i*52,-8],[i*52,-130],4,'#8a8a92');
  [-1,1].forEach(k=>{rrect(k*150-30,-300,60,300,8,'#b8a88a',7);blob(k*150,-312,40,26,'#ffd23c',0,6)});
  rrect(-190,-340,380,66,10,'#2f7a4a',8);font(40,900);g.fillStyle='#fff7e0';g.textAlign='center';g.textBaseline='middle';g.fillText('PRIVATE ZOO',0,-306);
  if(o.open){line([-120,0],[-190,-10],10,INK)}g.restore()}
function critter(kind,x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);
  if(kind==='giraffe'){rrect(-14,-170,28,170,10,'#f0c24a',6);for(let i=0;i<5;i++)blob(((i%2)?6:-6),-20-i*30,6,6,'#b06a1a',0,0);blob(14,-186+Math.sin(t*6)*4,32,22,'#f0c24a',.2,6);blob(8,-206+Math.sin(t*6)*4,6,12,'#b06a1a',0,3);blob(24,-190+Math.sin(t*6)*4,4,4,INK,0,0)}
  else{blob(0,-70,38,34,'#fff',0,6);for(let i=-2;i<=2;i++)line([i*12,-100],[i*12+4,-40],7,INK);blob(14,-120,8,18,'#fff',0,5);blob(-4,-120,8,18,'#fff',0,5);blob(30,-60,16,12,'#ddd',0,4)}
  g.restore()}
function cargoTruck(x,y,s,t,kind){critter(kind,x-30*s,y-80*s,s*1.0,t);truck(x,y,s,Math.sin(t*14)*3)}
function grave(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);rrect(-90,-240,180,240,10,'#b8b8b0',8);blob(0,-240,90,70,'#b8b8b0',0,8);rrect(-86,-240,172,30,0,'#b8b8b0',0);
  [-1,1].forEach(k=>blob(k*30,-190,22,12,'#111',0,4));line([-8,-192],[8,-192],5,INK);font(34,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText(o.a||'R.I.P.',0,-130);if(o.b)g.fillText(o.b,0,-88);
  [-120,-70,70,120].forEach((fx,i)=>{line([fx,0],[fx,-34],4,'#2f6b3a');blob(fx,-40,11,11,['#ff5a8a','#ffd23c','#fff','#ff5a8a'][i],0,3)});g.restore()}
function building(x,y,s,shut,o={}){g.save();g.translate(x,y);g.scale(s,s);rrect(-150,-400,300,400,8,'#6a6a78',8);
  for(let r=0;r<4;r++)for(let c=0;c<3;c++)rrect(-110+c*80,-370+r*70,50,44,4,'#f3d77a',4);
  rrect(-120,-410,240,54,8,'#14141c',7);font(34,900);g.fillStyle='#ff5a4a';g.textAlign='center';g.textBaseline='middle';g.fillText(o.name||'CARTEL INC.',0,-382);
  rrect(-70,-120,140,120,6,'#2a2a33',6);
  if(shut>0){g.save();g.beginPath();g.rect(-150,-420,300,420*shut);g.clip();rrect(-150,-420,300,420,4,'#9aa0a8',7);for(let i=0;i<14;i++)line([-146,-400+i*30],[146,-400+i*30],4,'rgba(0,0,0,.35)');g.restore()}
  g.restore()}
function cop(x,y,s,o={}){person(x,y,s,Object.assign({coat:'#2a4a9a',pants:'#1a2a5a',hat:'cap',mouth:'open',brow:-.6},o))}
function net(x,y,ang,s){g.save();g.translate(x,y);g.rotate(ang);g.scale(s,s);line([0,0],[0,-180],10,INK);line([0,0],[0,-180],5,'#a87a3a');g.beginPath();g.ellipse(0,-230,50,50,0,0,7);g.fillStyle='rgba(255,255,255,.4)';g.fill();stroke(6);g.stroke();
  for(let i=-2;i<=2;i++){line([i*16,-270],[i*16,-190],2,INK);line([-48,-230+i*16],[48,-230+i*16],2,INK)}g.restore()}
function melon(x,y,s,rot){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.beginPath();g.arc(0,0,44,0,Math.PI);g.closePath();g.fillStyle='#e8344a';g.fill();stroke(6);g.stroke();g.beginPath();g.arc(0,0,44,0,Math.PI);g.lineWidth=8;g.strokeStyle='#2f9a4a';g.stroke();[-20,0,20].forEach(px=>blob(px,12,3,5,INK,0,0));g.restore()}
function cam(x,y,s,ang){g.save();g.translate(x,y);g.scale(s,s);line([0,0],[0,200],14,INK);line([0,0],[0,200],8,'#888');g.rotate(ang);rrect(-50,-26,100,52,10,'#d8d8dc',6);blob(38,0,13,13,'#222',0,4);blob(38,0,4,4,'#c4161c',0,0);g.restore()}
function nosign(x,y,r){blob(x,y,r,r,'rgba(255,255,255,.2)',0,0);g.beginPath();g.arc(x,y,r,0,7);g.lineWidth=16;g.strokeStyle='#d01c1c';g.stroke();line([x-r*.7,y-r*.7],[x+r*.7,y+r*.7],16,'#d01c1c')}
function croc(x,y,s){g.save();g.translate(x,y);g.scale(s,s);blob(-20,0,70,26,'#3f9a4a',0,6);poly([[30,-14],[110,-6],[110,14],[30,24]],'#3f9a4a',6);for(let i=0;i<4;i++)poly([[50+i*14,10],[56+i*14,22],[62+i*14,10]],'#fff',2);blob(20,-20,10,10,'#fff',0,4);blob(22,-20,4,4,INK,0,0);g.restore()}
function lion(x,y,s){g.save();g.translate(x,y);g.scale(s,s);blob(0,0,56,56,'#c8782e',0,6);blob(0,4,38,38,'#f0b050',0,5);blob(-12,-4,4,5,INK,0,0);blob(12,-4,4,5,INK,0,0);blob(0,10,8,6,'#7a3a1a',0,3);g.restore()}
function arrowUp(x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);poly([[-40,0],[-40,-70],[-70,-70],[0,-150],[70,-70],[40,-70],[40,0]],col||'#2fbf5a',7);g.restore()}
function landAfrica(x,y,s){const P=[[-60,-110],[10,-130],[60,-90],[80,-20],[50,50],[30,120],[-10,130],[-30,60],[-70,10],[-90,-50]];poly(P.map(p=>[x+p[0]*s,y+p[1]*s]),'#e8c070',6)}
function landSA(x,y,s){const P=[[-50,-80],[10,-100],[60,-60],[70,0],[40,70],[10,150],[-20,120],[-30,40],[-60,-20]];poly(P.map(p=>[x+p[0]*s,y+p[1]*s]),'#7fc060',6)}

/* ---- HOOK ---- */
const HSH=[[0,2.66,h1],[2.66,99,h2]];
function h1(u,d,t){blobBG('#4a2a6a','#c8563a');
  zooGate(360,900,1.0);
  lord(130,930,1.25,{bob:Math.sin(t*6)*3,armUp:.5+.5*Math.sin(t*4)});
  [0,1,2,3].forEach(i=>{const k=eo(seg(t,.5+i*.25,.8+i*.25));hippo(300+i*115,930-(i%2)*34-(1-k)*400,.42,{t:t,mouth:.2+.2*Math.sin(t*4+i),bob:Math.sin(t*5+i)*2})});
  card('DRUG LORD','',360,210,eb(seg(t,.08,.4)));
  gold('4 HIPPOS',360,350,160,eb(seg(t,.74,1.06)),-.03);
  card('PRIVATE ZOO','',360,490,eb(seg(t,1.8,2.1)))}
function h2(u,d,t){riverBG(t);
  const n=Math.floor(3+21*eo(seg(t,2.66,4.0)));
  for(let i=0;i<n;i++){const x=40+rnd(i+3)*640,y=760+((i*53)%300)+rnd(i)*30,sc=.26+(y-760)/1000;hippoSwim(x,y,sc,t+i,{mouth:.15+.15*Math.sin(t*3+i),cute:i%3==0})}
  const num=Math.floor(4+196*eo(seg(t,2.66,3.9)));
  gold(t<3.9?String(num):'200',360,300,200,eb(seg(t,2.7,3.0)),.03);
  gold('~200',360,300,200,0);
  card('WILD','',360,450,eb(seg(t,4.22,4.5)));
  card('COLOMBIA','',360,540,eb(seg(t,4.72,5.0)));
  card('1980s','',360,640,eb(seg(t,5.76,6.04)))}

/*STORY*/
const SH=[[0,1.86,s1],[1.86,3.28,s2],[3.28,4.32,s3],[4.32,6.24,s4],[6.24,8.46,s5],[8.46,10.16,s6],[10.16,11.98,s7],[11.98,14.66,s8],[14.66,16.3,s9],[16.3,19.24,s10],[19.24,20.66,s11],[20.66,22.22,s12],[22.22,25.16,s13],[25.16,26.14,s14],[26.14,29.06,s15],[29.06,31.98,s16],[31.98,34.06,s17],[34.06,36.42,s18],[36.42,39.58,s19],[39.58,41.58,s20],[41.58,42.98,s21],[42.98,99,s22]];

function s1(u,d,t){blobBG('#ffd670','#e8863a');
  for(let i=0;i<10;i++){const x=(i*83)%W,y=((t*260+i*190)%1300)-100;g.save();g.translate(x,y);g.rotate(Math.sin(t*3+i)*.5);g.scale(.45,.45);rrect(-110,-50,220,100,10,'#8fc79a',6);blob(0,0,34,34,'#6aa878',0,4);g.restore()}
  lord(360,900,1.6,{bob:Math.sin(t*6)*3,armUp:.5+.5*Math.sin(t*5)});
  card('PABLO ESCOBAR','DRUG LORD',360,230,eb(seg(t,.04,.3)));
  gold('EVERYTHING',360,380,135,eb(seg(t,.88,1.15)),-.03)}
function s2(u,d,t){blobBG('#7fd0c8','#3a8a9a');
  hippo(380,900,1.35,{t:t,mouth:.2,bow:1,bob:Math.sin(t*5)*3});
  lord(110,900,.9,{mouth:'smile',armUp:1});
  gold('HIPPOS',360,260,170,eb(seg(t,2.52,2.8)),.03);
  stamp('SOLD',360,470,eb(seg(t,2.38,2.62)),-.15);
  card('$ $ $','',130,330,eb(seg(t,2.0,2.3)))}
function s3(u,d,t){blobBG('#7fcf6a','#3a8a4a');
  [[190,560],[520,560],[190,860],[520,860]].forEach(([x,y],i)=>{const k=eb(seg(t,3.3+i*.22,3.55+i*.22));g.save();g.translate(x,y);g.scale(k,k);g.translate(-x,-y);hippo(x-110,y+60,.62,{t:t,mouth:.3,bob:Math.sin(t*6+i)*3});g.restore()});
  gold(t<3.5?'1':t<3.72?'2':t<3.94?'3':'4',360,260,230,eb(seg(t,3.3,3.5)),.04)}
function s4(u,d,t){blobBG('#fff0c8','#e8c98a');
  dog(180,900,1.7,{t:t,col:'#e0a84a',tongue:1});
  hippo(520,900,.95,{dir:-1,t:t,mouth:eo(seg(t,5.1,5.4)),angry:1});
  card('NORMAL PET','',200,420,eb(seg(t,4.32,4.6)));
  stamp('BORING',200,540,eb(seg(t,4.9,5.1),0),-.12);
  gold('DANGEROUS',360,250,120,eb(seg(t,5.1,5.4)),-.03)}
function s5(u,d,t){blobBG('#2a2a45','#5a4a6a');for(let i=0;i<14;i++){const x=(i*61)%W,y=((t*70+i*130)%1000)+80;blob(x,y,2.5,2.5,'rgba(255,255,255,.5)',0,0)}
  grave(360,900,1.6,{a:'ESCOBAR',b:'1993'});
  for(let i=0;i<5;i++){const y=700-((t*60+i*70)%500);g.save();g.translate(120+i*120,y);g.scale(.4,.4);rrect(-110,-50,220,100,10,'#8fc79a',6);blob(0,0,34,34,'#6aa878',0,4);g.restore()}
  card('ESCOBAR','KILLED',360,230,eb(seg(t,6.52,6.8)));
  gold('1993',360,380,190,eb(seg(t,7.46,7.74)),.04)}
function s6(u,d,t){blobBG('#9fd8ee','#e8f4c8');ground(880,'#8fcf6a','#5a9a42');
  zooGate(300,880,.9);
  const k=seg(t,8.76,10.0);cargoTruck(560-k*900,900,1.3,t,'giraffe');
  card('GOVERNMENT','',360,230,eb(seg(t,8.56,8.84)));
  gold('MOVED OUT',360,380,130,eb(seg(t,9.1,9.38)),-.03)}
function s7(u,d,t){blobBG('#9fd8ee','#e8f4c8');ground(880,'#8fcf6a','#5a9a42');
  zooGate(360,880,1.1);
  hippo(380,900,1.1,{t:t,mouth:.15,angry:1,bob:Math.sin(t*5)*2});
  [0,1,2].forEach(i=>{const run=seg(t,10.9,11.9);cop(120-run*260+i*60,900,.75,{coat:['#8a5a3a','#6a8a4a','#8a3a3a'][i],walk:t*14+i,hat:i%2?'cap':'straw',mouth:'open',brow:1})});
  gold('NOBODY WANTED',360,240,110,eb(seg(t,10.3,10.58)),-.03);
  stamp('NOPE',360,420,eb(seg(t,10.94,11.2)),.1)}
function s8(u,d,t){blobBG('#ff9a5a','#c4161c');
  for(let i=0;i<14;i++){const q=i/14*6.28;line([360+Math.cos(q)*260,800+Math.sin(q)*260],[360+Math.cos(q)*900,800+Math.sin(q)*900],10,'rgba(255,200,80,.35)')}
  const sh=t>13.34?Math.sin(t*50)*5:0;hippo(380+sh,900,1.45,{t:t,truck:1,angry:1,steam:1,mouth:.3+.2*Math.sin(t*8)});
  gold('HIPPO',360,230,150,eb(seg(t,12.08,12.36)),-.03);
  card('VERY ANGRY','PICKUP TRUCK',360,380,eb(seg(t,13.06,13.34)));
  stamp('=',360,500,eb(seg(t,12.7,12.9),0),0)}
function s9(u,d,t){blobBG('#f3b27a','#c8663a');ground(880,'#c89a5a','#a87a3a');
  zooGate(360,880,1.0);
  [0,1,2,3].forEach(i=>hippo(130+i*155,900+(i%2)*20,.5,{t:t,mouth:.1,bob:Math.sin(t*3+i)*3}));
  g.save();g.translate(620-u*300,800);g.rotate(u*8);blob(0,0,30,30,'#8a5a2a',0,4);for(let i=0;i<4;i++)line([-26,0],[26,0],3,'#5a3a1a'),g.rotate(.8);g.restore();
  card('4 HIPPOS','',360,230,eb(seg(t,15.12,15.4)));
  gold('LEFT BEHIND',360,370,130,eb(seg(t,15.48,15.76)),-.03)}
function s10(u,d,t){riverBG(t);
  const k=eo(seg(t,16.3,17.6));[0,1,2,3].forEach(i=>{const x=-160+k*(420+i*95);hippoSwim(x,880-(i%2)*50,.7,t+i,{mouth:.2})});
  card('MAGDALENA RIVER','COLOMBIA',360,230,eb(seg(t,17.02,17.3)));
  const tk=seg(t,17.98,19.2);truck(700-tk*900,760,1.2,Math.sin(t*14)*2);
  card('NOBODY CAME','',360,380,eb(seg(t,17.98,18.26)))}
function s11(u,d,t){riverBG(t);
  hippoSwim(360,900,1.5,t,{mouth:.5+.4*Math.sin(t*9),cute:1});
  [0,1,2].forEach(i=>melon(120+i*240,620+Math.sin(t*3+i)*8,1.3,Math.sin(t*2+i)*.4));
  gold('FREE FOOD',360,230,130,eb(seg(t,19.24,19.52)),-.03);
  gold('FREE RIVER',360,370,130,eb(seg(t,19.94,20.22)),.03)}
function s12(u,d,t){blobBG('#bfe8c8','#6fb87a');
  lion(180,640,1.5);croc(240,860,1.2);nosign(190,680,150);
  grave(530,850,.75,{a:'BOSS'});
  gold('NO PREDATORS',360,230,100,eb(seg(t,20.78,21.06)),-.03);
  card('BOSS DEAD','',530,400,eb(seg(t,21.56,21.84)))}
function s13(u,d,t){blobBG('#1c2245','#3a3a7a');for(let i=0;i<18;i++)blob((i*89)%W,80+(i*61)%500,3,3,'#fff',0,0);blob(580,170,60,60,'#fff7c0',0,0);
  ground(880,'#2a5a3a','#1a3a2a');
  cam(110,260,1.4,2.2+Math.sin(t*1.5)*.1);
  [0,1,2].forEach(i=>hippo(230+i*170,920,.56,{t:t,shades:1,mouth:.2,bob:Math.sin(t*8+i)*3,dir:i%2?-1:1}));
  card('NOBODY WATCHING','',360,420,eb(seg(t,24.1,24.4)));
  gold('SO THEY...',360,570,100,eb(seg(t,22.76,23.0)),.03)}
function s14(u,d,t){blobBG('#ffc0d8','#ff8ab0');
  [[150,820,.5],[330,860,.55],[520,820,.5],[240,640,.4],[450,640,.4]].forEach(([x,y,s],i)=>{const j=Math.abs(Math.sin(t*8+i))*30;hippo(x-80*s*2,y-j,s*1.1,{t:t,cute:1,mouth:.1})});
  for(let i=0;i<7;i++){const p=((t*.8+i/7)%1);heart(60+i*100,720-p*500,.7+(i%3)*.15,'#e0405a')}
  gold('BABIES',360,250,190,eb(seg(t,25.4,25.68)),-.04)}
function s15(u,d,t){riverBG(t);
  const k=eo(seg(t,26.14,28.6)),n=Math.floor(4+30*k);
  for(let i=0;i<n;i++){const x=30+(rnd(i+1)*660),y=720+((i*47)%340),sc=.24+(y-720)/1300;hippoSwim(x,y,sc,t+i,{mouth:.15,cute:i%4==0})}
  const num=t<27.3?200:Math.floor(lerp(200,1000,eo(seg(t,27.3,28.5))));
  gold(String(num),360,380,210,eb(seg(t,26.2,26.5)),.03);
  card('SCIENTISTS SAY','',360,230,eb(seg(t,26.14,26.4)));
  card('IN 10 YEARS','',360,520,eb(seg(t,28.08,28.36)))}
function s16(u,d,t){grad(0,H,'#6fc0e8','#2a6a9a');for(let x=0;x<W;x+=60)line([x,0],[x,H],2,'rgba(255,255,255,.18)');for(let y=0;y<H;y+=60)line([0,y],[W,y],2,'rgba(255,255,255,.18)');
  landAfrica(190,640,2.0);landSA(530,760,2.0);
  [0,1,2,3,4,5].forEach(i=>hippo(120+(i%3)*70,640+Math.floor(i/3)*70,.2,{t:t}));
  hippo(520,720,.26,{t:t,mouth:.3,crown:1});
  const pk=eb(seg(t,29.9,30.2));g.save();g.translate(520,700);g.scale(pk,pk);poly([[0,0],[-24,-46],[24,-46]],'#d01c1c',5);blob(0,-56,24,24,'#d01c1c',0,5);blob(0,-56,9,9,'#fff',0,0);g.restore();
  gold('ONLY ONE',360,230,150,eb(seg(t,29.34,29.62)),-.03);
  card('OUTSIDE AFRICA','',360,380,eb(seg(t,30.72,31.0)));
  card('AFRICA','',190,900,eb(seg(t,29.3,29.5)));card('COLOMBIA','',520,950,eb(seg(t,29.9,30.1)))}
function s17(u,d,t){blobBG('#c8e8a8','#7fb860');ground(900,'#8fcf6a','#5a9a42');
  hippo(250,900,1.0,{t:t,cute:1,mouth:.05,flower:1,bob:Math.sin(t*3)*3});
  const k=eb(seg(t,32.56,32.9));g.save();g.translate(0,-(1-k)*500);
  line([480,880],[480,640],14,INK);line([480,880],[480,640],8,'#8a5a2a');line([620,880],[620,640],14,INK);line([620,880],[620,640],8,'#8a5a2a');
  rrect(400,470,310,230,10,'#f4e8c8',8);font(46,900);g.fillStyle='#c4161c';g.textAlign='center';g.textBaseline='middle';g.fillText('CULL PLAN',555,530);g.fillStyle=INK;font(34,900);g.fillText('REMOVE',555,600);g.fillText('DOZENS',555,650);g.restore();
  card('GOVERNMENT PLAN','',360,230,eb(seg(t,32.1,32.38)));
  gold('DOZENS',360,350,120,eb(seg(t,33.14,33.42)),.03)}
function s18(u,d,t){blobBG('#ffd6e8','#ff9ac0');
  for(let i=0;i<8;i++){const p=((t*.6+i/8)%1);heart(50+i*90,860-p*600,.6+(i%3)*.15,'#e0405a')}
  hippo(400,900,1.6,{t:t,cute:1,flower:1,mouth:.12,bob:Math.sin(t*4)*4});
  gold('CUTE',360,240,190,eb(seg(t,34.74,35.02)),-.04);
  card('NO IDEA','',360,420,eb(seg(t,35.44,35.72)));
  g.save();font(120,900);g.fillStyle='#fff';g.strokeStyle=INK;g.lineWidth=10;g.textAlign='center';g.textBaseline='middle';const q=eb(seg(t,35.0,35.3));g.translate(120,560);g.scale(q,q);g.strokeText('?',0,0);g.fillText('?',0,0);g.restore()}
function s19(u,d,t){grad(0,H,'#9fb4c8','#dfe3e6');grad(850,H,'#6b6760','#4a4741');
  rrect(300,520,360,330,6,'#c8b890',8);rrect(380,420,200,100,6,'#d8c8a0',8);for(let i=0;i<4;i++)rrect(320+i*84,560,40,230,4,'#e8dcc0',4);
  const run=seg(t,36.42,38.8),lx=560-run*80,cuff=t>38.84;
  lord(lx,900,1.1,{dir:-1,walk:t*14,mouth:cuff?'grim':'open',brow:cuff?.8:1,armUp:cuff?1:0});
  [0,1].forEach(i=>cop(60+run*230+i*110,900,1.0,{walk:t*14+i,dir:1,point:1}));
  if(cuff)cuffs(lx-20,720,.9,t);
  card('COLOMBIAN STATE','',360,230,eb(seg(t,36.52,36.8)));
  card('YEARS','',130,420,eb(seg(t,37.4,37.68)));
  stamp('GOT HIM',360,420,eb(seg(t,38.9,39.16)),-.12)}
function s20(u,d,t){riverBG(t);
  hippoSwim(480,900,1.3,t,{mouth:.4+.3*Math.sin(t*7),cute:1,flower:1});
  const sw=Math.sin(t*10)*.4;cop(150,920,1.3,{walk:t*10,mouth:'shock',brow:1,point:0});net(240,740,sw,1.1);
  gold('CAN\'T CATCH',360,230,120,eb(seg(t,40.06,40.34)),-.03);
  card('4 HIPPOS','',360,370,eb(seg(t,40.44,40.72)));
  stamp('FAILED',360,520,eb(seg(t,40.72,40.98)),.1)}
function s21(u,d,t){blobBG('#4a3a5a','#2a2233');
  building(360,930,1.6,eo(seg(t,42.36,42.9)),{name:'CARTEL INC.'});
  card('THE CARTEL','',360,210,eb(seg(t,41.96,42.24)));
  stamp('GONE',360,400,eb(seg(t,42.44,42.7)),-.1)}
function s22(u,d,t){blobBG('#7fd0c8','#2f8a6a');
  building(130,930,.62,1,{name:'CARTEL'});
  const gr=eo(seg(t,44.1,45.4));
  [0,1,2,3,4,5,6].forEach(i=>{const k=eb(seg(t,43.3+i*.15,43.6+i*.15));g.save();g.translate(560,830);g.scale(k,k);g.translate(-560,-830);hippo(300+(i%4)*95,780+Math.floor(i/4)*130,.32+.04*(i%3),{t:t,cute:1,mouth:.1,bob:Math.sin(t*5+i)*2});g.restore()});
  hippo(430,930,1.0+.35*gr,{t:t,crown:1,mouth:.3,bob:Math.sin(t*5)*3,angry:0});
  arrowUp(630,700-Math.sin(t*4)*10,.6);
  card('CARTEL: CLOSED','',190,250,eb(seg(t,42.98,43.2)));
  gold('HIPPO EMPIRE',360,380,120,eb(seg(t,43.22,43.5)),-.03);
  gold('STILL GROWING',360,520,100,eb(seg(t,44.1,44.4)),.03)}
