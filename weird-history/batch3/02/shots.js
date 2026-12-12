/* EP02 The Baby Contest */
function lawyer(x,y,s,t,o={}){person(x,y,s,{hair:'#3a2a1a',glasses:1,coat:'#1f2a4a',pants:'#14141c',mouth:o.mouth||'smirk',brow:-1,stache:1,bob:Math.sin(t*5)*3,armUp:o.up||0,point:o.point||0,walk:o.walk||0,dir:o.dir||1});
  poly([[x-12*s,y-205*s],[x+12*s,y-205*s],[x,y-150*s]],'#fff',3);poly([[x-5*s,y-195*s],[x+5*s,y-195*s],[x,y-150*s]],'#c4161c',2)}
function babyHead(x,y,r,o={}){blob(x,y,r,r,'#f8d9b0',0,5);
  g.beginPath();g.moveTo(x-4,y-r);g.quadraticCurveTo(x+10,y-r-16,x+4,y-r-22);g.lineWidth=5;g.strokeStyle=INK;g.stroke();
  if(o.blink){line([x-r*.5,y-r*.1],[x-r*.2,y-r*.1],4,INK);line([x+r*.2,y-r*.1],[x+r*.5,y-r*.1],4,INK)}else[-1,1].forEach(k=>blob(x+k*r*.38,y-r*.1,r*.1,r*.13,INK,0,0));
  blob(x-r*.6,y+r*.25,r*.16,r*.1,'#f4a0a0',0,0);blob(x+r*.6,y+r*.25,r*.16,r*.1,'#f4a0a0',0,0);
  if(o.cry){blob(x,y+r*.45,r*.2,r*.22,'#6b1d1d',0,4)}else{g.beginPath();g.arc(x,y+r*.3,r*.2,.2,Math.PI-.2);stroke(4);g.stroke()}
  if(o.bow)blob(x+r*.5,y-r*.9,r*.25,r*.15,o.bow,.4,3)}
function stroller(x,y,s,t,o={}){g.save();g.translate(x,y);g.scale(s,s);
  const rr=Math.sin(t*6)*2;
  babyHead(10,-130+rr,30,{cry:o.cry,bow:o.bow,blink:o.blink});
  g.beginPath();g.arc(0,-100,62,Math.PI,Math.PI*1.9);g.lineTo(0,-100);g.closePath();g.fillStyle=o.col||'#e8607a';g.fill();stroke(6);g.stroke();
  poly([[-60,-90],[70,-90],[56,-30],[-46,-30]],o.col||'#e8607a',6);
  line([70,-90],[100,-150],8,INK);line([88,-155],[116,-146],10,INK);
  [-34,40].forEach(wx=>{blob(wx,-14,20,20,'#333',0,5);blob(wx,-14,6,6,'#aaa',0,2)});g.restore()}
function crib(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);
  if(o.baby)babyHead(0,-70,30,{cry:o.cry,blink:o.blink,bow:o.bow});
  rrect(-70,-60,140,50,6,'#b98a52',6);
  for(let i=-3;i<=3;i++)line([i*20,-120],[i*20,-30],7,INK),line([i*20,-120],[i*20,-30],3,'#d9b070');
  rrect(-76,-124,152,12,5,'#b98a52',5);rrect(-76,-34,152,12,5,'#b98a52',5);g.restore()}
function barrel(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);
  rrect(-70,-150,140,150,28,'#a8683a',7);[-110,-40].forEach(yy=>line([-68,yy],[68,yy],10,'#5a5a60'));
  for(let i=-1;i<=1;i++)line([i*30,-146],[i*30,-4],3,'rgba(60,30,10,.4)');
  rrect(-42,-96,84,40,6,'#fff7e0',4);font(26,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('BEER',0,-75);
  if(o.drip){blob(0,-4+(o.t*40%20),6,10,'#f2b632',0,3)}g.restore()}
function mug(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);rrect(-30,-70,60,70,8,'#f2b632',6);rrect(-30,-82,60,20,10,'#fff',5);g.beginPath();g.arc(36,-36,18,-1.4,1.4);g.lineWidth=8;g.strokeStyle=INK;g.stroke();g.restore()}
function preacher(x,y,s,t,o={}){person(x,y,s,{hair:'#8a8a8a',coat:'#222228',pants:'#111',mouth:o.mouth||'grim',brow:o.brow===undefined?-.6:o.brow,bob:Math.sin(t*5+(o.ph||0))*2,armUp:o.up||0,dir:o.dir||1,glasses:o.gl});
  rrect(x-14*s,y-210*s,28*s,10*s,2,'#fff',3)}
