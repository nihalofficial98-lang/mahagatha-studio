/* EP06 The Pig Trial - Falaise 1386 */
/* ---- props ---- */
function cobbles(y0){grad(y0,H,'#a89c88','#7a6e5c');for(let i=0;i<40;i++){const x=rnd(i)*W,y=y0+20+rnd(i+7)*(H-y0-30);blob(x,y,26,10,'rgba(60,50,40,.28)',0,0)}}
function house(x,y,w,h,roof,t){rrect(x,y-h,w,h,3,'#e6d6b0',7);poly([[x-14,y-h+4],[x+w/2,y-h-w*.45],[x+w+14,y-h+4]],roof,7);
  for(let i=1;i<4;i++)line([x+i*w/4,y-h],[x+i*w/4,y],5,'#6a4a2a');line([x,y-h*.5],[x+w,y-h*.5],5,'#6a4a2a');
  rrect(x+w*.12,y-h*.9,w*.2,h*.22,3,'#7fb0cf',4);rrect(x+w*.66,y-h*.9,w*.2,h*.22,3,'#7fb0cf',4);rrect(x+w*.38,y-h*.38,w*.24,h*.38,[14,14,0,0],'#5a3a22',5)}
function townSquare(t,pigX){grad(0,780,'#9ed4ee','#fff1c4');for(let i=0;i<3;i++)blob(((i*300+t*10)%900)-90,140+i*60,80,24,'rgba(255,255,255,.85)',0,0);
  castle(560,640,.75);house(-30,800,260,300,'#a8483a');house(470,800,270,260,'#6a7a9a');house(190,800,190,200,'#b8762a');cobbles(790);
  blob(360,860,70,20,'#8a8a82',0,6);rrect(300,800,120,60,6,'#a8a8a0',6);line([310,800],[310,740],7,INK);line([410,800],[410,740],7,INK);line([300,742],[420,742],8,INK);
  line([0,300],[W,300],3,'rgba(0,0,0,0)')}
function fbill(x,y,s,t){g.save();g.translate(x,y);g.rotate(Math.sin(t*3)*.05);g.scale(s,s);rrect(-130,-170,260,340,8,'#f6f0dc',7);
  font(40,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('FOOD BILL',0,-130);line([-110,-100],[110,-100],5,INK);
  [['HAY','2'],['SLOP','3'],['MORE SLOP','4'],['BEER?','1']].forEach(([a,b],i)=>{font(26,900);g.textAlign='left';g.fillText(a,-108,-60+i*44);g.textAlign='right';g.fillText(b+' sous',108,-60+i*44)});
  line([-110,100],[110,100],5,INK);font(34,900);g.textAlign='center';g.fillText('PAY UP, TOWN',0,134);g.restore()}
function jailer(x,y,s,t,o={}){person(x,y,s,{coat:'#6a4a2a',pants:'#3a2a1a',hair:'#3a2a1a',mouth:'smirk',brow:-.5,armUp:o.up||0,point:o.point||0,bob:Math.sin(t*4)*3,hat:'cap'})}
function judge(x,y,s,t,o={}){person(x,y,s,{coat:'#1f1f28',pants:'#111',hair:'#eeeeee',glasses:1,mouth:o.mouth||'grim',brow:-.6,armUp:o.armUp||0,point:o.point||0,bob:Math.sin(t*3)*2,hat:null})}
function bench(x,y,w,h){rrect(x-w/2,y-h,w,h,10,'#7a4a26',8);for(let i=1;i<4;i++)line([x-w/2+i*w/4,y-h+10],[x-w/2+i*w/4,y-10],4,'rgba(0,0,0,.25)');rrect(x-w/2-14,y-h-18,w+28,28,8,'#9a6636',7)}
function courtBG(){grad(0,H,'#d9c7a0','#b49c6c');for(let i=0;i<5;i++)rrect(30+i*140,200,50,640,4,'#efe3c6',5);grad(840,H,'#8a6a42','#6a4a2a')}
function sowSad(x,y,s,t,o={}){pig(x,y,s,Object.assign({t,dir:o.dir||1},o))}
function jacket(x,y,s,col='#3a5aa8'){g.save();g.translate(x,y);g.scale(s,s);
  poly([[-40,-60],[-80,-10],[-62,24],[-40,0],[-40,80],[40,80],[40,0],[62,24],[80,-10],[40,-60],[16,-72],[-16,-72]],col,7);
  line([0,-66],[0,80],5,INK);[0,28,56].forEach(by=>blob(-10,by,5,5,'#ffd23c',0,3));poly([[-16,-72],[0,-40],[-30,-62]],'#c9d6f0',4);poly([[16,-72],[0,-40],[30,-62]],'#c9d6f0',4);g.restore()}
function pigJ(x,y,s,t,o={}){pig(x,y,s,Object.assign({t,dir:1},o));g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);
  rrect(-38,-108,76,64,14,'#3a5aa8',6);line([0,-108],[0,-44],4,INK);[-74+30,-60+30].forEach(()=>0);blob(-8,-92,4,4,'#ffd23c',0,2);blob(-8,-72,4,4,'#ffd23c',0,2);
  rrect(40,-112,22,26,4,'#2a4a98',5);g.restore()}
