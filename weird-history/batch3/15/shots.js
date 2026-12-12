/* EP15 The Meat Rain */
function meat(x,y,s,rot){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);
  blob(0,0,30,21,'#d63a4a',0,5);blob(-8,-6,13,7,'#ee6a76',.3,0);blob(10,5,6,4,'#f7d9d0',0,0);blob(-12,6,5,3,'#f7d9d0',0,0);g.restore()}
function cloud(x,y,s,col='#fff'){g.save();g.translate(x,y);g.scale(s,s);[[-50,6,46,30],[0,-12,56,40],[52,8,44,28]].forEach(a=>blob(a[0],a[1],a[2],a[3],col,0,5));g.restore()}
function meatRain(t,x0,x1,y0,y1,n,sp=1){for(let i=0;i<n;i++){const p=((t*.9*sp+i*.137)%1),x=x0+rnd(i+3)*(x1-x0),y=y0+p*(y1-y0);meat(x,y,.6+rnd(i+9)*.5,t*3+i)}}
function meadow(t,hz=620){grad(0,hz,'#8fd2ee','#e6f6ff');g.fillStyle='#ffe88a';g.beginPath();g.arc(600,170,56,0,7);g.fill();stroke(5);g.stroke();
  blob(120,hz-4,240,40,'#8cc860',0,0);blob(600,hz,280,34,'#7fbf55',0,0);grad(hz,H,'#7cc255','#4f9a3a');
  for(let i=0;i<16;i++){const x=rnd(i)*W,y=hz+40+rnd(i+4)*(H-hz-80);line([x,y],[x+6,y-14],4,'#3e8a2e')}}
function barn(x,y,s){g.save();g.translate(x,y);g.scale(s,s);rrect(-110,-170,220,170,6,'#c4382e',7);poly([[-126,-170],[0,-260],[126,-170]],'#9a2a22',7);
  rrect(-34,-110,68,110,4,'#f7e6c8',5);line([-34,-110],[34,0],5,INK);line([34,-110],[-34,0],5,INK);g.restore()}
function fence(y){for(let i=0;i<9;i++)rrect(i*86-10,y-70,16,80,4,'#c9a066',4);line([-10,y-50],[W+10,y-50],10,INK);line([-10,y-50],[W+10,y-50],5,'#d9b076');line([-10,y-20],[W+10,y-20],10,INK);line([-10,y-20],[W+10,y-20],5,'#d9b076')}
function kettle(x,y,s,t,stir){g.save();g.translate(x,y);g.scale(s,s);
  [-1,1].forEach(k=>line([k*50,-10],[k*60,30],10,INK));
  blob(0,-50,76,64,'#2e2e36',0,7);blob(0,-100,70,16,'#4a4a56',0,6);blob(0,-100,58,10,'#e8e2c8',0,3);
  for(let i=0;i<4;i++){const p=((t*.8+i/4)%1);blob(-36+i*24,-108-p*8,8+p*4,5,'rgba(255,255,255,'+(.8-p*.6)+')',0,0)}
  const a=Math.sin(t*5)*.35;line([0,-100],[Math.sin(a)*30+6,-210],10,INK);line([0,-100],[Math.sin(a)*30+6,-210],5,'#a8743a');
  for(let i=0;i<3;i++){const p=((t*.9+i/3)%1);blob(-30+i*30+Math.sin(p*8+i)*6,-130-p*80,10+p*8,10+p*8,'rgba(255,255,255,'+(.7-p*.7)+')',0,0)}
  g.restore()}
function womanF(x,y,s,o={}){person(x,y,s,Object.assign({coat:'#d65a8a',pants:'#7a3a52',hair:'#5a2a1a',mouth:'smile',hat:null},o));
  g.save();g.translate(x,y);g.scale(s,s);poly([[-44,-130],[44,-130],[84,-6],[-84,-6]],'#e8789e',6);rrect(-30,-130,60,60,10,'#fff7e0',4);
  poly([[-52,-290],[52,-290],[40,-318],[-40,-318]],'#f7f0e0',5);g.restore()}
