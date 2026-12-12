/* EP14 The Penknife War */
/* ---- props ---- */
function ptxt(txt,x,y,sz,col,rot=0){g.save();g.translate(x,y);g.rotate(rot);font(sz,900);g.textAlign='center';g.textBaseline='middle';g.lineWidth=sz*.22;g.strokeStyle=INK;g.lineJoin='round';g.strokeText(txt,0,0);g.fillStyle=col||'#fff';g.fillText(txt,0,0);g.restore()}
function grass(y0){grad(0,y0,'#9fd8f0','#e8f6ff');grad(y0,H,'#7ac05a','#4a8a3a');for(let i=0;i<14;i++)line([i*58+10,y0+20+(i%3)*60],[i*58+22,y0+4+(i%3)*60],5,'#3e7a30')}
function bubble(x,y,txt,sc,tail=1){if(sc<=0)return;g.save();g.translate(x,y);g.scale(sc,sc);font(40,900);const w=g.measureText(txt).width+44;
  g.beginPath();g.roundRect(-w/2,-36,w,72,30);g.fillStyle='#fff';g.fill();stroke(6);g.stroke();
  poly([[-12*tail,34],[12*tail+10,34],[30*tail,74]],'#fff',6);rrect(-w/2+4,-30,w-8,60,26,'#fff',0);
  g.fillStyle='#c4161c';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,3);g.restore()}
function ohioShape(x,y,s,fill,wob=0){g.save();g.translate(x,y);g.rotate(wob);g.scale(s,s);
  poly([[-90,-110],[40,-120],[90,-70],[100,10],[60,90],[-20,110],[-70,60],[-100,-20]],fill,7);g.restore()}
function michShape(x,y,s,fill,wob=0){g.save();g.translate(x,y);g.rotate(wob);g.scale(s,s);
  poly([[-30,-120],[30,-120],[50,-70],[30,-20],[60,40],[50,110],[-40,115],[-60,50],[-40,-20],[-60,-70]],fill,7);g.restore()}
function eyesAngry(x,y,r,t,look=0){face(x,y,r,{mouth:'open',brow:-1,look})}
function cityBlocks(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);
  [[-70,70,'#c0746a'],[-30,110,'#8a9ab8'],[12,90,'#d8b46a'],[52,60,'#9ab88a']].forEach(([bx,bh,col],i)=>{rrect(bx-18,-bh,36,bh,3,col,5);
    for(let r=0;r<Math.floor(bh/26);r++)rrect(bx-8,-bh+10+r*24,16,12,2,'#fff6c0',2)});
  line([-90,0],[90,0],7,INK);g.restore()}
function mudStrip(x,y,w,h,t){rrect(x-w/2,y-h/2,w,h,24,'#8a5a30',8);for(let i=0;i<10;i++){const a=rnd(i+3),b=rnd(i+9);blob(x-w/2+30+a*(w-60),y-h/2+20+b*(h-40),16+a*10,8+b*6,'#6a4220',0,0)}}
function penknife(x,y,s,ang,open=1){g.save();g.translate(x,y);g.rotate(ang);g.scale(s,s);
  rrect(-20,-18,90,36,14,'#c4161c',7);rrect(-6,-6,50,12,6,'#ffd23c',3);
  g.save();g.translate(70,0);g.rotate(-(1-open)*2.6);poly([[0,-10],[120,-3],[130,6],[0,12]],'#dfe6ec',6);line([10,0],[110,0],3,'#9aa6b0');g.restore();g.restore()}
function starsAround(x,y,r,t,n=5){for(let i=0;i<n;i++){const a=t*4+i/n*6.28;const sx=x+Math.cos(a)*r,sy=y+Math.sin(a)*r*.5;g.save();g.translate(sx,sy);g.rotate(a);
  g.beginPath();for(let k=0;k<10;k++){const rr=k%2?8:20;g.lineTo(Math.cos(k/10*6.28)*rr,Math.sin(k/10*6.28)*rr)}g.closePath();g.fillStyle='#ffd23c';g.fill();stroke(3);g.stroke();g.restore()}}