function glove(x,y,s,rot){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);
  rrect(-34,40,68,50,10,'#6a4a2a',6);rrect(-38,10,76,44,10,'#c9a46a',6);
  [[-28,-48],[-10,-58],[10,-56],[27,-44]].forEach(([fx,fy])=>rrect(fx-9,fy,18,64,9,'#c9a46a',5));rrect(30,14,26,18,8,'#c9a46a',5);
  for(let i=0;i<4;i++)blob(-24+i*16,60,2,2,'rgba(0,0,0,.3)',0,0);g.restore()}
function executioner(x,y,s,t,o={}){person(x,y,s,{coat:'#2a2a2e',pants:'#1a1a1e',hair:null,mouth:'smirk',brow:-.4,point:o.point||0,armUp:o.armUp||0,bob:Math.sin(t*4)*3});
  g.save();g.translate(x,y);g.scale(s,s);poly([[-52,-264],[-52,-318],[0,-338],[52,-318],[52,-264],[30,-290],[-30,-290]],'#1a1a1e',6);
  [-1,1].forEach(k=>blob(k*18,-266,10,6,'#fff',0,0));g.restore()}
function cardBudget(x,y,sc,rot){g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);rrect(-150,-60,300,120,12,'#f6f0dc',7);
  font(64,900);g.fillStyle='#1d6a3a';g.textAlign='center';g.textBaseline='middle';g.fillText('BUDGET',0,-8);font(28,900);g.fillStyle=INK;g.fillText('line 14: gloves, new',0,38);g.restore()}
function scalesJ(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);const tilt=Math.sin(t*2)*.04;line([0,0],[0,-260],14,INK);line([0,0],[0,-260],8,'#c9a050');rrect(-70,-8,140,24,8,'#8a6a3a',6);
  g.save();g.translate(0,-250);g.rotate(tilt);line([-150,0],[150,0],12,INK);line([-150,0],[150,0],6,'#c9a050');
  [-1,1].forEach(k=>{line([k*150,0],[k*110,90],4,INK);line([k*150,0],[k*190,90],4,INK);g.beginPath();g.ellipse(k*150,96,60,14,0,0,Math.PI);g.fillStyle='#c9a050';g.fill();stroke(6);g.stroke()});g.restore();g.restore()}
function gallowsWall(t,sw){grad(0,H,'#f3c488','#d89a58');rrect(0,200,W,720,0,'#f0d8a0',0);for(let i=0;i<9;i++)line([0,260+i*80],[W,260+i*80],2,'rgba(90,70,40,.15)');
  const S='rgba(40,24,40,.82)';line([210,880],[210,360],26,S);line([210,380],[500,380],24,S);line([210,470],[290,380],16,S);
  g.save();g.translate(480,382);g.rotate(sw*Math.sin(t*2.2)*.12);line([0,0],[0,150],7,S);
  g.fillStyle=S;g.beginPath();g.ellipse(0,215,64,40,0,0,7);g.fill();g.beginPath();g.ellipse(-52,200,26,22,0,0,7);g.fill();
  poly([[-70,172],[-60,150],[-48,176]],S,0);g.beginPath();g.ellipse(6,262,6,16,0,0,7);g.ellipse(-30,262,6,16,0,0,7);g.ellipse(34,262,6,16,0,0,7);g.fill();g.restore();
  grad(880,H,'#a89c88','#7a6e5c')}