function spoon(x,y,rot,s=1){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);line([0,0],[0,52],8,INK);line([0,0],[0,52],4,'#c9ccd0');blob(0,-6,13,16,'#c9ccd0',0,5);blob(0,-4,7,9,'#d63a4a',0,0);g.restore()}
function boxD(x,y,s,rot,open){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);rrect(-110,-70,220,140,10,'#c9985a',7);rrect(-110,-70,220,32,8,'#b0813f',6);rrect(-26,-70,52,140,0,'#e8d2a0',4);
  if(open){[-1,1].forEach(k=>poly([[k*110,-70],[k*150,-120],[k*60,-110]],'#b0813f',6));meat(0,-76,1.2,.3);meat(-50,-80,.9,-.4);meat(50,-80,.9,.7)}
  g.restore()}
function badge(x,y,s,rot,fade){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.globalAlpha=1-fade*.6;
  const P=[];for(let i=0;i<12;i++){const a=i/12*6.283-1.57,r=i%2?64:84;P.push([Math.cos(a)*r,Math.sin(a)*r])}
  poly(P,'#ffd23c',7);blob(0,0,46,46,'#e8b02a',0,5);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';font(24,900);g.fillText('POLICE',0,0);g.restore()}
function scope(x,y,s,rot){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);rrect(-18,-110,36,150,8,'#3a5a8a',6);rrect(-26,-130,52,34,8,'#2a2a30',6);rrect(-30,36,60,14,4,'#2a2a30',5);
  rrect(-70,50,140,20,6,'#555560',6);blob(0,-96,10,10,'#9fe0ff',0,3);g.restore()}
function labcoat(x,y,s,o={}){person(x,y,s,Object.assign({coat:'#f4f4f0',pants:'#4a4a58',glasses:1,hair:'#6a6a70',mouth:'flat'},o))}
function vulture(x,y,s,t,dir=1){g.save();g.translate(x,y);g.scale(s*dir,s);const fl=Math.sin(t*7)*.5;
  [-1,1].forEach(k=>{g.save();g.rotate(k*(.35+fl)*-1);poly([[0,-4],[k*110,-30],[k*150,10],[k*60,22]],'#3a2a30',6);g.restore()});
  blob(0,0,34,24,'#4a3a40',0,6);blob(36,-6,12,13,'#f0b8a8',0,5);poly([[44,-8],[64,-2],[46,2]],'#e8a233',4);blob(38,-10,3,3,INK,0,0);
  line([28,2],[30,16],5,INK);g.restore()}
function jar(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);rrect(-52,-130,104,130,16,'rgba(200,235,240,.75)',7);rrect(-60,-146,120,24,8,'#9a6a3a',6);
  rrect(-46,-70,92,64,14,'rgba(214,58,74,.85)',0);blob(0,-38+Math.sin(t*2)*2,28,20,'#d63a4a',0,5);blob(-8,-44,10,6,'#ee6a76',0,0);rrect(-40,-112,18,50,8,'rgba(255,255,255,.4)',0);
  rrect(-40,-100,80,44,6,'#fff7e0',4);font(22,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('MEAT 1876',0,-78);g.restore()}
function qmark(x,y,s,t){g.save();g.translate(x,y+Math.sin(t*4)*6);g.scale(s,s);font(150,900);g.textAlign='center';g.textBaseline='middle';g.lineWidth=14;g.strokeStyle=INK;g.lineJoin='round';g.strokeText('?',0,0);g.fillStyle='#ffd23c';g.fillText('?',0,0);g.restore()}
function pukeArc(x,y,k){ // cartoon green-brown arc of drops, not gross
  for(let i=0;i<9;i++){const p=cl(k*1.3-i*.06);if(p<=0)continue;const px=x+p*170,py=y-Math.sin(p*Math.PI)*70+p*p*160;blob(px,py,9-i*.4,11-i*.4,i%2?'#b9c95a':'#a3b84a',0,3)}}
