/* EP05 The Rabbit Attack */
function rabbit(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);const t=o.t||0,C=o.col||'#f4efe6',E='#f2a9b8';
  const hp=o.hop?Math.abs(Math.sin(t*o.hop))*18:0;g.translate(0,-hp);
  blob(-44,-44,17,17,'#fff',0,5); // tail
  blob(-6,-12,22,11,C,0,5);blob(34,-8,18,9,C,0,5); // feet
  blob(0,-46,48,38,C,0,6); // body
  [-1,1].forEach((k,i)=>{g.save();g.translate(30+k*8,-98);g.rotate(k*.18+Math.sin(t*(o.hop||3)+i)*.12);blob(0,-30,10,34,C,0,5);blob(0,-30,5,24,E,0,0);g.restore()});
  blob(38,-76,30,27,C,0,6); // head
  g.beginPath();g.arc(48,-82,5.5,0,7);g.fillStyle=INK;g.fill();g.beginPath();g.arc(50,-84,1.8,0,7);g.fillStyle='#fff';g.fill();
  blob(64,-70,6,5,'#e0607a',0,3);line([60,-62],[52,-58],3,INK);blob(46,-64,7,5,'rgba(240,130,150,.6)',0,0);
  if(o.angry){line([40,-96],[58,-88],5,INK)}
  if(o.hat)hat(38,-76,22,o.hat);
  g.restore()}
function meadow(t,hz=470){grad(0,hz,'#8fd6f2','#e6f8ff');g.fillStyle='#ffe88a';g.beginPath();g.arc(590,150,56,0,7);g.fill();stroke(5);g.stroke();
  blob(140,hz-20,230,50,'#7cc36a',0,0);blob(560,hz-14,260,40,'#6fb85c',0,0);grad(hz,H,'#6fcf5a','#3f9a3a');
  for(let i=0;i<40;i++){const x=rnd(i)*W,y=hz+30+rnd(i+7)*(H-hz-60),sw=Math.sin(t*3+i)*3;line([x,y],[x+sw,y-16],3,'#2f7a2c');line([x+6,y],[x+6+sw,y-12],3,'#2f7a2c')}
  for(let i=0;i<9;i++){const x=rnd(i+40)*W,y=hz+60+rnd(i+50)*(H-hz-200);blob(x,y,6,6,['#fff','#ffd23c','#ff7a9a'][i%3],0,2)}}
function napoleon(x,y,s,o={}){person(x,y,s,{coat:'#2a4a9a',pants:'#f2f2ea',hat:'bicorne',epaul:1,medal:1,mouth:o.mouth||'smile',brow:o.brow||0,walk:o.walk||0,armUp:o.armUp||0,bob:o.bob||0,dir:o.dir||1,look:o.look,point:o.point})}
function berthier(x,y,s,o={}){person(x,y,s,{coat:'#7a2a3a',pants:'#2a2a33',hat:'shako',epaul:1,stache:1,mouth:o.mouth||'smile',bob:o.bob||0,armUp:o.armUp||0,point:o.point||0,dir:o.dir||1,walk:o.walk||0})}
function hunter(x,y,s,o={}){person(x,y,s,{coat:'#4a7a3a',pants:'#6a4a2a',hat:'cap',mouth:o.mouth||'shock',brow:1,walk:o.walk||0,dir:o.dir||1,bob:o.bob||0,armUp:o.armUp||0})}
function carriage(x,y,s,t,o={}){g.save();g.translate(x,y+(o.bounce||0));g.scale(s*(o.dir||1),s);
  rrect(-130,-170,230,120,24,'#8a1a1a',7);rrect(-110,-150,70,60,10,'#bfe4f2',5);rrect(-20,-150,70,60,10,'#bfe4f2',5);line([-130,-120],[100,-120],6,'#ffd23c');
  rrect(-150,-60,270,16,6,'#3a2a20',6);
  [-80,60].forEach(wx=>{g.save();g.translate(wx,-30);g.rotate((o.spin||0)*(1));blob(0,0,36,36,'#5a3a1a',0,7);blob(0,0,8,8,'#ffd23c',0,3);for(let i=0;i<6;i++){const a=i*Math.PI/3;line([0,0],[Math.cos(a)*34,Math.sin(a)*34],4,INK)}g.restore()});
  g.restore()}