function moneyPile(x,y,s,t,k=1){g.save();g.translate(x,y);g.scale(s,s);
  for(let i=0;i<9;i++){const bx=-110+i*26,by=-6-(i%3)*3;if(i/9>k)break;rrect(bx-18,by-22,50,26,4,'#8fc79a',4);}
  for(let r=0;r<3;r++)for(let c=0;c<4-r;c++){if((r*4+c)/10>k)break;rrect(-80+c*50+r*25,-30-r*30,48,28,4,'#8fc79a',5);font(18,900);g.fillStyle='#1d4a2a';g.textAlign='center';g.textBaseline='middle';g.fillText('$',-56+c*50+r*25,-16-r*30)}
  blob(100,-10,24,10,'#ffd23c',0,4);blob(104,-22,24,10,'#ffd23c',0,4);blob(98,-34,24,10,'#ffd23c',0,4);
  g.restore()}
function dollarSign(x,y,s,rot){g.save();g.translate(x,y);g.rotate(rot);font(70*s,900);g.fillStyle='#2f9a5a';g.textAlign='center';g.textBaseline='middle';g.lineWidth=6;g.strokeStyle=INK;g.strokeText('$',0,0);g.fillText('$',0,0);g.restore()}
function diaperProp(x,y,s,rot){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);
  poly([[-100,-50],[100,-50],[90,0],[40,70],[-40,70],[-90,0]],'#fff',7);line([-60,-30],[60,-30],5,'rgba(0,0,0,.15)');
  blob(-84,-10,14,10,'#7ec8e3',0,4);blob(84,-10,14,10,'#7ec8e3',0,4);g.restore()}
function tombstone(x,y,s,txt,sub){g.save();g.translate(x,y);g.scale(s,s);rrect(-110,-250,220,250,0,'#a8a8a0',8);g.beginPath();g.arc(0,-250,110,Math.PI,0);g.fillStyle='#a8a8a0';g.fill();stroke(8);g.stroke();
  g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';font(30,900);g.fillText('R.I.P.',0,-250);font(26,900);g.fillText(txt,0,-205);font(34,900);g.fillText(sub,0,-160);g.restore()}
function judgeP(x,y,s,t,o={}){person(x,y,s,{coat:'#1a1a22',pants:'#111',glasses:1,mouth:o.mouth||'grim',brow:.5,bob:Math.sin(t*4)*2,armUp:o.up||0,point:o.point||0,look:o.look||0});
  const hy=y-262*s;[-1,1].forEach(k=>{blob(x+k*50*s,hy-6*s,22*s,30*s,'#f2f2ee',0,4)});blob(x,hy-46*s,42*s,20*s,'#f2f2ee',0,4)}
function certificate(x,y,s,rot,t){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);rrect(-60,-44,120,88,4,'#f8f0d8',5);font(14,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('BIRTH',0,-24);g.fillText('CERTIFICATE',0,-8);line([-40,12],[40,12],3,INK);line([-40,26],[20,26],3,INK);blob(40,28,10,10,'#c4161c',0,3);g.restore()}
function mom(x,y,s,t,o={}){person(x,y,s,{hair:o.hair||'#5a3a1c',coat:o.coat||'#c4546a',pants:o.coat||'#c4546a',mouth:o.mouth||'smile',brow:.2,bob:Math.sin(t*6+(o.ph||0))*3,armUp:o.up||0});
  blob(x-4*s,y-250*s,0,0,'#000',0,0)}
function bubble(x,y,w,h,txt,tail=1){g.save();g.translate(x,y);rrect(-w/2,-h/2,w,h,24,'#fff',6);poly([[-20*tail,h/2-4],[-40*tail,h/2+34],[10*tail,h/2-4]],'#fff',6);rrect(-w/2+6,h/2-12,w-12,16,0,'#fff',0);
  g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';let fs=34;font(fs,900);while(g.measureText(txt).width>w-30&&fs>14){fs-=2;font(fs,900)}g.fillText(txt,0,2);g.restore()}
function pumpkin(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);blob(0,0,70,56,'#f28a1c',0,7);blob(-34,0,36,52,'#e67a10',0,5);blob(34,0,36,52,'#e67a10',0,5);rrect(-8,-70,16,22,4,'#3a7a2a',5);
  poly([[-36,-14],[-14,-14],[-25,-34]],'#ffd23c',4);poly([[14,-14],[36,-14],[25,-34]],'#ffd23c',4);poly([[-34,12],[-18,26],[0,14],[18,26],[34,12],[34,30],[-34,30]],'#ffd23c',4);g.restore()}
function bat(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);const f=Math.sin(t*14)*.5;[-1,1].forEach(k=>{poly([[0,0],[k*50,-30-f*30],[k*70,10],[k*40,4],[k*30,24]],'#2a2030',4)});blob(0,0,12,14,'#2a2030',0,4);g.restore()}
function racer(x,y,s,t){horse(x,y,s,{});}
function scroll(x,y,s,rot,t){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);rrect(-150,-170,300,340,10,'#f4ecd0',7);blob(0,-172,160,18,'#e6d8a8',0,6);blob(0,172,160,18,'#e6d8a8',0,6);
  font(34,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('LAST WILL',0,-120);for(let i=0;i<6;i++)line([-110,-70+i*32],[110-(i%3)*30,-70+i*32],7,'rgba(43,26,16,.3)');g.restore()}
