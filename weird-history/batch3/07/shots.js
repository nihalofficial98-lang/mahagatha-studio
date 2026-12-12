/* EP07 The Hot Fridges */
function pan(x,y,s,rot,steam,t){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);line([40,0],[160,0],14,INK);line([40,0],[160,0],8,'#8a5a2a');blob(0,0,62,62,'#555',0,6);blob(0,0,46,46,'#333',0,4);if(steam)for(let i=0;i<3;i++){const p=((t||0)*1.2+i/3)%1;blob(-20+i*20+Math.sin(p*9+i)*6,-70-p*70,10+p*8,10+p*8,'rgba(255,255,255,'+(.8-p*.8)+')',0,0)}g.restore()}
function floor(y,c0,c1){grad(y,H,c0,c1);line([0,y],[W,y],6,INK)}
function cheese(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);const m=o.melt||0;
  if(m>0)blob(0,6,70+m*50,10+m*10,'#f4c430',0,4);
  poly([[-70,0],[-70,-46*(1-m*.4)],[70,-46*(1-m*.4)],[70,0]],'#f4c430',6);blob(0,-46*(1-m*.4),70,22*(1-m*.3),'#ffe06a',0,6);
  blob(-30,-30,9,7,'#d89b10',0,3);blob(30,-18,7,6,'#d89b10',0,3);blob(10,-38,6,5,'#d89b10',0,3);
  if(o.face){[-1,1].forEach(k=>blob(k*20,-34,6,8,'#fff',0,3));[-1,1].forEach(k=>blob(k*20,-32,2.5,3,INK,0,0))}
  if(o.sweat){for(let i=0;i<4;i++){const p=((o.t||0)*1.4+i/4)%1;blob(-55+i*37,-50+p*50,6,9,'#5ac8fa',0,2)}}
  g.restore()}
function fridge(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);const open=o.open||0;
  rrect(-70,-250,140,250,12,o.col||'#e8f0f4',7);line([-70,-130],[70,-130],6,INK);
  rrect(48,-215,10,50,4,'#8a96a0',3);rrect(48,-110,10,50,4,'#8a96a0',3);
  if(o.led){rrect(-40,-232,50,18,4,'#111',3);font(15,900);g.fillStyle=o.ledc||'#ff5a3c';g.textAlign='center';g.textBaseline='middle';g.fillText(o.led,-15,-223)}
  if(o.smart){rrect(-50,-205,80,50,6,'#1a1a22',4);wifi(-10,-172,.7,o.t||0)}
  if(open){poly([[-70,-250],[-70-open*60,-236],[-70-open*60,-14],[-70,0]],'#cfdde4',6)}
  g.restore()}
function wifi(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);for(let i=0;i<3;i++){g.beginPath();g.arc(0,0,22+i*20,-Math.PI*.8,-Math.PI*.2);g.lineWidth=9;g.strokeStyle=(Math.floor(t*3)%4)>i-1?'#3ad0ff':'rgba(120,120,120,.5)';g.stroke()}blob(0,-2,6,6,'#3ad0ff',0,3);g.restore()}
function shelf(x,y,w,t){rrect(x,y,w,16,4,'#8a6a4a',5);const cs=['#e84a4a','#4aa04a','#ffd23c','#4a7ae8'];for(let i=0;i<Math.floor(w/42);i++)rrect(x+10+i*42,y-44-(i%2)*8,30,44+(i%2)*8,5,cs[i%4],4)}
function market(t){blobBG('#bfe3ff','#fff4d6');rrect(0,200,W,70,0,'#2a5ab8',6);font(46,900);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText('SUPERMARCHE',360,236);
  [['#c4161c',0],['#fff',1],['#2a5ab8',2]].forEach(a=>{g.fillStyle=a[0];g.fillRect(560+a[1]*40,290,40,56);});stroke(4);g.strokeRect(560,290,120,56);floor(880,'#d9d2c0','#bdb59f')}