function memoirDesk(t,x,y){rrect(x-230,y,460,40,8,'#7a4a24',7);rrect(x-200,y+40,30,150,6,'#5a3a1a',6);rrect(x+170,y+40,30,150,6,'#5a3a1a',6);
  rrect(x-90,y-24,180,28,4,'#f4f0e2',5);rrect(x-90,y-50,180,28,4,'#e8dcb8',5);
  const k=Math.sin(t*8)*10;line([x+60,y-26+k],[x+120,y-120],8,INK);line([x+60,y-26+k],[x+120,y-120],4,'#f4f0e2');}
function oldGeneral(x,y,s,t){person(x,y,s,{coat:'#3a3a60',pants:'#2a2a33',beard:1,hair:'#d8d8d0',mouth:'smile',point:.2,bob:Math.sin(t*3)*2,glasses:1,skin:'#efd2a8'})}
function crate(x,y,s,open,t){g.save();g.translate(x,y);g.scale(s,s);rrect(-90,-80,180,80,6,'#b88a4a',7);for(let i=-2;i<=2;i++)line([i*34,-78],[i*34,-4],4,'#7a5a2a');
  g.save();g.translate(-90,-80);g.rotate(-open*1.3);rrect(0,-14,180,16,4,'#c9a060',6);g.restore();g.restore()}
function bubble(x,y,w,h){g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fillStyle='#fff';g.fill();stroke(6);g.stroke();blob(x-w*.5,y+h+16,12,12,'#fff',0,5);blob(x-w*.7,y+h+40,7,7,'#fff',0,4)}
function carrot(x,y,s,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);poly([[-16,-10],[16,-10],[0,60]],'#ff8a1f',5);for(let i=-1;i<=1;i++)line([i*8,-10],[i*14,-40],7,'#2f9a3a');g.restore()}
function scroll(x,y,s,rot){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);rrect(-110,-70,220,140,10,'#f4ead0',6);blob(-110,0,14,70,'#e3d4a8',0,5);blob(110,0,14,70,'#e3d4a8',0,5);for(let i=0;i<4;i++)line([-80,-36+i*22],[80-(i%2)*30,-36+i*22],5,'rgba(43,26,16,.4)');blob(70,44,16,16,'#c4161c',0,4);g.restore()}
function spark(x,y,r,col='#ffd23c'){g.fillStyle=col;g.beginPath();for(let i=0;i<10;i++){const a=i/10*6.283;g.lineTo(x+Math.cos(a)*(i%2?r*.45:r),y+Math.sin(a)*(i%2?r*.45:r))}g.closePath();g.fill();stroke(4);g.stroke()}
function bulb(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);for(let i=0;i<8;i++){const a=i/8*6.283;line([Math.cos(a)*54,Math.sin(a)*54],[Math.cos(a)*(70+Math.sin(t*14)*6),Math.sin(a)*(70+Math.sin(t*14)*6)],6,'#ffb800')}blob(0,0,40,40,'#fff3a0',0,6);rrect(-16,36,32,26,5,'#9a9a9a',5);g.restore()}

/* ---------------- HOOK (no name allowed) ---------------- */
const HSH=[[0,1.9,h1],[1.9,99,h2]];
function h1(u,d,t){meadow(t);const k=eo(seg(u,0,.4));napoleon(360,1010-(1-k)*120,1.05,{mouth:'smile',bob:Math.sin(t*5)*3,armUp:.4});
  [0,1].forEach(i=>{spark(150+i*420,470+Math.sin(t*6+i)*8,26)});
  card('GREATEST GENERAL IN EUROPE',0,360,250,eb(seg(t,.08,.4)),'#ffe27a');
  gold('UNBEATEN',360,400,120,eb(seg(t,.94,1.2)),-.04)}
