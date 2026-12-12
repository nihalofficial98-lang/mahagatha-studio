/* EP10 The Rat Lawyer */
function house(x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);rrect(-70,-110,140,110,4,col||'#e8d8b0',6);poly([[-86,-110],[0,-190],[86,-110]],'#a8452a',6);
  line([-70,-70],[70,-70],5,'#6a4a2a');line([0,-110],[0,0],5,'#6a4a2a');line([-70,-110],[0,-70],4,'#6a4a2a');line([70,-110],[0,-70],4,'#6a4a2a');
  rrect(-52,-56,28,34,3,'#8ad0f0',4);rrect(22,-56,28,34,3,'#8ad0f0',4);rrect(-12,-44,24,44,10,'#6a3a1a',4);g.restore()}
function townBG(t){grad(0,820,'#9fd8f2','#fff0c8');blob(130,170+Math.sin(t)*6,90,34,'#fff',0,0);blob(560,230,110,38,'#fff',0,0);
  blob(120,760,300,90,'#8ec06a',0,6);blob(600,780,300,100,'#7fb35a',0,6);grad(760,H,'#8ec06a','#5f9a42');
  castleish(560,760,.9);[[90,800,1],[240,830,1.1],[400,790,.85],[650,840,1.05]].forEach(a=>house(a[0],a[1],a[2]));
  for(let i=0;i<3;i++){const p=(t*.4+i/3)%1;blob(250+Math.sin(p*8+i)*10,640-p*140,12+p*14,12+p*14,'rgba(255,255,255,'+(.8-p*.7)+')',0,0)}}
function castleish(x,y,s){g.save();g.translate(x,y);g.scale(s,s);rrect(-60,-260,120,260,4,'#c9c0b0',6);poly([[-76,-260],[0,-380],[76,-260]],'#4a6aa8',6);rrect(-14,-200,28,50,14,'#3a3a44',4);line([0,-380],[0,-430],6,INK);poly([[0,-430],[40,-416],[0,-402]],'#c4161c',4);g.restore()}
function cat(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);const C=o.col||'#e89a3c',t=o.t||0;
  g.beginPath();g.moveTo(-46,-44);g.quadraticCurveTo(-90,-60+Math.sin(t*5)*14,-70,-110);g.lineWidth=14;g.strokeStyle=INK;g.stroke();g.lineWidth=8;g.strokeStyle=C;g.stroke();
  [[-26],[-8],[22],[38]].forEach(([lx])=>{line([lx,-24],[lx,-3],12,INK);line([lx,-24],[lx,-3],7,C)});
  blob(0,-46,52,30,C,0,6);for(let i=-1;i<=1;i++)line([i*16-4,-70],[i*16,-56],4,'rgba(120,60,10,.6)');
  poly([[30,-104],[36,-136],[54,-110]],C,5);poly([[58,-110],[76,-136],[82,-100]],C,5);blob(58,-84,34,28,C,0,6);
  const op=o.open||0;g.fillStyle='#ffe56a';[-1,1].forEach(k=>{g.beginPath();g.ellipse(58+k*14,-90,7,9,0,0,7);g.fill();stroke(3);g.stroke();line([58+k*14,-97],[58+k*14,-83],3,INK)});
  if(op>0){blob(60,-66,12,6+op*12,'#7a1d1d',0,4)}else{blob(58,-72,6,4,'#f0a0a8',0,3)}
  [-1,1].forEach(k=>{line([46,-78+k*3],[26,-82+k*10],2,INK);line([70,-78+k*3],[90,-82+k*10],2,INK)});g.restore()}
function scroll(x,y,s,rot,k){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);const h=60+k*300;rrect(-110,-h/2,220,h,8,'#f4e8c4',6);
  for(let i=0;i<Math.floor(h/36)-1;i++)line([-80,-h/2+40+i*34],[80-(i%3)*30,-h/2+40+i*34],6,'rgba(43,26,16,.35)');
  rrect(-122,-h/2-14,244,26,13,'#d8b878',6);rrect(-122,h/2-12,244,26,13,'#d8b878',6);if(k>.5)blob(60,h/2-40,22,22,'#c4161c',0,5);g.restore()}
