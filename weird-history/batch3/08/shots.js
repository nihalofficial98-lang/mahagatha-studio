/* EP08 The Sock Spiders */
/* ---------- new props ---------- */
function tarantula(x,y,s,o={}){
  const t=o.t||0,C=o.col||'#6b4a2f',L=o.lt||'#9a7048';
  g.save();g.translate(x,y);g.scale(s*(o.dir||1),s);
  for(const k of[-1,1])for(let i=0;i<4;i++){
    const w=o.still?0:Math.sin(t*7+i*1.3+(k>0?1.7:0))*6;
    const hip=[k*24,-6+i*9],knee=[k*(80+(i%2)*10),-62+i*13+w*.6],foot=[k*(108+i*8-(i===0?14:0)),30+i*16+w];
    [[hip,knee],[knee,foot]].forEach(([a,b],j)=>{line(a,b,j?15:18,INK);line(a,b,j?9:12,C)});
    [[hip,knee],[knee,foot]].forEach(([a,b])=>{for(let j=1;j<4;j++){const px=lerp(a[0],b[0],j/4),py=lerp(a[1],b[1],j/4);line([px,py-6],[px,py-14],3,INK);line([px,py+6],[px,py+14],3,INK)}});
  }
  blob(0,-34,52,46,C,0,6);blob(0,-40,28,22,L,0,0);
  for(let i=0;i<14;i++){const a=i/14*6.28,rx=Math.cos(a)*52,ry=-34+Math.sin(a)*46;line([rx,ry],[rx*1.16,-34+(ry+34)*1.16],4,INK)}
  blob(0,14,42,36,C,0,6);
  for(let i=0;i<8;i++){const a=3.5+i*.35;line([Math.cos(a)*40,14-Math.sin(a)*34*-1],[Math.cos(a)*49,14-Math.sin(a)*34*-1+(a>4.7?-6:6)],3,INK)}
  [-1,1].forEach(k=>{blob(k*17,6,13,14,'#fff',0,4);blob(k*17+(o.look||0),8,6,7,INK,0,0);blob(k*17+2+(o.look||0),5,2,2,'#fff',0,0);blob(k*8,-12,4,4,INK,0,0);blob(k*28,-8,3,3,INK,0,0);blob(k*30,26,9,5,'#e88a8a',0,0)});
  if(o.angry){line([-32,-8],[-8,0],6,INK);line([32,-8],[8,0],6,INK)}
  [-1,1].forEach(k=>{blob(k*28,40,10,13,L,0,4)});
  const f=o.fang?1+Math.abs(Math.sin(t*10))*.4:1;
  [-1,1].forEach(k=>{poly([[k*6,38],[k*14,38],[k*10,38+16*f]],'#fff7e0',3)});
  g.beginPath();g.moveTo(-8,36);g.quadraticCurveTo(0,o.fang?44:41,8,36);g.lineWidth=3;g.strokeStyle=INK;g.stroke();
  g.restore();
}
function eggs(x,y,s,t,crack){
  g.save();g.translate(x,y);g.scale(s,s);
  for(let i=0;i<14;i++){const a=i*2.4,r=8+i*5.2,ex=Math.cos(a)*r*1.4,ey=Math.sin(a)*r*.7+Math.sin(t*3+i)*2;blob(ex,ey,17,19,'#f4ecd0',0,4);blob(ex-5,ey-6,4,5,'#fff',0,0)}
  if(crack){blob(0,-6,20,22,'#f4ecd0',0,4);line([-10,-6],[-2,0],4,INK);line([-2,0],[4,-8],4,INK);line([4,-8],[10,-2],4,INK);blob(0,-12,8,7,'#9a7048',0,3)}
  g.restore();
}
function sockS(x,y,s,col,o={}){
  g.save();g.translate(x,y);g.rotate(o.rot||0);g.scale(s,s);
  if(o.spider)tarantula(0,-62,.55,{t:o.t,col:o.scol});
  rrect(-24,-80,48,92,10,col,6);blob(16,16,40,22,col,0,6);rrect(-20,-24,40,34,8,col,0);
  rrect(-26,-84,52,22,6,'#fff7e0',6);line([-24,-48],[24,-48],6,'rgba(0,0,0,.18)');line([-24,-34],[24,-34],6,'rgba(0,0,0,.18)');
  g.restore();
}
const SOCKC=['#e8504a','#3a8fd8','#f2c230','#58b868','#a860c8','#f08a30','#2fb8b0','#e86aa0'];
function suitcase(x,y,s,o={}){
  g.save();g.translate(x,y);g.scale(s,s);const col=o.col||'#c4562a',t=o.t||0;
  if(o.open){
    rrect(-125,-300,250,190,16,col,7);rrect(-105,-280,210,150,10,'rgba(255,255,255,.18)',0);
    rrect(-130,-120,260,120,16,col,7);rrect(-114,-112,228,48,10,'#3a2a22',5);
    const n=o.socks||9;
    for(let i=0;i<n;i++){const sx=-100+i*(200/Math.max(1,n-1));sockS(sx,-70+Math.sin(t*3+i)*3,.52,SOCKC[i%8],{rot:Math.sin(i*2.1)*.35,spider:o.spiders&&i%2===0,t:t+i})}
    rrect(-130,-60,260,60,0,col,0);line([-130,-60],[130,-60],7,INK);line([-130,-60],[-130,0],7,INK);line([130,-60],[130,0],7,INK);line([-130,0],[130,0],7,INK);
  }else{
    rrect(-130,-150,260,150,16,col,7);line([-130,-100],[130,-100],5,'rgba(0,0,0,.25)');
    [-70,70].forEach(k=>rrect(k-9,-150,18,150,0,'#8a3a18',4));
    g.beginPath();g.arc(0,-150,34,Math.PI,0);g.lineWidth=16;g.strokeStyle=INK;g.stroke();g.lineWidth=8;g.strokeStyle='#5a3a20';g.stroke();
    rrect(-16,-110,32,22,5,'#ffd23c',4);
  }
  g.restore();
}
function plane(x,y,s,t){
  g.save();g.translate(x,y+Math.sin(t*2)*6);g.scale(s,s);
  poly([[-30,-4],[-120,-70],[-100,-70],[20,-14]],'#c8d4e0',5);
  blob(0,0,150,32,'#f4f6fa',0,6);poly([[-120,-6],[-160,-60],[-130,-60],[-90,-12]],'#d8422c',5);
  blob(120,-4,30,22,'#9fd6ee',0,4);for(let i=0;i<7;i++)blob(-80+i*26,-6,7,8,'#9fd6ee',0,3);
  poly([[-40,10],[-110,66],[-90,66],[10,18]],'#aab8c8',5);
  g.restore();
}
function bgAir(t){grad(0,720,'#cfe6f4','#eaf4fa');grad(720,H,'#d8d2c4','#b8b0a0');
  for(let i=0;i<12;i++)line([i*66,720],[i*66-60,H],3,'rgba(0,0,0,.08)');line([0,720],[W,720],8,INK)}