function h2(u,d,t){meadow(t);const run=t*9;
  napoleon(250+Math.sin(t*14)*3,980,.9,{mouth:'shock',brow:1,walk:run,dir:-1,bob:Math.sin(run)*4});
  for(let i=0;i<9;i++){const bx=620+(i%3)*80+Math.floor(i/3)*30-((u*60)%40),by=800+Math.floor(i/3)*70;rabbit(bx-u*50,by,.62,{dir:-1,t:t+i*.3,hop:11,angry:1})}
  gold('CHASED OFF',360,240,130,eb(seg(t,1.44,1.7)),.03);
  gold('BY RABBITS',360,380,140,eb(seg(t,3.1,3.36)),-.03)}
/*STORY*/
const SH=[[0,1.72,s1],[1.72,3.86,s2],[3.86,5.4,s3],[5.4,6.86,s4],[6.86,8.58,s5],[8.58,11.0,s6],[11.0,13.18,s7],[13.18,14.9,s8],[14.9,16.32,s9],[16.32,18.08,s10],[18.08,20.02,s11],[20.02,22.02,s12],[22.02,23.42,s13],[23.42,27.04,s14],[27.04,29.48,s15],[29.48,31.58,s16],[31.58,33.84,s17],[33.84,36.68,s18],[36.68,38.92,s19],[38.92,43.04,s20],[43.04,99,s21]];
function s1(u,d,t){blobBG('#ffe9b8','#ffc87a');calendar(360,640+Math.sin(t*3)*6,1807);gold('JULY',360,330,150,eb(seg(t,.26,.5)),-.04);gold('1807',360,960-120,120,eb(seg(t,.5,.8)),.03)}
function s2(u,d,t){blobBG('#c8e4ff','#f0f8ff');scroll(360,520+Math.sin(t*3)*8,1.6,-.05);napoleon(360,1000,1,{mouth:'smile',armUp:.5,bob:Math.sin(t*4)*3});
  card('NAPOLEON','',360,150,eb(seg(t,1.72,2.0)),'#ffe27a');gold('PEACE',360,290,140,eb(seg(t,2.78,3.0)),-.03);card('RUSSIA',0,560,640,eb(seg(t,3.32,3.6)));line([220,440],[500,500],1,INK)}
function s3(u,d,t){blobBG('#ffd9ec','#ffb3d1');for(let i=0;i<7;i++)heart(90+i*90,300+((t*60+i*70)%500)*-.4+300+Math.sin(t*3+i)*10,.8+((i%3)*.2),'#e0405a');
  napoleon(360,1000,1.15,{mouth:'smile',armUp:.8,bob:Math.sin(t*6)*5});gold('GREAT MOOD',360,200,120,eb(seg(t,4.52,4.8)),.03)}
function s4(u,d,t){blobBG('#d8e8d0','#a8c8a0');berthier(360,1010,1.1,{mouth:'smile',point:.6,bob:Math.sin(t*4)*3});
  card('CHIEF OF STAFF',0,360,150,eb(seg(t,5.52,5.82)),'#ffe27a');card('BERTHIER',0,360,260,eb(seg(t,6.38,6.64)))}
function s5(u,d,t){meadow(t);berthier(220,1010,1,{mouth:'smile',point:.8,bob:Math.sin(t*5)*3});bulb(260,520,1,t);rabbit(540,900,1.6,{t,hop:4});
  gold('RABBIT HUNT',360,230,120,eb(seg(t,7.7,7.95)),-.03)}
function s6(u,d,t){blobBG('#f3e0b8','#d9b878');crate(210,1000,1.4,eb(seg(t,8.6,9.6))*.0,t);
  for(let i=0;i<4;i++)rabbit(150+i*70,900-((i*37)%30),.55+0,{t:t+i,hop:5,col:i%2?'#e8dcc8':'#f4efe6'});
  person(560,1010,.95,{coat:'#7a6a38',hat:'straw',mouth:'smile',point:.5,bob:Math.sin(t*4)*3});card('FARMERS',0,560,560,eb(seg(t,10.3,10.6)));
  gold('A FEW HUNDRED',360,200,100,eb(seg(t,9.32,9.6)),-.03)}
