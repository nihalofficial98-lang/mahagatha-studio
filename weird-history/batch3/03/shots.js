/* ep03 The Giant Army */
function crown(x,y,w){poly([[x-w,y],[x-w,y-w*.75],[x-w*.5,y-w*.35],[x,y-w*.95],[x+w*.5,y-w*.35],[x+w,y-w*.75],[x+w,y]],'#ffd23c',5);blob(x,y-w*.3,w*.14,w*.14,'#d01c1c',0,3);blob(x-w*.6,y-w*.15,w*.1,w*.1,'#2de2ff',0,3);blob(x+w*.6,y-w*.15,w*.1,w*.1,'#2de2ff',0,3)}
function king(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);
  poly([[-58,-205],[58,-205],[92,-50],[-92,-50]],'#a8161c',6);
  person(0,0,1,{coat:'#1b3a78',pants:'#f2f2ea',stache:1,mouth:o.mouth||'smirk',brow:o.brow,armUp:o.armUp,point:o.point,walk:o.walk||0,bob:o.bob||0,medal:1});
  blob(0,-207,42,12,'#f4f4f0',0,5);for(let i=-2;i<=2;i++)blob(i*16,-205,3,3,INK,0,0);
  crown(0,-262+(o.bob||0)-44,34);g.restore()}
function tall(x,y,s,o={},k=1.4){g.save();g.translate(x,y);g.scale(1,k);person(0,0,s,Object.assign({coat:'#2a4a9a',pants:'#f2f2ea',hat:'shako',mouth:'grim',medal:1},o));g.restore()}
function pball(x,y,r,rot=0,open=0){g.save();g.translate(x,y);g.rotate(rot);
  g.beginPath();g.arc(0,0,r,Math.PI,0);g.closePath();g.fillStyle='#e0322a';g.fill();stroke(6);g.stroke();
  g.beginPath();g.arc(0,0,r,0,Math.PI);g.closePath();g.fillStyle='#fff';g.fill();stroke(6);g.stroke();
  line([-r,0],[r,0],8,INK);blob(0,0,r*.28,r*.28,'#fff',0,5);if(open)blob(0,0,r*.12,r*.12,'#ff7a6a',0,0);
  g.beginPath();g.ellipse(-r*.45,-r*.45,r*.2,r*.1,-.7,0,7);g.fillStyle='rgba(255,255,255,.55)';g.fill();g.restore()}
function sackMan(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);
  person(0,0,1,{coat:'#2a4a9a',pants:'#f2f2ea',mouth:'open',walk:o.walk||0,armUp:o.armUp||0,bob:o.bob||0});
  blob(0,-262,64,72,'#b8925a',0,6);for(let i=0;i<4;i++)line([-30+i*20,-300],[-26+i*20,-230],3,'rgba(80,50,20,.4)');
  line([-44,-208],[44,-208],10,INK);line([-44,-208],[44,-208],5,'#e8d6a0');line([20,-206],[34,-180],6,INK);
  g.restore()}
function agent(x,y,s,o={}){person(x,y,s,Object.assign({coat:'#1a1a22',pants:'#2a2a33',hat:'bicorne',mouth:'smirk',brow:-1,stache:1},o))}
function sparkle(x,y,r,rot=0){g.save();g.translate(x,y);g.rotate(rot);poly([[0,-r],[r*.25,-r*.25],[r,0],[r*.25,r*.25],[0,r],[-r*.25,r*.25],[-r,0],[-r*.25,-r*.25]],'#fff6b0',4);g.restore()}
function ghost(x,y,s,t){g.save();g.translate(x,y+Math.sin(t*3)*8);g.scale(s,s);
  g.beginPath();g.moveTo(-60,0);g.bezierCurveTo(-70,-130,-50,-190,0,-190);g.bezierCurveTo(50,-190,70,-130,60,0);for(let i=0;i<4;i++)g.quadraticCurveTo(60-i*30-15,20+(i%2?-10:10),60-(i+1)*30,0);
  g.closePath();g.fillStyle='rgba(255,255,255,.92)';g.fill();stroke(6);g.stroke();
  [-1,1].forEach(k=>{line([k*22-9,-130],[k*22+9,-112],6,INK);line([k*22+9,-130],[k*22-9,-112],6,INK)});
  g.beginPath();g.ellipse(0,-82,12,10,0,0,7);g.fillStyle='#6b1d1d';g.fill();stroke(4);g.stroke();
  g.beginPath();g.ellipse(0,-205,38,10,0,0,7);g.lineWidth=8;g.strokeStyle='#ffd23c';g.stroke();g.restore()}