function belt(x,y,w,t){rrect(x,y-14,w,34,10,'#4a4a52',6);for(let i=0;i<w/26;i++){const bx=x+((i*26+t*40)%w);line([bx,y-10],[bx,y+14],3,'rgba(255,255,255,.18)')}
  for(let i=0;i<w/70;i++)blob(x+20+i*70,y+30,12,12,'#8a8a92',0,4)}
function xrayTunnel(x,y,s){g.save();g.translate(x,y);g.scale(s,s);rrect(-95,-230,190,240,20,'#6f819a',7);rrect(-70,-190,140,200,12,'#161a22',6);
  for(let i=0;i<6;i++)line([-62+i*24,-190],[-62+i*24,-80],10,'#222');rrect(-60,-250,120,34,8,'#e6c628',5);g.restore()}
function counterBox(x,y,sc,val){g.save();g.translate(x,y);g.scale(sc,sc);rrect(-170,-70,340,140,18,'#23272e',8);rrect(-150,-50,300,100,10,'#0a1a10',4);
  font(90,900);g.fillStyle='#46ff8a';g.textAlign='center';g.textBaseline='middle';g.fillText(String(Math.floor(val)).replace(/\B(?=(\d{3})+(?!\d))/g,','),0,4);g.restore()}
function tag(x,y,s,txt,rot){g.save();g.translate(x,y);g.rotate(rot||0);g.scale(s,s);poly([[-70,-30],[40,-30],[78,0],[40,30],[-70,30]],'#fff2a8',5);blob(52,0,6,6,'#fff',0,3);
  font(44,900);g.fillStyle='#1d6a2a';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,-8,3);g.restore()}