function soldier(x,y,s,t,o={}){person(x,y,s,Object.assign({coat:'#2a4a9a',pants:'#e8e4d0',hat:'shako',mouth:'open',brow:-1,walk:t*7,gun:0},o));
  g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);g.rotate(-.1);rrect(30,-240,10,200,3,'#6b4a2a',4);rrect(28,-250,14,34,3,'#444',4);g.restore()}
function governor(x,y,s,t,o={}){person(x,y,s,Object.assign({coat:'#3a2a5a',pants:'#2a2a2e',hat:'top',mouth:'open',brow:-1,armUp:.5+.4*Math.sin(t*9),bob:Math.sin(t*12)*3},o))}
function tv(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);rrect(-50,-90,100,180,16,'#2a2a33',7);rrect(-34,-70,68,70,8,'#6a6a72',4);[0,1,2].forEach(i=>blob(0,24+i*22,10,8,['#c4161c','#2fa84a','#2a5ab8'][i],0,3));g.restore()}
function fridge(x,y,s,open,t){g.save();g.translate(x,y);g.scale(s,s);
  rrect(-130,-420,260,420,22,'#bfe6f5',9);
  if(open>0){rrect(-110,-400,220,380,10,'#eaf8ff',5)}
  g.restore()}
function fridgeDoor(x,y,s,open){g.save();g.translate(x,y);g.scale(s,s);const k=1-open*.85;g.save();g.translate(-130,0);g.scale(k,1);
  rrect(0,-420,260,420,22,'#8fd0ee',9);rrect(190,-300,16,100,6,'#c8d4dc',5);ptxt('FREEZER',130,-340,46,'#fff');g.restore();g.restore()}
function tree(x,y,s,sn){g.save();g.translate(x,y);g.scale(s,s);rrect(-9,-30,18,40,2,'#6a4220',4);
  [[-60,-20,0],[-48,-70,0],[-34,-120,0]].forEach(([w,yy])=>poly([[-w,yy],[w,yy],[0,yy-70]],'#2f7a4a',5));if(sn){poly([[-22,-100],[22,-100],[0,-146]],'#fff',0);}g.restore()}
function snowfall(t,n=40){for(let i=0;i<n;i++){const x=(i*73+Math.sin(t*2+i)*20)%760,y=((t*90+i*61)%1300)-40;blob(x,y,5,5,'#fff',0,0)}}
function copperChunk(x,y,s,rot,col){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);poly([[-40,10],[-30,-30],[10,-44],[44,-10],[34,26],[-10,34]],col,6);poly([[-20,-18],[8,-30],[0,-6]],'rgba(255,255,255,.4)',0);g.restore()}
function coinsRain(t,a){for(let i=0;i<16;i++){const x=(i*113)%620+50,y=((t-a)*320+i*140)%1500-200;if(t>a)coinS(x,y,24,t*6+i)}}
function capitolS(x,y,s){capitol(x,y,s)}
function gavelBang(x,y,t,a){const k=Math.sin(seg(t,a,a+.3)*3.14);gavel(x,y-k*0,-.9+k*1.2)}
function crown(x,y,s){g.save();g.translate(x,y);g.scale(s,s);poly([[-40,0],[-44,-50],[-22,-24],[0,-60],[22,-24],[44,-50],[40,0]],'#ffd23c',6);g.restore()}

/* ---- HOOK ---- */
const HSH=[[0,2.3,h1],[2.3,99,h2]];
function h1(u,d,t){grass(700);
  const a=eo(seg(t,0,.4));
  soldier(lerp(-120,190,a),960,1.35,t,{dir:1});soldier(lerp(840,530,a),960,1.35,t,{dir:-1,coat:'#8a2a2a'});
  flagUS(360,560+Math.sin(t*5)*8,1.4);
  gold('NEIGHBORS',360,170,130,eb(seg(t,.05,.35)),-.03);
  gold('AT WAR',360,330,150,eb(seg(t,1.36,1.62)),.03);
  card('OVER A CITY','',360,470,eb(seg(t,2.1,2.3)))}