function grave(x,y,s,txt){g.save();g.translate(x,y);g.scale(s,s);rrect(-80,-230,160,230,24,'#b4b4ac',8);blob(0,-230,80,50,'#b4b4ac',0,8);rrect(-76,-232,152,40,0,'#b4b4ac',0);
  font(46,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('R.I.P.',0,-180);line([-40,-140],[40,-140],6,INK);line([0,-165],[0,-60],6,'rgba(0,0,0,0)');
  blob(0,12,110,16,'#6f9a4a',0,6);[-70,-40,50,76].forEach((fx,i)=>{line([fx,6],[fx,-30],4,'#2f6b3a');blob(fx,-36,10,10,['#ff5a8a','#ffd23c','#fff','#ff5a8a'][i],0,3)});g.restore()}
function gift(x,y,s,col='#e0405a'){g.save();g.translate(x,y);g.scale(s,s);rrect(-45,-70,90,70,6,col,6);rrect(-10,-70,20,70,0,'#ffd23c',4);rrect(-52,-90,104,26,6,col,6);rrect(-10,-90,20,26,0,'#ffd23c',4);blob(-14,-106,16,12,'#ffd23c',-.4,5);blob(14,-106,16,12,'#ffd23c',.4,5);g.restore()}
function baby(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);const b=o.bob||0;
  blob(0,-26+b,32,26,'#fff',0,6);rrect(-26,-8+b,52,18,8,'#e8f0ff',5);
  [-1,1].forEach(k=>{line([k*18,-14+b],[k*30,6+b],12,INK);line([k*18,-14+b],[k*30,6+b],6,'#f6dcae')});
  if(o.scarf){g.beginPath();g.moveTo(-26,-54+b);g.quadraticCurveTo(0,-38+b,26,-54+b);g.lineWidth=16;g.strokeStyle=INK;g.stroke();g.lineWidth=10;g.strokeStyle='#d01c1c';g.stroke();rrect(14,-54+b,16,40,5,'#d01c1c',4)}
  blob(0,-78+b,38,36,'#f6dcae',0,6);blob(-1,-116+b,8,8,INK,0,0);[-1,1].forEach(k=>blob(k*14,-80+b,4.5,6,INK,0,0));g.beginPath();g.arc(0,-66+b,8,.2,Math.PI-.2);stroke(4);g.stroke();
  blob(-26,-76+b,6,8,'#f6dcae',0,3);blob(26,-76+b,6,8,'#f6dcae',0,3);g.restore()}
function balloon(x,y,r,col,t){const yy=y+Math.sin(t*2+x)*10;g.beginPath();g.moveTo(x,yy+r);g.quadraticCurveTo(x+14,yy+r+60,x-6,yy+r+120);g.lineWidth=3;g.strokeStyle=INK;g.stroke();blob(x,yy,r*.85,r,col,0,6);poly([[x-8,yy+r],[x+8,yy+r],[x,yy+r+10]],col,4)}
function flagP(x,y,t){line([x,y],[x,y-260],8,INK);for(let i=0;i<6;i++){const wv=Math.sin(t*5+i)*4;rrect(x+i*14,y-260+wv,15,100,0,i%2?'#fff':'#222',0)}g.lineWidth=5;g.strokeStyle=INK;g.strokeRect(x,y-260,84,100)}
function amberRoom(x,y,w,h,t){g.save();g.translate(x,y);const q=g.createLinearGradient(0,-h/2,0,h/2);q.addColorStop(0,'#ffcf55');q.addColorStop(1,'#d98a1c');rrect(-w/2,-h/2,w,h,10,q,8);
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){rrect(-w/2+16+i*(w-32)/4+4,-h/2+20+j*(h-60)/3,(w-32)/4-8,(h-60)/3-8,6,'rgba(255,235,150,.55)',4)}
  rrect(-w/2,h/2-30,w,30,0,'#a8681a',6);for(let i=0;i<6;i++)sparkle(-w/2+40+((i*97+t*60)%(w-60)),-h/2+40+rnd(i)*h*.7,10+8*Math.abs(Math.sin(t*5+i)),t*3+i);g.restore()}