function s7(u,d,t){blobBG('#fff2c8','#f6d98a');const n=Math.floor(60*eo(seg(t,11.0,13.0)));for(let i=0;i<n;i++){const x=50+(i%10)*68+(Math.floor(i/10)%2)*30,y=470+Math.floor(i/10)*70;rabbit(x,y+Math.sin(t*6+i)*3,.38,{t:t+i*.2})}
  gold('3,000',360,250,190,eb(seg(t,12.06,12.4)),.03);card('SOME STORIES SAY',0,360,120,eb(seg(t,11.4,11.7)))}
function s8(u,d,t){blobBG('#ffd0c8','#ff9a8a');napoleon(240,1000,1,{mouth:'shock',brow:1});rabbit(520,920,1.5,{t,hop:3});
  bulb(360,420,.7,t);stamp('PROBLEM',360,260,eb(seg(t,14.06,14.4))*.8,-.06);card('ONE SMALL',0,360,120,eb(seg(t,13.46,13.75)))}
function s9(u,d,t){blobBG('#bfe4ff','#e6f8ff');rrect(80,420,560,360,8,'#b0442a',7);poly([[60,420],[360,230],[660,420]],'#8a3220',7);rrect(300,560,120,220,6,'#5a2a1a',6);grad(780,H,'#7acb5a','#4a9a3a');
  rabbit(190,1000,1.7,{t,hop:3});rabbit(520,960,1.3,{t:t+1,hop:4,dir:-1});gold('FARM RABBITS',360,140,100,eb(seg(t,15.18,15.5)),-.03)}
function s10(u,d,t){meadow(t);const k=(u*160);hunter(130+Math.sin(t*10)*2,1010,1,{mouth:'shock',walk:0,bob:Math.sin(t*14)*3});
  for(let i=0;i<4;i++)rabbit(480+i*70+k*.8,900-i*50,.8,{t:t+i,hop:12,dir:1});
  card('WILD RABBITS',0,360,160,eb(seg(t,16.54,16.84)),'#ffe27a');card('RUN AWAY',0,360,270,eb(seg(t,17.06,17.3)),'#ffb0a0')}
function s11(u,d,t){blobBG('#e6f8c8','#bde890');rabbit(240,1000,2.2,{t,hop:3});bubble(480,440,170,130);
  rrect(420,410,120,60,30,'#f6d28a',5);blob(480,420,50,18,'#c4161c',0,4);carrot(530,470,1,.9);
  gold('DINNER?',360,200,140,eb(seg(t,19.32,19.6)),.03);card('FARM RABBITS THINK',0,360,120,eb(seg(t,18.36,18.66)))}
function s12(u,d,t){meadow(t);const o=eb(seg(t,20.4,20.9));crate(160,720,1.3,o,t);
  for(let i=0;i<8;i++){const a=seg(t,20.66+i*.1,22);rabbit(200+a*(250+(i%4)*40),700+(i>>2)*90+a*(i%3)*30,.55,{t:t+i,hop:8,dir:1})}
  card('A BIG FIELD',0,360,160,eb(seg(t,21.32,21.6)),'#ffe27a')}
function s13(u,d,t){meadow(t);hunter(160,1010,1,{mouth:'open'});rabbit(480,980,1.6,{t,hop:0,dir:-1});
  stamp('NOPE',360,300,eb(seg(t,22.98,23.25))*1.2,-.07);card('DID NOT RUN',0,360,150,eb(seg(t,22.48,22.75)))}
function s14(u,d,t){meadow(t);const adv=seg(t,23.4,27)*220;
  [0,1,2].forEach(i=>hunter(90+i*70,760+i*120,.62,{walk:0,bob:Math.sin(t*14+i)*3,mouth:'shock'}));
  for(let r=0;r<4;r++)for(let i=0;i<7;i++){const x=720+i*58-adv*3.2+r*28-i*0,y=620+r*110+Math.sin(t*14+i+r)*10;rabbit(x,y,.72,{dir:-1,t:t+i*.17+r,hop:12,angry:1})}
  gold('FLUFFY WAVE',360,190,120,eb(seg(t,25.88,26.2)),.03);card('TOWARD THE HUNTERS',0,360,300,eb(seg(t,24.42,24.86)),'#ffe27a')}