function grin(x,y,s,t){ // big devil-grin floating face tag
  g.save();g.translate(x,y);g.scale(s,s);blob(0,0,60,60,'#ffd23c',0,7);[-1,1].forEach(k=>blob(k*20,-10,8,12,INK,0,0));g.beginPath();g.arc(0,6,34,.1,Math.PI-.1);g.lineWidth=7;g.strokeStyle=INK;g.stroke();[-1,1].forEach(k=>line([k*10,-26-k*0],[k*34,-34+k*0],7,INK));g.restore()}
function ghostly(x,y,s,t){g.save();g.globalAlpha=.9;g.translate(x,y+Math.sin(t*3)*10);g.scale(s,s);g.beginPath();g.moveTo(-60,0);g.bezierCurveTo(-70,-120,70,-120,60,0);for(let i=0;i<4;i++)g.lineTo(60-i*30-15,i%2?0:22);g.closePath();g.fillStyle='rgba(255,255,255,.9)';g.fill();stroke(6);g.stroke();[-1,1].forEach(k=>blob(k*20,-56,6,10,INK,0,0));g.beginPath();g.arc(0,-34,14,.2,Math.PI-.2);stroke(5);g.stroke();g.restore()}
function sparkles(t,n,y0,y1,col){for(let i=0;i<n;i++){const x=(i*113+40)%W,y=y0+((i*71+t*60)%(y1-y0));g.save();g.translate(x,y);g.rotate(t*2+i);g.fillStyle=col||'#ffd23c';g.fillRect(-2,-9,4,18);g.fillRect(-9,-2,18,4);g.restore()}}
function floorG(y,c0,c1){grad(y,H,c0,c1);line([0,y],[W,y],6,INK)}

/* ---------------- HOOK ---------------- */
const HSH=[[0,2.1,h1],[2.1,99,h2]];
function h1(u,d,t){blobBG('#2a2a44','#6a5a8a');sparkles(t,10,100,900,'#fff');
  tombstone(360,720,1.5,'CHARLES MILLAR','1926');
  moneyPile(250,800,.9,t,1);
  gold('ONE DEAD MAN',360,230,110,eb(seg(t,.1,.45)),-.03);
  card('DIED. LEFT EVERYTHING','',360,360,eb(seg(t,.9,1.3)));
  const k=eb(seg(t,.9,1.4));dollarSign(560,610-Math.sin(t*4)*10,2.2*k,.3);dollarSign(150,560+Math.sin(t*4)*10,1.8*k,-.3)}