function sportsCar(x,y,s){g.save();g.translate(x,y);g.scale(s,s);
  poly([[-170,-30],[-160,-70],[-90,-82],[-40,-130],[60,-130],[110,-84],[170,-72],[178,-30]],'#d01c1c',7);
  poly([[-30,-122],[56,-122],[92,-84],[-70,-84]],'#bfe4f2',5);line([10,-122],[10,-84],5,INK);
  blob(165,-52,12,8,'#fff6b0',0,4);blob(-166,-56,8,10,'#ff7a6a',0,3);rrect(-186,-96,50,10,3,'#8a1010',5);rrect(-176,-90,8,30,2,INK,0);
  [-100,100].forEach(wx=>{blob(wx,-26,32,32,'#222',0,6);blob(wx,-26,14,14,'#c9ccd0',0,4)});
  g.beginPath();g.ellipse(-20,-70,100,6,0,0,7);g.fillStyle='rgba(255,255,255,.35)';g.fill();g.restore()}
function garage(x,y,w,h,open){ // x,y = door top-left
  rrect(x-60,y-90,w+120,h+90,6,'#d9c9a8',8);poly([[x-80,y-88],[x+w/2,y-190],[x+w+80,y-88]],'#a8452f',8);
  rrect(x,y,w,h,2,'#241a2c',7);}
function garageDoor(x,y,w,h,open){const dh=h*(1-open);if(dh<=2)return;g.save();g.beginPath();g.rect(x,y,w,dh);g.clip();rrect(x,y+dh-h,w,h,2,'#e8e8ee',7);for(let i=1;i<7;i++)line([x,y+dh-h+i*h/7],[x+w,y+dh-h+i*h/7],5,'rgba(0,0,0,.35)');g.restore();rrect(x+w/2-30,y+dh-14,60,14,4,'#999',4)}
function floorG(y,c0,c1){grad(y,H,c0,c1)}

const HSH=[[0,99,h1]];
function h1(u,d,t){
  blobBG('#bfe3ff','#fff1c4');floorG(880,'#8fcf6a','#5ea04a');
  castle(560,880,.7);
  [[560,880],[430,900],[300,880]].forEach(([sx,sy],i)=>tall(sx,sy,.6,{walk:Math.sin(t*3+i)*0,bob:Math.sin(t*5+i)*3}));
  king(150,900,.6+.03*Math.sin(t*6),{point:eb(seg(t,.6,1)),mouth:'open',bob:Math.sin(t*6)*2});
  gold('KING',360,160,150,eb(seg(t,.1,.4)),-.04);
  gold('KIDNAPPED',360,300,150,eb(seg(t,.32,.7)),.03);
  gold('TALL MEN',360,440,120,eb(seg(t,1.74,2.1)),-.03);
  stamp('ARMY',560,590,eb(seg(t,3.16,3.4))*.6,.15);
}
/*STORY*/
const SH=[[0,3.84,s1],[3.84,6.98,s2],[6.98,9.84,s3],[9.84,12.28,s4],[12.28,14.0,s5],[14.0,16.7,s6],[16.7,18.74,s7],[18.74,21.78,s8],[21.78,23.98,s9],[23.98,27.06,s10],[27.06,29.42,s11],[29.42,31.08,s12],[31.08,33.72,s13],[33.72,36.5,s14],[36.5,38.84,s15],[38.84,41.88,s16],[41.88,45.98,s17],[45.98,99,s18]];

function s1(u,d,t){blobBG('#cfe6ff','#f6e7c0');floorG(840,'#8fcf6a','#5ea04a');castle(540,840,.9);
  king(230,880,1.05,{bob:Math.sin(t*5)*3,mouth:'smile',armUp:.5+.5*Math.sin(t*4)});
  const k=eb(seg(t,2.86,3.2));tall(lerp(900,570,eo(seg(t,2.86,3.3))),880,.8,{bob:Math.sin(t*4)*3},1.4);
  card('KING FREDERICK WILLIAM',0,360,150,eb(seg(t,.08,.4)),'#fff7e0');
  card('OF PRUSSIA',0,360,235,eb(seg(t,1.16,1.5)),'#ffe9a8');
  gold('TALL MEN',360,360,150,eb(seg(t,2.86,3.2)),-.04)}