function hacker(x,y,s,t,o={}){g.save();g.translate(x,y);g.scale(s,s);
  rrect(-90,-10,180,10,4,'#444',4);poly([[-80,-10],[-70,-110],[70,-110],[80,-10]],'#2a2a3a',6);
  blob(0,-170,64,70,'#1f2a3a',0,6);blob(0,-165,40,44,'#0a0a10',0,4);
  const bl=Math.sin(t*3)>.9;[-1,1].forEach(k=>blob(k*15,-168,bl?8:7,bl?2:6,'#4aff8a',0,2));
  g.beginPath();g.arc(0,-150,16,.2,Math.PI-.2);g.strokeStyle='#4aff8a';g.lineWidth=4;g.stroke();
  poly([[-70,-110],[-60,-60],[60,-60],[70,-110]],'#2a3a5a',6);
  g.restore()}
function laptop(x,y,s,t,o={}){g.save();g.translate(x,y);g.scale(s,s);
  poly([[-90,0],[90,0],[110,26],[-110,26]],'#9aa0a8',6);
  rrect(-84,-130,168,130,8,'#1a1a22',6);g.fillStyle='#08210f';g.fillRect(-74,-120,148,110);
  font(12,900);g.fillStyle='#4aff8a';g.textAlign='left';g.textBaseline='top';
  const L=['> fridge.exe','> temp=+50','> hack_ok','> cheese??','> 01101001'];for(let i=0;i<5;i++)g.fillText(L[i].slice(0,Math.floor(((t*14-i*7)%40)+7)),-68,-114+i*16);
  g.restore()}
function thermo(x,y,s,lvl){g.save();g.translate(x,y);g.scale(s,s);rrect(-24,-300,48,300,24,'#fff',7);blob(0,-8,44,44,'#e8301c',0,7);
  g.fillStyle='#e8301c';g.fillRect(-10,-8-lvl*270,20,lvl*270);
  for(let i=0;i<6;i++){line([24,-40-i*46],[44,-40-i*46],5,INK)}
  g.restore()}
function sun(x,y,r,t){for(let i=0;i<14;i++){const a=i/14*6.283+t*.5;line([x+Math.cos(a)*r*1.2,y+Math.sin(a)*r*1.2],[x+Math.cos(a)*r*1.7,y+Math.sin(a)*r*1.7],10,'#ff9a1c')}blob(x,y,r,r,'#ffd23c',0,7);
  [-1,1].forEach(k=>blob(x+k*r*.35,y-r*.1,r*.1,r*.14,INK,0,0));g.beginPath();g.arc(x,y+r*.15,r*.3,.2,Math.PI-.2);stroke(6);g.stroke()}
function bin(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);
  poly([[-60,-120],[60,-120],[50,0],[-50,0]],'#3a8a5a',7);for(let i=-1;i<=1;i++)line([i*24,-110],[i*20,-10],4,'#2a6a42');
  const sc=o.stuff===undefined?1:o.stuff;for(let i=0;i<5;i++)if(sc>i/5)blob(-40+i*20,-126-(i%2)*10,16,12,['#e84a4a','#f4c430','#4a7ae8','#fff','#ff9a1c'][i],0,4);
  rrect(-68,-136,136,16,6,'#2a6a42',5);g.restore()}
function truck(x,y,s,t,o={}){g.save();g.translate(x,y+Math.sin(t*14)*2);g.scale(s,s);
  rrect(-150,-150,220,130,10,'#e8e8e0',7);poly([[70,-120],[140,-120],[165,-70],[165,-20],[70,-20]],'#c4161c',7);rrect(95,-105,44,34,4,'#bfe3ff',4);
  const sc=o.stuff||0;for(let i=0;i<9;i++){if(sc>i/9)blob(-130+(i%5)*40,-160-Math.floor(i/5)*26,20,16,['#e84a4a','#f4c430','#4a7ae8','#fff','#ff9a1c'][i%5],0,4)}
  [-90,-30,110].forEach(wx=>{blob(wx,-14,26,26,'#222',0,6);blob(wx,-14,10,10,'#999',0,3)});g.restore()}