function menSpoons(t,sh,y=860){ // two men with spoons
  [[200,1,'#4a6a9a'],[520,-1,'#9a5a3a']].forEach(([x,d,c],i)=>{
    person(x,y,1.25,{dir:d,coat:c,pants:'#5a4a38',hat:i?'straw':'cowboy',stache:!i,beard:!!i,mouth:sh?'grim':'smile',armUp:1,brow:sh?1:0,look:Math.sin(t*3+i)*.5,bob:Math.sin(t*5+i)*3});
    spoon(x+d*74,y-300+Math.sin(t*6+i)*8,d*.5,1.2);
    if(sh)for(let k=0;k<3;k++){blob(x-d*60+k*d*18,y-420-((t*40+k*20)%30),4,7,'#5ac8fa',0,2)}})}

/* ---- hook ---- */
const HSH=[[0,3.4,h1],[3.4,99,h2]];
function h1(u,d,t){meadow(t);barn(160,640,1.1);fence(640);meatRain(t,20,700,150,900,16);
  cloud(200,130,1.2);cloud(520,100,1);
  womanF(520,900,1.15,{armUp:.6});
  card('1876','',360,170,eb(seg(t,.08,.4)));
  gold('RAW MEAT RAIN',360,330,110,eb(seg(t,1.5,1.8)),-.03);
  card('KENTUCKY','',360,460,eb(seg(t,2.9,3.2)),'#ffd2d2')}
function h2(u,d,t){meadow(t,560);fence(600);meatRain(t,20,700,100,500,8,.7);
  menSpoons(t,u>1.2);
  gold('THEY TASTED IT',360,260,110,eb(seg(t,4.6,4.9)),.03)}

/*STORY*/
const SH=[[0,2.0,s1],[2.0,5.5,s2],[5.5,6.9,s3],[6.9,9.4,s4],[9.4,12.0,s5],[12.0,14.0,s6],[14.0,15.6,s7],[15.6,17.0,s8],[17.0,19.9,s9],[19.9,23.7,s10],[23.7,25.4,s11],[25.4,29.4,s12],[29.4,32.4,s13],[32.4,34.0,s14],[34.0,38.8,s15],[38.8,40.6,s16],[40.6,41.8,s17],[41.8,45.6,s18],[45.6,99,s19]];

function s1(u,d,t){blobBG('#ffe6b0','#f2b66a');calendar(360,540,1876);
  g.save();g.translate(360,300);g.rotate(Math.sin(t*3)*.04);card('MARCH 3','',0,0,eb(seg(t,.2,.5)));g.restore();
  gold('1876',360,820,170,eb(seg(t,.9,1.2)),-.04)}
function s2(u,d,t){meadow(t);barn(150,640,1);fence(660);
  kettle(430,860,1.4,t);womanF(250,880,1.2,{armUp:.7,bob:Math.sin(t*4)*2});
  card('MAKING SOAP','',360,150,eb(seg(t,2.3,2.6)));
  card('BATH COUNTY, KENTUCKY','',360,260,eb(seg(t,4.2,4.5)),'#d6f0ff')}
function s3(u,d,t){meadow(t);barn(560,640,.9);fence(680);kettle(200,900,1.3,t);womanF(380,900,1.2,{mouth:'smile'});
  cloud(150,300,.8);cloud(560,400,.7);
  stamp('CLEAR SKY',360,200,eb(seg(t,5.6,5.9)),-.06)}
function s4(u,d,t){meadow(t);fence(700);meatRain(t,10,710,60,930,26,1.3);cloud(180,120,1.2,'#aab4c0');cloud(500,100,1.3,'#aab4c0');cloud(360,40,1.2,'#aab4c0');
  womanF(220,930,1.15,{mouth:'shock',armUp:1,brow:1});kettle(520,930,1.1,t);
  gold('CHUNKS OF RED MEAT',360,430,100,eb(seg(t,7.1,7.4)),.03)}
