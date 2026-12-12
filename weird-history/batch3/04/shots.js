/* EP04 The Cat Spy */
/* ---------- new props ---------- */
function wifi(x,y,s,t,col='#2de2ff'){g.save();g.translate(x,y);g.scale(s,s);for(let i=0;i<3;i++){const a=.35+.65*((Math.sin(t*6-i*1.2)+1)/2);g.beginPath();g.arc(0,0,40+i*34,-Math.PI*.8,-Math.PI*.2);g.lineWidth=14;g.strokeStyle=INK;g.stroke();g.lineWidth=8;g.globalAlpha=a;g.strokeStyle=col;g.stroke();g.globalAlpha=1}blob(0,0,10,10,col,0,4);g.restore()}
function fish(x,y,s,rot=0,plate=0){g.save();g.translate(x,y);g.scale(s,s);if(plate){blob(0,34,100,22,'#fff',0,6)}g.rotate(rot);poly([[-40,0],[-86,-30],[-86,30]],'#f08a3a',6);blob(0,0,54,28,'#5aa8d8',0,6);line([-10,-20],[-10,20],5,'rgba(255,255,255,.6)');line([14,-18],[14,18],5,'rgba(255,255,255,.6)');g.beginPath();g.arc(30,-6,6,0,7);g.fillStyle='#fff';g.fill();stroke(3);g.stroke();blob(31,-6,2.5,2.5,INK,0,0);g.restore()}
function cat(x,y,s,o={}){
  const t=o.t||0,C=o.col||'#f0a040',D=o.dk||'#c9762a',L='#fff1d6';
  g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);
  const sw=Math.sin(t*3)*12;
  g.beginPath();g.moveTo(-56,-46);
  if(o.antenna)g.quadraticCurveTo(-118,-50,-110+sw*.3,-150);else g.bezierCurveTo(-130,-30,-150+sw,-90,-112+sw,-150);
  g.lineCap='round';g.lineWidth=26;g.strokeStyle=INK;g.stroke();g.lineWidth=16;g.strokeStyle=C;g.stroke();
  if(!o.antenna)blob(-112+sw,-150,10,10,D,0,4);
  if(o.antenna){const ax=-110+sw*.3;line([ax,-150],[ax,-240],9,INK);line([ax,-150],[ax,-240],4,'#cfd3d8');line([ax-20,-205],[ax+20,-205],9,INK);line([ax-20,-205],[ax+20,-205],4,'#cfd3d8');line([ax-14,-228],[ax+14,-228],9,INK);line([ax-14,-228],[ax+14,-228],4,'#cfd3d8');blob(ax,-246,10,10,Math.sin(t*10)>0?'#ff3a3a':'#a02020',0,4)}
  blob(-46,-30,30,26,C,0,6);blob(46,-30,30,26,C,0,6);
  blob(0,-78,60,68,C,0,6);blob(0,-62,36,46,L,0,0);
  [-1,1].forEach(k=>{for(let i=0;i<3;i++)line([k*58,-110+i*18],[k*40,-106+i*18],6,D)});
  [-1,1].forEach(k=>{line([k*24,-60],[k*24,-14],24,INK);line([k*24,-60],[k*24,-14],16,C);blob(k*24,-10,19,12,L,0,5)});
  if(o.battery){rrect(-36,-112,72,46,8,'#2c2c34',5);rrect(36,-98,10,18,3,'#2c2c34',4);rrect(-30,-106,46,34,4,'#4be07a',0);poly([[6,-104],[-8,-88],[0,-88],[-6,-74],[10,-92],[2,-92]],'#fff6a0',3)}
  if(o.zip){line([0,-128],[0,-40],5,INK);for(let i=0;i<8;i++)line([-9,-122+i*11],[9,-114+i*11],3,INK);blob(0,-128,6,6,'#c9ccd0',0,3)}
  // ears + head
  [-1,1].forEach(k=>{poly([[k*52,-176],[k*50,-232],[k*14,-198]],C,6);poly([[k*44,-184],[k*44,-216],[k*24,-198]],'#f4a0b0',0)});
  blob(0,-150,64,54,C,0,6);
  for(let i=-1;i<=1;i++)line([i*12,-200],[i*10,-184],5,D);
  blob(-30,-132,24,18,L,0,0);blob(30,-132,24,18,L,0,0);
  [-1,1].forEach(k=>{const ex=k*24;
    if(o.x){line([ex-10,-166],[ex+10,-146],5,INK);line([ex+10,-166],[ex-10,-146],5,INK)}
    else if(o.shut){g.beginPath();g.arc(ex,-156,11,.2,Math.PI-.2);stroke(5);g.stroke()}
    else if(o.heart){heart(ex,-150,.34,'#e0405a')}
    else{g.beginPath();g.ellipse(ex,-156,14,o.blink?3:17,0,0,7);g.fillStyle='#fff';g.fill();stroke(4);g.stroke();if(!o.blink){g.beginPath();g.ellipse(ex+(o.look||0)*6,-156+(o.lookY||0)*5,6,o.small?7:13,0,0,7);g.fillStyle=INK;g.fill()}}
    if(o.shades){rrect(ex-19,-172,38,26,8,'#111',4)}
  });
  if(o.shades)line([-6,-160],[6,-160],5,INK);
  poly([[-7,-140],[7,-140],[0,-131]],'#e87a8a',3);
  if(o.mouth==='open'){blob(0,-116,11,14,'#7a1d1d',0,4);if(o.tongue)blob(0,-108,7,9,'#ff6a86',0,3)}
  else if(o.mouth==='flat'){line([-14,-122],[14,-122],4,INK)}
  else{g.beginPath();g.moveTo(-16,-124);g.quadraticCurveTo(-8,-112,0,-126);g.quadraticCurveTo(8,-112,16,-124);stroke(4);g.stroke();if(o.tongue)blob(0,-112,7,10,'#ff6a86',0,3)}
  [-1,1].forEach(k=>{for(let i=0;i<3;i++)line([k*34,-132+i*6],[k*88,-146+i*13],3,INK)});
  if(o.mic){blob(-58,-186,13,18,'#555a60',.4,5);blob(-58,-186,6,9,'#c9ccd0',.4,0);blob(-50,-176,4,4,Math.sin(t*10)>0?'#ff3a3a':'#8a2020',0,0)}
  g.restore();
}
function agent(x,y,s,o={}){
  person(x,y,s,Object.assign({hair:'#1a1a1a',coat:'#16161e',pants:'#16161e',mouth:'grim',brow:-.5},o));
  g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);const hy=-262+(o.bob||0);
  poly([[-24,-205],[24,-205],[0,-158]],'#f6f6f6',3);poly([[-7,-200],[7,-200],[11,-160],[0,-146],[-11,-160]],'#c4161c',4);
  rrect(-42,hy-12,36,24,8,'#111',4);rrect(6,hy-12,36,24,8,'#111',4);line([-6,hy-4],[6,hy-4],5,INK);
  line([-52,hy+4],[-48,hy+36],3,'#aaa');blob(-48,hy+38,4,4,'#aaa',0,0);
  if(o.nose){line([2,hy+14],[2+o.nose,hy+20],12,INK);line([2,hy+14],[2+o.nose,hy+20],7,'#f0b890')}
  g.restore();
}
function russian(x,y,s,o={}){
  person(x,y,s,{coat:o.coat||'#6b4a3a',pants:'#3a3a44',stache:1,mouth:o.mouth||'flat',bob:o.bob||0,dir:o.dir||1});
  g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);const hy=-262+(o.bob||0);
  [-1,1].forEach(k=>blob(k*56,hy+2,16,30,'#9a9aa4',0,5));blob(0,hy-56,62,30,'#9a9aa4',0,5);blob(0,hy-60,8,8,'#c4161c',0,2);g.restore();
}
function bench(x,y,w){rrect(x-w/2,y-120,w,34,8,'#9a6a3a',6);rrect(x-w/2,y-84,w,30,8,'#b5803f',6);[-1,1].forEach(k=>{rrect(x+k*(w/2-24)-8,y-60,16,70,3,INK,0)});}
function moneyPile(x,y,s,n){g.save();g.translate(x,y);g.scale(s,s);for(let r=0;r<n;r++){rrect(-92+(r%2)*8,-22-r*22,184,24,5,'#8fc79a',5);rrect(-16+(r%2)*8,-22-r*22,32,24,2,'#e8d890',3)}font(34,900);g.fillStyle='#1d4a2a';g.textAlign='center';g.textBaseline='middle';g.fillText('$',0,-10-(n-1)*22);g.restore()}
function moneyBag(x,y,s){g.save();g.translate(x,y);g.scale(s,s);blob(0,-50,56,52,'#c9a96a',0,6);poly([[-18,-96],[18,-96],[26,-110],[-26,-110]],'#c9a96a',5);line([-20,-98],[20,-98],7,'#8a4a1a');font(48,900);g.fillStyle='#5a3a10';g.textAlign='center';g.textBaseline='middle';g.fillText('$',0,-46);g.restore()}
function rain(t,n,seed){for(let i=0;i<n;i++){const x=60+rnd(i+seed)*600,y=((t*260*(.6+rnd(i+3))+rnd(i+9)*1500)%1500)-150;g.save();g.translate(x,y);g.rotate(Math.sin(t*3+i)*.8);bill(0,0,.26);g.restore()}}
function snow(t,n){for(let i=0;i<n;i++){const x=(rnd(i)*W+Math.sin(t*1.5+i)*20+W)%W,y=((t*70*(.5+rnd(i+4))+rnd(i+8)*1300)%1300)-20;blob(x,y,5,5,'rgba(255,255,255,.9)',0,0)}}
function stars4(x,y,t,r=60){for(let i=0;i<4;i++){const a=t*6+i*1.57;blob(x+Math.cos(a)*r,y+Math.sin(a)*r*.4,9,9,'#ffd23c',0,3)}}
function tree(x,y,s){rrect(x-14*s,y-150*s,28*s,150*s,6,'#7a5230',6);blob(x,y-190*s,90*s,80*s,'#3f9a46',0,6);blob(x-44*s,y-160*s,52*s,44*s,'#4aae52',0,6);blob(x+46*s,y-166*s,52*s,44*s,'#4aae52',0,6)}
function parkBG(){grad(0,640,'#8fd2ee','#e8f7d0');g.fillStyle='#ffe88a';g.beginPath();g.arc(600,170,60,0,7);g.fill();grad(640,H,'#6bbf5a','#3f8a3c');tree(110,700,1.1);tree(610,690,1);}
function furRouter(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);
  [-1,1].forEach(k=>{line([k*90,-90],[k*130,-210],14,INK);line([k*90,-90],[k*130,-210],7,'#cfd3d8');blob(k*130,-216,12,12,'#e0322a',0,4)});
  [-1,1].forEach(k=>poly([[k*70,-86],[k*80,-150],[k*34,-100]],'#f0a040',6));
  rrect(-190,-100,380,140,24,'#f0a040',7);
  for(let i=0;i<14;i++){const fx=-180+i*27;poly([[fx,-100],[fx+13,-122],[fx+27,-100]],'#f0a040',5);poly([[fx,40],[fx+13,60],[fx+27,40]],'#f0a040',5)}
  for(let i=0;i<5;i++){poly([[-190,-80+i*28],[-210,-70+i*28],[-190,-62+i*28]],'#f0a040',4);poly([[190,-80+i*28],[210,-70+i*28],[190,-62+i*28]],'#f0a040',4)}
  for(let i=0;i<7;i++)line([-150+i*50,-96],[-134+i*50,-70],7,'#c9762a');
  [-1,1].forEach(k=>{g.beginPath();g.ellipse(k*40,-34,15,19,0,0,7);g.fillStyle='#fff';g.fill();stroke(4);g.stroke();g.beginPath();g.ellipse(k*40,-34,5,13,0,0,7);g.fillStyle=INK;g.fill()});
  poly([[-8,-14],[8,-14],[0,-4],[0,-4]],'#e87a8a',3);
  for(let i=0;i<4;i++){blob(-160+i*26,18,6,6,['#4be07a','#4be07a','#ffd23c','#ff5a5a'][i]&&(Math.sin(t*8+i*2)>-.3?['#4be07a','#4be07a','#ffd23c','#ff5a5a'][i]:'#333'),0,3)}
  g.restore()}