function h2(u,d,t){blobBG('#ffd9ec','#ffb0cf');
  [[130,830,'#e8607a'],[300,860,'#5aa0e0'],[470,830,'#7ac85a'],[620,870,'#f2b632']].forEach(([x,y,c],i)=>{const k=eo(seg(t,2.1+i*.12,2.6+i*.12));stroller(x+(1-k)*500,y+Math.sin(t*5+i)*3,.95,t+i,{col:c,cry:i%2,bow:'#fff'})});
  gold('BABY CONTEST',360,250,120,eb(seg(t,2.4,2.8)),.03);
  const n=Math.floor(seg(t,3.78,4.9)*10);card('10 YEARS',n+'',360,420,eb(seg(t,3.9,4.2)),'#fff7e0');
  font(120,900);g.textAlign='center';g.fillStyle='#fff';g.lineWidth=14;g.strokeStyle=INK;g.strokeText(String(Math.min(10,Math.max(0,n))),360,600);g.fillText(String(Math.min(10,Math.max(0,n))),360,600)}

/*STORY*/
const SH=[[0,3.5,s1],[3.5,5.9,s2],[5.9,7.6,s3],[7.6,9.7,s4],[9.7,12.3,s5],[12.3,14.1,s6],[14.1,17.0,s7],[17.0,18.7,s8],[18.7,22.7,s9],[22.7,24.0,s10],[24.0,26.4,s11],[26.4,29.7,s12],[29.7,32.8,s13],[32.8,34.0,s14],[34.0,36.8,s15],[36.8,39.9,s16],[39.9,43.2,s17],[43.2,46.4,s18],[46.4,48.1,s19],[48.1,99,s20]];

function s1(u,d,t){blobBG('#cfe6ff','#8fb5d9');skyline();
  lawyer(360,980,1.5,t,{up:.6});
  gold('CHARLES MILLAR',360,170,100,eb(seg(t,.54,.9)),-.03);
  card('TORONTO LAWYER','',360,290,eb(seg(t,1.6,1.95)));
  const k=eb(seg(t,2.72,3.1));stamp('PRANKS!',390,440,k*.8,.12);grin(110,560+Math.sin(t*5)*8,.8*k,t)}
function s2(u,d,t){blobBG('#2a1a4a','#6a2a6a');
  g.fillStyle='#ffe88a';g.beginPath();g.arc(560,260,90,0,7);g.fill();bat(180,380+Math.sin(t*3)*20,1.2,t);bat(450,200+Math.sin(t*3+1)*20,.9,t);
  calendar(250,640,1926);rrect(140,520,220,60,10,'#e8f0ff',0);
  g.fillStyle='#fff';g.fillRect(142,572,216,10);font(70,900);g.fillStyle='#c4161c';g.textAlign='center';g.fillText('31',250,555);font(34,900);g.fillStyle=INK;g.fillText('OCT',250,590);
  pumpkin(520,800+Math.sin(t*4)*5,1.3,t);
  gold('HALLOWEEN',360,200,120,eb(seg(t,3.98,4.4)),.03);
  stamp('1926',410,440,eb(seg(t,4.62,4.95)),-.1)}
function s3(u,d,t){blobBG('#26382a','#3f5a40');floorG(860,'#2f4a30','#1f3320');
  tombstone(360,880,1.35,'MILLAR','1926');
  const k=eb(seg(t,6.26,6.6));grin(560,560-Math.sin(t*4)*10,1.0*k,t);
  ghostly(160,620,1.2,t);
  gold('PUNCHLINE',360,200,120,eb(seg(t,6.82,7.2)),-.03);
  card('EVEN HIS DEATH','',360,320,eb(seg(t,5.95,6.3)))}
function s4(u,d,t){blobBG('#fff2c8','#f5d48a');
  scroll(360,640+Math.sin(t*3)*8,1.5,Math.sin(t*2)*.04,t);
  const k=eb(seg(t,8.88,9.26));gold('JOKE',360,300,150,k,-.05);
  card('HIS WILL','',360,180,eb(seg(t,7.64,8.0)))}
function s5(u,d,t){blobBG('#ffe9b8','#e8b866');floorG(900,'#8a5a30','#5a3a1c');
  barrel(450,900,1.7,{t,drip:1});
  preacher(170,900,1.2,t,{mouth:'open',brow:1,up:.8});
  const k=eb(seg(t,11.42,11.8));g.save();g.translate(520,620);g.scale(k,k);mug(0,0,1.5,{});line([-70,-110],[70,10],18,'#d01c1c');line([70,-110],[-70,10],18,'#d01c1c');g.restore();
  gold('BREWERY',360,170,130,eb(seg(t,10.02,10.46)),-.03);
  card('MINISTERS HATE ALCOHOL','',360,290,eb(seg(t,10.84,11.2)))}