function lockI(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.arc(0,-34,24,Math.PI,0);g.lineWidth=14;g.strokeStyle=INK;g.stroke();g.lineWidth=7;g.strokeStyle='#bbb';g.stroke();rrect(-36,-34,72,60,10,'#ffd23c',6);blob(0,-8,7,7,INK,0,0);g.restore()}
function crossX(x,y,s,col='#d01c1c'){line([x-s,y-s],[x+s,y+s],22,INK);line([x+s,y-s],[x-s,y+s],22,INK);line([x-s,y-s],[x+s,y+s],14,col);line([x+s,y-s],[x-s,y+s],14,col)}
function beret(x,y,s,o={}){person(x,y,s,Object.assign({coat:'#2a3a7a',pants:'#444',hair:'#3a2a1a',mouth:'open',brow:-.8},o));g.save();g.translate(x,y);g.scale(s,s);blob(10,-212,44,16,'#222',.1,5);blob(14,-228,6,6,'#222',0,3);g.restore()}

const HSH=[[0,99,h1]];
function h1(u,d,t){market(t);
  [0,1,2].forEach(i=>fridge(120+i*150,880,1.0,{led:'50C',ledc:'#ff5a3c',open:i==1?.6:0}));
  cheese(580,870,1.0,{melt:seg(t,1.8,3.4)*.8,sweat:1,t,face:1});
  hacker(560,640,.6,t);laptop(560,640,.6,t);
  gold('HACKERS',360,380,150,eb(seg(t,.0,.3)),-.04);
  gold('FRENCH FRIDGES',360,520,100,eb(seg(t,.7,1.0)),.03);
  gold('50C',360,660,170,eb(seg(t,2.2,2.5)),-.05);
  stamp('BINNED',360,780,eb(seg(t,3.5,3.8)),-.08)}

/*STORY*/
const SH=[[0,4.2,s1],[4.2,5.7,s2],[5.7,7.3,s3],[7.3,9.0,s4],[9.0,11.2,s5],[11.2,14.2,s6],[14.2,15.6,s7],[15.6,20.3,s8],[20.3,23.7,s9],[23.7,25.2,s10],[25.2,26.6,s11],[26.6,28.5,s12],[28.5,31.7,s13],[31.7,35.4,s14],[35.4,39.3,s15],[39.3,41.3,s16],[41.3,99,s17]];

function s1(u,d,t){market(t);[0,1,2,3].forEach(i=>fridge(90+i*135,880,.9,{led:'4C',ledc:'#4aaaff'}));
  cheese(360,590,1.1,{});
  gold('FRANCE',360,380,150,eb(seg(t,3.4,3.7)),-.03);card('3 BIG CHAINS','',360,480,eb(seg(t,2.0,2.3)));
  g.save();g.translate(0,Math.sin(t*3)*4);hacker(610,560,.5,t);g.restore()}
function s2(u,d,t){blobBG('#ffe9b0','#f3c970');for(let i=0;i<7;i++)bill(120+(i%3)*240,420+Math.floor(i/3)*180+Math.sin(t*3+i)*8,.8);
  crossX(360,560,150);gold('NO MONEY',360,230,140,eb(seg(t,4.4,4.7)),-.04);stamp('NOT STOLEN',360,820,eb(seg(t,5.2,5.5)),.08)}
function s3(u,d,t){blobBG('#c8d6e8','#8aa0bf');monitor(360,640,2.6,t);lockI(360,560,1.6);crossX(360,520,180);
  gold('NO LOCK',360,230,150,eb(seg(t,6.0,6.3)),.03);card('COMPUTERS FINE','',360,860,eb(seg(t,6.5,6.8)))}
function s4(u,d,t){blobBG('#ffb070','#e8602c');
  const j=Math.sin(t*10)*4;pan(300,760+j,1.8,0,1,t);
  blob(250,700,26,18,'#ff5a3c',0,4);blob(320,690,24,16,'#6ac84a',0,4);cheese(480,640,.7,{sweat:1,t,face:1});
  for(let i=0;i<8;i++){const f=((t*.9+i/8)%1);blob(120+i*70+Math.sin(t*5+i)*8,520-f*260,10,10,'rgba(255,230,120,'+(1-f)+')',0,0)}
  gold('COOKED!',360,230,170,eb(seg(t,7.7,8.0)),-.04);card('THE GROCERIES','',360,380,eb(seg(t,8.2,8.5)))}