function s5(u,d,t){grad(0,H,'#8fd2ee','#e6f6ff');
  g.save();g.translate(360,720);poly([[-300,-170],[300,-170],[360,170],[-360,170]],'#58ad46',7);for(let i=-2;i<=2;i++)line([i*120,-170],[i*144,170],4,'#fff');line([-330,0],[330,0],5,'#fff');blob(0,0,60,34,'rgba(255,255,255,0)',0,5);g.restore();
  meatRain(t,100,620,120,840,22);
  card('FOOTBALL FIELD','',360,170,eb(seg(t,10.2,10.5)),'#e3ffd2');gold('SIZE?',360,300,120,eb(seg(t,10.6,10.9)),-.04)}
function s6(u,d,t){blobBG('#ffe6b0','#f2b66a');
  const k=eo(seg(t,12.1,12.5));boxD(360,300+eo(seg(t,12.0,12.5))*420+Math.sin(t*8)*3,1.4,Math.sin(t*5)*.06*(1-k*.5),t>12.6);
  card('NO ORDER NEEDED','',360,1000-1000+130,eb(seg(t,13.1,13.4)),'#d6f0ff');
  gold('FREE DELIVERY',360,320,100,eb(seg(t,12.1,12.4)),-.05)}
function s7(u,d,t){meadow(t,600);fence(640);
  [[160,900,1,'#4a6a9a','cowboy'],[360,940,-1,'#8a4a6a','straw'],[560,900,-1,'#4a8a5a','top']].forEach(([x,y,dd,c,h],i)=>person(x,y,1.1,{dir:dd,coat:c,hat:h,mouth:'smile',stache:i==0,bob:Math.sin(t*5+i)*3,armUp:.5}));
  meatRain(t,20,700,100,800,6,.6);
  card('THE NEIGHBORS','',360,200,eb(seg(t,14.1,14.4)))}
function s8(u,d,t){blobBG('#d6e6ff','#9fb4d8');badge(360,520,2,Math.sin(t*4)*.08,0);
  gold('NO POLICE',360,250,130,eb(seg(t,16.3,16.6)),.03);
  line([200,370],[520,670],22,'#d01c1c');line([520,370],[200,670],22,'#d01c1c');
  g.save();g.translate(180+Math.min(1,u/1.2)*0,880);g.restore()}
function s9(u,d,t){meadow(t,560);fence(600);menSpoons(t,false);
  gold('THEY TASTED IT',360,200,100,eb(seg(t,17.1,17.4)),-.03);
  card('MUTTON?','',200,540,eb(seg(t,19.3,19.6)),'#ffe2d2');card('VENISON?','',520,540,eb(seg(t,19.8,20.1)),'#ffe2d2')}
function s10(u,d,t){blobBG('#ffe6b0','#f2b66a');
  const k=eo(seg(t,21.3,21.9));
  g.save();g.translate(360,780);g.scale(1+Math.sin(t*6)*.03,1+Math.sin(t*6)*.03);
  person(0,200,1.7,{coat:'#4a6a9a',hat:'cowboy',stache:1,mouth:'open',armUp:1,bob:Math.sin(t*6)*3});g.restore();
  meat(360,450-(1-k)*0,1.7+k*.5,Math.sin(t*8)*.3);
  card('EVERY PROBLEM','',360,170,eb(seg(t,21.3,21.6)),'#d6f0ff');
  gold('PUT IT IN YOUR MOUTH',360,290,86,eb(seg(t,22.6,22.9)),-.03)}