function chair(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);rrect(-34,-150,68,90,8,o.col||'#8a5a2a',6);rrect(-44,-70,88,22,6,o.col||'#a8683a',6);line([-34,-48],[-34,0],10,INK);line([34,-48],[34,0],10,INK);line([-34,-48],[-34,0],5,'#6a4a2a');line([34,-48],[34,0],5,'#6a4a2a');g.restore()}
function robed(x,y,s,o={}){person(x,y,s,{hair:o.wig||o.hair,coat:o.robe||'#1c1c24',pants:'#1c1c24',mouth:o.mouth||'smirk',brow:o.brow===undefined?-.3:o.brow,bob:o.bob,armUp:o.armUp,point:o.point,glasses:o.glasses,hat:o.hat,dir:o.dir,blink:o.blink});
  g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);poly([[-44,-190],[44,-190],[64,-6],[-64,-6]],o.robe||'#1c1c24',6);
  if(o.trim){line([-44,-190],[-64,-6],8,o.trim);line([44,-190],[64,-6],8,o.trim);line([-64,-6],[64,-6],8,o.trim)}
  poly([[-12,-208],[0,-196],[-4,-160],[-16,-170]],'#fff',4);poly([[12,-208],[0,-196],[4,-160],[16,-170]],'#fff',4);
  if(o.chain){g.beginPath();g.arc(0,-200,34,.2,Math.PI-.2);g.lineWidth=8;g.strokeStyle=INK;g.stroke();g.lineWidth=4;g.strokeStyle='#ffd23c';g.stroke();blob(0,-166,10,10,'#ffd23c',0,3)}
  g.restore()}