function cow(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);const t=o.t||0;
  [[-44],[-22],[26],[46]].forEach(([lx])=>{line([lx,-50],[lx,-4],14,INK);line([lx,-50],[lx,-4],8,'#f4f4f0')});
  blob(0,-84,70,44,'#f4f4f0',0,6);blob(-24,-92,18,14,'#2a2a2e',0,0);blob(20,-70,16,12,'#2a2a2e',0,0);
  blob(72,-96,30,26,'#f4f4f0',0,6);blob(96,-86,16,13,'#f0b8c0',0,5);line([60,-122],[54,-138],6,'#e8e0c0');line([84,-122],[90,-138],6,'#e8e0c0');
  g.beginPath();g.arc(70,-104,5,0,7);g.fillStyle=INK;g.fill();blob(48,-100,10,15,'#2a2a2e',.4,3);
  g.beginPath();g.moveTo(-68,-96);g.quadraticCurveTo(-92,-80+Math.sin(t*6)*8,-84,-50);g.lineWidth=6;g.strokeStyle=INK;g.stroke();g.restore()}
function weevil(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);const t=o.t||0;
  for(let i=0;i<3;i++){const lx=-14+i*14;line([lx,-8],[lx-6,6+Math.sin(t*14+i)*3],4,INK)}
  blob(0,-20,30,20,'#6a4a22',0,5);blob(30,-24,14,12,'#8a6232',0,4);g.beginPath();g.moveTo(40,-26);g.quadraticCurveTo(66,-30,70,-12);g.lineWidth=5;g.strokeStyle=INK;g.stroke();
  g.beginPath();g.arc(34,-28,3.5,0,7);g.fillStyle=INK;g.fill();line([-6,-38],[-6,-2],3,'rgba(0,0,0,.3)');g.restore()}
function hanger(x,y,s,t){g.save();g.translate(x,y);g.rotate(Math.sin(t*1.6)*.03);g.scale(s,s);
  line([0,-200],[0,-160],8,INK);g.beginPath();g.arc(0,-216,20,Math.PI*.1,Math.PI*1.65);g.lineWidth=8;g.strokeStyle=INK;g.stroke();
  line([0,-160],[-110,-100],10,INK);line([0,-160],[110,-100],10,INK);line([0,-160],[-110,-100],5,'#c9a050');line([0,-160],[110,-100],5,'#c9a050');
  g.translate(0,-70);g.scale(1.45,1.3);jacket(0,0,1);g.restore()}
function speech(x,y,w,h,txt,sc){if(sc<=0)return;g.save();g.translate(x,y);g.scale(sc,sc);rrect(-w/2,-h/2,w,h,24,'#fff',6);poly([[-20,h/2-2],[-40,h/2+36],[10,h/2-2]],'#fff',6);rrect(-w/2+4,h/2-8,40,12,0,'#fff',0);font(58,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,2);g.restore()}
function tinyLawyer(x,y,s,t){person(x,y,s,{coat:'#1a1a22',pants:'#111',hair:'#ddd',glasses:1,mouth:'smirk',brow:-.5,bob:Math.sin(t*6)*2,hat:null});
  g.save();g.translate(x,y);g.scale(s,s);rrect(40,-100,60,44,6,'#7a4a26',6);rrect(60,-112,20,14,4,'#7a4a26',4);g.restore()}

/* ---- HOOK ---- */
const HSH=[[0,2.56,h1],[2.56,99,h2]];
function h1(u,d,t){courtBG();bench(360,930,520,200);judge(360,760,1.0,t,{point:.5});
  gavel(560,520+Math.sin(t*10)*0,-.9+Math.abs(Math.sin(t*5))*.7);
  sowSad(180,1000,1.3,t,{});
  gold('PIG',360,240,200,eb(seg(t,1.24,1.5)),-.04);gold('MURDER',360,400,150,eb(seg(t,1.76,2.04)),.03);card('A COURT IN FRANCE','',360,130,eb(seg(t,.0,.25)),'#fff7e0')}