function s15(u,d,t){blobBG('#c8d8ff','#7a9ad0');for(let i=0;i<3;i++){for(let j=0;j<5;j++)mini(100+j*55+i*10,720+i*70,['#2a4a9a','#a8322a','#6a8a4a'][i],1.3)}
  napoleon(500,1000,1.1,{mouth:'smirk',armUp:.4,bob:Math.sin(t*4)*3});card('NAPOLEON','',360,140,eb(seg(t,27.04,27.4)),'#ffe27a');
  gold('BEAT ARMIES',360,300,115,eb(seg(t,28.2,28.5)),-.03)}
function s16(u,d,t){meadow(t);const w=eo(seg(t,29.48,31.4));napoleon(520-w*180,1000,1,{mouth:'grim',dir:-1,walk:t*9,bob:Math.sin(t*9)*3});
  carriage(110,800,.9,t,{spin:t*4});rrect(10,900,0,0,0,'#000',0);
  gold('TURNED AROUND',360,200,110,eb(seg(t,29.48,29.8)),.03);card('BACK TO HIS CARRIAGE',0,360,330,eb(seg(t,30.64,30.9)))}
function s17(u,d,t){meadow(t);const ph=t*14;carriage(130,780,.8,t,{bounce:Math.sin(ph)*4,spin:t*8});napoleon(300+Math.sin(ph/2)*4,1000,.95,{mouth:'shock',brow:1,dir:-1,walk:ph,bob:Math.sin(ph)*5});
  for(let i=0;i<8;i++)rabbit(640+(i%4)*80-(u*30)%20,860+(i>>2)*80,.6,{dir:-1,t:t+i*.2,hop:13,angry:1});
  card('SOME STORIES SAY',0,360,140,eb(seg(t,31.78,32.08)),'#ffe27a');gold('CHASED HIM',360,260,120,eb(seg(t,32.36,32.66)),-.03)}
function s18(u,d,t){blobBG('#e8d8b8','#c8a878');memoirDesk(t,360,900);oldGeneral(300,900,.9,t);
  card('GENERAL\'S MEMOIR',0,360,140,eb(seg(t,34.64,35.0)),'#ffe27a');gold('DECADES LATER',360,270,100,eb(seg(t,35.68,36.0)),.03);
  card('ONLY SOURCE',0,360,400,eb(seg(t,34.1,34.4)))}
function s19(u,d,t){blobBG('#ffe0f0','#ffb8d8');rabbit(260,1010,2.1,{t,hop:2,hat:'top'});
  paper(520,520+Math.sin(t*3)*6,.55,'RABBITS WIN!');gold('PRESS AGENT',360,170,115,eb(seg(t,38.02,38.3)),-.03)}
function s20(u,d,t){meadow(t);napoleon(190,1010,1.1,{mouth:'grim',brow:1,bob:Math.sin(t*5)*3});rabbit(520,960,2.1,{t,hop:2,dir:-1});
  card('CONQUERED HALF OF EUROPE',0,360,130,eb(seg(t,39.4,39.8)),'#ffe27a');gold('CUTEST ENEMY',360,300,115,eb(seg(t,41.48,41.8)),.03);
  heart(520,640+Math.sin(t*4)*8,1.2,'#ff5a8a')}
function s21(u,d,t){meadow(t);const run=t*9;napoleon(260,1000,.95,{mouth:'shock',brow:1,dir:-1,walk:run,bob:Math.sin(run)*4});
  for(let i=0;i<8;i++)rabbit(560+(i%4)*70,800+(i>>2)*90,.62,{dir:-1,t:t+i*.3,hop:11,angry:1});
  gold('WORST DEFEAT?',360,200,110,eb(seg(t,44.2,44.5)),-.03);stamp('NOT EVEN',360,350,eb(seg(t,43.56,43.85))*.8,.05)}