function h2(u,d,t){blobBG('#ffe9a8','#f3b76a');
  const k=eb(seg(t,2.5,2.9));
  person(300,980,1.5,{coat:'#8a6a3a',pants:'#5a4a2a',hat:'floppy',mouth:'shock',brow:1,bob:Math.sin(t*10)*3});
  g.save();g.translate(0,0);bandaid(310,820,90,.5);starsAround(310,800,110,t,5);g.restore();
  penknife(560,560+Math.sin(t*3)*14,1.1*k,-.5+Math.sin(t*4)*.1);
  gold('ONE WOUND',360,190,140,eb(seg(t,2.96,3.3)),-.03);
  card('A TINY PENKNIFE','',360,340,eb(seg(t,4.86,5.1)))}

/*STORY*/
const SH=[[0,4.0,s1],[4.0,7.0,s2],[7.0,10.2,s3],[10.2,12.3,s4],[12.3,16.0,s5],[16.0,19.3,s6],[19.3,22.9,s7],[22.9,26.0,s8],[26.0,28.3,s9],[28.3,30.3,s10],[30.3,33.9,s11],[33.9,36.5,s12],[36.5,39.8,s13],[39.8,42.0,s14],[42.0,44.5,s15],[44.5,99,s16]];

function s1(u,d,t){blobBG('#f3e0b0','#d8b878');
  calendar(360,300,'1835');
  const a=eb(seg(t,1.24,1.7)),b=eb(seg(t,1.74,2.2));
  ohioShape(190,700,1.4*a,'#e8707a',Math.sin(t*3)*.04);michShape(530,700,1.4*b,'#6aa8e8',-Math.sin(t*3)*.04);
  card('OHIO','',190,880,eb(seg(t,1.3,1.6)),'#ffd9d9');card('MICHIGAN','',530,880,eb(seg(t,1.8,2.1)),'#d9ecff');
  gold('1835',360,520,120,eb(seg(t,.1,.4)),-.04);
  gold('BOTH CLAIM IT',360,1.0*140+80,100,eb(seg(t,2.34,2.64)),.03);
  card('A STRIP OF LAND','',360,420+160,eb(seg(t,2.8,3.1)))}
function s2(u,d,t){blobBG('#bfe8a8','#7ac05a');
  ohioShape(150,380,1.1,'#e8707a');michShape(570,380,1.1,'#6aa8e8');
  mudStrip(360,640,560,150,t);
  const k=eb(seg(t,4.06,4.4));cityBlocks(360,700,1.25*k,t);
  card('TOLEDO','',360,800,eb(seg(t,4.38,4.7)),'#ffd23c');
  gold('BAD MAPS',360,210,130,eb(seg(t,5.94,6.26)),-.03);
  card('THE STRIP','',360,520,eb(seg(t,2.8+1.2,4.2)))}
function s3(u,d,t){blobBG('#fff0c8','#e8c888');
  const a=eb(seg(t,7.04,7.6)),b=eb(seg(t,7.5,8.0));
  g.save();g.translate(0,Math.sin(t*3)*6);
  rrect(60,260,270,360,10,'#f4ead0',7);ohioShape(195,430,1.2*a,'#e8707a',.05);card('OHIO MAP','',195,300,a,'#ffd9d9');
  rrect(390,260,270,360,10,'#f4ead0',7);michShape(525,430,1.2*b,'#6aa8e8',-.05);card('MICHIGAN MAP','',500,300,b,'#d9ecff');
  g.restore();
  mudStrip(360,700,300,90,t);cityBlocks(360,740,.8,t);
  bubble(195,215,"IT'S MINE!",eb(seg(t,8.84,9.12)),1);bubble(525,215,"IT'S MINE!",eb(seg(t,9.08,9.4)),-1);
  gold('TWO MAPS',360,860,110,eb(seg(t,7.04,7.34)),.02)}