function s6(u,d,t){blobBG('#4a2a1a','#8a5a30');rrect(40,700,640,70,10,'#6a3a1a',7);rrect(40,770,640,200,6,'#4a2a12',7);
  [140,360,580].forEach((x,i)=>{rrect(x-90,330,180,16,4,'#8a5a30',5);[0,1].forEach(j=>blob(x-40+j*80,310,16,26,['#3a8a3a','#a8322a','#c9a050'][(i+j)%3],0,5))});
  preacher(200,730,1.15,t,{mouth:'open',up:.9,brow:.2});preacher(510,730,1.15,t,{mouth:'smile',ph:2,dir:-1,brow:0});
  mug(330,700,1.0,{});mug(400,700,1.0,{});
  const k=eb(seg(t,12.96,13.32));gold('THE BAR',360,200,140,k,.03);
  card('PREACHERS NOW OWN IT','',360,1100-0,eb(seg(t,13.5,13.8)));
  card('SO NOW','',360,100,eb(seg(t,12.34,12.65)))}
function s7(u,d,t){blobBG('#9fd8f2','#e8f6c8');floorG(760,'#5aaa4a','#3a8a3a');
  line([0,880],[W,880],6,'#fff');
  const rx=-200+(t-14.1)*220;horse(rx%1000-100,800,1.5,{});
  rrect(0,500,W,30,0,'#fff',0);
  [90,630].forEach((x,i)=>{person(x,930,.8,{coat:'#444',pants:'#222',hat:'top',mouth:'grim',brow:-1,bob:Math.sin(t*5+i)*2,dir:i?-1:1})});
  gold('RACETRACK',360,170,125,eb(seg(t,14.48,14.96)),-.03);
  card('HATE HORSE RACING','',360,300,eb(seg(t,15.74,16.1)));
  stamp('NO',360,520,eb(seg(t,16.34,16.62)),.1)}
function s8(u,d,t){blobBG('#ffd23c','#ff9a2a');
  for(let i=0;i<16;i++){const a=i/16*6.28+t*.6;g.beginPath();g.moveTo(360,560);g.lineTo(360+Math.cos(a)*900,560+Math.sin(a)*900);g.lineTo(360+Math.cos(a+.15)*900,560+Math.sin(a+.15)*900);g.fillStyle='rgba(255,255,255,.18)';g.fill()}
  lawyer(360,980,1.5,t,{up:1});
  gold('THE BIG',360,240,150,eb(seg(t,17.08,17.4)),-.05);
  gold('PRANK',360,400,170,eb(seg(t,18.08,18.4)),.04)}
function s9(u,d,t){blobBG('#ffe0ee','#ffb8d6');floorG(880,'#b8e0a0','#7ec070');
  mom(190,880,1.3,t,{up:.7});
  stroller(450,880,1.3,t,{cry:0,bow:'#fff'});
  const n=Math.floor(seg(t,21.78,22.06)*10);
  gold('MOST BABIES',360,170,120,eb(seg(t,20.7,21.1)),-.03);
  card('TORONTO MOTHER','',360,310,eb(seg(t,19.8,20.15)));
  stamp('10 YEARS',360,500,eb(seg(t,22.06,22.34)),-.08);
  const k=eb(seg(t,18.74,19.1));moneyPile(560,430,.8*k,t,1)}
function s10(u,d,t){blobBG('#8a8a8a','#4a4a50');
  rrect(160,500,400,300,26,'#7a5a3a',8);line([160,590],[560,590],8,INK);rrect(300,540,120,34,8,'#c9a050',5);
  const k=eb(seg(t,22.78,23.1));blob(360,920,0,0,'#000',0,0);
  g.save();g.translate(360,420);g.rotate(Math.sin(t*5)*.1);g.scale(k,k);dollarSign(0,0,2.6,0);line([-70,-60],[70,60],14,'#d01c1c');g.restore();
  gold('MONEY TIGHT',360,190,120,eb(seg(t,23.0,23.4)),-.03);
  card('EMPTY WALLET','',360,880,eb(seg(t,23.44,23.8)))}