function h2(u,d,t){blobBG('#d8e8ff','#f3d9ff');for(let i=0;i<10;i++)blob(60+i*66,140+((i*53)%60),34,16,'rgba(255,255,255,.7)',0,0);
  const k=eo(seg(t,2.56,3.2));pigJ(360,860+(1-k)*0,2.2,t,{dir:1});jacket(150,500+Math.sin(t*3)*6,1.2*(1-.0));
  gold('LITTLE JACKET',360,210,120,eb(seg(t,3.06,3.34)),-.03);card('DRESSED HER FIRST','',360,340,eb(seg(t,2.56,2.84)),'#ffe27a')}

/*STORY*/
const SH=[[0,2.42,s1],[2.42,5.18,s2],[5.18,8.04,s3],[8.04,10.7,s4],[10.7,13.12,s5],[13.12,15.16,s6],[15.16,17.78,s7],[17.78,20.72,s8],[20.72,24.1,s9],[24.1,25.84,s10],[25.84,27.36,s11],[27.36,30.68,s12],[30.68,32.76,s13],[32.76,35.94,s14],[35.94,38.74,s15],[38.74,40.9,s16],[40.9,44.72,s17],[44.72,99,s18]];
function s1(u,d,t){townSquare(t);
  gold('FALAISE',360,200,160,eb(seg(t,.08,.36)),-.03);card('FRANCE','',360,330,eb(seg(t,.58,.86)),'#fff7e0');gold('1386',360,470,150,eb(seg(t,1.16,1.44)),.03);
  person(130+Math.sin(t*2)*10,1000,.9,{coat:'#8a3a2a',pants:'#4a3a2a',mouth:'flat',walk:t*5,hat:'floppy'});person(580,1000,.9,{coat:'#3a6a4a',pants:'#3a2a1a',dir:-1,mouth:'flat',walk:t*5+2,hat:'straw'})}
function s2(u,d,t){townSquare(t);
  sowSad(190+Math.sin(t*5)*4,980,2.0,t,{});
  rrect(450,860,200,90,16,'#c9a46a',7);poly([[440,860],[550,780],[660,860]],'#a8483a',6);blob(550,900,24,24,'#f6dcae',0,5);
  gold('A SOW',360,210,170,eb(seg(t,2.52,2.8)),-.03);card('A TERRIBLE ACCIDENT','',360,340,eb(seg(t,2.78,3.06)),'#fff7e0');card('TOWN DECIDES','',360,430,eb(seg(t,4.04,4.32)),'#ffe27a')}
function s3(u,d,t){grad(0,H,'#6a6a78','#3a3a46');for(let i=0;i<12;i++)line([0,200+i*80],[W,200+i*80],2,'rgba(0,0,0,.15)');
  sowSad(380,980,2.1,t,{});
  const k=eo(seg(t,6.16,6.7));bars(k);
  const c=eb(seg(t,5.3,5.6));cuffs(240,720,1.2*c,t);
  gold('ARRESTED',360,200,150,eb(seg(t,5.3,5.58)),-.03);card('JAIL','',360,340,eb(seg(t,6.62,6.9)),'#ffe27a');card('LIKE ANY PRISONER','',360,440,eb(seg(t,7.26,7.54)),'#fff7e0')}
function s4(u,d,t){blobBG('#ffe9b8','#e8c488');rrect(40,880,640,40,6,'#6a4a2a',7);
  jailer(150,940,1.0,t,{point:.7});fbill(470,640,1.0,t);
  sowSad(560,935,.9,t,{dir:-1,chew:1});
  gold('FOOD BILL',360,200,150,eb(seg(t,8.94,9.22)),.03);card('THE JAILER','',200,330,eb(seg(t,8.24,8.52)),'#fff7e0');card('TOWN PAYS','',500,1060-100,eb(seg(t,9.42,9.7)),'#ffe27a')}
function s5(u,d,t){courtBG();bench(360,940,560,230);judge(360,780,1.1,t,{armUp:.2});
  const sw=Math.abs(Math.sin(t*4));gavel(570,560,-1.2+Math.min(1,seg(t,10.7,11.1))*0+sw*.9);
  card('A REAL TRIAL','',360,150,eb(seg(t,11.54,11.82)),'#fff7e0');gold('REAL JUDGE',360,300,130,eb(seg(t,12.36,12.64)),-.03)}