function s4(u,d,t){grass(560);
  for(let i=0;i<3;i++){const x=((t*90+i*260)%900)-100;soldier(x,820+i*40,1.0,t+i*.3,{dir:1})}
  for(let i=0;i<3;i++){const x=820-((t*90+i*260)%900);soldier(x,920+i*10,0.95,t+i,{dir:-1,coat:'#8a2a2a'})}
  tent(120,640,'#e8e0c8');tent(600,640,'#e8e0c8');bunting(120,t);
  gold('MILITIAS',360,300,140,eb(seg(t,11.46,11.8)),-.03);card('1835 UNIFORMS','',360,430,eb(seg(t,10.3,10.6)))}
function s5(u,d,t){grass(520);
  mudStrip(360,860,520,150,t);
  governor(150,830,1.2,t,{dir:1});governor(570,830,1.2,t+1,{dir:-1,coat:'#7a2a3a'});
  tv(360,700,1.0,t);
  g.save();g.translate(360,760);g.rotate(Math.sin(t*14)*.1);rrect(-30,-10,60,24,6,'#444',5);blob(-12,2,5,5,'#c4161c',0,0);g.restore();
  gold('TWO GOVERNORS',360,170,110,eb(seg(t,12.38,12.7)),-.03);
  card('MUDDY STRIP','',360,300,eb(seg(t,13.4,13.7)));
  gold('ONE REMOTE',360,400,120,eb(seg(t,15.38,15.7)),.03);
  bubble(150,470,'MINE!',eb(seg(t,14.0,14.3)),1);bubble(570,470,'NO, MINE!',eb(seg(t,14.66,14.95)),-1)}
function s6(u,d,t){grass(560);
  const w=lerp(100,330,eo(seg(t,16.12,18.4)));
  person(w,950,1.3,{coat:'#2a4a9a',pants:'#2a2a2e',hat:'bicorne',mouth:'smile',walk:t*7*(1-seg(t,18.3,18.6)),point:.8});
  g.save();g.translate(w+10,800);blob(60,-110,22,22,'#ffd23c',0,5);poly([[50,-120],[70,-120],[60,-100]],'#fff',2);g.restore();
  person(600,950,1.3,{coat:'#8a6a3a',pants:'#5a4a2a',hat:'floppy',dir:-1,mouth:'flat',brow:1,look:-1});
  card('MICHIGAN DEPUTY SHERIFF','',360,200,eb(seg(t,16.62,16.95)),'#d9ecff');
  gold('JOSEPH WOOD',360,340,100,eb(seg(t,17.86,18.2)),-.03);
  card('OHIO MAN','',550,610,eb(seg(t,19.0,19.3)),'#ffd9d9')}
function s7(u,d,t){blobBG('#ffe9a8','#f3b76a');
  const hit=seg(t,20.3,20.5),x=lerp(190,300,eo(seg(t,19.3,20.3)));
  person(x,980,1.45,{coat:'#2a4a9a',pants:'#2a2a2e',hat:'bicorne',mouth:'shock',brow:1,bob:hit>0?Math.sin(t*30)*4:0});
  person(560,980,1.45,{coat:'#8a6a3a',pants:'#5a4a2a',hat:'floppy',dir:-1,mouth:'smirk',point:.5});
  const kk=eb(seg(t,21.26,21.5));penknife(440,830,.7*kk,.3+Math.sin(t*8)*.05);
  if(hit>=1){bandaid(x-30,870,70,.7);starsAround(x-25,860,90,t,5)}
  card('ARRESTING THE OHIO MAN','',360,170,eb(seg(t,19.36,19.7)));
  gold('PENKNIFE!',360,310,140,eb(seg(t,21.26,21.55)),.04);
  if(t>20.3&&t<20.9)ptxt('OW!',x-90,720,64,'#fff',-.2);
  gold('SURVIVED',360,450,100,eb(seg(t,21.72,22.0)),-.03)}