function s2(u,d,t){blobBG('#d8f0ff','#f3e2b8');floorG(860,'#8fcf6a','#5ea04a');
  gold('POKEMON',360,150,170,eb(seg(t,4.58,4.95)),.03);
  const kx=150,fl=seg(t,4.9,5.5),hit=t>5.5;
  king(kx,890,.8,{bob:Math.sin(t*5)*3,mouth:'open',armUp:t<5.5?1:.2});
  if(!hit){const sc=1;tall(540,880,.8,{bob:Math.sin(t*6)*3,mouth:'shock',armUp:.5},1.4);}
  else{const sh=1-eo(seg(t,5.5,5.9));if(sh>.02)tall(540,880,.8*sh,{mouth:'shock'},1.4);}
  if(t>4.9&&t<5.5){const bx=lerp(240,520,fl),by=lerp(660,520,fl)-Math.sin(fl*Math.PI)*160;pball(bx,by,38,fl*12)}
  if(hit){const sh=eo(seg(t,5.5,5.9));const j=t<6.9?Math.sin(t*28)*10*(1-seg(t,6.3,6.9)):0;pball(540+j,840,50,j*.02,1);
    if(t>5.8&&t<6.2){for(let i=0;i<8;i++){const a=i/8*6.28;sparkle(540+Math.cos(a)*90*sh,820+Math.sin(a)*90*sh,14,t*4)}}}
  card('COLLECTED THEM',0,360,260,eb(seg(t,3.98,4.3)),'#fff7e0');
  if(t>6.12)gold('SCREAM!',360,420,150,eb(seg(t,6.12,6.4)),Math.sin(t*40)*.03)}
function s3(u,d,t){blobBG('#d6ecff','#f1e4c0');floorG(700,'#9bd47a','#6aa84e');flagP(80,720,t);flagP(560,720,t);
  gold('REGIMENT',360,150,150,eb(seg(t,7.4,7.7)),-.03);
  for(let r=0;r<3;r++)for(let i=0;i<5;i++){const sc=.46+r*.1,yy=770+r*70,xx=90+i*135+(r%2)*40;tall(xx,yy,sc,{bob:Math.sin(t*4+i+r)*2},1.4)}
  gold('POTSDAM GIANTS',360,300,120,eb(seg(t,8.46,8.8)),.03)}