function euro(x,y,s,rot){g.save();g.translate(x,y);g.rotate(rot||0);g.scale(s,s);rrect(-70,-36,140,72,8,'#9ad4a0',5);blob(0,0,24,24,'#6aa878',0,3);font(36,900);g.fillStyle='#1d4a2a';g.textAlign='center';g.textBaseline='middle';g.fillText('€',0,2);g.restore()}
function flag(x,y,s,kind){g.save();g.translate(x,y);g.scale(s,s);line([-34,40],[-34,-40],6,INK);
  const c=kind==='de'?['#222','#d8221c','#ffcc1c']:['#fff','#d8221c'];const h=60/c.length;
  c.forEach((cc,i)=>{g.fillStyle=cc;g.fillRect(-34,-40+i*h,80,h)});g.lineWidth=5;g.strokeStyle=INK;g.strokeRect(-34,-40,80,60);g.restore()}
function bed(x,y,s){g.save();g.translate(x,y);g.scale(s,s);rrect(-250,-60,500,90,16,'#5a8ad8',7);rrect(-250,-20,500,130,10,'#7aa4ec',7);rrect(-270,-150,40,250,10,'#7a4a24',7);rrect(-190,-90,110,50,18,'#fff',6);g.restore()}
function bubble(x,y,w,h){blob(x,y,w,h,'#fff',0,6);blob(x-w*.6,y+h*1.15,16,16,'#fff',0,5);blob(x-w*.78,y+h*1.5,9,9,'#fff',0,4)}
function mask(x,y,s){rrect(x-50*s,y-18*s,100*s,26*s,10*s,'#222',4);blob(x-20*s,y-6*s,7*s,5*s,'#fff',0,0);blob(x+20*s,y-6*s,7*s,5*s,'#fff',0,0)}
function wob(t,a){return Math.sin(t*5)*a}
function COP(x,y,s,o={}){person(x,y,s,Object.assign({coat:'#2c4f8a',pants:'#1f3a6a',hat:'shako',mouth:'grim'},o))}