function judge(x,y,s,o={}){robed(x,y,s,{wig:'#f4f4f4',robe:'#a8322a',trim:'#ffd23c',mouth:o.mouth||'grim',brow:-.8,bob:o.bob})}
function bubble(x,y,w,h,tx,s){g.save();g.translate(x,y);g.scale(s,s);rrect(-w/2,-h/2,w,h,24,'#fff',6);poly([[-w*.25,h/2-3],[-w*.25-20,h/2+34],[-w*.25+26,h/2-3]],'#fff',6);poly([[-w*.25-12,h/2-8],[-w*.25-18,h/2+26],[-w*.25+20,h/2-8]],'#fff',0);
  if(tx){font(46,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText(tx,0,3)}g.restore()}
function courtBG(){grad(0,H,'#e8d3a8','#c9a770');rrect(0,200,W,40,0,'#a07a45',6);for(let i=0;i<5;i++)rrect(30+i*140,240,50,560,4,'#f2e6c8',5);grad(820,H,'#8a6a3a','#6a4a24');line([0,820],[W,820],6,INK)}
function bench(x,y,w,s){rrect(x-w/2,y-120*s,w,120*s,8,'#7a4a22',7);rrect(x-w/2-10,y-132*s,w+20,24*s,6,'#a8683a',6);for(let i=0;i<Math.floor(w/50);i++)line([x-w/2+25+i*50,y-100*s],[x-w/2+25+i*50,y-12*s],4,'rgba(0,0,0,.2)')}
function ratsRun(t,n,y0,x0,sp,sc){for(let i=0;i<n;i++){const x=((x0+i*90+t*sp)%900)-90;rat(x,y0+((i*37)%50),sc,{dir:1,t:t+i})}}
function sweat(x,y,t){for(let i=0;i<3;i++){const p=(t*1.6+i/3)%1;blob(x+(i-1)*26,y-p*10+p*40,6,9,'#5ac8fa',0,2)}}
function sun(x,y,r,t){for(let i=0;i<14;i++){const a=i/14*6.283+t*.5;line([x+Math.cos(a)*r*1.2,y+Math.sin(a)*r*1.2],[x+Math.cos(a)*r*1.7,y+Math.sin(a)*r*1.7],10,'#ff9a1c')}blob(x,y,r,r,'#ffd23c',0,7);[-1,1].forEach(k=>blob(x+k*r*.35,y-r*.1,r*.1,r*.14,INK,0,0))}

/* ---- HOOK ---- */
const HSH=[[0,2.5,h1],[2.5,99,h2]];
function h1(u,d,t){courtBG();bench(360,760,360,1);judge(360,640,1.2,{bob:Math.sin(t*6)*2});
  const sh=Math.abs(Math.sin(t*8))*0;gavel(520,560,-.5+Math.sin(t*9)*.4);
  [140,360,580].forEach((x,i)=>rat(x,900-i%2*10,1.1,{dir:i==1?-1:1,t:t+i}));
  card('FRENCH TOWN','',360,150,eb(seg(t,.2,.5)));gold('RATS ON TRIAL',360,330,120,eb(seg(t,.8,1.1)),-.03)}
function h1b(){}
function h2(u,d,t){courtBG();bench(360,800,300,1);
  robed(250,840,1.3,{armUp:.7,mouth:'open',bob:Math.sin(t*5)*3});rat(520,880,1.5,{t:t});
  bubble(300,330,300,100,'OBJECTION!',1+Math.sin(t*7)*.03);
  gold('A LAWYER',360,170,150,eb(seg(t,3.9,4.2)),.03)}

/*STORY*/
const SH=[[0,3.5,s1],[3.5,5.24,s2],[5.24,7.32,s3],[7.32,8.86,s4],[8.86,9.94,s5],[9.94,11.88,s6],[11.88,13.08,s7],[13.08,14.66,s8],[14.66,15.86,s9],[15.86,17.36,s10],[17.36,19.36,s11],[19.36,21.02,s12],[21.02,22.8,s13],[22.8,25.74,s14],[25.74,27.14,s15],[27.14,29.1,s16],[29.1,32.68,s17],[32.68,35.08,s18],[35.08,36.78,s19],[36.78,38.72,s20],[38.72,99,s21]];

function s1(u,d,t){townBG(t);gold('1500s',360,200,170,eb(seg(t,.5,.8)),-.04);card('AUTUN, FRANCE','',360,330,eb(seg(t,2.3,2.6)));
  for(let i=0;i<3;i++){const x=((t*40+i*260)%900)-90;person(x,900+i*10,.55,{hat:['floppy','top','cap'][i],coat:['#7a3a8a','#2a5a8a','#8a5a2a'][i],walk:t*8+i,mouth:'smile'})}}
function s2(u,d,t){field(t,1.2,520);
  [[130,820,1],[330,900,-1],[520,840,1],[620,920,-1],[220,950,1]].forEach((a,i)=>rat(a[0]+Math.sin(t*6+i)*6,a[1],1.1,{dir:a[2],t:t*.6+i}));
  for(let i=0;i<8;i++){const p=((t-3.5)*1.3+i/8)%1;blob(100+i*75,640+p*260,7,11,'#f0c63c',.5,3)}
  gold('BARLEY',360,200,170,eb(seg(t,4.2,4.5)),-.03);card('RATS EAT IT ALL','',360,330,eb(seg(t,4.4,4.7)))}
function s3(u,d,t){blobBG('#ffe9b0','#f3b86a');rrect(40,700,640,40,6,'#8a5a2a',7);rrect(80,740,40,160,4,'#6a4a2a',5);rrect(600,740,40,160,4,'#6a4a2a',5);
  [[150,'top','#7a3a8a'],[360,'floppy','#2a5a8a'],[570,'cap','#8a5a2a']].forEach((a,i)=>person(a[0],700,.85,{hat:a[1],coat:a[2],stache:i!=1,beard:i==1,mouth:t>6.4?'smile':'grim',brow:.4,bob:Math.sin(t*5+i)*3,armUp:i==1?.8:0}));
  bubble(360,330,330,100,'LET’S SUE!',1+Math.sin(t*6)*.03);
  gold('THE PLAN',360,180,150,eb(seg(t,5.6,5.9)),-.03);card('SENSIBLE...','',360,1.0*870,eb(seg(t,6.4,6.7)))}
function s4(u,d,t){courtBG();rrect(130,240,460,560,6,'#f2e6c8',7);poly([[110,240],[360,120],[610,240]],'#c9a770',7);font(40,900);g.fillStyle=INK;g.textAlign='center';g.fillText('COURT',360,200);
  rrect(300,560,120,240,60,'#4a3a2a',6);const k=u*260;
  for(let i=0;i<4;i++){const x=-90+i*140+k*.6;rat(x%900-0,880-(i%2)*14,.9,{dir:1,t:t+i})}
  cuffs(360,740,.7,t);gold('TO COURT',360,330,150,eb(seg(t,7.4,7.7)),.03)}
function s5(u,d,t){courtBG();bench(360,820,400,1.0);rat(220,880,1.4,{t:t});robed(520,880,1.2,{armUp:.6,mouth:'smile',bob:Math.sin(t*5)*3});
  gold('A LAWYER',360,230,150,eb(seg(t,9.3,9.6)),-.03);card('FOR THE RATS','',360,360,eb(seg(t,9.6,9.9)))}
function s6(u,d,t){blobBG('#c8d6e8','#8aa0bf');rrect(0,860,W,200,0,'#6a5a4a',0);robed(360,880,1.5,{wig:'#cfcfd4',glasses:1,mouth:'smile',bob:Math.sin(t*4)*3,armUp:.5});
  gold('THE LAWYER',360,190,140,eb(seg(t,10.0,10.3)),-.03);card('BARTHOLOMEW CHASSENÉE','',360,310,eb(seg(t,10.6,10.9)))}
function s7(u,d,t){courtBG();bench(360,900,420,.9);const k=eo(seg(t,12.0,12.7));scroll(360,430+(1-k)*-200,1.3,Math.sin(t*3)*.03,k);
  judge(130,920,.9,{});gold('SUMMONS',360,170,160,eb(seg(t,12.5,12.8)),-.03);blob(360,880,0,0,'#000',0,0)}
function s8(u,d,t){courtBG();rrect(40,560,640,30,4,'#8a5a2a',6);for(let i=0;i<5;i++)chair(110+i*125,860,1.0,{});
  g.save();g.translate(((t*90)%900)-100,0);blob(0,840,26,26,'#c9a050',0,5);g.restore();
  card('RATS: 0 PRESENT','',360,300,eb(seg(t,13.1,13.4)));stamp('NO SHOW',360,470,eb(seg(t,13.98,14.28))*.8,-.08)}
function s9(u,d,t){blobBG('#ffe9b0','#f6c66a');rrect(120,300,200,520,6,'#8a5a2a',7);rrect(140,320,160,480,4,'#a8683a',5);blob(170,560,10,10,'#ffd23c',0,3);
  const x=500+Math.min(1,seg(t,14.7,15.6))*120;person(x,860,1.0,{hat:'cap',coat:'#6c8ab5',mouth:'grim',brow:.8,walk:t*10,bob:Math.sin(t*10)*3});
  paperIcon(x-60,640,.6);sweat(x,600,t);gold('JURY DUTY',360,190,150,eb(seg(t,15.0,15.3)),.03)}
function paperIcon(x,y,s){g.save();g.translate(x,y);g.rotate(-.2);g.scale(s,s);rrect(-60,-80,120,160,6,'#fff7e0',6);for(let i=0;i<4;i++)line([-40,-40+i*28],[40-(i%2)*20,-40+i*28],5,'rgba(43,26,16,.4)');g.restore()}
function s10(u,d,t){blobBG('#c8d6e8','#8aa0bf');robed(260,880,1.5,{armUp:.8,mouth:'open',bob:Math.sin(t*6)*3,glasses:1,wig:'#cfcfd4'});
  bubble(480,380,300,140,'',1+Math.sin(t*5)*.03);font(90,900);g.fillStyle=INK;g.textAlign='center';g.fillText('...',480,400);
  gold('HE EXPLAINED',360,190,120,eb(seg(t,16.3,16.6)),-.03)}
function s11(u,d,t){grad(0,500,'#9fd8f2','#fff0c8');grad(500,H,'#7fb35a','#5f9a42');poly([[300,520],[420,520],[720,900],[0,900]],'#b8a07a',6);
  rrect(310,330,100,190,4,'#f2e6c8',6);poly([[298,330],[360,250],[422,330]],'#c9a770',6);
  for(let i=0;i<6;i++){const y=560+i*60,sc=.4+i*.12,off=40+i*60;cat(360-off-20,y+40,sc,{dir:1,t:t+i,col:['#e89a3c','#8a8a92','#f4f4f4','#3a3a44','#e89a3c','#b8782a'][i]});cat(360+off+20,y+40,sc,{dir:-1,t:t*1.1+i,col:['#8a8a92','#e89a3c','#3a3a44','#f4f4f4','#b8782a','#e89a3c'][i]})}
  gold('CATS!',360,190,190,eb(seg(t,18.5,18.8)),-.03);card('THE ROAD TO COURT','',360,330,eb(seg(t,17.7,18.0)))}
function s12(u,d,t){grad(0,600,'#9fd8f2','#fff0c8');grad(600,H,'#b8a07a','#8a7452');
  const p=seg(t,19.4,20.5);rat(120+p*380,880,1.3,{dir:1,t:t*1.5});cat(60+p*330,860,1.6,{dir:1,t:t*1.5,open:seg(t,20.0,20.4)});
  card('A RAT THAT CAME','',360,200,eb(seg(t,19.4,19.7)));gold('EATEN',360,360,170,eb(seg(t,20.4,20.7)),-.04)}
function s13(u,d,t){blobBG('#d8d0e8','#a89cc8');for(let i=0;i<6;i++){const x=130+(i%3)*230,y=700+Math.floor(i/3)*170;rat(x+Math.sin(t*30+i)*3,y,1.0,{dir:i%2?-1:1,t:t*.3,notail:0});sweat(x+40,y-90,t+i)}
  heart(360,540,2.2,'#e0405a');gold('AFRAID',360,200,170,eb(seg(t,21.9,22.2)),.03);card('FOR THEIR LIVES','',360,340,eb(seg(t,22.4,22.7)))}
function s14(u,d,t){blobBG('#ffe9b0','#f3b86a');robed(360,900,1.45,{armUp:1,mouth:'smile',bob:Math.sin(t*5)*3,glasses:1,wig:'#cfcfd4'});
  const k=eb(seg(t,24.0,24.4));g.save();g.translate(540,520);g.scale(k,k);line([-70,0],[-20,60],26,INK);line([-20,60],[80,-70],26,INK);line([-70,0],[-20,60],14,'#2fbf5a');line([-20,60],[80,-70],14,'#2fbf5a');g.restore();
  gold('GREAT DEFENSE',360,180,130,eb(seg(t,23.7,24.0)),-.03);card('IT WAS NOT WRONG','',360,330,eb(seg(t,25.0,25.3)))}
function s15(u,d,t){courtBG();bench(360,900,440,1);judge(360,780,1.25,{bob:Math.sin(t*5)*2});gavel(560,560,-.6+(Math.floor(t*4)%2)*.5);
  stamp('ON HOLD',360,360,eb(seg(t,26.66,26.96))*.9,-.07)}
function s16(u,d,t){field(t,1.2,520);for(let i=0;i<5;i++)rat(((t*120+i*170)%900)-90,800+(i%3)*60,1.1,{dir:1,t:t*1.5+i});
  sun(580,170,50,t);gold('FREE',360,330,200,eb(seg(t,27.7,28.0)),-.04);card('FOR NOW','',360,470,eb(seg(t,28.5,28.8)))}
function s17(u,d,t){courtBG();bench(360,780,260,.9);judge(360,700,.95,{});robed(150,900,1.0,{armUp:.6,mouth:'open',bob:Math.sin(t*6)*3});rat(580,900,1.0,{dir:-1,t:t});
  poly([[560,300],[640,440],[480,440]],'#ffd23c',7);font(60,900);g.fillStyle=INK;g.textAlign='center';g.fillText('!',560,410);
  card('BARLEY THIEVES','',360,170,eb(seg(t,30.9,31.2)));gold('ROAD SAFETY',360,300,120,eb(seg(t,31.8,32.1)),-.03)}
function s18(u,d,t){blobBG('#d8c8a8','#a8926a');for(let i=0;i<5;i++){const x=360+Math.sin(i*2)*60,y=900-i*80;rrect(x-150,y-70,300,70,6,['#8a3a2a','#2a5a8a','#4a7a3a','#8a6a2a','#6a3a7a'][i],7);line([x-130,y-35],[x+130,y-35],4,'#ffd23c')}
  const f=Math.sin(t*5)*.5+.5;g.save();g.translate(360,420);rrect(-120,-60,240,130,8,'#f4f0e2',7);line([0,-60],[0,70],5,INK);for(let i=0;i<4;i++)line([-100,-30+i*24],[-14,-30+i*24],5,'rgba(43,26,16,.4)');g.restore();
  card('HISTORIANS SAY','',360,200,eb(seg(t,32.7,33.0)));gold('BOOK TO BOOK',360,300,110,eb(seg(t,34.1,34.4)),-.03)}
function s19(u,d,t){blobBG('#dcd2e8','#a89cc0');for(let i=0;i<8;i++){const x=80+(i%4)*190,y=500+Math.floor(i/4)*220+Math.sin(t*3+i)*10;font(110,900);g.fillStyle='rgba(43,26,16,.25)';g.textAlign='center';g.fillText('?',x,y)}
  scroll(360,640,1.4,Math.sin(t*2)*.05,1);stamp('LEGEND?',360,420,eb(seg(t,36.06,36.36)),-.1)}
function s20(u,d,t){blobBG('#ffe9b0','#f3b86a');
  for(let i=0;i<10;i++){const x=(i*77+20)%W,y=300+((t*160+i*130)%700);blob(x,y,8,8,['#ffd23c','#e0405a','#4aa0e8'][i%3],0,2)}
  robed(360,900,1.5,{robe:'#6a1a8a',trim:'#ffd23c',chain:1,mouth:'smile',armUp:.9,bob:Math.sin(t*5)*3,glasses:1,wig:'#cfcfd4'});
  card('FANCY ROBE NOW','',360,200,eb(seg(t,36.9,37.2)));gold('FAMOUS',360,330,180,eb(seg(t,38.0,38.3)),-.03)}
function s21(u,d,t){blobBG('#c8d6e8','#8aa0bf');rrect(0,900,W,200,0,'#6a5a4a',0);robed(250,820,1.0,{mouth:'smile',glasses:1,wig:'#cfcfd4',bob:Math.sin(t*2)*2});armchair(250,900,.95);
  g.save();g.globalAlpha=.9;chair(560,880,1.1,{});g.restore();
  bubble(500,450,300,110,'ZZZ',1+Math.sin(t*3)*.03);
  gold('LAWYER’S DREAM',360,180,120,eb(seg(t,42.4,42.7)),-.03);card('NO SHOW. NO BACKTALK.','',360,310,eb(seg(t,40.0,40.3)))}