function s8(u,d,t){blobBG('#f3e0b0','#d8b878');
  stamp('THE WHOLE WAR',360,380,eb(seg(t,22.98,23.3))*.6,-.06);
  penknife(360,640,1.1,-.2+Math.sin(t*3)*.06);bandaid(360,820,150,.2);starsAround(360,820,170,t,6);
  card('THE ONLY WOUND','',360,950-60,eb(seg(t,23.56,23.9)));
  michShape(130,1.0*1100-260,.7*eb(seg(t,24.5,24.9)),'#6aa8e8');card('WANTS TO BE A STATE','',360,200,eb(seg(t,25.2,25.5)),'#d9ecff')}
function s9(u,d,t){blobBG('#dfe6f2','#aab8d0');
  capitol(360,760,1.15);bunting(120,t);
  gavelBang(540,380,t,26.4);
  gold('NO!',360,260,230,eb(seg(t,26.36,26.62)),-.05);
  card('CONGRESS SAYS','',360,880,eb(seg(t,26.08,26.35)));
  card('GIVE UP TOLEDO','',360,540,eb(seg(t,26.9,27.2)),'#ffd23c')}
function s10(u,d,t){blobBG('#bfe8a8','#7ac05a');
  ohioShape(360,520,1.5*eb(seg(t,28.56,28.9)),'#e8707a',Math.sin(t*4)*.03);
  cityBlocks(360,560,1.3*eb(seg(t,28.9,29.2)),t);
  gold('OHIO KEEPS',360,230,130,eb(seg(t,28.56,28.9)),-.03);
  card('TOLEDO','',360,850,eb(seg(t,29.18,29.5)),'#ffd23c');
  for(let i=0;i<8;i++){const a=t*2+i,x=360+Math.cos(a+i)*280,y=330+Math.sin(a*1.3+i)*100;g.save();g.translate(x,y);blob(0,0,8,8,'#ffd23c',0,3);g.restore()}}
function s11(u,d,t){grad(0,H,'#bcd8ea','#f2f8fc');
  snowfall(t,50);
  grad(780,H,'#eaf4fa','#c6dcea');
  [[80,820],[200,780],[330,840],[470,790],[590,830],[670,780],[140,900],[420,920],[560,900]].forEach(([x,y],i)=>tree(x,y,1.2+rnd(i)*.5,1));
  michShape(360,380,1.2*eb(seg(t,29.84,30.2)),'#6aa8e8');
  g.save();g.translate(360,330);g.beginPath();g.moveTo(-70,-20);g.lineTo(80,-100);g.lineTo(110,-70);g.lineTo(-30,0);g.closePath();g.restore();
  gold('UPPER PENINSULA',360,170,100,eb(seg(t,30.5,30.9)),-.03);
  card('HUGE, COLD FOREST','',360,980-60,eb(seg(t,31.5,31.85)),'#fff');
  card('FAR FROM EVERYTHING','',360,600,eb(seg(t,32.62,32.95)))}
function s12(u,d,t){blobBG('#ffd9d9','#e8a8b8');
  ohioShape(180,300,.7,'#e8707a');cityBlocks(180,330,.6,t);
  g.save();g.globalAlpha=1-eo(seg(t,34.2,35.0));g.restore();
  const k=eb(seg(t,35.28,35.8));
  fridge(430,900,1.0*k,0,t);fridgeDoor(430,900,1.0*k,0);
  g.save();g.translate(430,640);poly([[-30,-70],[0,-40],[30,-70],[20,-10],[-20,-10]],'#e8707a',5);blob(0,-40,16,16,'#e8707a',0,5);g.restore();
  gold('LOSE A CITY',360,170,120,eb(seg(t,34.0,34.3)),-.03);
  gold('GET A FREEZER',360,340,110,eb(seg(t,35.72,36.0)),.03);
  person(130,980,1.1,{coat:'#2a4a9a',pants:'#2a2a2e',hat:'bicorne',mouth:'shock',brow:1,bob:Math.sin(t*6)*3})}