function s4(u,d,t){blobBG('#ffe3b8','#f3c88a');floorG(840,'#c99a5a','#a67a3a');
  card('FIRST: AN OFFER',0,360,150,eb(seg(t,9.84,10.15)),'#fff7e0');
  const nod=Math.sin(t*14)*.0;agent(190,880,.85,{hat:'cap',coat:'#1b3a78',armUp:.2,point:1,bob:Math.sin(t*5)*2,mouth:'smile'});
  const bag=eb(seg(t,10.76,11.1));if(bag>0){g.save();g.translate(330,640);g.scale(bag,bag);rrect(-50,-60,100,90,30,'#c9a050',7);font(60,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('$$$',0,-6);coinS(70,-70,26,t*6);g.restore()}
  tall(560+Math.sin(t*20)*(t>11.76?8:0),880,.9,{mouth:'grim',brow:-1,bob:Math.sin(t*3)*2},1.4);
  stamp('NO!',500,430,eb(seg(t,11.76,12.0)),-.2)}
function s5(u,d,t){grad(0,620,'#9fd0ee','#f3ead0');grad(620,H,'#7fb85a','#5ea04a');poly([[330,620],[390,620],[720,1280],[0,1280]],'#8a7a66',0);poly([[345,620],[375,620],[500,1280],[220,1280]],'#a89880',0);for(let i=0;i<6;i++){const y=700+i*i*18,w=6+i*3;line([360,y],[360,y+14+i*6],w,'#f3ead0')}
  card('HIS AGENTS',0,360,130,eb(seg(t,12.38,12.7)),'#ffe9a8');
  const drop=eb(seg(t,12.68,12.9)),a1=eo(seg(t,12.28,12.9));
  agent(lerp(-120,190,a1),960-0,.85,{walk:t*14,point:1});agent(lerp(840,540,a1),960,.85,{dir:-1,walk:t*14,point:1});
  if(t<12.68)person(360,900,.9,{coat:'#2a4a9a',pants:'#f2f2ea',mouth:'smile',walk:t*8,bob:Math.sin(t*8)*2});
  else sackMan(360,900-10*Math.sin(Math.min(1,seg(t,12.68,13.9))*Math.PI),.9,{armUp:.9,bob:Math.sin(t*30)*2,walk:t*30});
  gold('GRABBED!',360,300,160,eb(seg(t,12.68,13.0)),-.05)}
function s6(u,d,t){blobBG('#8a9ab8','#c9c9d8');floorG(880,'#6f9a4a','#4f7a36');
  card('ONE KIDNAPPING',0,360,140,eb(seg(t,14.22,14.55)),'#fff7e0');
  grave(360,900,1.5,'');[[110,900],[610,900]].forEach(([gx,gy],i)=>grave(gx,gy,.6,''));
  card('REPORTEDLY',0,360,240,eb(seg(t,14.56,14.9)),'#ffe9a8');
  stamp('DEAD',360,500,eb(seg(t,15.92,16.2)),-.12);
  if(t>15.92){const f=seg(t,15.92,16.7);for(let i=0;i<5;i++)sparkle(160+i*100,700-f*40*(i%2+1),10,t*3)}}
function s7(u,d,t){blobBG('#fdf0c8','#f6c0d0');floorG(900,'#f3d6e0','#e8b8c8');
  card('NOT GREAT',0,360,140,eb(seg(t,16.7,17.0)),'#fff7e0');
  ghost(360,780,2.0,t);
  for(let i=0;i<7;i++){const k=((t*.6+i*.17)%1);heart(100+i*85,860-k*600,.8+.4*(i%3==0),'#e0405a')}
  gold('POPULAR',360,330,170,eb(seg(t,17.92,18.25)),.04)}
function s8(u,d,t){blobBG('#e0e8ff','#f6e8c8');floorG(860,'#c8b090','#a88a60');
  card('OTHER KINGS',0,360,130,eb(seg(t,18.74,19.05)),'#fff7e0');
  gold('WEAKNESS',360,270,140,eb(seg(t,19.62,19.95))*(1-seg(t,21.2,21.45)),-.03);
  [[130,'#7a2a2a'],[360,'#2a6a3a'],[590,'#6a3a8a']].forEach(([kx,col],i)=>{
    const a=eo(seg(t,20.22+i*.2,20.8+i*.2));g.save();g.translate(0,(1-a)*200);
    king(kx,880,.5,{bob:Math.sin(t*5+i)*2,mouth:'smile'});
    tall(kx+90*(i==1?1:1),880,.55,{bob:Math.sin(t*4+i)*2,mouth:'shock'},1.4);gift(kx+90,640,.5,['#e0405a','#2f9a5a','#4a6ad8'][i]);g.restore()});
  gold('GIFTS',360,420,170,eb(seg(t,21.54,21.8)),.04)}
function s9(u,d,t){blobBG('#d8ecf0','#e8e0f0');floorG(860,'#e6eef4','#bccad6');
  card('RUSSIAN TSAR',0,360,130,eb(seg(t,22.36,22.7)),'#fff7e0');
  g.save();g.translate(150,880);g.scale(.95,.95);person(0,0,1,{coat:'#2a6a3a',pants:'#3a2a1c',beard:1,mouth:'open',point:1,hat:null,bob:Math.sin(t*5)*2});crown(0,-262-44,38);g.restore();
  for(let i=0;i<6;i++){const a=eo(seg(t,22.6+i*.1,23.1+i*.1));tall(lerp(900,300+(i%3)*130,a),880-Math.floor(i/3)*70,.5+(Math.floor(i/3))*.0,{bob:Math.sin(t*4+i)*2},1.4)}
  gold('50 TALL MEN',360,300,150,eb(seg(t,23.36,23.7)),-.03)}
function s10(u,d,t){blobBG('#fff0c8','#f6d890');floorG(900,'#c99a5a','#a67a3a');
  card('GAVE AWAY',0,360,130,eb(seg(t,24.34,24.64)),'#fff7e0');
  const a=eb(seg(t,24.72,25.2));g.save();g.translate(360,520);g.scale(a,a);amberRoom(0,0,520,340,t);g.restore();
  king(180,900,.6,{bob:Math.sin(t*5)*2,mouth:'smile',armUp:1});
  gold('AMBER ROOM',360,300,150,eb(seg(t,25.86,26.2)),-.03);
  card('IN RETURN',0,360,830,eb(seg(t,26.34,26.65)),'#ffe9a8')}
function s11(u,d,t){blobBG('#e4ecff','#f1e4c0');floorG(900,'#c8b090','#a88a60');
  card('A WHOLE ROOM',0,360,130,eb(seg(t,27.52,27.85)),'#fff7e0');
  const tilt=-.18*(1-eo(seg(t,28.3,29.0)))+Math.sin(t*5)*.01;
  rrect(344,360,32,520,8,'#8a5a3a',7);rrect(220,860,280,40,10,'#8a5a3a',7);
  g.save();g.translate(360,370);g.rotate(tilt);line([-250,0],[250,0],16,INK);line([-250,0],[250,0],9,'#c9a050');
  [-1,1].forEach(k=>{const px=k*250;line([px,0],[px-60,120],4,INK);line([px,0],[px+60,120],4,INK);blob(px,122,80,16,'#c9a050',0,6);
    g.save();g.translate(px,110);g.rotate(-tilt);if(k<0)amberRoom(0,-70,120,90,t);else for(let i=0;i<10;i++){tall(-60+(i%5)*30,-6-(Math.floor(i/5))*10,.13,{},1.4)}g.restore()});g.restore();
  gold('50 GUYS',360,230,150,eb(seg(t,28.8,29.1)),.03)}
function s12(u,d,t){blobBG('#f6e8d0','#e8d0a8');floorG(900,'#b08a5a','#8a6a3a');
  for(let i=0;i<3;i++){rrect(60,300+i*180,600,20,4,'#8a5a3a',7)}
  for(let i=0;i<3;i++)for(let j=0;j<5;j++){const jx=110+j*115,jy=300+i*180;rrect(jx-24,jy-64,48,64,10,['#e0405a','#4a8ad8','#f0c63c'][(i+j)%3],5);rrect(jx-18,jy-76,36,14,4,'#c9a050',4)}
  const reach=eb(seg(t,29.72,30.1));tall(520,900,1.0,{armUp:reach,mouth:'smile',bob:Math.sin(t*4)*2},1.5);
  person(190,900,.65,{coat:'#c98a4a',pants:'#7a6a38',mouth:'open',armUp:.9,bob:-Math.abs(Math.sin(t*7))*22});
  card('WHO COULD REACH',0,360,140,eb(seg(t,29.42,29.75)),'#fff7e0');
  gold('HIGH SHELVES',360,225,120,eb(seg(t,30.18,30.5)),-.03)}
function s13(u,d,t){blobBG('#ffe3ec','#fff0d0');floorG(880,'#f3d6b0','#d9b88a');
  gold('BREEDING',360,160,170,eb(seg(t,31.6,31.95)),.03);
  tall(160,900,.9,{coat:'#b03a6a',hair:'#4a2a1a',mouth:'smile',hat:null},1.4);tall(330,900,.9,{mouth:'smile'},1.4);
  for(let i=0;i<5;i++){const k=((t*.5+i*.2)%1);heart(240+i*20,560-k*320,.7,'#e0405a')}
  baby(520,890,1.5,{bob:Math.sin(t*6)*3});
  card('TALL PARENTS',0,360,830,eb(seg(t,32.4,32.75)),'#fff7e0')}
function s14(u,d,t){blobBG('#fff0d0','#ffd9b8');floorG(870,'#e8c88a','#c9a060');
  gold('RED SCARF',360,160,170,eb(seg(t,34.12,34.45)),-.03);
  for(let i=0;i<4;i++)baby(110+i*125,890,1.0,{scarf:t>34.12,bob:Math.abs(Math.sin(t*5+i))*-6,dir:i%2?-1:1});
  const a=eo(seg(t,33.72,34.6));agent(lerp(900,560,a),900,.9,{hat:'cap',coat:'#1b3a78',mouth:'smirk',dir:-1,point:1}); 
  card('RECRUITER',0,360,300,eb(seg(t,34.98,35.3)),'#ffe9a8');
  card('FIND THEM LATER',0,360,830,eb(seg(t,35.52,35.85)),'#fff7e0')}
function s15(u,d,t){blobBG('#d8f0ff','#ffe3f0');floorG(870,'#f3e0c8','#d9b88a');
  ['#e0405a','#4a8ad8','#f0c63c','#2f9a5a','#a85ad8'].forEach((c,i)=>balloon(70+i*145,300+(i%2)*40,46,c,t));
  rrect(60,420,600,70,12,'#fff7e0',7);font(46,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('BABY SHOWER',360,456);
  gold('BABY SHOWER',360,160,150,eb(seg(t,37.46,37.8)),-.03);
  baby(200,890,1.6,{scarf:1,bob:Math.sin(t*5)*3});gift(360,890,1.1);gift(450,890,.8,'#4a6ad8');
  agent(580,900,.9,{hat:'cap',coat:'#1b3a78',dir:-1,mouth:'smirk',point:1});
  rrect(480,630,70,90,6,'#f4f0e2',5);for(let i=0;i<4;i++)line([488,648+i*16],[542,648+i*16],4,'rgba(0,0,0,.4)');
  card('WITH A RECRUITER',0,360,830,eb(seg(t,38.02,38.35)),'#ffe9a8')}
function s16(u,d,t){blobBG('#d6ecff','#f1e4c0');floorG(700,'#9bd47a','#6aa84e');flagP(70,730,t);flagP(570,730,t);
  card('THE GIANTS',0,360,130,eb(seg(t,39.84,40.15)),'#fff7e0');
  for(let r=0;r<2;r++)for(let i=0;i<5;i++)tall(90+i*135+r*40,820+r*90,.5+r*.1,{mouth:'smile',bob:Math.sin(t*3+i)*2},1.4);
  stamp('0 BATTLES',360,380,eb(seg(t,41.16,41.42)),-.1);
  gold('NEVER FOUGHT',360,260,130,eb(seg(t,40.18,40.5)),.03)}
function s17(u,d,t){const war=t>=43.5;blobBG(war?'#c8a890':'#cfe9ff',war?'#8a7a6a':'#f6e7c0');floorG(860,war?'#6a7a4a':'#8fcf6a',war?'#4a5a36':'#5ea04a');
  if(war){for(let i=0;i<5;i++)blob(90+i*140,300+Math.sin(t*2+i)*14,70,44,'rgba(70,60,60,.35)',0,0)}
  tall(360,890,1.0,{mouth:war?'shock':'smile',bob:Math.sin(t*4)*2,armUp:war?.8:0},1.5);
  if(!war){heart(560,520,1.4,'#e0405a');heart(160,560,1,'#e0405a');card('A FAVOR',0,360,160,eb(seg(t,42.80,43.1)),'#fff7e0')}
  else{const a=eb(seg(t,43.84,44.2));g.save();g.translate(360,520);g.scale(a,a);[70,48,26].forEach((r,i)=>{g.beginPath();g.arc(0,0,r,0,7);g.fillStyle=i%2?'#fff':'#d01c1c';g.fill();stroke(5);g.stroke()});g.restore();
    for(let i=0;i<3;i++){const f=((t*1.6+i*.33)%1);if(t>44.4){blob(lerp(40,360,f),520+(i-1)*30,10,5,'#444',0,3)}}
    card('IN A REAL WAR',0,360,150,eb(seg(t,43.5,43.8)),'#fff7e0');
    gold('BIGGER TARGET',360,270,130,eb(seg(t,45.02,45.35)),-.03)}}
function s18(u,d,t){blobBG('#cfe6ff','#f6e7c0');floorG(840,'#c8c0b0','#a8a090');
  const op=eo(seg(t,48.2,49.0));garage(120,440,480,400,op);
  g.save();g.beginPath();g.rect(120,440,480,400);g.clip();
  for(let r=0;r<2;r++)for(let i=0;i<6;i++)tall(160+i*80+r*40,820-r*40,.42-r*.03,{bob:Math.sin(t*3+i)*2},1.4);g.restore();
  garageDoor(120,440,480,400,op);
  gold('TALLEST ARMY',360,160,150,eb(seg(t,46.48,46.8)),-.03);
  gold('IN EUROPE',360,290,120,eb(seg(t,47.24,47.55))*(1-seg(t,48.7,48.95)),.03);
  card('THE GARAGE',0,360,880,eb(seg(t,48.2,48.5)),'#fff7e0');
  const cx=lerp(950,500,eo(seg(t,49.08,49.7)));sportsCar(cx,900,1.0);
  gold('FERRARI',360,290,150,eb(seg(t,49.08,49.4)),-.04)}