function scissors(x,y,s,t){g.save();g.translate(x,y);g.rotate(-.5);g.scale(s,s);const o=Math.abs(Math.sin(t*6))*.25;
  g.save();g.rotate(o);poly([[0,0],[120,-8],[0,-14]],'#cfd3d8',5);g.beginPath();g.arc(-20,10,18,0,7);g.lineWidth=9;g.strokeStyle=INK;g.stroke();g.lineWidth=4;g.strokeStyle='#e0322a';g.stroke();g.restore();
  g.save();g.rotate(-o);poly([[0,0],[120,8],[0,14]],'#cfd3d8',5);g.beginPath();g.arc(-20,-10,18,0,7);g.lineWidth=9;g.strokeStyle=INK;g.stroke();g.lineWidth=4;g.strokeStyle='#e0322a';g.stroke();g.restore();g.restore()}
function taxi(x,y,s){g.save();g.translate(x,y);g.scale(s,s);
  rrect(-150,-80,300,60,16,'#ffd23c',7);rrect(-86,-140,150,64,22,'#ffd23c',7);rrect(-72,-130,56,44,8,'#bfe4f2',4);rrect(-6,-130,60,44,8,'#bfe4f2',4);
  rrect(-34,-168,70,28,6,'#fff',5);font(22,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';if(x>60&&x<660)g.fillText('TAXI',1,-154);
  for(let i=0;i<8;i++)rrect(-146+i*36,-52,18,12,0,i%2?'#fff':INK,0);
  [-90,90].forEach(wx=>{blob(wx,-18,34,34,'#222',0,6);blob(wx,-18,14,14,'#999',0,3)});blob(150,-62,10,12,'#fff6a0',0,4);g.restore()}
function folder(x,y,s){g.save();g.translate(x,y);g.scale(s,s);rrect(-170,-250,130,40,10,'#d9b86a',6);rrect(-170,-230,340,280,12,'#e8c878',7);font(36,900);g.fillStyle='#8a1a1a';g.textAlign='center';g.textBaseline='middle';g.fillText('TOP SECRET',0,-190);
  [[-40,-80],[0,-110],[40,-80],[-20,-50],[20,-50]].forEach(([px,py],i)=>blob(px,py+(i<3?0:0),i<3?12:16,i<3?14:18,'#5a3a1a',0,0));blob(0,-20,38,32,'#5a3a1a',0,0);
  [[-52,-72],[-18,-96],[18,-96],[52,-72]].forEach(([px,py])=>blob(px,py,10,13,'#5a3a1a',0,0));g.restore()}
function seal(x,y,r){blob(x,y,r,r,'#1f2a4a',0,6);blob(x,y,r*.78,r*.78,'#e8d890',0,3);font(r*.6,900);g.fillStyle='#1f2a4a';g.textAlign='center';g.textBaseline='middle';g.fillText('CIA',x,y+2)}

/* ---------- HOOK ---------- */
const HSH=[[0,2.0,h1],[2.0,99,h2]];
function h1(u,d,t){blobBG('#1c2540','#3b4f78');snow(t,16);
  moneyPile(130,960,1.0,4);moneyPile(590,960,.9,3);rain(t,12,5);
  agent(360,930,1.35,{mouth:'smirk',bob:Math.sin(t*6)*3,armUp:.6});
  gold('CIA',360,230,210,eb(seg(t,.1,.4)),-.03);
  card('MILLIONS',0,360,360,eb(seg(t,.88,1.18)));}
function h2(u,d,t){blobBG('#ffe9b0','#ffc76a');
  for(let i=0;i<10;i++){const a=i/10*6.28+t*.2;line([360,640],[360+Math.cos(a)*900,640+Math.sin(a)*900],26,'rgba(255,255,255,.16)')}
  cat(350,930,2.0,{t,shades:1,antenna:1,mic:1,mouth:'smile'});
  fish(590,880,1.1,-.1+Math.sin(t*4)*.08,1);
  gold('CAT SPY',360,230,180,eb(seg(t,2.04,2.34)),.03);
  card('ONLY CARED ABOUT LUNCH',0,360,350,eb(seg(t,3.56,3.86)));
  card('LUNCH',0,590,740,eb(seg(t,4.42,4.7)));}

/*STORY*/
const SH=[[0,2.4,s1],[2.4,5.2,s2],[5.2,7.5,s3],[7.5,9.4,s4],[9.4,10.8,s5],[10.8,11.9,s6],[11.9,13.0,s7],[13.0,14.3,s8],[14.3,16.9,s9],[16.9,19.5,s10],[19.5,23.4,s11],[23.4,25.2,s12],[25.2,26.8,s13],[26.8,28.1,s14],[28.1,29.1,s15],[29.1,32.0,s16],[32.0,35.6,s17],[35.6,40.0,s18],[40.0,42.2,s19],[42.2,99,s20]];

function s1(u,d,t){blobBG('#1c2a4c','#4a6a9a');snow(t,24);
  for(let i=0;i<12;i++)blob(60+i*58,90+rnd(i)*180,3,3,'#fff',0,0);
  blob(580,200,54,54,'#f2f2e0',0,5);
  rrect(110,600,500,330,6,'#c9ccd0',7);for(let i=0;i<6;i++)rrect(140+i*76,640,36,230,4,'#e4e6ea',4);rrect(100,580,520,36,4,'#a8abb0',6);poly([[100,580],[360,500],[620,580]],'#a8abb0',7);rrect(320,780,80,150,6,'#2a3a5a',5);
  seal(360,545,36);line([360,500],[360,430],6,INK);flagUS(412,440,.9);
  gold('1960s',360,250,190,eb(seg(t,.4,.7)),-.03);
  card('THE COLD WAR',0,360,370,eb(seg(t,1.58,1.88)));}
function s2(u,d,t){parkBG();
  const tk=Math.sin(t*9);
  russian(215,880,.9,{mouth:tk>0?'open':'flat',bob:Math.abs(tk)*3});russian(505,880,.9,{coat:'#4a5a6a',dir:-1,mouth:tk<0?'open':'flat',bob:Math.abs(tk)*3});
  bench(360,860,520);
  rrect(600,500,24,260,6,'#7a5230',6);
  agent(640,780,.62,{dir:-1,armUp:1,mouth:'smirk'});
  g.save();g.globalAlpha=.5+.4*Math.sin(t*8);for(let i=0;i<3;i++){g.beginPath();g.arc(560,570,20+i*16,Math.PI*.7,Math.PI*1.3);g.lineWidth=5;g.strokeStyle=INK;g.stroke()}g.restore();
  card('CIA WANTS TO LISTEN',0,360,150,eb(seg(t,2.5,2.8)));
  gold('2 RUSSIANS',360,260,140,eb(seg(t,3.66,3.96)),-.03);
  card('PARK BENCH',0,360,640,eb(seg(t,4.6,4.9)));}
function s3(u,d,t){blobBG('#2a2a3a','#5a4a5a');
  g.save();g.globalAlpha=.35;poly([[620,0],[260,900],[600,900]],'#fff6a0',0);g.restore();
  g.save();g.translate(150,640);g.scale(1,1);const cx=Math.sin(t*5)*20;blob(cx,0,40,26,'#2a2a2a',0,6);for(let i=0;i<3;i++){line([cx-20+i*20,-14],[cx-34+i*34,-44],5,INK);line([cx-20+i*20,14],[cx-34+i*34,44],5,INK)}blob(cx+34,0,18,16,'#2a2a2a',0,5);g.restore();
  agent(400,930,1.25,{mouth:'shock',brow:1,walk:t*10,bob:Math.sin(t*14)*3});
  g.save();g.globalAlpha=Math.sin(t*10)>0?1:.3;font(120,900);g.fillStyle='#e0322a';g.textAlign='center';g.fillText('!',560,520);g.restore();
  card('A BUG',0,200,190,eb(seg(t,5.52,5.82)));
  card('OR AN AGENT',0,420,280,eb(seg(t,6.18,6.48)));
  stamp('SPOTTED',360,440,eb(seg(t,6.86,7.1))*.8,-.1);}
function s4(u,d,t){blobBG('#ffe3f0','#ffc2d9');
  for(let i=0;i<8;i++){const a=i/8*6.28;line([360,700],[360+Math.cos(a)*900,700+Math.sin(a)*900],30,'rgba(255,255,255,.28)')}
  cat(360,930,2.2,{t,mouth:'smile',look:Math.sin(t*2)});
  for(let i=0;i<5;i++)heart(120+i*120,700-((t*60+i*70)%260),.5+.1*(i%2),'#ff6a9a');
  gold('NOBODY SUSPECTS',360,200,120,eb(seg(t,7.74,8.04)),-.02);
  gold('A CAT',360,310,150,eb(seg(t,8.84,9.14)),.03);}
function s5(u,d,t){blobBG('#d8f0ec','#9cc9c2');rrect(0,880,W,400,0,'#7fb0a8',0);
  cat(360,920,2.3,{t,zip:1,mouth:'open',look:Math.sin(t*5),small:1});
  agent(100,960,1.0,{armUp:.7,mouth:'smirk'});scissors(210,720+Math.sin(t*6)*6,1.3,t);
  agent(630,960,1.0,{dir:-1,armUp:.4,mouth:'smirk'});
  card('THEY CUT THE CAT OPEN',0,360,200,eb(seg(t,9.48,9.78)));}
function s6(u,d,t){blobBG('#e8e0ff','#b6a6ec');
  for(let i=0;i<4;i++){g.beginPath();g.arc(190,620,40+((t*80+i*40)%160),Math.PI*.8,Math.PI*1.2);g.lineWidth=5;g.strokeStyle='rgba(43,26,16,'+(1-((t*80+i*40)%160)/160)+')';g.stroke()}
  cat(380,1120,3.3,{t,mic:1,mouth:'smile',look:-.6});
  card('MICROPHONE',0,360,230,eb(seg(t,10.92,11.22)));
  poly([[210,330],[250,360],[205,380]],'#2b1a10',0);}
function s7(u,d,t){blobBG('#d6f5d6','#8fd69a');
  for(let i=0;i<9;i++){const a=i/9*6.28+t;line([360,820],[360+Math.cos(a)*120,820+Math.sin(a)*120],8,'rgba(255,240,100,.6)')}
  cat(360,1010,2.7,{t,battery:1,mouth:'flat',look:.4});
  card('BATTERY',0,360,230,eb(seg(t,12.02,12.32)));
  gold('+',360,350,150,eb(seg(t,12.5,12.8)),.05);}
function s8(u,d,t){blobBG('#ffe0c2','#ffb98a');
  cat(470,1010,2.4,{t,antenna:1,mouth:'smile',look:-.5});
  wifi(470-110*2.4+Math.sin(t*3)*3,1010-246*2.4-20,1.4,t);
  card('ANTENNA',0,360,200,eb(seg(t,13.12,13.42)));
  card('IN THE TAIL',0,360,300,eb(seg(t,13.74,14.04)));}
function s9(u,d,t){blobBG('#12182e','#2a3a6a');for(let i=0;i<30;i++)blob(rnd(i)*W,rnd(i+7)*900,2.5,2.5,'#fff',0,0);
  const ca=1-seg(t,14.9,15.4),ra=seg(t,15.2,15.6);
  g.save();g.globalAlpha=ca;cat(360,960,2.2,{t,antenna:1,mouth:'smile'});g.restore();
  g.save();g.globalAlpha=ra;furRouter(360,860,1.35,t);wifi(360,470,1.5,t);g.restore();
  gold('WI-FI ROUTER',360,200,130,eb(seg(t,15.46,15.76)),-.03);
  gold('WITH FUR',360,320,150,eb(seg(t,16.32,16.62)),.03);}
function s10(u,d,t){blobBG('#2c6a46','#164a2e');rain(t,16,2);
  moneyPile(150,1000,1.3,8);moneyPile(570,1000,1.2,6);moneyPile(360,960,1.4,10);moneyBag(180,740,1.1);moneyBag(540,740,1.1);
  card('IT REPORTEDLY COST',0,360,120,eb(seg(t,17.06,17.36)));
  gold('$10-20 MILLION',360,240,120,eb(seg(t,17.74,18.04)),-.03);}
function s11(u,d,t){blobBG('#9fd0ee','#e6f4ff');capitol(360,640,.8);grad(640,H,'#6bbf5a','#3f8a3c');
  const cols=['#f0a040','#8a8a92','#2a2a2a','#fff1d6','#c9762a','#b0a090'];
  for(let r=0;r<2;r++)for(let i=0;i<6;i++){const k=Math.min(1,seg(t,19.62+(r*6+i)*.12,19.9+(r*6+i)*.12));if(k>0)cat(75+i*114+(r?50:0),770+r*130,.62*eb(k),{t:t+i,col:cols[(i+r*2)%6],dk:'#8a5a2a',mouth:'smile',look:Math.sin(t*2+i)})}
  [0,1].forEach(i=>{const k=eb(seg(t,22.56+i*.2,22.86+i*.2));if(k>0)russian(130+i*460,980,.5*k,{coat:i?'#4a5a6a':'#6b4a3a',dir:i?-1:1,mouth:'smile'})});
  card('EVERY CAT IN WASHINGTON',0,360,150,eb(seg(t,20.72,21.02)));
  card('A FEW RUSSIANS',0,360,250,eb(seg(t,22.56,22.86)));}
function s12(u,d,t){blobBG('#f4e4c2','#d9be8a');
  rrect(80,260,560,300,10,'#2e5a46',10);rrect(100,276,520,268,6,'#3a6a54',0);font(46,900);g.fillStyle='#f2f2e0';g.textAlign='center';g.textBaseline='middle';g.fillText('CAT SCHOOL',360,330);g.fillText('SIT!',360,440);rrect(80,560,560,18,6,'#8a5a2a',6);
  agent(170,980,1.05,{mouth:'open',brow:-1,point:1});
  g.save();g.translate(250,780);line([0,0],[50,-24],8,INK);blob(60,-28,10,10,'#c9ccd0',0,4);g.restore();
  cat(520,980,1.8,{t,dir:-1,mouth:'flat',look:Math.sin(t*3)*.4+.4,blink:Math.sin(t*3)>.9});
  card('TRAINING',0,360,150,eb(seg(t,24.4,24.7)));}
function s13(u,d,t){blobBG('#ffd9d0','#ffb0a0');
  cat(330,950,2.1,{t,mouth:'flat',tongue:0,look:-1,blink:Math.sin(t*4)>.8});
  agent(640,980,.9,{dir:-1,mouth:'shock',brow:1,bob:Math.sin(t*14)*2});
  for(let i=0;i<3;i++){blob(560+Math.sin(t*10+i)*6,640+i*20,5,9,'#8fd0f0',0,3)}
  gold('A CAT',360,200,150,eb(seg(t,25.32,25.62)),-.03);
  stamp('UNTRAINABLE',360,380,eb(seg(t,26.14,26.4))*.78,-.08);}
function s14(u,d,t){blobBG('#d8e6f8','#a8c0e4');
  agent(190,960,1.5,{mouth:'open',brow:-1,point:1,bob:Math.sin(t*14)*2});
  cat(560,960,1.5,{t,mouth:'flat',look:1,blink:Math.sin(t*3)>.5});
  card('GO LISTEN TO THE RUSSIANS',0,360,200,eb(seg(t,26.98,27.28)));
  poly([[300,236],[340,236],[270,330]],'#fff7e0',6);}
function s15(u,d,t){blobBG('#fff0c8','#ffd98a');
  cat(300,980,2.4,{t,heart:1,mouth:'open',tongue:1});
  fish(580,720,1.3,-.2+Math.sin(t*5)*.1,1);
  for(let i=0;i<4;i++)blob(330,880+((t*90+i*30)%100),4,8,'#8fd0f0',0,0);
  gold('HUNGRY',360,220,170,eb(seg(t,28.32,28.62)),-.03);}
function s16(u,d,t){blobBG('#e0d8f8','#bfb0ec');line([360,230],[360,1000],0,'#000');
  rrect(358,300,4,640,0,INK,0);
  agent(190,960,1.2,{mouth:'grim',bob:Math.sin(t*3)*2});folder(190,620,.5);
  cat(540,960,1.6,{t,mouth:'open',tongue:1,heart:1});fish(540,820,.9,0,1);for(let i=0;i<3;i++)heart(470+i*60,640-((t*50+i*40)%100),.4,'#ff6a9a');
  card('CAT',0,540,330,eb(seg(t,29.86,30.14)));
  gold('PRIORITIES',360,190,130,eb(seg(t,30.42,30.72)),-.03);
  card('CIA',0,190,330,eb(seg(t,31.18,31.46)));}
function s17(u,d,t){blobBG('#9fb4c8','#dfe3e6');bricks(280,740,3);grad(740,H,'#5a5a60','#3a3a40');for(let i=0;i<8;i++)rrect(i*100-((t*40)%100),980,60,12,3,'#e8e0a0',0);
  const hit=34.7,tx=lerp(-260,330,eo(seg(t,33.4,hit)));
  const after=Math.max(0,t-hit),cx=t<hit?560:560+after*260,cy=t<hit?930:930-Math.sin(Math.min(1,after*1.4)*Math.PI)*320+0;
  if(t<hit)taxi(tx,930,1.1);else taxi(330+after*30,930,1.1);
  g.save();g.translate(cx,cy-110);g.rotate(after*9);cat(0,110,1.2,{t,x:t>=hit,mouth:t<hit?'smile':'open'});g.restore();
  if(t>=hit)stars4(cx,cy-190,t);
  card('FORMER OFFICER SAYS',0,360,150,eb(seg(t,32.16,32.46)));
  card('FIRST TEST',0,360,250,eb(seg(t,33.22,33.52)));
  gold('TAXI',360,350,140,eb(seg(t,34.34,34.64)),-.03);
  gold('BONK!',360,500,150,eb(seg(t,34.72,35.0)),.08);}
function s18(u,d,t){blobBG('#2a3a5a','#4a5a7a');
  rrect(40,380,640,500,0,'#34466a',0);for(let i=0;i<4;i++)line([40,420+i*110],[680,420+i*110],3,'rgba(255,255,255,.12)');
  agent(330,960,1.3,{mouth:'smirk',nose:lerp(0,150,seg(t,37.76,39.4)),bob:Math.sin(t*4)*3});
  rrect(180,780,300,200,10,'#7a5230',7);seal(330,880,50);
  stamp('DENIED',360,300,eb(seg(t,36.06,36.32))*.9,-.1);
  card('FAMOUS RECORD OF TRUTH',0,360,190,eb(seg(t,37.76,38.06)));}
function s19(u,d,t){blobBG('#c9ccd0','#8a8d94');
  for(let i=0;i<3;i++)rrect(40+i*220,880,200,0,0,'#000',0);
  folder(360,860,1.5);
  line([150,640],[570,780],14,INK);line([150,640],[570,780],8,'#9aa0a8');line([150,780],[570,640],14,INK);line([150,780],[570,640],8,'#9aa0a8');blob(360,710,24,28,'#e8b83c',0,6);
  stamp('PROJECT CLOSED',360,540,eb(seg(t,40.34,40.6))*.62,-.12);
  gold('1967',360,250,200,eb(seg(t,40.94,41.24)),.03);}
function s20(u,d,t){blobBG('#ffe9b0','#ffc76a');
  const tilt=eo(seg(t,42.9,43.8))*.9;
  g.save();g.translate(150,760);g.rotate(-tilt);capitol(0,0,.55);g.restore();
  const cx=420+Math.sin(t*2)*130,hop=Math.abs(Math.sin(t*5))*40;
  agent(cx-190*Math.sign(Math.cos(t*2)||1),960,.95,{walk:t*10,dir:Math.cos(t*2)>=0?1:-1,mouth:'shock',brow:1});
  cat(cx,950-hop,1.7,{t,mouth:'open',tongue:1,heart:1,dir:Math.cos(t*2)>=0?1:-1});
  fish(cx,820-hop,.6,Math.sin(t*6)*.2);
  card('CIA',0,160,150,eb(seg(t,42.34,42.64)));
  card('OVERTHROW GOVERNMENTS',0,360,240,eb(seg(t,42.9,43.2)));
  card('BUT NOT A CAT',0,360,340,eb(seg(t,44.14,44.44)));
  gold('SIT STILL',360,460,150,eb(seg(t,45.0,45.3)),-.03);}