function s5(u,d,t){blobBG('#1a1a2e','#2c2c4a');for(let i=0;i<10;i++)font(26,900),g.fillStyle='rgba(74,255,138,.35)',g.textAlign='center',g.fillText(['1','0'][i%2],60+i*66,((t*140+i*130)%900)+100);
  hacker(360,800,1.5,t);laptop(360,800,1.3,t);
  gold('HACKED',360,200,160,eb(seg(t,9.6,9.9)),-.03);card('THE FRIDGE SYSTEM','',360,340,eb(seg(t,10.5,10.8)),'#4aff8a')}
function s6(u,d,t){blobBG('#ffd9a8','#ff9a5a');const lv=eo(seg(t,.3,2.6))*.95;thermo(160,860,1.5,lv);
  cheese(500,860,1.3,{melt:seg(t,1.5,3)*.9,sweat:1,t,face:1});
  g.save();g.translate(0,0);font(150,900);g.textAlign='center';
  const deg=Math.round(4+lv/.95*46);gold(deg+'C',470,430,170,1,Math.sin(t*20)*.03*lv);
  gold('50 DEGREES',360,230,120,eb(seg(t,12.7,13.0)),-.03);g.restore()}
function s7(u,d,t){blobBG('#ffe08a','#ffb347');sun(180,330,110,t);
  poly([[0,880],[200,820],[420,860],[720,800],[720,H],[0,H]],'#e8c070',6);
  rrect(380,640,140,24,6,'#7a4a2a',5);
  person(560,880,.9,{coat:'#d65a2a',pants:'#fff',hat:null,mouth:'open',bob:Math.sin(t*6)*3,armUp:1});
  card('RAJASTHAN','',460,200,eb(seg(t,14.9,15.2)));gold('SAME HEAT',360,430,110,eb(seg(t,14.4,14.7)),.03)}
function s8(u,d,t){blobBG('#d8e8d0','#a8c8a0');floor(900,'#a8a090','#8a8272');
  [0,1,2,3].forEach(i=>{const k=eo(seg(t,16.8+i*.3,17.6+i*.3));bin(110+i*165,900,1.2,{stuff:k})});
  for(let i=0;i<5;i++){const k=seg(t,15.8+i*.25,16.8+i*.25);blob(100+i*130,300+k*400,18,14,['#e84a4a','#f4c430','#4a7ae8','#fff','#ff9a1c'][i],0,4)}
  gold('IN THE BIN',360,200,140,eb(seg(t,16.5,16.8)),-.03);card('HUNDREDS OF STORES','',360,340,eb(seg(t,19.0,19.3)))}