function s11(u,d,t){blobBG('#8a7a62','#5a5040');floorG(900,'#6a5a40','#3a3020');
  for(let i=0;i<4;i++){const x=110+i*165;person(x,910,.85,{coat:['#6a5a4a','#5a6a5a','#7a5a5a','#4a5a6a'][i],pants:'#3a2a1a',mouth:'grim',brow:1,bob:Math.sin(t*3+i)*3,hat:i%2?'news':null})}
  gold('GREAT',360,180,130,eb(seg(t,24.96,25.3)),-.03);gold('DEPRESSION',360,330,100,eb(seg(t,25.14,25.5)),.02);
  const k=eb(seg(t,25.82,26.04));stamp('WORSE',360,520,k,-.1)}
function s12(u,d,t){blobBG('#2a2a44','#6a5a8a');sparkles(t,8,120,900,'#fff');
  tombstone(190,930,1.0,'DEAD MAN','');
  const k=eb(seg(t,27.36,27.7));
  for(let i=0;i<7;i++){const f=((t*.6+i/7)%1);dollarSign(240+f*320,800-Math.sin(f*3.14)*260+i*6,1.1,f*2)}
  [440,560,640].forEach((x,i)=>{person(x,960,.7,{coat:['#8a6a4a','#6a7a8a','#a8706a'][i],pants:'#3a2a1a',mouth:'smile',brow:.5,armUp:1,bob:Math.sin(t*6+i)*3})});
  gold('A DEAD MAN',360,170,120,eb(seg(t,26.78,27.16)),-.03);
  card('PAYS POOR FAMILIES','',360,300,eb(seg(t,27.6,27.95)));
  gold('MORE KIDS',360,440,100,eb(seg(t,28.72,29.0)),.03)}
function s13(u,d,t){blobBG('#fff0d8','#f5c88a');floorG(900,'#c98a5a','#8a5a30');
  person(170,900,1.2,{coat:'#1f2a4a',pants:'#14141c',hair:'#3a2a1a',stache:1,mouth:'smirk',bob:Math.sin(t*5)*3,armUp:.5});
  mom(540,900,1.2,t,{coat:'#c4546a',up:0,mouth:'shock'});
  const a=eb(seg(t,30.98,31.3)),b=eb(seg(t,31.58,31.9)),c=eb(seg(t,33.06,33.4));
  bubble(250,430,420,90,'DARLING...',1);
  if(t>31.58)bubble(300,560,520,90,"IT'S NOT JUST LOVE",1);
  card('IMAGINE TELLING YOUR WIFE','',360,160,eb(seg(t,29.72,30.05)));
  stamp('COMPETITION',360,720,eb(seg(t,33.06,33.4)),-.08)}
function s14(u,d,t){blobBG('#2a1a4a','#7a2a8a');
  rrect(110,420,500,380,20,'#fff7e0',8);font(50,900);g.fillStyle=INK;g.textAlign='center';g.fillText('MOMS vs MOMS',360,480);
  const sc=[Math.floor(seg(t,32.9,33.6)*7),Math.floor(seg(t,33.0,33.7)*9)];
  font(150,900);g.fillText(sc[0]+'  :  '+sc[1],360,660);
  stroller(160,300,.7,t,{col:'#5aa0e0'});stroller(560,300,.7,t,{col:'#e8607a'});
  gold('RACE!',360,180,150,eb(seg(t,33.1,33.5)),-.04)}
function s15(u,d,t){blobBG('#e0f0ff','#b8d8f5');floorG(900,'#dfeee8','#a8c8b8');
  const n=Math.floor(seg(t,35.54,36.5)*12);
  for(let i=0;i<8;i++){const k=eb(seg(t,34.3+i*.18,34.7+i*.18));crib(100+(i%4)*165,650+Math.floor(i/4)*230,.95*k,{baby:1,cry:i%3==0,blink:i%2,bow:i%3==1?'#e8607a':null})}
  card('COURT COUNT','',360,160,eb(seg(t,35.06,35.4)));
  gold('EVERY BABY',360,300,110,eb(seg(t,35.76,36.2)),-.03);
  rrect(250,880,220,90,16,'#222',7);font(70,900);g.fillStyle='#4aff8a';g.textAlign='center';g.fillText(String(n),360,925)}