function s6(u,d,t){courtBG();bench(360,940,520,200);judge(150,880,1.0,t,{point:.8,mouth:'open'});
  sowSad(530,980,1.6,t,{dir:-1});speech(420,560,340,120,'EXPLAIN!',eb(seg(t,13.26,13.56)));
  card('SPEAK','',360,150,eb(seg(t,13.94,14.22)),'#ffe27a');gold('???',530,720,150,eb(seg(t,14.28,14.56)),.05)}
function s7(u,d,t){courtBG();rrect(60,820,250,40,6,'#7a4a26',7);rrect(90,860,34,100,4,'#7a4a26',6);rrect(250,860,34,100,4,'#7a4a26',6);font(34,900);g.fillStyle=INK;g.textAlign='center';g.fillText('LAWYER',185,800);
  sowSad(500,980,1.7,t,{dir:-1});
  gold('NO LAWYER',360,200,150,eb(seg(t,15.88,16.16)),-.03);gold('NO ANSWER',360,340,130,eb(seg(t,16.68,16.96)),.03);speech(470,600,150,100,'...',eb(seg(t,16.2,16.5)))}
function s8(u,d,t){courtBG();bench(360,940,540,220);judge(360,780,1.1,t,{armUp:.8});
  sowSad(160,1000,1.2,t,{});
  stamp('GUILTY',360,520,eb(seg(t,17.96,18.24))*1.1,-.08);card('AN EYE FOR AN EYE','',360,150,eb(seg(t,19.54,19.82)),'#ffe27a');card('THE PUNISHMENT','',360,250,eb(seg(t,18.78,19.06)),'#fff7e0')}
function s9(u,d,t){blobBG('#ffe9b8','#e8c488');scalesJ(360,1000,1.35,t);
  person(150,830+Math.sin(t*2)*6,.5,{coat:'#8a3a2a',mouth:'open',brow:1,hat:null});
  pig(540,830+Math.sin(t*2+1)*6,.8,{dir:-1,t});
  gold('SAME WAY',360,200,150,eb(seg(t,22.38,22.66)),-.03);card('SHE HURT A PERSON','',360,320,eb(seg(t,20.88,21.16)),'#fff7e0');card('FIRST, THEN HANGED','',360,420,eb(seg(t,23.48,23.76)),'#ffe27a')}
function s10(u,d,t){blobBG('#d8e8ff','#e8d4f6');const k=eo(seg(t,24.5,25.3));pig(360,900,2.3,{t});
  g.save();g.globalAlpha=k;jacket(360,500-(1-k)*200,1.3);g.restore();
  gold('HUMAN JACKET',360,200,120,eb(seg(t,25.08,25.36)),-.03);card('DRESSED HER','',360,320,eb(seg(t,24.56,24.84)),'#fff7e0')}
function s11(u,d,t){gallowsWall(t,eb(seg(t,25.9,26.4)));
  card('THE TOWN SQUARE','',360,200,eb(seg(t,26.34,26.62)),'#fff7e0');gold('HANGED',360,1060-130,110,eb(seg(t,25.84,26.12)),.03);
  [[100,960],[620,960]].forEach(([px,py],i)=>person(px,py,.7,{coat:['#8a3a2a','#3a6a4a'][i],mouth:'flat',hat:i?'straw':'floppy',dir:i?-1:1}))}
function s12(u,d,t){blobBG('#c8d8e8','#a8b8c8');cobbles(900);executioner(190,960,1.0,t,{point:.6});
  glove(480+Math.sin(t*3)*8,560,1.8,Math.sin(t*3)*.06);
  gold('NEW GLOVES',360,200,140,eb(seg(t,28.64,28.92)),-.03);card('THE EXECUTIONER','',360,330,eb(seg(t,27.4,27.68)),'#fff7e0');cardBudget(480,840,eb(seg(t,29.46,29.8))*.9,.06)}