function s9(u,d,t){blobBG('#1a1a2e','#3a2a4a');hacker(230,900,1.5,t);laptop(230,900,1.3,t);
  g.save();g.translate(540,420);blob(0,0,150,110,'#fff',0,6);blob(-110,150,16,14,'#fff',0,5);blob(-70,100,28,22,'#fff',0,5);
  font(34,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('NO MONEY',0,-10);crossX(0,-8,0);g.restore();
  gold('FRANCE?',360,200,150,eb(seg(t,21.4,21.7)),-.03);card('NOT THEIR MONEY','',360,520,eb(seg(t,22.9,23.2)))}
function s10(u,d,t){blobBG('#ffe27a','#f4a62a');cheese(360,640,2.4,{face:1,t});
  hacker(110,880,.9,t);line([200,780],[270,720+Math.sin(t*6)*8],14,INK);
  gold('CHEESE!',360,230,190,eb(seg(t,24.0,24.3)),.04);card('I WILL TAKE IT','',360,880,eb(seg(t,24.5,24.8)))}
function s11(u,d,t){blobBG('#bfe3ff','#fff');
  [['#2a5ab8',-120],['#fff',0],['#e03a3a',120]].forEach(a=>{g.fillStyle=a[0];g.fillRect(360+a[1]-60,260,120,200);});stroke(6);g.strokeRect(300-60+60,260,360,200);
  beret(360,880,1.7,{mouth:'smile',bob:Math.sin(t*4)*3,armUp:.5});
  gold('FORGIVE WAR',360,200,120,eb(seg(t,25.8,26.1)),-.03);card('FRENCH CAN','',360,560,eb(seg(t,25.4,25.7)))}
function s12(u,d,t){blobBG('#ff9a8a','#e84a3a');cheese(500,760,1.5,{melt:eo(seg(t,.4,1.6)),sweat:1,t,face:1});
  beret(180,900,1.6,{mouth:'open',brow:-1,bob:Math.sin(t*16)*5,armUp:1});
  gold('WARM CHEESE',360,200,130,eb(seg(t,27.5,27.8)),.03);stamp('NEVER',360,420,eb(seg(t,27.0,27.3)),-.1)}
function s13(u,d,t){blobBG('#cfe0ee','#a8bccc');floor(900,'#8a8a8a','#6a6a6a');
  const k=eo(seg(t,.2,1.4));truck(220+Math.min(1,seg(t,0,3))*60,880,1.6,t,{stuff:1});
  beret(80,900,.9,{coat:'#3a6a3a',mouth:'grim',armUp:.7+.3*Math.sin(t*6)});
  gold('TRUCKLOAD',360,200,150,eb(seg(t,30.0,30.3)),-.03);card('MANAGERS THREW IT','',360,340,eb(seg(t,29.0,29.3)))}
function s14(u,d,t){blobBG('#dff3ff','#bfe0f4');floor(900,'#d9d2c0','#bdb59f');fridge(360,900,2.2,{smart:1,t,led:'WIFI',ledc:'#3ad0ff'});
  wifi(560,430,1.4,t);wifi(150,520,1,t+1);
  gold('SMART FRIDGE',360,190,120,eb(seg(t,34.0,34.3)),-.03);card('ONLINE','',360,320,eb(seg(t,32.3,32.6)))}
function s15(u,d,t){blobBG('#1a1a2e','#2c2c4a');floor(940,'#2c2c3a','#1c1c28');fridge(330,940,2.0,{smart:1,t,led:'99C',ledc:'#ff5a3c',open:.4});
  const sh=Math.sin(t*20)*3;lockI(330+sh,640,1.3);crossX(330+sh,610,60);
  hacker(610,900,.7,t);laptop(610,900,.6,t);line([590,700],[500,690],10,'#4aff8a');
  gold('STRANGER',360,190,140,eb(seg(t,37.2,37.5)),-.03);card('TURNED UP THE HEAT','',360,320,eb(seg(t,38.3,38.6)))}
function s16(u,d,t){blobBG('#d8f0d0','#a8d8a0');
  heart(360,560,1.8);person(180,900,1,{coat:'#4a7ae8',mouth:'smile',bob:Math.sin(t*4)*2});person(540,900,1,{coat:'#d65a8a',mouth:'smile',bob:Math.sin(t*4+1)*2});
  gold('NOBODY HURT',360,220,125,eb(seg(t,39.6,39.9)),-.03);stamp('SAFE',360,780,eb(seg(t,40.4,40.7)),.08)}
function s17(u,d,t){blobBG('#e8e8e8','#cfcfcf');floor(900,'#b8b0a0','#9a9282');
  [0,1].forEach(i=>fridge(120+i*150,900,1.2,{open:.7,col:'#e8f0f4'}));
  rrect(60,560,480,16,4,'#8a6a4a',5);rrect(60,380,480,16,4,'#8a6a4a',5);
  beret(560,900,1.3,{coat:'#3a6a3a',mouth:'open',brow:.8,armUp:.5+.5*Math.sin(t*5)});
  g.save();font(60,900);g.fillStyle='#888';g.textAlign='center';g.fillText('?',300+Math.sin(t*3)*10,470);g.restore();
  gold('HOW SMART?',360,180,140,eb(seg(t,43.6,43.9)),-.03);card('A WHOLE COUNTRY','',360,300,eb(seg(t,41.7,42.0)))}