function s13(u,d,t){blobBG('#fff0c8','#e8c888');
  const op=eo(seg(t,37.84,38.6));
  rrect(130,300,460,640,24,'#bfe6f5',9);rrect(160,330,400,580,10,'#2a2a33',5);
  if(op>0){for(let i=0;i<6;i++){const cx=230+(i%3)*130,cy=450+Math.floor(i/3)*190;copperChunk(cx,cy,1.2*op,i,i<3?'#d9803a':'#7a8088')}}
  fridgeDoor(165,940,1.0,op);
  gold('THE TWIST',360,170,140,eb(seg(t,36.6,36.95)),-.03);
  card('COPPER','',230,1.0*880+20,eb(seg(t,38.88,39.2)),'#ffcf9a');card('IRON','',480,900,eb(seg(t,39.42,39.7)),'#d6dce2')}
function s14(u,d,t){blobBG('#c8f0c8','#78c878');
  coinsRain(t,40.14);
  michShape(360,520,1.5,'#6aa8e8',Math.sin(t*5)*.04);
  g.save();g.translate(360,520);ptxt('$$$',0,0,110,'#ffd23c');g.restore();
  crown(360,320-Math.sin(t*6)*8,1.6);
  gold('MICHIGAN',360,170,110,eb(seg(t,40.26,40.6)),-.03);
  gold('GETS RICH',360,820,130,eb(seg(t,40.62,40.9)),.03);
  card('FOR A CENTURY','',360,930-40,eb(seg(t,41.24,41.55)))}
function s15(u,d,t){blobBG('#f3e0b0','#d8b878');
  rrect(40,260,640,640,26,'#2a2a33',9);rrect(60,280,600,100,16,'#ffd23c',6);ptxt('SCOREBOARD',360,330,64,'#2a2a33');
  const a=eb(seg(t,42.02,42.4)),b=eb(seg(t,43.14,43.5));
  g.save();g.translate(190,0);g.scale(a,a);g.translate(-190,0);cityBlocks(190,700,1.1,t);ptxt('OHIO',190,470,60,'#ffd9d9');ptxt('THE CITY',190,800,38,'#fff');g.restore();
  g.save();g.translate(530,0);g.scale(b,b);g.translate(-530,0);copperChunk(470,640,1.1,.3,'#d9803a');copperChunk(590,660,1.0,1,'#7a8088');ptxt('MICHIGAN',530,470,50,'#d9ecff');ptxt('THE MINES',530,800,38,'#fff');g.restore();
  line([360,400],[360,860],6,'#fff');
  gold('OHIO WON THE CITY',360,170,80,eb(seg(t,42.02,42.3)),-.02)}
function s16(u,d,t){blobBG('#ffe9a8','#f3b76a');
  rrect(40,300,640,560,26,'#2a2a33',9);ptxt('OHIO: THE CITY',360,380,54,'#ffd9d9');ptxt('MICHIGAN: THE MINES',360,470,48,'#d9ecff');
  const a=eb(seg(t,44.54,44.9));
  bubble(190,640,'VICTORY!',a,1);bubble(530,640,'VICTORY!',eb(seg(t,44.8,45.15)),-1);
  person(190,1000,1.0,{coat:'#c04a52',pants:'#2a2a2e',hat:'bicorne',mouth:'smile',armUp:1,bob:Math.abs(Math.sin(t*6))*-12});
  person(530,1000,1.0,{coat:'#4a7ac0',pants:'#2a2a2e',hat:'top',mouth:'smile',armUp:1,bob:Math.abs(Math.sin(t*6+1))*-12});
  gold('BOTH SIDES WON',360,180,120,eb(seg(t,44.54,44.9)),-.03);
  card('SO THEY SAID','',360,260,eb(seg(t,44.54,44.8)));
  coinS(360,620+Math.sin(t*4)*10,34,t*4)}