function s13(u,d,t){blobBG('#ffe9b8','#e8c488');rrect(70,300,580,640,10,'#f6f0dc',7);font(40,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('TOWN BUDGET',360,350);line([100,380],[620,380],5,INK);
  [['HAY','10'],['ROOF','25'],['GLOVES','12']].forEach(([a,b],i)=>{const y=450+i*110;font(32,900);g.textAlign='left';g.fillStyle=INK;g.fillText(a,110,y);g.fillText(b,470,y);line([100,y+36],[620,y+36],3,'rgba(43,26,16,.4)')});
  g.save();g.translate(360,760);g.rotate(.0);const k=eb(seg(t,31.74,32.04));if(k>0){g.scale(k,k);g.beginPath();g.ellipse(0,0,280,38,0,0,7);g.strokeStyle='#d01c1c';g.lineWidth=8;g.stroke()}g.restore();
  gold('BUDGET LINE',360,170,130,eb(seg(t,31.8,32.08)),-.03);card('EVEN A PIG','',360,230+40,eb(seg(t,31.04,31.3)),'#ffe27a')}
function s14(u,d,t){blobBG('#d8ecff','#a8c4e8');
  for(let i=0;i<5;i++){const x=90+i*135;[pig,cow,rat,pig,cow][i](x,720+Math.sin(t*3+i)*5,i==2?1.0:.9,{t,dir:1})}
  const n=Math.floor(85*eo(seg(t,33.2,34.4)));gold(n+'+',360,330,230,eb(seg(t,33.78,34.06)),-.03);gold('ANIMAL TRIALS',360,500,100,eb(seg(t,34.38,34.66)),.03);card('HISTORIANS COUNT','',360,150,eb(seg(t,32.76,33.04)),'#fff7e0');card('EUROPE','',360,880,eb(seg(t,35.24,35.52)),'#ffe27a')}
function s15(u,d,t){courtBG();rrect(40,780,640,30,6,'#7a4a26',7);
  cow(160,1000,1.0,{t});cow(330,1000,.9,{t:t+1});
  for(let i=0;i<4;i++)rat(470+(i%2)*120,980-Math.floor(i/2)*70,.8,{t:t+i});
  for(let i=0;i<5;i++)weevil(120+i*130,820-((i%2)*50),.8,{t:t+i});
  card('COWS','',160,160,eb(seg(t,35.94,36.22)),'#fff7e0');card('RATS','',360,160,eb(seg(t,36.44,36.72)),'#fff7e0');card('INSECTS','',560,160,eb(seg(t,37.02,37.3)),'#fff7e0');gold('SUMMONED',360,310,150,eb(seg(t,37.7,37.98)),-.03)}
function s16(u,d,t){courtBG();bench(360,940,520,200);
  weevil(200,880,2.2,{t,dir:1});tinyLawyer(540,960,1.0,t);
  gold('WEEVILS',360,200,160,eb(seg(t,38.86,39.14)),-.03);card('GOT A LAWYER','',360,330,eb(seg(t,40.16,40.44)),'#ffe27a');speech(520,470,200,90,'OBJECTION',eb(seg(t,40.5,40.8))*.6)}
function s17(u,d,t){blobBG('#6a6a78','#3a3a46');bars(1);
  person(250,980,1.1,{coat:'#8a6a4a',pants:'#4a3a2a',mouth:'grim',brow:1,hat:null,bob:Math.sin(t*3)*3});
  gold('1386',360,190,160,eb(seg(t,41.7,41.98)),-.03);card('HUMANS GOT WORSE','',360,330,eb(seg(t,43.16,43.44)),'#ffe27a');card('THAN THIS PIG','',360,420,eb(seg(t,43.96,44.24)),'#fff7e0')}
function s18(u,d,t){blobBG('#e8d4f6','#d8e8ff');rrect(100,330,520,16,6,'#7a4a26',7);line([200,346],[200,330],6,INK);
  hanger(360,560+Math.sin(t*1.6)*3,1.5,t);rrect(80,1000-60,0,0,0,'#000',0);
  card('NONE OF THEM','',360,170,eb(seg(t,44.8,45.08)),'#fff7e0');gold('A JACKET',360,300,140,eb(seg(t,45.5,45.78)),.03);card('ONLY THE PIG','',360,880,eb(seg(t,46.1,46.4)),'#ffe27a')}