function s16(u,d,t){blobBG('#fff2d0','#f0cf90');floorG(900,'#c9a070','#8a6a40');
  const k=eb(seg(t,37.84,38.2));
  stroller(180,880,1.1,t,{col:'#5aa0e0'});stroller(500,880,1.1,t,{col:'#e8607a',bow:'#fff'});
  rrect(260,280,200,20,6,'#8a5a30',6);line([360,300],[360,440],10,INK);line([290,440],[430,440],10,INK);
  g.save();g.translate(360,320);g.rotate(Math.sin(t*3)*.12);line([-120,0],[120,0],8,INK);rrect(-170,0,100,12,6,'#c9a050',5);rrect(70,0,100,12,6,'#c9a050',5);g.restore();
  gold('?',360,540,260,eb(seg(t,37.16,37.5)),Math.sin(t*3)*.1);
  card('OUTSIDE MARRIAGE','',360,160,eb(seg(t,38.36,38.74)));
  stamp('COUNTED?',360,720,eb(seg(t,39.14,39.5)),.08)}
function s17(u,d,t){blobBG('#6a4a2a','#a8783a');rrect(40,780,640,220,12,'#5a3a1a',8);
  judgeP(360,780,1.25,t,{point:.8});
  gavel(560,520+Math.sin(t*8)*10,-.5+Math.sin(t*8)*.3);
  [[130,900,-.2],[280,920,.1],[440,900,-.1],[590,920,.2]].forEach(([x,y,r],i)=>{const k=eb(seg(t,41.22+i*.12,41.6+i*.12));certificate(x,y,1.0*k,r,t)});
  card('A JUDGE','',360,150,eb(seg(t,40.44,40.8)));
  gold('BIRTH',360,270,100,eb(seg(t,41.22,41.6)),-.05);gold('CERTIFICATES',360,390,70,eb(seg(t,41.44,41.86)),.03);
  stamp('BABY RACE',360,600,eb(seg(t,42.44,42.76)),.06)}
function s18(u,d,t){blobBG('#d8f5d0','#9fd88a');floorG(900,'#bde8a0','#7ac060');
  const cols=['#c4546a','#5a7ab8','#b8762a','#8a3a8a'];
  for(let i=0;i<4;i++){const k=eb(seg(t,43.88+i*.12,44.3+i*.12));mom(90+i*180,900,.85*k,t,{coat:cols[i],hair:['#5a3a1c','#1a1a1a','#a8622a','#e0c070'][i],ph:i,up:.6,mouth:'smile'})}
  moneyPile(360,520+Math.sin(t*3)*6,1.2,t,eo(seg(t,43.3,44.0)));
  gold('FOUR MOTHERS',360,170,115,eb(seg(t,44.04,44.4)),-.03);
  card('SPLIT THE MONEY','',360,290,eb(seg(t,44.28,44.6)));
  stamp('9 KIDS EACH',360,680,eb(seg(t,45.28,45.6)),.07)}
function s19(u,d,t){blobBG('#f4efe0','#e0d8c0');
  diaperProp(360,620+Math.sin(t*3)*10,2.2,Math.sin(t*2)*.1);
  const k=eb(seg(t,46.46,46.8));
  g.save();g.translate(360,620);line([-240,-160],[240,160],20,'#d01c1c');line([240,-160],[-240,160],20,'#d01c1c');g.restore();
  card('MILLAR','',360,160,eb(seg(t,46.46,46.8)));
  gold('NEVER',360,300,120,eb(seg(t,46.6,46.95)),-.03);
  stamp('ONE DIAPER',360,880,eb(seg(t,47.58,47.9)),.06)}
function s20(u,d,t){blobBG('#ffd23c','#ff8a2a');sparkles(t,16,100,900,'#fff');
  for(let i=0;i<16;i++){const a=i/16*6.28+t*.5;g.beginPath();g.moveTo(360,620);g.lineTo(360+Math.cos(a)*900,620+Math.sin(a)*900);g.lineTo(360+Math.cos(a+.14)*900,620+Math.sin(a+.14)*900);g.fillStyle='rgba(255,255,255,.18)';g.fill()}
  lawyer(360,960,1.45,t,{up:1,mouth:'smile'});
  ghostly(130,560,.9,t);
  moneyPile(580,900,.9,t,1);
  gold('MILLAR WON',360,180,130,eb(seg(t,48.34,48.7)),-.03);
  gold('BIGGEST PRANK',360,330,95,eb(seg(t,48.98,49.3)),.03)}