/* ---------- HOOK ---------- */
const HSH=[[0,2.4,h1],[2.4,99,h2]];
function h1(u,d,t){bgAir(t);
  card('PERU',0,360,300,eb(seg(t,.4,.7)));
  COP(160,840,1.1,{bob:wob(t,2),mouth:'open',armUp:.6});
  belt(260,830,460,t);xrayTunnel(640,830,.9);
  [300,440,570].forEach((bx,i)=>{const o=seg(t,1.14+i*.15,1.4+i*.15);suitcase(bx,820-eb(o)*18,.42,{open:t>1.45+i*.15,socks:6,t})});
  gold('OFFICERS',360,170,130,eb(seg(t,0,.3)),-.03);
}
function h2(u,d,t){blobBG('#2b1a3a','#5a2e6a');
  for(let i=0;i<10;i++)blob(60+i*68,200+((i*83)%700),4,4,'rgba(255,255,255,.25)',0,0);
  tarantula(360,640+wob(t,6),2.5,{t,fang:1,look:Math.sin(t*3)*3});
  sockS(110,900,1.3,'#e8504a',{rot:-.3});sockS(610,900,1.3,'#3a8fd8',{rot:.3});
  gold('3,000',360,190,230,eb(seg(t,2.54,2.84)),-.03);
  gold('TARANTULAS',360,330,120,eb(seg(t,3.86,4.16)),.03);
  card('IN SOCKS',0,360,880,eb(seg(t,4.7,5.0)));
}
/*STORY*/
const SH=[[0,3.0,s1],[3.0,5.0,s2],[5.0,6.6,s3],[6.6,9.95,s4],[9.95,13.15,s5],[13.15,15.4,s6],[15.4,18.45,s7],[18.45,20.0,s8],[20.0,22.5,s9],[22.5,24.0,s10],[24.0,26.0,s11],[26.0,28.15,s12],[28.15,30.9,s13],[30.9,33.1,s14],[33.1,35.2,s15],[35.2,38.3,s16],[38.3,41.2,s17],[41.2,43.2,s18],[43.2,45.2,s19],[45.2,99,s20]];
function s1(u,d,t){bgAir(t);
  for(let i=0;i<4;i++)rrect(30+i*170,160,140,360,10,'#a8d4ee',6);
  rrect(0,520,W,200,0,'#8a96a8',6);rrect(260,420,200,110,10,'#cfd6e0',6);rrect(300,330,120,100,8,'#e6c628',6);
  plane(lerp(780,-100,seg(t,0,3.2)),380,1.6,t);
  card('NOVEMBER 2026',0,360,820,eb(seg(t,.08,.38)));
  card('AIRPORT',0,360,640,eb(seg(t,1.56,1.86)));
  gold('LIMA, PERU',360,110,125,eb(seg(t,2.04,2.34)),-.03);
}
function s2(u,d,t){bgAir(t);
  rrect(130,90,460,90,16,'#2c4f8a',7);
  COP(140,840,1.1,{bob:wob(t,2),mouth:t>4.16?'open':'grim',armUp:t>4.16?.8:0});
  belt(250,840,470,t);xrayTunnel(650,840,.9);
  [320,450,580].forEach((bx,i)=>{const o=seg(t,3.78+i*.12,4.1+i*.12);const y=840-eb(o)*(-6);suitcase(bx,y-4-Math.max(0,Math.sin(Math.max(0,t-4.16)*9))*10*(t>4.16),.46,{open:t>4.16,socks:6,t})});
  card('CUSTOMS',0,360,135,eb(seg(t,3.1,3.4)));
  gold('3 SUITCASES',360,300,120,eb(seg(t,3.78,4.08)),.03);
}
function s3(u,d,t){blobBG('#ffe9b0','#f6c870');
  suitcase(190,470,.95,{open:1,socks:9,t});suitcase(530,470,.95,{open:1,socks:9,t:t+1});suitcase(360,830,1.25,{open:1,socks:11,t:t+2,col:'#2f7ab0'});
  gold('SOCKS',360,130,200,eb(seg(t,5.84,6.14)),-.04);
}
function s4(u,d,t){blobBG('#ead6f4','#c8a0e0');
  [[130,760,'#e8504a'],[360,800,'#3a8fd8'],[590,760,'#f2c230']].forEach(([sx,sy,sc],i)=>{sockS(sx,sy+Math.sin(t*4+i)*8,2.3,sc,{spider:1,t:t+i,rot:Math.sin(t*3+i)*.1})});
  card('IN THE SOCKS',0,360,210,eb(seg(t,6.66,6.96)));
  gold('3,000',360,330,210,eb(seg(t,8.0,8.3)),-.03);
  card('TARANTULAS',0,360,900,eb(seg(t,8.96,9.26)));
}
function s5(u,d,t){blobBG('#d8f0dc','#9cd8a8');
  const a=eb(seg(t,10.3,10.6)),b=eb(seg(t,11.2,11.5)),c=eb(seg(t,12.36,12.66));
  card('ADULTS',0,165,300,eb(seg(t,10.3,10.6)));tarantula(495,330,1.1*a,{t,fang:1});
  card('BABIES',0,165,590,eb(seg(t,11.2,11.5)));[[0,0,.5],[-80,10,.38],[84,6,.4],[-30,48,.34],[40,44,.36]].forEach(([dx,dy,sc],i)=>tarantula(495+dx*b,600+dy*b+Math.sin(t*5+i)*3,sc*b,{t:t+i,col:'#8f6a45',lt:'#b88c60'}));
  card('EGGS',0,165,860,eb(seg(t,12.36,12.66)));eggs(495,860,1.1*c,t,t>12.9);
}
function s6(u,d,t){blobBG('#fbe2c8','#f0b890');
  const P=[[130,'#4a6a3a','de'],[360,'#8a4a6a','de'],[590,'#3a6a8a','pl']];
  P.forEach(([px,cc,fl],i)=>{const k=eb(seg(t,13.3+i*.5,13.7+i*.5));person(px,820,.82,{coat:cc,pants:'#3a3a48',mouth:'smirk',bob:wob(t+i,2),hair:i==1?'#d8b040':'#3a2418',look:Math.sin(t*2)});flag(px,500-(1-k)*40,1.05*k,fl)});
  gold('2 GERMANS',360,150,120,eb(seg(t,14.36,14.66)),-.03);
  card('1 POLE',0,360,280,eb(seg(t,14.98,15.28)));
  card('THE SUITCASES',0,360,900,eb(seg(t,13.3,13.6)));
}
function s7(u,d,t){blobBG('#e6e8f6','#b8bce0');
  COP(150,860,1.05,{brow:-1,mouth:'smirk',bob:wob(t,2)});
  card('OFFICIAL SUSPECTS',0,300,120,eb(seg(t,15.58,15.88)));
  bubble(430,420,270,200);
  person(520,540,.62,{coat:'#5a3a6a',pants:'#2a2a38',hat:'top',stache:1,glasses:1,mouth:'smile'});
  rrect(310,430,130,110,10,'#bfe4f2',6);tarantula(375,500,.5,{t,still:0});
  tag(440,410,.8,'€€',-.2);
  card('COLLECTORS',0,360,720,eb(seg(t,17.24,17.54)));
  gold('EUROPE',360,950-30,150,eb(seg(t,17.78,18.08)),-.03);
}
function s8(u,d,t){blobBG('#fff2c8','#f0d890');
  suitcase(360,860,1.4,{open:1,socks:10,t});
  person(150,720,.8,{coat:'#c8503a',pants:'#3a3a48',mouth:'grim',look:1,bob:wob(t,2)});
  bubble(520,330,150,95);font(130,900);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText('?',520,330);
  gold('PACKING THIS',360,130,115,eb(seg(t,18.9,19.2)),.03);
}
function s9(u,d,t){blobBG('#e8f0ff','#b8c8f0');
  const n=Math.floor(lerp(0,3000,eo(seg(t,20.7,22.4))));
  person(360,570,1.0,{coat:'#c8503a',pants:'#3a3a48',mouth:'shock',look:Math.sin(t*3),bob:wob(t,2),armUp:.5});
  bed(360,660,1.2);
  for(let i=0;i<18;i++)tarantula(130+(i%6)*92,600+Math.floor(i/6)*0+((i*47)%80)+Math.sin(t*4+i)*4,.28,{t:t+i,still:0});
  for(let i=0;i<10;i++)sockS(90+i*60,820+(i%3)*18,.7,SOCKC[i%8],{rot:Math.sin(i)*.4});
  counterBox(360,170,.8,n);
  gold('3,000 SPIDERS',360,330,115,eb(seg(t,20.92,21.22)),-.03);
  card('ON A BED',0,360,940-40,eb(seg(t,20.38,20.68)));
}
function s10(u,d,t){blobBG('#fff6dc','#f2dca0');
  const k=seg(t,22.78,23.4);
  sockS(250,720,3.2,'#3a8fd8',{rot:.1});
  tarantula(lerp(520,300,eo(k)),lerp(300,470,eo(k)),1.2,{t,look:-2});
  line([420,300],[520,420],1,'rgba(0,0,0,0)');
  gold('ONE PER SOCK',360,130,115,eb(seg(t,22.78,23.08)),-.03);
  card('1 SPIDER = 1 SOCK',0,360,900,eb(seg(t,23.38,23.68)));
}
function s11(u,d,t){blobBG('#e0f0e0','#a8d0a8');
  const sq=1+Math.sin(t*14)*.03;
  suitcase(360,780,1.9*sq,{col:'#c4562a'});
  for(let i=0;i<5;i++){const p=seg(t,25.3+i*.12,25.9+i*.12);if(p>0)sockS(120+i*120,500-eo(p)*180,.8,SOCKC[i],{rot:i-2})}
  person(360,420,.7,{coat:'#c8503a',pants:'#3a3a48',mouth:'grim',armUp:1,bob:wob(t,3)});
  gold('ZIP IT',360,130,200,eb(seg(t,25.08,25.38)),.04);
  card('THEN YOU STILL HAVE TO',0,360,930,eb(seg(t,24.08,24.38)));
}
function s12(u,d,t){blobBG('#dcdcf6','#a8a8e0');
  const v=lerp(0,3047,eo(seg(t,26.1,28.0)));
  counterBox(360,330,1.5,v);
  person(160,880,.95,{coat:'#c8503a',pants:'#3a3a48',mouth:'grim',bob:wob(t,2),look:1});
  for(let i=0;i<12;i++)tarantula(300+(i%4)*110,740+Math.floor(i/4)*60,.22,{t:t+i});
  card('SOMEBODY HAD TO',0,360,600,eb(seg(t,26.78,27.08)));
  gold('COUNT THEM',360,130,140,eb(seg(t,27.36,27.66)),-.03);
}
function s13(u,d,t){blobBG('#fff0b8','#f2cc58');
  tarantula(360,560+wob(t,5),2.4,{t,fang:0,look:2});
  card('EACH SPIDER',0,360,210,eb(seg(t,29.0,29.3)));
  gold('HUNDREDS',360,330,150,eb(seg(t,29.74,30.04)),-.03);
  tag(540,420,1.6*eb(seg(t,30.26,30.56)),'€300',.2);tag(170,420,1.4*eb(seg(t,30.5,30.8)),'€450',-.25);
  card('OF EUROS',0,360,900,eb(seg(t,30.26,30.56)));
}
function s14(u,d,t){blobBG('#c8f0d0','#78c88c');
  suitcase(360,760,1.5,{col:'#2f7a4a'});
  for(let i=0;i<22;i++){const p=seg(t,31.9+i*.04,33.0);const bx=360+Math.sin(i*5.3)*240,by=720-eo(p)*(300+rnd(i)*300);if(p>0&&p<1)euro(bx,by,.9,i+t*2)}
  euro(220,640,1.3,-.2);euro(500,620,1.3,.2);euro(360,560,1.4,0);
  card('THE BAG',0,360,980-60,eb(seg(t,31.36,31.66)));
  gold('€1,000,000+',360,150,110,eb(seg(t,32.4,32.7)),-.03);
  card('WORTH OVER',0,360,260,eb(seg(t,31.88,32.18)));
}
function s15(u,d,t){blobBG('#d8d8e0','#9898a8');
  person(360,830,1.15,{coat:'#4a4a58',pants:'#2a2a38',mouth:'grim',bob:wob(t,2),look:1});mask(360,830-262*1.15,1.1);
  hat(360,830-262*1.15-4,52*1.15,'news');
  suitcase(160,860,.75,{col:'#6a3a2a'});
  card('SMUGGLING',0,360,150,eb(seg(t,33.24,33.54)));
  stamp('NOT SAFE',360,330,.9*eb(seg(t,34.42,34.72)),-.08);
}
function s16(u,d,t){blobBG('#ffd8d0','#f08a80');
  tarantula(400,620,2.7,{t,fang:1,angry:1});
  suitcase(130,820,.7,{open:1,socks:5,t});
  person(580,880,.75,{coat:'#c8503a',pants:'#3a3a48',mouth:'shock',armUp:1,bob:wob(t*2,4)});
  card('THE ONLY JOB WHERE',0,360,130,eb(seg(t,35.9,36.2)));
  gold('CARGO BITES',360,260,125,eb(seg(t,36.7,37.0)),-.04);
  stamp('CHOMP',420,500,.8*eb(seg(t,37.24,37.5)),.15);
}
function s17(u,d,t){blobBG('#e6f0fa','#b0cce6');
  g.save();g.translate(360,540+wob(t,3));
  blob(0,0,200,200,'#fff',0,10);g.beginPath();g.arc(0,0,184,0,7);g.lineWidth=26;g.strokeStyle='#d8221c';g.stroke();
  rrect(-34,-70,68,150,14,'#6ac0e8',6);rrect(-22,-110,44,40,6,'#e8e8e8',6);rect0();
  line([-130,-130],[130,130],26,'#d8221c');g.restore();
  card('AIRPORT RULES',0,360,150,eb(seg(t,38.34,38.64)));
  card('NO LIQUIDS',0,360,800,eb(seg(t,39.18,39.48)));
  gold('100 ML',360,930-30,150,eb(seg(t,39.94,40.24)),-.03);
}
function rect0(){}
function s18(u,d,t){blobBG('#f4f0e0','#d8d0b0');
  g.save();g.translate(360,520);rrect(-230,-290,460,590,20,'#c8a870',8);rrect(-190,-250,380,510,10,'#fffdf0',5);
  font(34,900);g.fillStyle=INK;g.textAlign='left';g.textBaseline='middle';
  g.fillText('1. NO LIQUIDS',-165,-190);g.fillText('>100 ML',-165,-150);
  line([-165,-90],[165,-90],4,'rgba(0,0,0,.3)');g.fillText('2.',-165,-40);
  for(let i=0;i<3;i++)line([-100,-30+i*40],[165,-30+i*40],4,'rgba(0,0,0,.25)');
  font(150,900);g.fillStyle='#d8221c';g.textAlign='center';g.fillText('?',40+wob(t,6),90);
  g.restore();
  tarantula(580,900,.9,{t});
  stamp('NO RULE',360,170,eb(seg(t,41.24,41.54)),-.06);
  card('3,000 SPIDERS',0,360,900,eb(seg(t,42.22,42.52)));
}
function s19(u,d,t){blobBG('#f6e0f0','#e0a8d0');
  person(360,880,1.15,{coat:'#c8503a',pants:'#3a3a48',mouth:'open',look:Math.sin(t*2),bob:wob(t,2),brow:1});
  for(let i=0;i<4;i++){const a=eb(seg(t,43.66+i*.18,43.96+i*.18));font(120,900);g.fillStyle='#d8221c';g.textAlign='center';g.textBaseline='middle';g.save();g.translate(100+i*170,260+(i%2)*80);g.scale(a,a);g.rotate(Math.sin(t*4+i)*.2);g.fillText('?',0,0);g.restore()}
  card('WHO WOULD BE',0,360,130,eb(seg(t,43.66,43.96)));
  gold('THAT STUPID?',360,260,125,eb(seg(t,44.4,44.7)),-.03);
}
function s20(u,d,t){blobBG('#f6e0f0','#e0a8d0');
  [[130,'#4a6a3a'],[360,'#8a4a6a'],[590,'#3a6a8a']].forEach(([px,cc],i)=>person(px,780,.82,{coat:cc,pants:'#3a3a48',mouth:'open',look:Math.sin(t*2+i),bob:wob(t+i,2),hair:i==1?'#d8b040':'#3a2418'}));
  gold('3 PEOPLE',360,150,200,eb(seg(t,46.0,46.3)),-.03);
  stamp('BUSTED',360,330,eb(seg(t,46.24,46.54)),-.08);
  card('3 SUITCASES',0,360,860,eb(seg(t,45.26,45.56)));
  card('3,000 SPIDERS',0,360,930,eb(seg(t,45.8,46.1)));
}