function s11(u,d,t){blobBG('#dff3ff','#a8c8e8');rrect(60,880,600,60,10,'#8a6a42',7);
  labcoat(210,880,1.2,{armUp:.8,bob:Math.sin(t*4)*2});scope(480,880,1.3,Math.sin(t*3)*.05);
  card('SCIENTISTS','',360,170,eb(seg(t,23.8,24.1)));gold('TESTED',360,330,130,eb(seg(t,24.1,24.4)),.03)}
function s12(u,d,t){blobBG('#dff3ff','#a8c8e8');rrect(40,900,640,60,10,'#8a6a42',7);
  labcoat(190,900,1.3,{point:.5,mouth:'open',bob:Math.sin(t*4)*2});scope(560,900,1.1,0);
  card('ONE DOCTOR SAID','',360,120,eb(seg(t,25.5,25.8)));
  g.save();g.translate(0,0);qmark(520,500,1.2,t);g.restore();
  card('LUNG?','',230,430,eb(seg(t,26.9,27.2)),'#ffe2d2');card('HORSE?','',230,540,eb(seg(t,27.9,28.2)),'#ffe2d2');card('BABY?','',230,650,eb(seg(t,28.6,28.9)),'#ffe2d2')}
function s13(u,d,t){meadow(t,560);fence(600);
  menSpoons(t,true);
  gold('VERY QUIET',360,230,130,eb(seg(t,31.2,31.5)),-.03);
  [[360,640]].forEach(a=>{});stamp('...',360,430,eb(seg(t,29.5,29.8)),.05)}
function s14(u,d,t){blobBG('#ffe6b0','#f2b66a');qmark(360,480,2.2,t);
  card('BEST EXPLANATION TODAY','',360,200,eb(seg(t,32.7,33.0)),'#d6f0ff')}
function s15(u,d,t){meadow(t);
  [[160,240,1],[420,170,-1],[580,330,1],[260,420,-1]].forEach(([x,y,dd],i)=>vulture(((x+t*60*dd+i*40)%820+820)%820-50,y+Math.sin(t*3+i)*14,1.1,t+i,dd));
  barn(160,860,.9);fence(900);womanF(540,940,1.1,{mouth:'shock',armUp:.8});
  gold('VULTURES',360,620,140,eb(seg(t,34.1,34.4)),.03);
  const k=seg(t,35.4,37.2);pukeArc(300,330,k);card('SCARED = PUKE','',360,760,eb(seg(t,35.0,35.3)),'#ecffd0')}
function s16(u,d,t){meadow(t);vulture(360+Math.sin(t*2)*30,330,1.8,t,1);
  stamp('NOT A MIRACLE',360,640,eb(seg(t,39.9,40.2))*.7,-.06)}
function s17(u,d,t){blobBG('#ecffd0','#b9c95a');
  vulture(360,380+Math.sin(t*5)*8,2,t,1);pukeArc(420,400,seg(t,41.0,41.6));
  gold('VULTURE PUKE',360,720,120,eb(seg(t,40.9,41.2)),-.04)}
function s18(u,d,t){blobBG('#e8dcc0','#b09a70');
  rrect(60,300,600,40,6,'#7a5a32',7);rrect(60,700,600,40,6,'#7a5a32',7);rrect(40,60,640,120,10,'#5a3a1e',7);
  card('UNIVERSITY','',360,120,eb(seg(t,43.6,43.9)),'#fff7e0');
  jar(360,700,2.2,t);jar(150,300,.9,t);jar(570,300,.9,t+1);
  card('STILL KEPT','',360,860,eb(seg(t,42.4,42.7)),'#ffe2d2');gold('HUNGRY?',360,520,120,eb(seg(t,44.9,45.2)),.03)}
function s19(u,d,t){blobBG('#e8dcc0','#b09a70');rrect(40,720,640,40,6,'#7a5a32',7);jar(360,720,2.2,t);
  const sw=Math.sin(t*3)*.03;g.save();g.translate(360,300);g.rotate(sw);card('NOBODY VOLUNTEERED','',0,0,eb(seg(t,45.7,46.0)),'#fff7e0');g.restore();}
