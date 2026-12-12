/* Code-drawn paper-cut EFFECTS / props (replaces the deleted Gemini fx images; same names, so old plans keep working).
   Use in a shot:  {"t":"pfx","k":"<name>","x":640,"y":300,"w":400, "alpha":1, "c":0,"d":0.6, "par":1.0, "spin":0, "vx":0, "grow":0, "rot":0}
   Legacy form {"t":"fximg","src":".../fx_<name>.png"} or {"t":"img","src":"<name>"} is routed here too.
   (x,y) = centre of the object, w = its width in the 1280x720 plan.  Solid props ignore blend:'lighter' (paper must stay paper).
   Extra options: ketaki ("flower_petals"): wither 0..1 or wc (cue) + wd, fall:1 (petals drop), glow 0..1.  ground_crack: grows with the fade-in.
   Also defines: SHOTS.scene with depth layers (sc.layers), background change on a cue (sc.bg2 + bgc/bgd) and bg parameter tween (sc.bgTo + bgc/bgd). */
(function(){
const {cutP,cutU,vg,shd,mix,hx,drawLayers,OBJ}=window.PS,TAU=Math.PI*2,PI=Math.PI;
window.IMG_PENDING=0; // no images are loaded any more (renderers still wait on this flag)
const gold=(y0,y1)=>vg(y0,y1,['#fff4c0','#f2c14e','#b87a1a']);
const gem=(x,y,r,c)=>cutP(()=>ctx.arc(x,y,r,0,TAU),(()=>{const g=ctx.createRadialGradient(x-r*.3,y-r*.3,0,x,y,r);g.addColorStop(0,'#ffffff');g.addColorStop(.35,c);g.addColorStop(1,shd(c,.45));return g})(),{sh:0,lw:1.2});
const add=fn=>{ctx.save();ctx.globalCompositeOperation='lighter';fn();ctx.restore()};
function boltPts(seed,len,jit,steps){const r=rng(seed),P=[[0,0]];let x=0;for(let i=1;i<=steps;i++){x+=(r()-.5)*jit;P.push([x,i/steps*len])}return P}
function boltDraw(P,wd,a){cutP(()=>{P.forEach((p,i)=>i?ctx.lineTo(p[0]-wd*(1-i/P.length),p[1]):ctx.moveTo(p[0]-wd,p[1]));for(let i=P.length-1;i>=0;i--)ctx.lineTo(P[i][0]+wd*(1-i/P.length)+1,P[i][1])},'#fffbe8',{sh:0,lw:2.4,ink:`rgba(150,170,255,${a})`});
  add(()=>{ctx.strokeStyle=`rgba(170,190,255,${.35*a})`;ctx.lineWidth=wd*5;ctx.lineJoin='round';ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke()})}
const flick=(t,F)=>F.c!=null?1:(.55+.45*Math.max(0,Math.sin(t*5.3)*Math.sin(t*2.1+1)));

const E={
 boulder:{s:1,f(w,t){const r=rng(5),P=[];for(let i=0;i<10;i++){const a=i/10*TAU,rr=w*.5*(.78+r()*.22);P.push([Math.cos(a)*rr,Math.sin(a)*rr*.72])}
  cutP(()=>{P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath()},vg(-w*.36,w*.36,['#b4a49a','#7a6a62','#3e322e']),{blur:10,sy:6,lw:2.4});
  cutP(()=>{ctx.moveTo(P[5][0],P[5][1]);ctx.lineTo(P[6][0],P[6][1]);ctx.lineTo(P[7][0],P[7][1]);ctx.lineTo(-w*.05,-w*.05);ctx.closePath()},'rgba(255,240,220,.28)',{sh:0,lw:1});
  cutP(()=>{ctx.moveTo(P[1][0],P[1][1]);ctx.lineTo(P[2][0],P[2][1]);ctx.lineTo(w*.08,w*.08);ctx.closePath()},'rgba(20,10,30,.25)',{sh:0,lw:0});
  ctx.strokeStyle='rgba(30,16,20,.55)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-w*.1,-w*.2);ctx.lineTo(-w*.02,-w*.04);ctx.lineTo(-w*.12,w*.12);ctx.stroke()}},
 cloud_white_cluster:{s:1,am:2,f(w,t){ // two rows of paper puffs: a lighter back row, a fuller front row with rim light
  const row=(seed,y,rmin,rmax,cols,rim)=>{const r=rng(seed),P=[];let x=-w*.48;while(x<w*.48){const rr=w*(rmin+(rmax-rmin)*r())*(1-Math.abs(x/w)*.7);P.push([x+rr*.5,y-rr*.35+Math.sin(t*.25+x)*3,rr]);x+=rr*(.7+r()*.5)}
    cutU(()=>{P.forEach(([px,py,pr])=>{ctx.moveTo(px+pr,py);ctx.arc(px,py,pr,0,TAU)});ctx.rect(-w*.48,y,w*.96+P[P.length-1][2],w*.06)},vg(y-w*rmax,y+w*.06,cols),{blur:12,sy:6,lw:2.2});
    if(rim){ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=2.4;P.forEach(([px,py,pr])=>{if(pr<w*rmax*.7)return;ctx.beginPath();ctx.arc(px,py,pr-4,PI*1.1,PI*1.55);ctx.stroke()})}};
  row(3,-w*.04,.035,.07,['#ffffff','#eae4f8','#c8c0e4'],false);row(9,w*.03,.05,.095,['#ffffff','#f2eefc','#b4acd4'],true)}},
 crown_gold:{s:1,f(w,t){const h=w*.8,b=h*.3;add(()=>glow(0,0,w*.9,'255,210,120',.35));
  [[-.34,.55],[0,1],[.34,.55]].forEach(([u,k])=>cutP(()=>{const x=u*w,hh=h*k;ctx.moveTo(x-w*.17,b*.2);ctx.lineTo(x-w*.12,-hh*.45);ctx.quadraticCurveTo(x-w*.06,-hh*.75,x,-hh*.95);ctx.quadraticCurveTo(x+w*.06,-hh*.75,x+w*.12,-hh*.45);ctx.lineTo(x+w*.17,b*.2);ctx.closePath()},gold(-h,b),{blur:8,lw:2.2,ink:'rgba(90,40,0,.7)'}));
  cutP(()=>ctx.roundRect(-w*.5,0,w,b,6),gold(0,b),{blur:8,lw:2.2,ink:'rgba(90,40,0,.7)'});
  for(let i=0;i<7;i++){const x=(i-3)/3*w*.42;gem(x,b*.5,b*.22,i%2?'#18a57a':'#d0243a')}gem(0,-h*.5,w*.06,'#d0243a');gem(-w*.34,-h*.22,w*.04,'#2a6ad0');gem(w*.34,-h*.22,w*.04,'#2a6ad0');
  ctx.fillStyle='#fffbe8';for(let i=0;i<9;i++){ctx.beginPath();ctx.arc((i-4)/4*w*.46,b+5+Math.sin(t*2+i)*1.5,3.2,0,TAU);ctx.fill()}}},
 divine_rays:{s:0,f(w,t,F,a){const n=13,L=w*.75;for(let i=0;i<n;i++){const an=PI/2+(i-(n-1)/2)*.17+Math.sin(t*.3)*.03,sp=.045+.02*(i%2),k=.6+.4*Math.abs(Math.sin(t*.7+i*1.3));
   const rg=ctx.createRadialGradient(0,0,0,0,0,L);rg.addColorStop(0,i%2?`rgba(255,226,150,${.42*k})`:`rgba(255,250,225,${.5*k})`);rg.addColorStop(1,'rgba(255,240,200,0)');ctx.fillStyle=rg;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(an-sp)*L,Math.sin(an-sp)*L);ctx.lineTo(Math.cos(an+sp)*L,Math.sin(an+sp)*L);ctx.closePath();ctx.fill()}
   glow(0,0,w*.28,'255,240,200',.7)}},
 // reels (reel 4): a stream of round sand grains blowing away from (0,0) toward +x and up (w = length of the stream); "what slips away like sand"
 sand_drift:{s:0,f(w,t){for(let k=0;k<4;k++){const u=(k+.5)/4;glow(u*w,-u*u*w*.3,w*(.1+u*.1),'240,212,160',.16*(1-u*.6))}
  const r=rng(17);for(let i=0;i<80;i++){const ph=r(),sp=r()-.5,sz=1.8+r()*2.8,dk=r()<.35,u=((t*.38+ph)%1),x=u*w+Math.sin(t*2.2+i)*4*u,y=-u*u*w*.3+sp*w*.28*u+Math.cos(t*1.7+i)*3*u,al=Math.min(1,u*7)*(1-u)*1.3;
   if(al<=.02)continue;ctx.fillStyle=dk?`rgba(196,150,86,${Math.min(1,al)})`:`rgba(246,222,170,${Math.min(1,al)})`;ctx.beginPath();ctx.arc(x,y,sz*(1-u*.35),0,TAU);ctx.fill()}}},
 embers:{s:0,f(w,t){const r=rng(11);for(let i=0;i<46;i++){const ph=r(),u=((t*.22+ph)%1),x=(r()-.5)*w+Math.sin(t*1.3+i)*20,y=w*.3-u*w*.7,s=2+r()*4,al=Math.sin(u*PI);
   ctx.save();ctx.translate(x,y);ctx.rotate(t*2+i);ctx.fillStyle=`rgba(255,${120+((i*37)%90)},40,${al})`;ctx.beginPath();ctx.moveTo(0,-s);ctx.lineTo(s*.6,0);ctx.lineTo(0,s);ctx.lineTo(-s*.6,0);ctx.closePath();ctx.fill();ctx.restore();glow(x,y,s*4,'255,150,60',.25*al)}}},
 energy_swirl:{s:0,am:1.4,f(w,t){glow(0,0,w*.45,'200,160,255',.5);for(let k=0;k<4;k++){ctx.save();ctx.rotate(k*TAU/4);
   ctx.fillStyle=k%2?'rgba(255,210,140,.55)':'rgba(190,150,255,.55)';ctx.beginPath();for(let i=0;i<=30;i++){const u=i/30,R=w*.08+u*w*.42,an=u*3.2;ctx.lineTo(Math.cos(an)*R,Math.sin(an)*R)}for(let i=30;i>=0;i--){const u=i/30,R=w*.08+u*w*.42-w*.06*Math.sin(u*PI),an=u*3.2+.12;ctx.lineTo(Math.cos(an)*R,Math.sin(an)*R)}ctx.closePath();ctx.fill();ctx.restore()}
   glow(0,0,w*.14,'255,250,230',.8)}},
 flower_petals:{s:1,f(w,t,F,a,P){ // the KETAKI flower (screw-pine): long cream-gold bracts in a fan, golden spadix, saw-edged green leaves
  const wi=F.wc!=null?q(P,t,F.wc,F.wd||1.5):(F.wither||0),sw=Math.sin(t*1.2)*.04*(1-wi),h=w*1.05;ctx.save();ctx.translate(0,h*.25);
  if(F.glow!==0)add(()=>glow(0,-h*.35,w*.85,wi>.5?'200,150,120':'255,235,160',(F.glow??.45)*(1-wi*.7)));
  [[-1,.5],[1,.45],[-1,.25],[1,.2]].forEach(([sd,k])=>{ctx.save();ctx.rotate(sd*(.55+k*.4+wi*.4));cutP(()=>{ctx.moveTo(-w*.03,0);for(let i=0;i<=8;i++){const u=i/8;ctx.lineTo(-w*.035*(1-u)+(i%2?-3:0),-u*h*.6)}for(let i=8;i>=0;i--){const u=i/8;ctx.lineTo(w*.035*(1-u)+(i%2?3:0),-u*h*.6)}ctx.closePath()},vg(-h*.6,0,[mix('#7ab04a','#7a6a3a',wi),mix('#2e6a2a','#4a3a1a',wi)]),{blur:6,lw:1.6});ctx.restore()});
  const n=9;for(let i=0;i<n;i++){const u=(i-(n-1)/2)/((n-1)/2),an=u*(.62+wi*.55)+sw,L=h*(.78-Math.abs(u)*.22)*(1-wi*.15),bw=w*.075;ctx.save();ctx.rotate(an);
   const c1=mix(i%2?'#fff6d0':'#f8e8a8','#a8845a',wi),c2=mix('#e8c860','#6a4a2a',wi);cutP(()=>{ctx.moveTo(-bw,0);ctx.quadraticCurveTo(-bw*1.3,-L*.55,0,-L);ctx.quadraticCurveTo(bw*1.3,-L*.55,bw,0);ctx.closePath()},vg(-L,0,[c1,c1,c2]),{blur:6,sy:3,lw:1.6});
   ctx.strokeStyle=`rgba(150,110,40,${.4*(1-wi*.5)})`;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(0,-L*.85);ctx.stroke();ctx.restore()}
  const m=n%2;for(let i=0;i<5;i++){const u=(i-2)/2,an=u*.35+sw,L=h*.5;ctx.save();ctx.rotate(an);cutP(()=>{ctx.moveTo(-w*.05,0);ctx.quadraticCurveTo(-w*.07,-L*.5,0,-L);ctx.quadraticCurveTo(w*.07,-L*.5,w*.05,0);ctx.closePath()},vg(-L,0,[mix('#ffffff','#c8a070',wi),mix('#f6dc80','#8a6a3a',wi)]),{blur:4,sy:2,lw:1.4});ctx.restore()}
  cutP(()=>ctx.ellipse(0,-h*.22,w*.05,h*.2,sw,0,TAU),vg(-h*.42,0,[mix('#ffe070','#9a7040',wi),mix('#d89020','#5a3a1a',wi)]),{blur:4,lw:1.4});
  ctx.fillStyle=`rgba(255,250,200,${1-wi})`;for(let i=0;i<14;i++){ctx.beginPath();ctx.arc(Math.sin(i*2.4)*w*.03,-h*.06-i*h*.025,1.6,0,TAU);ctx.fill()}
  if(F.fall||wi>.4){const r=rng(3);for(let i=0;i<6;i++){const u=((t*.35+r())%1),x=(r()-.5)*w*.8+Math.sin(t*2+i)*14,y=-h*.4+u*h*1.1;ctx.save();ctx.globalAlpha*=Math.sin(u*PI);ctx.translate(x,y);ctx.rotate(t*2+i);cutP(()=>ctx.ellipse(0,0,w*.025,w*.07,0,0,TAU),mix('#f8e8a8','#a8845a',wi),{sh:0,lw:1});ctx.restore()}}
  ctx.restore()}},
 ground_crack:{s:1,f(w,t,F,a){const r=rng(7),g=Math.min(1,a*1.05),br=(x0,y0,dir,len,dep)=>{let x=x0,y=y0;const P=[[x,y]];const st=8;for(let i=0;i<st;i++){x+=dir*len/st*g;y+=(r()-.5)*len*.12;P.push([x,y])}
   ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='rgba(20,6,6,.9)';ctx.lineWidth=(10-dep*3);ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
   add(()=>{ctx.strokeStyle='rgba(255,120,40,.9)';ctx.lineWidth=(4-dep);ctx.stroke();ctx.strokeStyle='rgba(255,200,120,.35)';ctx.lineWidth=14-dep*4;ctx.stroke()});
   if(dep<2)for(let k=2;k<P.length;k+=3)br(P[k][0],P[k][1],dir,len*.35,dep+1)};
  br(0,0,1,w*.5,0);br(0,0,-1,w*.5,0);add(()=>glow(0,0,w*.3*g,'255,110,40',.35));
  for(let i=0;i<10;i++){const x=(r()-.5)*w*g,y=-6-r()*10-g*8*Math.sin(t*3+i);cutP(()=>{ctx.moveTo(x-6,y);ctx.lineTo(x,y-7);ctx.lineTo(x+6,y);ctx.closePath()},'#6a5048',{sh:0,lw:1})}}},
 halo_ring:{s:0,am:1.3,f(w,t){const R=w*.36;glow(0,0,w*.5,'255,220,150',.35);ctx.save();ctx.rotate(t*.15);ctx.strokeStyle='rgba(255,226,150,.9)';ctx.lineWidth=w*.018;ctx.beginPath();ctx.arc(0,0,R,0,TAU);ctx.stroke();
  ctx.fillStyle='rgba(255,240,190,.7)';const n=32;for(let i=0;i<n;i++){ctx.save();ctx.rotate(i/n*TAU);ctx.beginPath();ctx.moveTo(-w*.012,-R);ctx.quadraticCurveTo(0,-R-w*.07,w*.012,-R);ctx.fill();ctx.restore()}
  ctx.setLineDash([2,7]);ctx.lineWidth=2;ctx.strokeStyle='rgba(255,250,225,.8)';ctx.beginPath();ctx.arc(0,0,R*.9,0,TAU);ctx.stroke();ctx.restore()}},
 havan_kund:{s:1,f(w,t){const h=w*.3;[[1,0],[.8,-h*.33],[.62,-h*.62]].forEach(([k,y],i)=>cutP(()=>ctx.rect(-w*k/2,y,w*k,h*.36),vg(y,y+h*.36,[['#c8784a','#b8683a','#a85a30'][i],'#6a3018']),{blur:8,lw:2}));
  ctx.strokeStyle='#f2c14e';ctx.lineWidth=3;[[1,0],[.8,-h*.33],[.62,-h*.62]].forEach(([k,y])=>{ctx.beginPath();ctx.moveTo(-w*k/2,y+2);ctx.lineTo(w*k/2,y+2);ctx.stroke()});
  ctx.fillStyle='#e8e0d0';for(let i=0;i<6;i++){ctx.beginPath();ctx.arc(-w*.4+i*w*.16,h*.18,4,0,TAU);ctx.fill()}
  fireBank(0,-h*.6,w*.5,w*.55,t,1);for(let i=0;i<5;i++){const u=(t*.2+i/5)%1;ctx.fillStyle=`rgba(200,190,185,${.25*(1-u)})`;ctx.beginPath();ctx.ellipse(Math.sin(t+i*2)*20,-h*.6-w*.5-u*w*.6,20+u*50,14+u*30,0,0,TAU);ctx.fill()}}},
 light_beam:{s:0,f(w,t){const top=-900,bot=w*.6,g=ctx.createLinearGradient(-w/2,0,w/2,0);g.addColorStop(0,'rgba(255,240,190,0)');g.addColorStop(.3,'rgba(255,240,190,.45)');g.addColorStop(.5,'rgba(255,255,240,.85)');g.addColorStop(.7,'rgba(255,240,190,.45)');g.addColorStop(1,'rgba(255,240,190,0)');
  ctx.fillStyle=g;ctx.fillRect(-w/2,top,w,bot-top);glow(0,bot,w*.8,'255,230,160',.5);for(let i=0;i<14;i++){const u=(t*.3+i/14)%1;ctx.fillStyle=`rgba(255,250,220,${.8*Math.sin(u*PI)})`;ctx.beginPath();ctx.arc(Math.sin(i*3.1)*w*.3,bot-u*(bot-top)*.6,2.4,0,TAU);ctx.fill()}}},
 lightning_bolt_a:{s:0,f(w,t,F){const k=flick(t,F),P=boltPts(17+Math.floor(t*3)%3,w*1.2,w*.35,9);ctx.translate(0,-w*.6);ctx.globalAlpha*=k;boltDraw(P,w*.025,1)}},
 lightning_forks:{s:0,f(w,t,F){const k=flick(t,F),sd=23+Math.floor(t*3)%3,P=boltPts(sd,w*1.1,w*.35,10);ctx.translate(0,-w*.55);ctx.globalAlpha*=k;boltDraw(P,w*.022,1);
  [3,5,7].forEach((j,i)=>{const Q=boltPts(sd+i*5,w*.45,w*.25,5).map(([x,y])=>[P[j][0]+x+(i%2?1:-1)*y*.6,P[j][1]+y*.8]);boltDraw(Q,w*.012,.8)})}},
 magic_circle:{s:0,am:1.2,f(w,t){const R=w*.48;glow(0,0,R*1.1,'255,200,120',.3);ctx.strokeStyle='rgba(255,214,140,.95)';ctx.lineWidth=Math.max(2,w*.008);
  [1,.9,.62].forEach(k=>{ctx.beginPath();ctx.arc(0,0,R*k,0,TAU);ctx.stroke()});const n=16;for(let i=0;i<n;i++){ctx.save();ctx.rotate(i/n*TAU);ctx.beginPath();ctx.moveTo(-R*.1,-R*.62);ctx.quadraticCurveTo(0,-R*.98,R*.1,-R*.62);ctx.stroke();ctx.restore()}
  [0,PI].forEach(o=>{ctx.beginPath();for(let i=0;i<3;i++){const an=o-PI/2+i*TAU/3;ctx.lineTo(Math.cos(an)*R*.58,Math.sin(an)*R*.58)}ctx.closePath();ctx.stroke()});ctx.fillStyle='rgba(255,240,200,.9)';ctx.beginPath();ctx.arc(0,0,R*.05,0,TAU);ctx.fill()}},
 mandara_mountain:{s:1,f(w,t){const h=w*1.15,P=[[-w*.5,h*.45],[-w*.3,0],[-w*.16,-h*.3],[-w*.06,-h*.55],[w*.04,-h*.55],[w*.16,-h*.25],[w*.3,0],[w*.5,h*.45]];
  cutP(()=>{P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath()},vg(-h*.55,h*.45,['#8a9ad0','#4a6a8a','#22384a']),{blur:10,lw:2.2});
  cutP(()=>{ctx.moveTo(-w*.01,-h*.55);ctx.lineTo(w*.04,-h*.55);ctx.lineTo(w*.16,-h*.25);ctx.lineTo(w*.3,0);ctx.lineTo(w*.5,h*.45);ctx.lineTo(w*.05,h*.45);ctx.closePath()},'rgba(10,4,30,.2)',{sh:0,lw:0});
  cutP(()=>{ctx.moveTo(-w*.06,-h*.55);ctx.lineTo(w*.04,-h*.55);ctx.lineTo(w*.1,-h*.4);ctx.lineTo(w*.03,-h*.44);ctx.lineTo(-w*.04,-h*.38);ctx.lineTo(-w*.11,-h*.42);ctx.closePath()},'#f6f8ff',{sh:0,lw:1.2});
  for(let i=0;i<9;i++){const u=i/8,x=-w*.36+u*w*.72,y=h*.3-Math.abs(u-.5)*h*.1;PS.OBJ.tree(x,y,.22,t,{kind:'pine',col:'#2a5a44'})}
  PS.OBJ.cloud(-w*.25,h*.02,w/500,t,{col:'#f4f0ff'});PS.OBJ.cloud(w*.24,-h*.12,w/620,t,{col:'#f4f0ff'})}},
 mist_wisps:{s:0,am:1.8,f(w,t){for(let k=0;k<4;k++){const y=(k-1.5)*w*.07,dx=Math.sin(t*.25+k)*w*.06;ctx.fillStyle=`rgba(240,236,255,${.32-k*.05})`;ctx.beginPath();ctx.moveTo(-w*.5+dx,y);
  for(let i=0;i<=10;i++){const u=i/10;ctx.lineTo(-w*.5+dx+u*w,y-Math.sin(u*PI)*w*.05-Math.sin(u*9+t+k)*5)}for(let i=10;i>=0;i--){const u=i/10;ctx.lineTo(-w*.5+dx+u*w,y+Math.sin(u*PI)*w*.03)}ctx.closePath();ctx.fill()}}},
 om_symbol:{s:1,f(w,t){add(()=>glow(0,0,w*.7,'255,200,110',.55));const sz=w*.85;ctx.font=`700 ${sz}px NSer, serif`;ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.save();ctx.shadowColor='rgba(40,10,0,.6)';ctx.shadowBlur=14*SC_;ctx.shadowOffsetY=6*SC_;ctx.lineWidth=sz*.05;ctx.strokeStyle='#5a2a08';ctx.lineJoin='round';ctx.strokeText('ॐ',0,0);ctx.restore();
  ctx.fillStyle=gold(-sz*.4,sz*.4);ctx.fillText('ॐ',0,0);ctx.lineWidth=2;ctx.strokeStyle='rgba(255,250,220,.6)';ctx.strokeText('ॐ',-1,-1)}},
 palace_gate:{s:1,f(w,t){const h=w*1.3,bw=w*.9,by=h*.5,gy=h*.05;   // temple gateway (gopuram): tiered tower over a doorway
  for(let i=0;i<5;i++){const k=1-i*.16,y0=gy-i*h*.1;cutP(()=>{ctx.moveTo(-bw*k/2,y0);ctx.lineTo(-bw*k*.44,y0-h*.1);ctx.lineTo(bw*k*.44,y0-h*.1);ctx.lineTo(bw*k/2,y0);ctx.closePath()},vg(y0-h*.1,y0,[['#f0c890','#e8b878','#e0a868','#d89858','#d08848'][i],'#8a5a30']),{blur:7,lw:1.8});
   ctx.fillStyle='rgba(90,40,20,.45)';for(let j=-2;j<=2;j++)ctx.fillRect(j*bw*k*.16-3,y0-h*.075,6,h*.05)}
  const ty=gy-h*.5;cutP(()=>{ctx.moveTo(-bw*.2,ty+4);ctx.quadraticCurveTo(0,ty-h*.12,bw*.2,ty+4);ctx.closePath()},gold(ty-h*.12,ty),{blur:6,lw:1.6});cutP(()=>ctx.ellipse(0,ty-h*.12,w*.03,w*.05,0,0,TAU),gold(ty-h*.17,ty-h*.07),{sh:0,lw:1.2});
  cutP(()=>{ctx.moveTo(0,ty-h*.16);ctx.lineTo(0,ty-h*.3);ctx.lineTo(w*.14+Math.sin(t*3)*4,ty-h*.26);ctx.lineTo(0,ty-h*.22)},'#ef8a1f',{sh:0,lw:1.4});
  cutP(()=>{ctx.rect(-bw/2,gy,bw,by-gy)},vg(gy,by,['#e8c08a','#a8784a']),{blur:9,lw:2});
  cutP(()=>{ctx.moveTo(-bw*.2,by);ctx.lineTo(-bw*.2,gy+h*.17);ctx.quadraticCurveTo(0,gy+h*.04,bw*.2,gy+h*.17);ctx.lineTo(bw*.2,by);ctx.closePath()},vg(gy,by,['#ffd890','#a85a20','#3a1a10']),{sh:0,lw:2.4,ink:'#e0b04a'});
  [-1,1].forEach(sd=>PS.OBJ.pillar(sd*bw*.34,by,h/1400,t,{h:300,w:60}))}},
 red_energy_pulse:{s:0,f(w,t){glow(0,0,w*.45,'255,40,30',.45);for(let i=0;i<4;i++){const u=(t*.6+i/4)%1;ctx.strokeStyle=`rgba(255,${60+i*20},40,${.85*(1-u)})`;ctx.lineWidth=10*(1-u)+2;ctx.beginPath();
  for(let j=0;j<=48;j++){const an=j/48*TAU,R=w*.5*u*(1+.06*Math.sin(an*9+t*4));ctx.lineTo(Math.cos(an)*R,Math.sin(an)*R*.55)}ctx.closePath();ctx.stroke()}}},
 smoke_plume:{s:1,am:1.1,f(w,t){ // one rising paper silhouette of billows; top billows shrink as they rise
  const B=[];for(let i=0;i<9;i++){const u=(t*.12+i/9)%1,x=Math.sin(t*.6+i*1.7)*w*.12+u*w*.1,y=w*.1-u*w*.75,R=w*(.07+u*.14)*Math.min(1,(1-u)*3);if(R>2)B.push([x,y,R])}
  const path=()=>B.forEach(([x,y,R])=>[[0,0,1],[-.6,.2,.7],[.6,.25,.75]].forEach(([dx,dy,k])=>{ctx.moveTo(x+dx*R+R*k,y+dy*R);ctx.arc(x+dx*R,y+dy*R,R*k,0,TAU)}));
  cutU(path,vg(-w*.7,w*.2,['#efeaf0','#bab2c0','#7a7084']),{blur:8,lw:1.4,ink:'rgba(40,30,50,.35)'});
  ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=2;B.forEach(([x,y,R])=>{ctx.beginPath();ctx.arc(x,y,R-3,PI*1.1,PI*1.5);ctx.stroke()})}},
 sudarshan_chakra:{s:1,f(w,t){const R=w*.46;add(()=>{glow(0,0,R*1.6,'255,170,60',.5);glow(0,0,R*.9,'255,230,150',.4)});const n=28;
  cutP(()=>{for(let i=0;i<n;i++){const a0=i/n*TAU,a1=(i+.5)/n*TAU,a2=(i+1)/n*TAU;ctx.lineTo(Math.cos(a0)*R*.86,Math.sin(a0)*R*.86);ctx.lineTo(Math.cos(a1)*R,Math.sin(a1)*R);ctx.lineTo(Math.cos(a2)*R*.86,Math.sin(a2)*R*.86)}ctx.closePath()},gold(-R,R),{blur:10,lw:2,ink:'rgba(110,50,0,.7)'});
  cutP(()=>{ctx.arc(0,0,R*.78,0,TAU);ctx.moveTo(R*.6,0);ctx.arc(0,0,R*.6,0,TAU,true)},vg(-R,R,['#ffe9a0','#d8962a']),{sh:0,lw:1.6,ink:'rgba(110,50,0,.6)'});
  for(let i=0;i<12;i++){ctx.save();ctx.rotate(i/12*TAU);cutP(()=>{ctx.moveTo(-R*.04,-R*.18);ctx.lineTo(0,-R*.62);ctx.lineTo(R*.04,-R*.18);ctx.closePath()},'#f2c14e',{sh:0,lw:1.2,ink:'rgba(110,50,0,.6)'});ctx.restore()}
  cutP(()=>ctx.arc(0,0,R*.2,0,TAU),gold(-R*.2,R*.2),{sh:0,lw:1.6});gem(0,0,R*.09,'#d0243a')}},
 water_splash:{s:1,f(w,t){const u=(t*.8)%1.4,k=Math.min(1,u);cutP(()=>{ctx.moveTo(-w*.1,w*.15);ctx.quadraticCurveTo(-w*.04,-w*.2*k,0,-w*.32*k);ctx.quadraticCurveTo(w*.04,-w*.2*k,w*.1,w*.15);ctx.closePath()},vg(-w*.3,w*.15,['#e8f6ff','#5aa8e0']),{blur:6,lw:1.6,ink:'rgba(10,40,90,.5)'});
  for(let i=0;i<11;i++){const an=-PI/2+(i-5)*.26,d=w*(.18+.3*k),x=Math.cos(an)*d,y=Math.sin(an)*d*.8+k*k*w*.15,s=w*.022*(1.2-Math.abs(i-5)*.08);ctx.save();ctx.translate(x,y);ctx.rotate(an+PI/2);cutP(()=>{ctx.moveTo(0,-s*2.2);ctx.quadraticCurveTo(s,0,0,s);ctx.quadraticCurveTo(-s,0,0,-s*2.2)},vg(-s*2,s,['#ffffff','#7ac0f0']),{sh:0,lw:1.2,ink:'rgba(10,40,90,.5)'});ctx.restore()}
  cutP(()=>ctx.ellipse(0,w*.15,w*.42,w*.06,0,0,TAU),'rgba(230,246,255,.85)',{sh:0,lw:1.6,ink:'rgba(10,40,90,.4)'})}},
 wave_ocean:{s:1,f(w,t){const h=w*.42,s=Math.sin(t*1.1)*w*.02;cutP(()=>{ctx.moveTo(-w*.5,h*.5);ctx.lineTo(-w*.5,h*.05);ctx.bezierCurveTo(-w*.2,-h*.1+s,w*.05,-h*.75+s,w*.22,-h*.55+s);ctx.bezierCurveTo(w*.34,-h*.42+s,w*.3,-h*.2,w*.18,-h*.22);
   ctx.bezierCurveTo(w*.26,-h*.05,w*.38,h*.05,w*.5,h*.1);ctx.lineTo(w*.5,h*.5);ctx.closePath()},(()=>{const g=ctx.createLinearGradient(0,-h*.7,0,h*.5);g.addColorStop(0,'#5ab0e8');g.addColorStop(.55,'#1a5aa0');g.addColorStop(1,'rgba(10,42,90,0)');return g})(),{blur:10,lw:2.2,ink:'rgba(5,20,60,.6)'});
  cutP(()=>{ctx.moveTo(w*.02,-h*.6+s);ctx.bezierCurveTo(w*.12,-h*.78+s,w*.32,-h*.6+s,w*.28,-h*.34);ctx.bezierCurveTo(w*.24,-h*.5+s,w*.14,-h*.58+s,w*.02,-h*.6+s)},'#f2faff',{sh:0,lw:1.6});
  ctx.strokeStyle='rgba(230,246,255,.7)';ctx.lineWidth=2.4;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-w*.45+i*w*.12,h*(.12+i*.08));ctx.quadraticCurveTo(-w*.35+i*w*.12,h*(.04+i*.08)+Math.sin(t*2+i)*4,-w*.25+i*w*.12,h*(.12+i*.08));ctx.stroke()}
  for(let i=0;i<7;i++){ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(w*(.04+i*.04),-h*(.66-Math.sin(i)*.05)+s-Math.abs(Math.sin(t*3+i))*8,3+i%3,0,TAU);ctx.fill()}}},
 // reels 15/09/10 (drawn by engine/v2_cast.js REELFX): amrut_pot (x,y = centre) · fire_ring (part:'back'|'front' to put a pot or Garuda inside) · spinning_blades (sp = rad/s)
 // golden_feather (fall:1 sways; use vy to drop) · vajra_thrown (flies toward +x with a lightning trail; flip:-1 flies left) · ash_pile (h 0..1)
 // embryo (cry 0..1) · womb_view (n 0|1|7|49, spread, cry, flash 0..1) · maruta_pieces (n 7|49, spread 0..1, cry, born:1 = crying babies)
 amrut_pot:{s:1,f(w,t,F){V2.FX.amrut_pot(ctx,w,t,F)}},
 fire_ring:{s:0,f(w,t,F){V2.FX.fire_ring(ctx,w,t,F)}},
 spinning_blades:{s:1,f(w,t,F){V2.FX.spinning_blades(ctx,w,t,F)}},
 golden_feather:{s:1,f(w,t,F){V2.FX.golden_feather(ctx,w,t,F)}},
 vajra_thrown:{s:0,f(w,t,F){V2.FX.vajra_thrown(ctx,w,t,F)}},
 ash_pile:{s:1,f(w,t,F){V2.FX.ash_pile(ctx,w,t,F)}},
 embryo:{s:0,f(w,t,F){V2.FX.embryo(ctx,w,t,F)}},
 womb_view:{s:0,f(w,t,F){V2.FX.womb_view(ctx,w,t,F)}},
 maruta_pieces:{s:0,f(w,t,F){V2.FX.maruta_pieces(ctx,w,t,F)}},
 // EP07 dark look (Nov 2026). demon_crowd: rows of black asura silhouettes with ember eyes (rows 1-3, n per row, w = width, seed, sway, eyes 0..1, haze = smoke colour; x,y = middle of the front row's feet)
 demon_crowd:{s:0,f(w,t,F){const rows=F.rows||2,n=F.n||8,hz=F.haze||'#5a2414';for(let k=rows-1;k>=0;k--){const sc=1-k*.22;OBJ.demons(0,-k*34,sc*(F.sc||1),t,{n:Math.round(n*(1+k*.35)),w:w/sc,seed:(F.seed||3)+k*17,fog:k*.28,haze:hz,eyes:F.eyes??1,sway:F.sway})}}},
 // smoke_bank: a dark rolling smoke band (w wide, h tall, col, v drift speed)
 smoke_bank:{s:0,f(w,t,F){OBJ.smoke(0,0,1,t,{w:w,h:F.h||w*.1,col:F.col||'#2a1814',a:1,seed:F.seed||5,v:F.v??10})}},
 // ember_fire: a matte paper campfire of crossed branches (fire 0..1 = how high it burns; logs:false hides the wood); x,y = base
 ember_fire:{s:0,f(w,t,F){const k=F.fire??1,h=w*.9*k;glow(0,-h*.35,w*1.1,'255,120,40',.35*k);
  const logs=[[-.5,.06,.42,-.22],[-.45,-.12,.5,.1],[-.2,.1,.15,-.3],[.3,.08,-.1,-.32]];if(F.logs!==false)logs.forEach(([a,b,c2,d2])=>{ctx.save();ctx.lineCap='round';ctx.strokeStyle='#1a0c06';ctx.lineWidth=w*.1;ctx.beginPath();ctx.moveTo(a*w,b*w);ctx.lineTo(c2*w,d2*w);ctx.stroke();ctx.strokeStyle='#4a2a16';ctx.lineWidth=w*.07;ctx.stroke();ctx.strokeStyle='rgba(255,110,40,.5)';ctx.lineWidth=w*.015;ctx.setLineDash([w*.03,w*.05]);ctx.stroke();ctx.restore()});
  for(let i=0;i<7;i++){const x=(i-3)*w*.09,f=Math.sin(t*7+i*1.9)*w*.04,hh=h*(.55+.45*Math.abs(Math.sin(i*2.1)))*(.85+.15*Math.sin(t*9+i));if(hh<2)continue;
   [[1,['#f0a040','#d8501a','#7a140a']],[.55,['#fff0b0','#ffc050','#e8761c']]].forEach(([q,cols])=>cutP(()=>{ctx.moveTo(x-w*.07*q,0);ctx.quadraticCurveTo(x-w*.08*q+f,-hh*.55*q,x+f*1.4,-hh*q);ctx.quadraticCurveTo(x+w*.08*q+f,-hh*.55*q,x+w*.07*q,0);ctx.closePath()},vg(-hh*q,0,cols),{sh:0,lw:1,ink:'rgba(80,10,0,.55)'}))}
  for(let i=0;i<14;i++){const u=(t*.35+i/14)%1;ctx.fillStyle=`rgba(255,${120+(i*23)%90},40,${(1-u)*.9})`;ctx.beginPath();ctx.arc(Math.sin(i*3.3+t)*w*.3*u,-h*.6-u*w*.9,1.4+(i%3)*.6,0,TAU);ctx.fill()}
  if(F.smoke!==false){ctx.save();ctx.globalAlpha*=.5;OBJ.smoke(0,-h-w*.3,.5,t,{w:w*2.2,h:w*.35,col:'#3a2620',a:.7,seed:4,v:6});ctx.restore()}}},
 // curse_glow: a matte red (or col:'violet') ring of jagged rays around a hand or a figure (pulses)
 curse_glow:{s:0,f(w,t,F){const R=w*.5,rgb=F.col==='violet'?'150,70,200':(F.rgb||'200,30,20'),pu=.8+.2*Math.sin(t*4);glow(0,0,R*1.1,rgb,.45*pu);
  ctx.save();ctx.rotate(t*.4);for(let i=0;i<18;i++){ctx.save();ctx.rotate(i/18*TAU);const L=R*(.7+.3*Math.abs(Math.sin(i*1.7+t*2)));cutP(()=>{ctx.moveTo(-R*.035,-R*.35);ctx.lineTo(R*.02,-L*.7);ctx.lineTo(-R*.01,-L*.72);ctx.lineTo(0,-L);ctx.lineTo(R*.035,-R*.35);ctx.closePath()},`rgba(${rgb},.8)`,{sh:0,lw:1,ink:'rgba(30,0,0,.6)'});ctx.restore()}ctx.restore();
  ctx.strokeStyle=`rgba(${rgb},.9)`;ctx.lineWidth=w*.02;ctx.setLineDash([w*.04,w*.03]);ctx.beginPath();ctx.arc(0,0,R*.34,0,TAU);ctx.stroke();ctx.setLineDash([])}},
 // ash_speck: a few black ash flakes (the speck on the guru's lips / on a fingertip)
 // sacred_thread: the red-gold raksha cord tied on Kacha's wrist (insert close-up; tied 0..1 closes the knot)
 sacred_thread:{s:0,f(w,t,F){const k=F.tied??1,R=w*.32;ctx.save();ctx.lineCap='round';[['#6a0c0c',w*.075],['#c42820',w*.055]].forEach(([c2,lw])=>{ctx.strokeStyle=c2;ctx.lineWidth=lw;ctx.beginPath();ctx.ellipse(0,0,R,R*.36,0,.15,.15+(PI*2-.3)*k);ctx.stroke()});
  ctx.strokeStyle='#e8b040';ctx.lineWidth=w*.014;ctx.setLineDash([w*.025,w*.03]);ctx.beginPath();ctx.ellipse(0,0,R,R*.36,0,.15,.15+(PI*2-.3)*k);ctx.stroke();ctx.setLineDash([]);
  const sw=Math.sin(t*2)*w*.02;[[-1,.5],[1,.62]].forEach(([sd,L])=>{ctx.strokeStyle='#c42820';ctx.lineWidth=w*.04;ctx.beginPath();ctx.moveTo(R*.98,0);ctx.quadraticCurveTo(R*1.15,sd*w*.1,R*1.1+sw,sd*w*L*.5);ctx.stroke();cutP(()=>ctx.ellipse(R*1.1+sw,sd*w*L*.5+sd*w*.03,w*.03,w*.045,0,0,TAU),'#e8b040',{sh:0,lw:1})});
  cutP(()=>ctx.ellipse(R,0,w*.06,w*.05,0,0,TAU),'#a81818',{sh:0,lw:1.2,ink:'#3a0404'});ctx.restore()}},
 // reel 16: faceted paper-cut gemstones. F.kind: diamond | ruby | sapphire | pearl | cat_eye | emerald | topaz | coral | garnet | mix ; F.cnt scatters that many (mix = all nine Navaratnas), single gem when cnt<=1
 gems:{s:0,f(w,t,F){const KIND={diamond:['#ffffff','#bfe6ff','#6aa8e8'],ruby:['#ff8a9a','#e0102e','#7a0618'],sapphire:['#9ab8ff','#1c3ed8','#0a1a6a'],pearl:['#ffffff','#f4ecf4','#b8a8c0'],cat_eye:['#fff6a0','#d8c030','#6a6a10'],emerald:['#a0ffc0','#10b860','#06603a'],topaz:['#fff0a0','#f0b020','#a86a08'],coral:['#ffb0a0','#e8503a','#8a2010'],garnet:['#ff9a8a','#a8182a','#4a0610']},ORD=['diamond','ruby','sapphire','pearl','cat_eye','emerald','topaz','coral','garnet'];
  const one=(kind,s,rot)=>{const c3=KIND[kind]||KIND.diamond;ctx.save();ctx.rotate(rot);
   if(kind==='pearl'){cutP(()=>ctx.arc(0,0,s*.5,0,TAU),(()=>{const g=ctx.createRadialGradient(-s*.15,-s*.18,s*.04,0,0,s*.55);g.addColorStop(0,'#fff');g.addColorStop(.6,c3[1]);g.addColorStop(1,c3[2]);return g})(),{sh:0,lw:1.4,ink:'#5a4a6a'});cutP(()=>ctx.ellipse(-s*.16,-s*.2,s*.12,s*.07,-.6,0,TAU),'rgba(255,255,255,.9)',{sh:0,lw:0})}
   else if(kind==='cat_eye'){cutP(()=>ctx.ellipse(0,0,s*.5,s*.4,0,0,TAU),(()=>{const g=ctx.createLinearGradient(-s*.5,-s*.4,s*.5,s*.4);g.addColorStop(0,c3[0]);g.addColorStop(.5,c3[1]);g.addColorStop(1,c3[2]);return g})(),{sh:0,lw:1.6,ink:'#2a2a06'});cutP(()=>{ctx.moveTo(0,-s*.34);ctx.quadraticCurveTo(s*.1,0,0,s*.34);ctx.quadraticCurveTo(-s*.1,0,0,-s*.34)},'#fffbe0',{sh:0,lw:0})}
   else{const gg=ctx.createLinearGradient(-s*.5,-s*.5,s*.5,s*.5);gg.addColorStop(0,c3[0]);gg.addColorStop(.5,c3[1]);gg.addColorStop(1,c3[2]);
    cutP(()=>{ctx.moveTo(-s*.3,-s*.32);ctx.lineTo(s*.3,-s*.32);ctx.lineTo(s*.5,-s*.08);ctx.lineTo(0,s*.5);ctx.lineTo(-s*.5,-s*.08);ctx.closePath()},gg,{sh:0,lw:1.6,ink:'rgba(20,10,30,.8)'});
    ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=Math.max(1,s*.025);ctx.beginPath();ctx.moveTo(-s*.5,-s*.08);ctx.lineTo(s*.5,-s*.08);ctx.moveTo(-s*.3,-s*.32);ctx.lineTo(-s*.14,-s*.08);ctx.lineTo(0,s*.5);ctx.moveTo(s*.3,-s*.32);ctx.lineTo(s*.14,-s*.08);ctx.lineTo(0,s*.5);ctx.moveTo(-s*.14,-s*.08);ctx.lineTo(0,-s*.32);ctx.lineTo(s*.14,-s*.08);ctx.stroke();
    cutP(()=>{ctx.moveTo(-s*.28,-s*.3);ctx.lineTo(-s*.1,-s*.3);ctx.lineTo(-s*.2,-s*.1);ctx.closePath()},'rgba(255,255,255,.55)',{sh:0,lw:0})}
   ctx.restore()};
  const n=F.cnt||1,kind=F.kind||'diamond',r=rng(7);
  if(n<=1){glow(0,0,w*1.2,'255,255,255',.35);one(kind,w,0);const k=.5+.5*Math.sin(t*3);ctx.strokeStyle='rgba(255,255,255,'+(.5+.4*k)+')';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-w*.7,-w*.55);ctx.lineTo(-w*.45,-w*.55);ctx.moveTo(-w*.57,-w*.68);ctx.lineTo(-w*.57,-w*.42);ctx.moveTo(w*.62,w*.35);ctx.lineTo(w*.82,w*.35);ctx.moveTo(w*.72,w*.25);ctx.lineTo(w*.72,w*.45);ctx.stroke();return}
  for(let i=0;i<n;i++){const kk=kind==='mix'?ORD[i%9]:kind,x=(r()-.5)*w*1.6,y=(r()-.5)*w*1.4+((t*20+i*13)%40)*.0,s=w*(.12+r()*.1);ctx.save();ctx.translate(x,y);glow(0,0,s*1.6,'255,240,220',.18);one(kk,s,(r()-.5)*.8);ctx.restore()}}},
 // full-frame paper-cut scenery for the reels. F.kind: forest_dusk | temple_dawn | palace_night | battle_fire | sea_night | cosmos | heaven | village_dusk | hills_night | kailash ; F.pal: ember | indigo | brown | night | teal
 set_piece:{s:0,f(w,t,F){const W=w,H=w*.5625,X0=-W/2,Y0=-H/2,kind=F.kind||'kailash_puja',r=rng(F.seed||11),HZ=F.hz!=null?F.hz:170;
   /* full-frame hand-made location for the Hindi reels (Dec 2026): sharp (no blur), nothing drawn below the horizon line except the floor, so no object
      ever sits in front of the actors. F.bolt = thin lightning far back in the sky (x = F.boltX), F.sky = 4 sky colours override. */
   const P=(fn,fill,o)=>cutP(fn,fill,Object.assign({sh:0,lw:1.2,ink:'rgba(20,8,24,.35)'},o||{}));
   const lg=(y0,y1,cs)=>{const g=ctx.createLinearGradient(0,y0,0,y1);cs.forEach((c,i)=>g.addColorStop(i/(cs.length-1),c));return g};
   const SK={kailash_puja:['#060818','#141c48','#34407a','#7a7aa8'],demon_hall:['#0a0204','#24060a','#4a0e12','#8a2418'],battlefield:['#0a0306','#2a0a0c','#7a1e12','#e0642a'],
    tulsi_court:['#2a1840','#8a3a5a','#e8885a','#ffd08a'],vaikuntha:['#f6d89a','#ffe8b8','#fff2d8','#fff8ea'],indra_sky:['#3a7ad0','#6aa8ee','#a8d4ff','#eaf6ff'],
    deep_forest:['#020a0c','#06242a','#0c4044','#2a6a62'],prison:['#000','#000','#000','#000'],kashi_ghat:['#3a3a6a','#c07a7a','#f0a870','#ffd8a0'],dance_hall:['#000','#000','#000','#000'],lake_night:['#03040e','#0a1236','#18306a','#3a5a9a'],sky_cities:['#05030e','#140a30','#2a1a50','#5a3a6a'],sea_boat:['#03050e','#0a1430','#18284a','#2a3a5a'],drought:['#e8b070','#f0c890','#f8dcb0','#fff0d0'],banyan_night:['#03040e','#0a1236','#18306a','#3a5a9a'],ashram_home:['#5a6a9a','#c08a8a','#f0b88a','#ffe0b0'],
    milk_shore:['#8ac0f0','#bfe0ff','#eef6ff','#ffffff'],meadow:['#3a8ae0','#7ab8f4','#b8dcff','#eaf6ff'],shrine_hall:['#1a0c04','#3a1c08','#6a3410','#a85a1a'],
    city_gate:['#06030a','#1e0a14','#5a1418','#c04a22'],ujjain_night:['#02030a','#0a1030','#1a2a5a','#4a4a7a']};
   const sky=F.sky||SK[kind]||SK.kailash_puja;ctx.fillStyle=lg(Y0,Y0+H*.62,sky);ctx.fillRect(X0,Y0,W,H);
   const dark=!F.sky&&['kailash_puja','demon_hall','battlefield','deep_forest','banyan_night','city_gate','ujjain_night'].includes(kind);
   if(dark)for(let i=0;i<90;i++){const sx=X0+r()*W,sy=Y0+r()*H*.42,sz=.6+r()*1.5;ctx.globalAlpha=(.35+.5*Math.abs(Math.sin(t*1.3+i)))*(kind==='demon_hall'||kind==='battlefield'||kind==='city_gate'?.4:1);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(sx,sy,sz,0,TAU);ctx.fill()}ctx.globalAlpha=1;
   const orb=(x,y,rr,rgb,fill)=>{glow(x,y,rr*3.2,rgb,.3);ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,rr,0,TAU);ctx.fill()};
   const cloud=(x,y,s,col,a)=>{ctx.globalAlpha=a==null?1:a;P(()=>{[[0,0,40],[-38,8,28],[38,8,30],[-70,16,18],[70,16,20],[0,18,30]].forEach(([dx,dy,rr])=>{ctx.moveTo(x+dx*s+rr*s,y+dy*s);ctx.arc(x+dx*s,y+dy*s,rr*s,0,TAU)})},col,{lw:0});ctx.globalAlpha=1};
   const bolt=(bx)=>{const k=.55+.45*Math.abs(Math.sin(t*5.3))*(Math.sin(t*1.7)>-.3?1:.2);const pts=[];let x=bx,y=Y0-10;const rb=rng(Math.round(bx)+7);pts.push([x,y]);while(y<-110){y+=18+rb()*22;x+=(rb()-.5)*30;pts.push([x,y])}
     glow(bx,Y0+60,160,'190,200,255',.18*k);const line=(Q,lw,col)=>{ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineJoin='miter';ctx.beginPath();Q.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.stroke()};
     line(pts,5,`rgba(170,180,255,${.22*k})`);line(pts,1.6,`rgba(255,255,255,${.95*k})`);
     [3,6].forEach(i=>{if(pts[i]){const b=[pts[i]];let x2=pts[i][0],y2=pts[i][1];for(let j=0;j<3;j++){y2+=14+rb()*12;x2+=(i%2?1:-1)*(10+rb()*14);b.push([x2,y2])}line(b,1,`rgba(235,240,255,${.7*k})`)}})};
   if(F.bolt)(Array.isArray(F.boltX)?F.boltX:[F.boltX??-150]).forEach(bolt);
   const floor=(cs,lines)=>{ctx.fillStyle=lg(HZ,Y0+H,cs);ctx.fillRect(X0,HZ,W,Y0+H-HZ);if(lines){ctx.strokeStyle=lines;ctx.lineWidth=1.2;for(let i=0;i<9;i++){const yy=HZ+(Y0+H-HZ)*Math.pow(i/9,1.6);ctx.beginPath();ctx.moveTo(X0,yy);ctx.lineTo(X0+W,yy);ctx.stroke()}}};
   const range=(yb,amp,fr,ph,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(X0,HZ+2);for(let x=0;x<=W;x+=10)ctx.lineTo(X0+x,yb-Math.abs(Math.sin(x*fr+ph))*amp-Math.sin(x*fr*2.7+ph)*amp*.25);ctx.lineTo(X0+W,HZ+2);ctx.closePath();ctx.fill()};
   const pillar=(x,y0,y1,wd,col,cap)=>{P(()=>ctx.rect(x-wd/2,y0,wd,y1-y0),lg(y0,y1,[col,cap||col]),{lw:1.4});ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(x+wd*.18,y0,wd*.32,y1-y0);P(()=>ctx.rect(x-wd*.7,y0-14,wd*1.4,14),cap||col);P(()=>ctx.rect(x-wd*.7,y1-12,wd*1.4,12),cap||col);for(let k=1;k<4;k++){ctx.fillStyle='rgba(255,220,150,.18)';ctx.fillRect(x-wd/2,y0+(y1-y0)*k/4,wd,4)}};
   const flame=(x,y,s)=>{glow(x,y-6*s,46*s,'255,170,60',.45);const f=1+Math.sin(t*9+x)*.12;P(()=>{ctx.moveTo(x-7*s,y);ctx.quadraticCurveTo(x-8*s,y-14*s*f,x,y-26*s*f);ctx.quadraticCurveTo(x+8*s,y-14*s*f,x+7*s,y);ctx.closePath()},lg(y-26*s,y,['#fff2a0','#ff9a2a','#d0401a']),{lw:0})};
   const shikhara=(x,yb,h,wd,col,gold)=>{P(()=>{ctx.moveTo(x-wd/2,yb);const n=7;let yy=yb;for(let i=0;i<n;i++){const ww=wd/2*(1-i*.11);ctx.lineTo(x-ww,yy);yy-=h/n;ctx.lineTo(x-ww*.9,yy)}ctx.quadraticCurveTo(x,yy-h*.16,x+wd/2*(1-(n-1)*.11)*.9,yy);for(let i=n-1;i>=0;i--){const ww=wd/2*(1-i*.11);yy+=h/n;ctx.lineTo(x+ww*.9,yy-h/n);ctx.lineTo(x+ww,yy)}ctx.closePath()},col,{lw:1.2});
     ctx.fillStyle=gold||'#e0b040';ctx.beginPath();ctx.arc(x,yb-h-h*.1,wd*.07,0,TAU);ctx.fill();ctx.fillRect(x-1.5,yb-h-h*.1-26,3,22);ctx.beginPath();ctx.moveTo(x+1.5,yb-h-h*.1-26);ctx.lineTo(x+18,yb-h-h*.1-20);ctx.lineTo(x+1.5,yb-h-h*.1-14);ctx.fill()};
   const tree=(x,yb,s,col,trunk)=>{P(()=>{ctx.moveTo(x-8*s,yb);ctx.lineTo(x-5*s,yb-70*s);ctx.lineTo(x+5*s,yb-70*s);ctx.lineTo(x+8*s,yb)},trunk||'#2a1a10',{lw:0});P(()=>{[[0,-110,46],[-40,-86,34],[40,-88,36],[-20,-130,32],[24,-128,30]].forEach(([dx,dy,rr])=>{ctx.moveTo(x+dx*s+rr*s,yb+dy*s);ctx.arc(x+dx*s,yb+dy*s,rr*s,0,TAU)})},col,{lw:1})};
   if(kind==='kailash_puja'){orb(230,Y0+70,30,'210,220,255','#eef2ff');range(HZ-40,60,.008,1,'#2a3466');
     P(()=>{ctx.moveTo(-330,HZ);ctx.lineTo(-170,-40);ctx.lineTo(-110,-70);ctx.lineTo(-40,-200);ctx.lineTo(0,-250);ctx.lineTo(50,-190);ctx.lineTo(110,-80);ctx.lineTo(180,-30);ctx.lineTo(340,HZ);ctx.closePath()},lg(-250,HZ,['#ffffff','#c8d2f0','#5a6aa8']),{lw:1.4});
     P(()=>{ctx.moveTo(0,-250);ctx.lineTo(50,-190);ctx.lineTo(110,-80);ctx.lineTo(180,-30);ctx.lineTo(340,HZ);ctx.lineTo(60,HZ);ctx.lineTo(20,-60)},'rgba(60,70,130,.45)',{lw:0});
     floor(['#4a4a6a','#2a2a40','#141424'],'rgba(140,150,200,.12)');P(()=>ctx.rect(-260,HZ-6,520,10),'#6a6a8a');
     if(!F.nolamps)[-200,200].forEach(x=>{pillar(x,HZ-120,HZ,16,'#8a8aa8','#b8b0c8');flame(x,HZ-134,1)})}
   else if(kind==='demon_hall'){ctx.fillStyle=lg(Y0,HZ,['#1a0406','#2a080a','#3a0c0c']);ctx.fillRect(X0,Y0,W,HZ-Y0);
     P(()=>{ctx.moveTo(-120,HZ);ctx.lineTo(-120,-120);ctx.quadraticCurveTo(-110,-260,0,-300);ctx.quadraticCurveTo(110,-260,120,-120);ctx.lineTo(120,HZ);ctx.closePath()},lg(-300,HZ,['#5a0e10','#b0301a','#f08a3a']),{lw:2,ink:'rgba(0,0,0,.6)'});
     orb(0,-150,44,'255,90,50','#ff6a3a');range(HZ-10,40,.03,0,'#2a0606');
     [-190,190].forEach(x=>{pillar(x,-300,HZ,44,'#3a0a0c','#6a2a14');flame(x,-318,1.3)});
     [-300,300].forEach(x=>{P(()=>{ctx.moveTo(x-34,-300);ctx.lineTo(x+34,-300);ctx.lineTo(x+34,-60);ctx.lineTo(x,-30);ctx.lineTo(x-34,-60);ctx.closePath()},'#8a1418',{lw:1.4});ctx.strokeStyle='#e0b040';ctx.lineWidth=3;ctx.strokeRect(x-26,-290,52,6)});
     P(()=>{ctx.moveTo(-60,-310);ctx.quadraticCurveTo(-90,-360,-50,-372);ctx.quadraticCurveTo(-60,-340,-20,-318);ctx.moveTo(60,-310);ctx.quadraticCurveTo(90,-360,50,-372);ctx.quadraticCurveTo(60,-340,20,-318)},'#d8c8a8');
     floor(['#2a0608','#160304','#0a0102'],'rgba(255,120,60,.08)');ctx.strokeStyle='rgba(255,120,60,.08)';for(let k=-6;k<=6;k++){ctx.beginPath();ctx.moveTo(k*30,HZ);ctx.lineTo(k*220,Y0+H);ctx.stroke()}}
   else if(kind==='battlefield'){[[-300,-260,1.6],[120,-220,1.9],[-80,-300,1.2],[320,-280,1.4]].forEach(([x,y,s])=>cloud(x,y,s,'#2a0c10',.85));glow(0,HZ,520,'255,110,40',.35);
     range(HZ-30,40,.012,2,'#3a0c0c');[[-250,60],[-130,90],[60,70],[200,110],[300,60]].forEach(([x,h])=>{ctx.fillStyle='#1a0606';ctx.fillRect(x-18,HZ-30-h,36,h);ctx.beginPath();ctx.moveTo(x-22,HZ-30-h);ctx.lineTo(x,HZ-50-h);ctx.lineTo(x+22,HZ-30-h);ctx.fill();glow(x,HZ-30-h,60,'255,120,40',.35)});
     [-230,-90,40,170,280].forEach((x,i)=>{ctx.strokeStyle='#140404';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,HZ+6);ctx.lineTo(x+(i%2?8:-8),HZ-110);ctx.stroke();P(()=>{ctx.moveTo(x+(i%2?8:-8),HZ-108);ctx.lineTo(x+(i%2?8:-8)+40,HZ-98+Math.sin(t*2+i)*4);ctx.lineTo(x+(i%2?8:-8)+30,HZ-88);ctx.lineTo(x+(i%2?8:-8),HZ-84)},'#7a1414',{lw:.8})});
     floor(['#4a1c10','#2a0e08','#120604']);ctx.strokeStyle='rgba(0,0,0,.45)';ctx.lineWidth=1.6;for(let k=0;k<14;k++){let x=X0+r()*W,y=HZ+20+r()*160;ctx.beginPath();ctx.moveTo(x,y);for(let j=0;j<4;j++){x+=20+r()*30;y+=(r()-.5)*16;ctx.lineTo(x,y)}ctx.stroke()}}
   else if(kind==='tulsi_court'){orb(-200,-40,50,'255,200,120','#ffe2a0');[[-220,-240,1],[200,-200,1.2]].forEach(([x,y,s])=>cloud(x,y,s,'#f0a080',.6));
     P(()=>ctx.rect(X0,-60,W,HZ+60),lg(-60,HZ,['#b8744a','#9a5a38']),{lw:1.2});P(()=>{ctx.moveTo(X0,-50);ctx.lineTo(X0,-90);ctx.lineTo(X0+W,-90);ctx.lineTo(X0+W,-50)},'#6a4a24');
     ctx.strokeStyle='#5a3a1a';ctx.lineWidth=2;for(let x=X0;x<X0+W;x+=12){ctx.beginPath();ctx.moveTo(x,-90);ctx.lineTo(x+6,-48);ctx.stroke()}
     P(()=>{ctx.moveTo(-110,HZ);ctx.lineTo(-110,10);ctx.quadraticCurveTo(-60,-30,-10,10);ctx.lineTo(-10,HZ)},'#2a1408',{lw:2});glow(-60,80,90,'255,180,80',.5);
     ctx.fillStyle='rgba(255,255,255,.55)';for(let k=0;k<7;k++){ctx.beginPath();ctx.arc(60+k*22,40,4,0,TAU);ctx.fill()}
     P(()=>{ctx.rect(150,HZ-70,70,70)},lg(HZ-70,HZ,['#e8d0a0','#b0885a']),{lw:1.4});P(()=>ctx.rect(144,HZ-80,82,12),'#c89a5a');ctx.strokeStyle='#a03020';ctx.lineWidth=3;ctx.strokeRect(160,HZ-56,50,40);
     for(let k=0;k<9;k++){const a=-PI/2+(k-4)*.3;P(()=>ctx.ellipse(185+Math.cos(a)*20,HZ-100+Math.sin(a)*16,9,5,a,0,TAU),'#2f7a3a',{lw:.6})}flame(208,HZ-80,.6);
     floor(['#c08a5a','#a06a3e','#7a4a28']);}
   else if(kind==='vaikuntha'||kind==='indra_sky'){const gold=kind==='vaikuntha';orb(0,-150,gold?90:60,gold?'255,220,140':'255,255,230',gold?'#fff0b8':'#fffbe8');
     for(let i=0;i<12;i++){ctx.save();ctx.translate(0,-150);ctx.rotate(i/12*TAU+t*.05);ctx.fillStyle=gold?'rgba(255,230,160,.16)':'rgba(255,255,255,.12)';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-40,-700);ctx.lineTo(40,-700);ctx.fill();ctx.restore()}
     if(gold){[-170,170].forEach(x=>pillar(x,-260,HZ,30,'#e8c060','#fff0b0'));P(()=>{ctx.moveTo(-200,-262);ctx.quadraticCurveTo(0,-360,200,-262);ctx.lineTo(200,-240);ctx.quadraticCurveTo(0,-330,-200,-240);ctx.closePath()},'#f0c860',{lw:1.4});}
     else{[[-260,-220,1.4],[230,-260,1.2],[-60,-290,.9]].forEach(([x,y,s])=>cloud(x,y,s,'#ffffff',.95))}
     ctx.fillStyle=gold?'#fff6e0':'#ffffff';ctx.fillRect(X0,HZ,W,Y0+H-HZ);for(let k=0;k<3;k++)for(let x=X0-40;x<X0+W+60;x+=90)cloud(x+(k%2)*45,HZ+k*50,1.1-k*.1,k?(gold?'#fff0d0':'#f2f8ff'):(gold?'#ffe8c0':'#e8f2ff'),1)}
   else if(kind==='deep_forest'){orb(140,Y0+60,26,'200,240,230','#e8fff6');ctx.fillStyle='rgba(180,240,220,.07)';ctx.beginPath();ctx.moveTo(110,Y0);ctx.lineTo(170,Y0);ctx.lineTo(40,HZ);ctx.lineTo(-60,HZ);ctx.fill();
     [[-330,.55,'#0e3a3c'],[-60,.6,'#0e3a3c'],[260,.55,'#0e3a3c'],[-200,.85,'#082426'],[120,.85,'#082426'],[-260,1.2,'#041416'],[250,1.25,'#041416']].forEach(([x,s,col])=>{P(()=>{ctx.moveTo(x-22*s,HZ+4);ctx.lineTo(x-16*s,Y0);ctx.lineTo(x+16*s,Y0);ctx.lineTo(x+22*s,HZ+4)},col,{lw:.8});ctx.fillStyle='rgba(120,200,180,.08)';ctx.fillRect(x-14*s,Y0,6*s,HZ-Y0)});
     P(()=>{for(let x=X0;x<X0+W;x+=60){ctx.moveTo(x+70,Y0+30);ctx.arc(x+30,Y0+30+Math.sin(x)*14,70,0,TAU)}},'#041a1c',{lw:0});
     ctx.strokeStyle='#0a3a30';ctx.lineWidth=2;[-150,-20,70,190].forEach((x,i)=>{ctx.beginPath();ctx.moveTo(x,Y0+60);ctx.quadraticCurveTo(x+10,Y0+140,x-4,Y0+200+i*25);ctx.stroke()});
     for(let i=0;i<26;i++){const fx=X0+r()*W,fy=-200+r()*(HZ+150);ctx.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+i));glow(fx,fy,10,'200,255,140',.6);ctx.globalAlpha=1}
     floor(['#0e2a22','#08180f','#030a06'])}
   else if(kind==='banyan_night'){orb(220,Y0+80,40,'220,230,255','#f2f6ff');range(HZ-20,30,.01,3,'#0c1a3a');
     P(()=>{ctx.moveTo(-60,HZ);ctx.quadraticCurveTo(-40,-40,-70,-120);ctx.lineTo(70,-120);ctx.quadraticCurveTo(40,-40,60,HZ)},'#1a140e',{lw:1.4});
     P(()=>{[[0,-190,140],[-170,-160,100],[170,-160,105],[-90,-250,95],[100,-250,95],[-280,-120,70],[280,-120,72]].forEach(([dx,dy,rr])=>{ctx.moveTo(dx+rr,dy);ctx.arc(dx,dy,rr,0,TAU)})},lg(-340,-60,['#123020','#0a2014']),{lw:1.2});
     ctx.strokeStyle='#2a1c12';ctx.lineWidth=2.4;for(let k=0;k<12;k++){const x=-300+k*55+(k%3)*6;if(Math.abs(x)<80)continue;ctx.beginPath();ctx.moveTo(x,-90-(k%4)*10);ctx.lineTo(x+3,HZ-10+(k%2)*8);ctx.stroke()}
     for(let i=0;i<18;i++){const fx=-320+r()*640,fy=-120+r()*240;glow(fx,fy,8,'230,255,160',.35+.3*Math.abs(Math.sin(t*2+i)))}
     floor(['#16241a','#0c1610','#050a06'])}
   else if(kind==='ashram_home'){orb(-210,-60,46,'255,210,150','#fff0c8');[[-120,-250,1],[220,-230,1.1]].forEach(([x,y,s])=>cloud(x,y,s,'#f8c8a8',.7));range(HZ-20,40,.006,1,'#8a7a8a');
     P(()=>{ctx.moveTo(-150,HZ);ctx.lineTo(-150,-20);ctx.lineTo(150,-20);ctx.lineTo(150,HZ)},lg(-20,HZ,['#a87a50','#7a5634']),{lw:1.4});ctx.strokeStyle='rgba(60,30,10,.5)';ctx.lineWidth=1.4;[[-120,20],[90,60],[30,-5]].forEach(([x,y])=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+14,y+20);ctx.lineTo(x+6,y+38);ctx.stroke()});
     P(()=>{ctx.moveTo(-190,-10);ctx.lineTo(0,-150);ctx.lineTo(190,-10);ctx.closePath()},'#8a6a30',{lw:1.4});ctx.strokeStyle='#5a4418';ctx.lineWidth=1.6;for(let k=-170;k<=170;k+=14){ctx.beginPath();ctx.moveTo(k*.05,-146);ctx.lineTo(k,-12);ctx.stroke()}
     P(()=>ctx.rect(-30,40,60,HZ-40),'#1a0e06',{lw:1.4});
     [[-240,HZ],[250,HZ]].forEach(([x,y],i)=>{ctx.strokeStyle='#3a2414';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-150);ctx.stroke();ctx.lineWidth=2.4;[[-1,.5],[1,.65],[-1,.8],[1,.35]].forEach(([d,k])=>{ctx.beginPath();ctx.moveTo(x,y-150*k);ctx.lineTo(x+d*44,y-150*k-36);ctx.stroke()})});
     [[175,HZ],[205,HZ]].forEach(([x,y],i)=>P(()=>{ctx.ellipse(x,y-14,14-i*2,15-i*2,0,0,TAU)},'#a85a2a',{lw:1}));
     floor(['#b08a5a','#8a6a40','#5a4428']);ctx.strokeStyle='rgba(60,30,10,.35)';for(let k=0;k<10;k++){let x=X0+r()*W,y=HZ+20+r()*150;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+20+r()*20,y+(r()-.5)*12);ctx.stroke()}}
   else if(kind==='milk_shore'){orb(170,-200,50,'255,250,220','#fffbe8');[[-220,-260,1.2],[40,-300,.9]].forEach(([x,y,s])=>cloud(x,y,s,'#ffffff',.9));
     ctx.fillStyle=lg(60,260,['#f6f2e8','#fffdf6','#f2ead8']);ctx.fillRect(X0,60,W,200);ctx.strokeStyle='rgba(200,180,140,.5)';ctx.lineWidth=2;for(let k=0;k<8;k++){ctx.beginPath();for(let x=0;x<=W;x+=14)ctx.lineTo(X0+x,70+k*24+Math.sin(x*.03+t*1.5+k)*(2+k));ctx.stroke()}glow(170,70,240,'255,250,220',.35);
     ctx.fillStyle=lg(250,Y0+H,['#e8d8b0','#c8b088']);ctx.beginPath();ctx.moveTo(X0,262);for(let x=0;x<=W;x+=20)ctx.lineTo(X0+x,258+Math.sin(x*.02+t)*4);ctx.lineTo(X0+W,Y0+H);ctx.lineTo(X0,Y0+H);ctx.fill()}
   else if(kind==='meadow'){orb(-230,-230,40,'255,240,180','#fff8d0');[[-140,-250,1.1],[150,-210,1.4],[300,-280,.9]].forEach(([x,y,s])=>cloud(x,y,s,'#ffffff',.95));
     range(HZ-70,40,.004,1,'#9ab8d8');shikhara(220,HZ-62,70,40,'#7a8aa8','#c8a050');shikhara(260,HZ-62,46,28,'#7a8aa8','#c8a050');
     range(HZ-30,30,.007,2,'#7ab05a');tree(-250,HZ-20,.9,'#3a7a3a');tree(-300,HZ-25,.6,'#4a8a44');
     ctx.fillStyle='#e8f0f0';[[90,HZ-26],[130,HZ-24]].forEach(([x,y])=>{ctx.fillRect(x-7,y-5,14,6);ctx.fillRect(x+5,y-8,4,4)});
     floor(['#6aa84a','#4a8a3a','#2f6a2c']);ctx.fillStyle='rgba(200,170,110,.55)';ctx.beginPath();ctx.moveTo(-10,HZ);ctx.quadraticCurveTo(60,HZ+90,-40,Y0+H);ctx.lineTo(120,Y0+H);ctx.quadraticCurveTo(160,HZ+90,20,HZ);ctx.fill()}
   else if(kind==='shrine_hall'){ctx.fillStyle=lg(Y0,HZ,['#3a1c08','#5a2e10','#7a4218']);ctx.fillRect(X0,Y0,W,HZ-Y0);
     ctx.fillStyle='rgba(255,200,120,.12)';for(let y=-300;y<HZ;y+=60)ctx.fillRect(X0,y,W,6);
     P(()=>{ctx.moveTo(-90,HZ);ctx.lineTo(-90,-110);ctx.quadraticCurveTo(0,-200,90,-110);ctx.lineTo(90,HZ)},lg(-200,HZ,['#1a0a02','#3a1a06']),{lw:2});glow(0,60,150,'255,190,90',.55);
     shikhara(0,-205,90,120,'#8a5420','#f0c040');
     [-200,200].forEach(x=>{pillar(x,-330,HZ,36,'#9a6228','#d8a050');for(let k=0;k<3;k++){ctx.fillStyle='#e0b040';ctx.beginPath();ctx.moveTo(x-8,-250+k*140);ctx.lineTo(x,-262+k*140);ctx.lineTo(x+8,-250+k*140);ctx.fill()}});
     [-120,120].forEach(x=>{ctx.strokeStyle='#c89a40';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x,Y0);ctx.lineTo(x,-200);ctx.stroke();P(()=>{ctx.moveTo(x-12,-180);ctx.quadraticCurveTo(x,-214,x+12,-180);ctx.closePath()},'#d8a840',{lw:.8});ctx.save();ctx.translate(x,-200);ctx.rotate(Math.sin(t*1.4+x)*.04);ctx.restore()});
     [-150,150].forEach(x=>{ctx.fillStyle='#b8842a';ctx.fillRect(x-3,HZ-90,6,90);ctx.fillRect(x-14,HZ-94,28,6);flame(x,HZ-96,.8)});
     floor(['#6a3a14','#4a240a','#2a1404'],'rgba(255,200,120,.08)')}
   else if(kind==='city_gate'){[[-260,-260,1.4],[200,-240,1.7]].forEach(([x,y,s])=>cloud(x,y,s,'#2a0c14',.8));glow(0,HZ-60,460,'255,110,40',.3);
     shikhara(-120,HZ-150,120,70,'#2a1018');shikhara(140,HZ-150,150,80,'#2a1018');
     P(()=>{ctx.moveTo(X0,HZ);ctx.lineTo(X0,-20);for(let x=X0;x<X0+W;x+=36){ctx.lineTo(x,-40);ctx.lineTo(x+18,-40);ctx.lineTo(x+18,-20);ctx.lineTo(x+36,-20)}ctx.lineTo(X0+W,HZ);ctx.closePath()},lg(-40,HZ,['#5a3a30','#3a2420']),{lw:1.4});
     [-110,110].forEach(x=>P(()=>{ctx.rect(x-36,-90,72,HZ+90)},'#4a2c24',{lw:1.4}));P(()=>{ctx.moveTo(-60,HZ);ctx.lineTo(-60,0);ctx.quadraticCurveTo(0,-70,60,0);ctx.lineTo(60,HZ)},'#2a140c',{lw:2});
     ctx.strokeStyle='#b08a40';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-36);ctx.lineTo(0,HZ);ctx.stroke();[[-30,40],[30,40],[-30,100],[30,100]].forEach(([x,y])=>{ctx.fillStyle='#c8a050';ctx.beginPath();ctx.arc(x,y,4,0,TAU);ctx.fill()});
     [-230,-110,110,230].forEach(x=>flame(x,-100,.9));floor(['#5a3a28','#3a2418','#1a0e08'])}
   else if(kind==='ujjain_night'){orb(220,Y0+90,46,'230,236,255','#f6f0dc');glow(0,HZ-60,360,'255,170,70',.28);
     shikhara(-260,HZ-10,150,90,'#141a34');shikhara(250,HZ-10,180,100,'#141a34');shikhara(-130,HZ-10,210,110,'#1a2242');shikhara(140,HZ-10,230,115,'#1a2242');shikhara(0,HZ-10,330,170,'#222a52');
     for(let k=0;k<14;k++){const x=-280+k*42;flame(x,HZ-4,.45)}
     ctx.fillStyle=lg(HZ,Y0+H,['#2a2a48','#16162a','#08080f']);ctx.fillRect(X0,HZ,W,Y0+H-HZ);ctx.strokeStyle='rgba(200,180,140,.18)';ctx.lineWidth=2;for(let k=1;k<6;k++){const y=HZ+k*28;ctx.beginPath();ctx.moveTo(X0,y);ctx.lineTo(X0+W,y);ctx.stroke()}}
   else if(kind==='prison'){ctx.fillStyle=lg(Y0,HZ,['#1a1a22','#26262e','#30303a']);ctx.fillRect(X0,Y0,W,HZ-Y0);
     ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=2;for(let y=Y0+20,k=0;y<HZ;y+=46,k++)for(let x=X0+(k%2)*40;x<X0+W;x+=80){ctx.strokeRect(x,y,80,46)}
     P(()=>ctx.rect(-70,-250,140,110),lg(-250,-140,['#3a4a7a','#1a2448']),{lw:2});ctx.fillStyle='#e8eeff';ctx.beginPath();ctx.arc(30,-215,14,0,TAU);ctx.fill();
     ctx.fillStyle='rgba(200,215,255,.10)';ctx.beginPath();ctx.moveTo(-70,-140);ctx.lineTo(70,-140);ctx.lineTo(200,HZ+120);ctx.lineTo(-60,HZ+120);ctx.fill();
     ctx.fillStyle='#14141a';for(let k=-3;k<=3;k++)ctx.fillRect(k*20-3,-250,6,110);
     [-230,230].forEach(x=>{ctx.strokeStyle='#4a4a52';ctx.lineWidth=4;ctx.beginPath();for(let i=0;i<9;i++){ctx.moveTo(x-6,-160+i*16);ctx.lineTo(x+6,-152+i*16)}ctx.stroke();ctx.fillStyle='#5a5a62';ctx.fillRect(x-14,-170,28,8)});
     if(F.lamp)flame(F.lampX??-160,HZ-30,.7);floor(['#2a2a30','#1a1a20','#0e0e12'],'rgba(255,255,255,.04)');ctx.fillStyle='rgba(200,170,90,.25)';for(let i=0;i<40;i++){ctx.fillRect(X0+r()*W,HZ+20+r()*150,10+r()*10,1.6)}}
   else if(kind==='kashi_ghat'){orb(F.sunX??-200,-150,46,'255,200,140','#ffe6b8');range(HZ-160,30,.01,1,'rgba(90,70,110,.6)');
     [[-260,170,80],[-150,230,110],[-30,200,90],[90,260,120],[220,190,90]].forEach(([x,h,w2],i)=>shikhara(x,HZ-60,h,w2,i%2?'#8a5a4a':'#a06a50','#e0b040'));
     ctx.fillStyle='#b08060';ctx.fillRect(X0,HZ-60,W,60);ctx.strokeStyle='rgba(60,30,20,.4)';for(let k=0;k<5;k++){ctx.beginPath();ctx.moveTo(X0,HZ-60+k*12);ctx.lineTo(X0+W,HZ-60+k*12);ctx.stroke()}
     ctx.fillStyle=lg(HZ,HZ+80,['#5a7aa8','#3a5a88']);ctx.fillRect(X0,HZ,W,80);ctx.strokeStyle='rgba(255,220,170,.35)';for(let k=0;k<5;k++){ctx.beginPath();for(let x=0;x<=W;x+=16)ctx.lineTo(X0+x,HZ+10+k*14+Math.sin(x*.04+t+k)*2);ctx.stroke()}
     P(()=>{ctx.moveTo(150,HZ+30);ctx.lineTo(260,HZ+30);ctx.lineTo(245,HZ+44);ctx.lineTo(165,HZ+44);ctx.closePath()},'#4a2a18',{lw:1});
     ctx.fillStyle=lg(HZ+80,Y0+H,['#c8a07a','#a07a54']);ctx.fillRect(X0,HZ+80,W,Y0+H-HZ-80);ctx.strokeStyle='rgba(80,40,20,.3)';for(let k=0;k<4;k++){ctx.beginPath();ctx.moveTo(X0,HZ+100+k*30);ctx.lineTo(X0+W,HZ+100+k*30);ctx.stroke()}}
   else if(kind==='dance_hall'){ctx.fillStyle=lg(Y0,HZ,['#2a0c10','#4a1418','#6a2a20']);ctx.fillRect(X0,Y0,W,HZ-Y0);
     [-260,-90,90,260].forEach(x=>P(()=>{ctx.moveTo(x-70,Y0);ctx.quadraticCurveTo(x-60+Math.sin(t+x)*6,-60,x-80,HZ);ctx.lineTo(x+80,HZ);ctx.quadraticCurveTo(x+60,-60,x+70,Y0)},lg(Y0,HZ,['#a01a2a','#6a0e18']),{lw:1}));
     [-180,0,180].forEach(x=>pillar(x,-300,HZ,30,'#c8a050','#f0d080'));
     [-90,90].forEach(x=>{ctx.strokeStyle='#c89a40';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x,Y0);ctx.lineTo(x,-230);ctx.stroke();flame(x,-210,.7)});
     if(F.fire){const k=F.fire;glow(0,HZ-80,520,'255,120,30',.55*k);for(let i=0;i<14;i++){const x=-320+i*50+Math.sin(i*3)*10,h=(90+((i*37)%70))*k*(1+Math.sin(t*8+i)*.15);P(()=>{ctx.moveTo(x-28,HZ+4);ctx.quadraticCurveTo(x-30,HZ-h*.5,x,HZ-h);ctx.quadraticCurveTo(x+30,HZ-h*.5,x+28,HZ+4);ctx.closePath()},lg(HZ-h,HZ,['#fff2a0','#ff8a20','#c8301a']),{lw:0})}}
     floor(['#5a2a14','#3a1a0c','#1a0a04'],'rgba(255,200,120,.07)')}
   else if(kind==='lake_night'){orb(160,Y0+80,36,'220,230,255','#f2f6ff');range(HZ-20,40,.008,2,'#0c1a30');
     ctx.fillStyle=lg(HZ,HZ+110,['#1a2a50','#0a1430']);ctx.beginPath();ctx.ellipse(120,HZ+55,260,55,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(220,230,255,.35)';for(let k=0;k<4;k++){ctx.beginPath();ctx.moveTo(60+k*20,HZ+30+k*14);ctx.lineTo(200-k*10,HZ+30+k*14);ctx.stroke()}
     const tx=F.treeX??-150;P(()=>{ctx.moveTo(tx-30,HZ+60);ctx.quadraticCurveTo(tx-14,-40,tx-24,-160);ctx.lineTo(tx+18,-160);ctx.quadraticCurveTo(tx+20,-40,tx+34,HZ+60)},'#2a1c12',{lw:1.4});
     P(()=>{ctx.moveTo(tx,-60);ctx.quadraticCurveTo(tx+120,-80,tx+230,-50);ctx.lineTo(tx+230,-38);ctx.quadraticCurveTo(tx+120,-66,tx,-46)},'#2a1c12',{lw:1});
     P(()=>{[[tx,-230,120],[tx-110,-190,80],[tx+120,-200,95],[tx+220,-110,70],[tx-60,-290,70],[tx+70,-290,75]].forEach(([dx,dy,rr])=>{ctx.moveTo(dx+rr,dy);ctx.arc(dx,dy,rr,0,TAU)})},lg(-360,-40,['#173a24','#0e2a18']),{lw:1.2});
     for(let i=0;i<60;i++){const a=r()*TAU,d=r()*130;ctx.fillStyle=i%3?'#2a6a3a':'#3a8a4a';ctx.beginPath();ctx.ellipse(tx+Math.cos(a)*d*1.4,-210+Math.sin(a)*d*.7,7,4,a,0,TAU);ctx.fill()}
     if(F.lingamX!=null){const lx=F.lingamX;P(()=>{ctx.rect(lx-34,HZ+52,68,12)},'#4a4a5a');P(()=>{ctx.moveTo(lx-16,HZ+52);ctx.lineTo(lx-16,HZ+20);ctx.quadraticCurveTo(lx,HZ+2,lx+16,HZ+20);ctx.lineTo(lx+16,HZ+52)},'#5a5a6a');glow(lx,HZ+30,60,'200,210,255',.25)}
     floor(['#16241a','#0c1610','#050a06'])}
   else if(kind==='sky_cities'){const al=F.align??0,cities=[['#f0c040','#fff0a0',-1],['#c8d0e0','#ffffff',0],['#5a5a68','#9a9aa8',1]];
     cities.forEach(([c1,c2,k],i)=>{const x=k*(150-al*150)+k*0,y=-200+k*(-60+al*60)+Math.sin(t*.8+i*2)*8*(1-al)+ (i-1)*(1-al)*30,s=.8;
       glow(x,y,120,i===0?'255,210,100':i===1?'220,230,255':'160,160,190',.3);
       P(()=>{ctx.moveTo(x-80*s,y);ctx.quadraticCurveTo(x,y+70*s,x+80*s,y);ctx.closePath()},lg(y,y+60*s,['#6a5a4a','#2a2018']),{lw:1.2});
       P(()=>ctx.rect(x-70*s,y-26*s,140*s,26*s),lg(y-26*s,y,[c2,c1]),{lw:1.2});[-50,-20,10,40].forEach((dx,j)=>shikhara(x+dx*s,y-26*s,(40+(j%2)*26)*s,24*s,c1,c2))});
     if(al>=.99){ctx.strokeStyle='rgba(255,240,200,.35)';ctx.setLineDash([8,10]);ctx.beginPath();ctx.moveTo(-300,-200);ctx.lineTo(300,-200);ctx.stroke();ctx.setLineDash([])}
     range(HZ-30,50,.01,1,'#2a2040');floor(['#3a2a3a','#1e1420','#0a060c'])}
   else if(kind==='sea_boat'){orb(-200,Y0+90,30,'220,230,255','#eef2ff');[[-80,-280,1.5],[220,-250,1.3]].forEach(([x,y,s])=>cloud(x,y,s,'#1a2440',.9));
     ctx.fillStyle=lg(-40,HZ+80,['#1a3050','#0a1a30']);ctx.fillRect(X0,-40,W,HZ+120);ctx.strokeStyle='rgba(180,200,240,.3)';ctx.lineWidth=2;for(let k=0;k<9;k++){ctx.beginPath();for(let x=0;x<=W;x+=14)ctx.lineTo(X0+x,-30+k*26+Math.sin(x*.03+t*1.6+k)*(3+k*.6));ctx.stroke()}
     const bx=F.boatX??120,by=20+Math.sin(t*1.4)*4;P(()=>{ctx.moveTo(bx-110,by);ctx.lineTo(bx+110,by);ctx.lineTo(bx+80,by+30);ctx.lineTo(bx-80,by+30);ctx.closePath()},'#4a2a18',{lw:1.4});ctx.strokeStyle='#2a1a0c';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(bx,by-130);ctx.stroke();P(()=>{ctx.moveTo(bx+4,by-126);ctx.lineTo(bx+70,by-30);ctx.lineTo(bx+4,by-20);ctx.closePath()},'#d8c8a0',{lw:1});
     ctx.fillStyle=lg(HZ+80,Y0+H,['#3a3a44','#1a1a20']);ctx.beginPath();ctx.moveTo(X0,HZ+90);for(let x=0;x<=W;x+=30)ctx.lineTo(X0+x,HZ+80+Math.sin(x*.05)*8);ctx.lineTo(X0+W,Y0+H);ctx.lineTo(X0,Y0+H);ctx.fill()}
   else if(kind==='drought'){orb(F.sunX??180,-230,58,'255,220,150','#fff2c0');glow(0,-100,600,'255,200,120',.18);range(HZ-30,40,.006,1,'#b88a5a');
     [-260,-160,250].forEach((x,i)=>{ctx.strokeStyle='#4a3020';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x,HZ);ctx.lineTo(x,HZ-120-i*10);ctx.stroke();ctx.lineWidth=2.4;[[-1,.5],[1,.65],[-1,.8],[1,.35]].forEach(([d,k])=>{ctx.beginPath();ctx.moveTo(x,HZ-(120+i*10)*k);ctx.lineTo(x+d*40,HZ-(120+i*10)*k-34);ctx.stroke()})});
     if(F.ashram){P(()=>{ctx.moveTo(-90,HZ);ctx.lineTo(-90,40);ctx.lineTo(90,40);ctx.lineTo(90,HZ)},'#a87a50',{lw:1.2});P(()=>{ctx.moveTo(-120,46);ctx.lineTo(0,-40);ctx.lineTo(120,46);ctx.closePath()},'#8a6a30',{lw:1.2});P(()=>ctx.rect(-20,90,40,HZ-90),'#2a1a0a')}
     floor(['#d0a874','#b08a5a','#8a6a40']);ctx.strokeStyle='rgba(80,40,10,.45)';ctx.lineWidth=1.4;for(let k=0;k<22;k++){let x=X0+r()*W,y=HZ+16+r()*170;ctx.beginPath();ctx.moveTo(x,y);for(let j=0;j<4;j++){x+=14+r()*20;y+=(r()-.5)*14;ctx.lineTo(x,y)}ctx.stroke()}
     if(F.well!=null){const wx=F.well;ctx.fillStyle='#6a5a4a';ctx.beginPath();ctx.ellipse(wx,HZ+40,80,20,0,0,TAU);ctx.fill();ctx.fillStyle=lg(HZ+28,HZ+52,['#8ac8f0','#3a7ab0']);ctx.beginPath();ctx.ellipse(wx,HZ+40,68,14,0,0,TAU);ctx.fill();glow(wx,HZ+40,80,'160,220,255',.3)}}
   if(F.pond!=null){const px=F.pond;ctx.fillStyle=lg(HZ+20,HZ+90,['#3a6a8a','#1a3a5a']);ctx.beginPath();ctx.ellipse(px,HZ+50,200,38,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.25)';for(let k=0;k<3;k++){ctx.beginPath();ctx.moveTo(px-120+k*30,HZ+40+k*12);ctx.lineTo(px+100-k*20,HZ+40+k*12);ctx.stroke()}}
   if(F.dim){ctx.fillStyle=`rgba(6,8,30,${F.dim})`;ctx.fillRect(X0,Y0,W,H);if(F.lampGlow)F.lampGlow.forEach(([x,y])=>{glow(x,y,90,'255,170,60',.5);flame(x,y,.7)})}
 }},
 scene_kit:{s:0,f(w,t,F){const W=w,H=w*.5625,X0=-W/2,Y0=-H/2,kind=F.kind||'hills_night',pal=F.pal||'indigo';
   const SKY={ember:['#12060c','#4a1420','#a83a28','#f09a4a'],indigo:['#0c0820','#2a1858','#5a3a80','#c07a8a'],brown:['#100a06','#36220e','#7a4a24','#e0a860'],night:['#04050c','#0c1636','#1c3470','#5a78b8'],teal:['#04101a','#0c3640','#1c7a78','#9ad0b8'],void:['#010103','#05050c','#101020','#2a2a44'],dark_ember:['#030102','#14060a','#3c0e14','#7c2418'],day:['#4a9ae8','#8cc8ff','#ffe2a0','#fff2c8'],dawn:['#241a4a','#7a3a6a','#e8804a','#ffd68a'],gold:['#3a1a10','#9a4a1a','#e89a3a','#ffe0a0']}[pal];
   const mix=(a,b,k)=>{const h=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=h(a),B=h(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')+')'};
   const HL=kind==='meadow_day'?['#8cc060','#6aa84a','#4a8a3a','#2f6a2c']:[mix(SKY[2],'#000000',.4),mix(SKY[2],'#000000',.58),mix(SKY[2],'#000000',.74),mix(SKY[2],'#000000',.88)];
   const g=ctx.createLinearGradient(0,Y0,0,Y0+H);SKY.forEach((c,i)=>g.addColorStop(i/3,c));ctx.fillStyle=g;ctx.fillRect(X0,Y0,W,H);
   const r=rng(5);const dark=pal==='night'||pal==='indigo'||pal==='ember'||pal==='void'||pal==='dark_ember';
   if(kind==='cosmos'||dark){for(let i=0;i<70;i++){const sx=X0+r()*W,sy=Y0+r()*H*.55,sz=.8+r()*1.8;ctx.globalAlpha=.4+.5*Math.abs(Math.sin(t*1.5+i));ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(sx,sy,sz,0,TAU);ctx.fill()}ctx.globalAlpha=1}
   const orb=(x,y,rr,rgb,fill)=>{glow(x,y,rr*3.4,rgb,.35);ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,rr,0,TAU);ctx.fill()};
   if(kind==='temple_dawn'||kind==='forest_dusk'||kind==='village_dusk')orb(-30,Y0+H*.4,52,'255,190,120','#ffe6b0');
   else if(kind==='sea_night'||kind==='hills_night'||kind==='palace_night'||kind==='kailash')orb(60,Y0+H*.22,34,'200,220,255','#f2f6ff');
   if(kind==='meadow_day')orb(150,Y0+H*.2,60,'255,230,150','#fff4c0');if(kind==='ujjain_night')orb(120,Y0+H*.2,60,'230,236,255','#f6f0dc');
   if(kind==='cosmos'){orb(70,Y0+H*.3,70,'150,140,255','#6a5ac8');ctx.strokeStyle='rgba(200,190,255,.7)';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(70,Y0+H*.3,118,22,-.3,0,TAU);ctx.stroke();glow(-200,Y0+H*.5,300,'180,120,255',.25)}
   if(kind==='heaven'){for(let i=0;i<7;i++){ctx.fillStyle='rgba(255,236,200,'+(.5-i*.05)+')';ctx.beginPath();ctx.moveTo(-40,Y0+H*.28);ctx.lineTo(X0+i*W/6-W*.1,Y0+H);ctx.lineTo(X0+(i+1)*W/6-W*.1,Y0+H);ctx.closePath();ctx.fill()}orb(-40,Y0+H*.28,40,'255,220,150','#fff2c8')}
   const hill=(yb,amp,fr,ph,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(X0,Y0+H);for(let x=0;x<=W;x+=12)ctx.lineTo(X0+x,yb-Math.sin(x*fr+ph)*amp-Math.sin(x*fr*2.3+ph*1.7)*amp*.4);ctx.lineTo(X0+W,Y0+H);ctx.closePath();ctx.fill()};
   const tree=(x,y,s,col)=>{ctx.fillStyle=col;ctx.fillRect(x-3*s,y-26*s,6*s,26*s);[[0,-48,22],[-14,-38,15],[14,-38,15],[0,-34,18]].forEach(([dx,dy,rr])=>{ctx.beginPath();ctx.arc(x+dx*s,y+dy*s,rr*s,0,TAU);ctx.fill()})};
   const pine=(x,y,s,col)=>{ctx.fillStyle=col;for(let k=0;k<4;k++){const yy=y-k*20*s,ww=(30-k*6)*s;ctx.beginPath();ctx.moveTo(x-ww,yy);ctx.lineTo(x,yy-30*s);ctx.lineTo(x+ww,yy);ctx.closePath();ctx.fill()}ctx.fillRect(x-3*s,y,6*s,10*s)};
   const temple=(x,y,s,col)=>{ctx.fillStyle=col;ctx.fillRect(x-70*s,y-14*s,140*s,14*s);ctx.fillRect(x-56*s,y-30*s,112*s,16*s);ctx.fillRect(x-40*s,y-60*s,80*s,30*s);for(let k=0;k<6;k++){const ww=(34-k*5)*s,yy=y-60*s-k*18*s;ctx.beginPath();ctx.moveTo(x-ww,yy);ctx.lineTo(x+ww,yy);ctx.lineTo(x+(ww-3*s),yy-18*s);ctx.lineTo(x-(ww-3*s),yy-18*s);ctx.closePath();ctx.fill()}ctx.beginPath();ctx.arc(x,y-172*s,8*s,0,TAU);ctx.fill();ctx.fillRect(x-1.5*s,y-196*s,3*s,24*s);ctx.beginPath();ctx.moveTo(x+1.5*s,y-196*s);ctx.lineTo(x+26*s,y-188*s);ctx.lineTo(x+1.5*s,y-180*s);ctx.closePath();ctx.fill()};
   const palace=(x,y,s,col)=>{ctx.fillStyle=col;ctx.fillRect(x-90*s,y-50*s,180*s,50*s);[-70,0,70].forEach(dx=>{ctx.fillRect(x+(dx-16)*s,y-110*s,32*s,60*s);ctx.beginPath();ctx.arc(x+dx*s,y-110*s,18*s,Math.PI,0);ctx.fill();ctx.fillRect(x+(dx-1.5)*s,y-146*s,3*s,22*s)});ctx.fillStyle='rgba(255,210,120,.9)';[-70,0,70].forEach(dx=>ctx.fillRect(x+(dx-4)*s,y-92*s,8*s,14*s));for(let k=-3;k<=3;k++)ctx.fillRect(x+(k*24-4)*s,y-30*s,8*s,14*s)};
   const hut=(x,y,s,col)=>{ctx.fillStyle=col;ctx.fillRect(x-24*s,y-26*s,48*s,26*s);ctx.beginPath();ctx.moveTo(x-34*s,y-24*s);ctx.lineTo(x,y-58*s);ctx.lineTo(x+34*s,y-24*s);ctx.closePath();ctx.fill()};
   hill(Y0+H*.62,20,.006,0,HL[0]);
   if(kind==='kailash'||kind==='hills_night'){const pk=(pts,col)=>{ctx.fillStyle=col;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,Y0+H*y):ctx.moveTo(x,Y0+H*y));ctx.closePath();ctx.fill()};
     const base=kind==='kailash'?'#cfd8f0':HL[0],shade=kind==='kailash'?'#8a98c0':HL[1];
     pk([[-190,.68],[-130,.46],[-95,.52],[-50,.3],[-12,.18],[26,.34],[58,.28],[96,.5],[140,.42],[200,.68]],base);pk([[-12,.18],[26,.34],[58,.28],[96,.5],[140,.42],[200,.68],[20,.68],[-8,.42]],shade)}
   if(kind==='temple_dawn')temple(150,Y0+H*.66,.9,HL[0]);if(kind==='palace_night'){palace(-20,Y0+H*.66,1.1,HL[0]);palace(190,Y0+H*.68,.7,HL[1])}
   if(kind==='ujjain_night'){const shk=(x,y,h,w,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(x-w/2,y);const n=6;let yy=y;for(let i=0;i<n;i++){const ww=w/2*(1-i*.12);ctx.lineTo(x-ww,yy);yy-=h/n;ctx.lineTo(x-ww*.88,yy)}ctx.lineTo(x,yy-h*.2);for(let i=n-1;i>=0;i--){const ww=w/2*(1-i*.12);ctx.lineTo(x+ww*.88,yy);yy+=h/n;ctx.lineTo(x+ww,yy)}ctx.lineTo(x+w/2,y);ctx.closePath();ctx.fill();ctx.fillRect(x-1.5,y-h-h*.2-22,3,26)};
     glow(0,Y0+H*.62,300,'255,170,70',.22);shk(-250,Y0+H*.66,150,90,HL[1]);shk(250,Y0+H*.66,190,110,HL[1]);shk(40,Y0+H*.66,300,150,HL[0]);shk(-110,Y0+H*.66,210,100,HL[0]);shk(150,Y0+H*.66,230,110,HL[0])}
   hill(Y0+H*.7,26,.005,2,HL[1]);
   if(kind==='forest_dusk'||kind==='temple_dawn'||kind==='hills_night'){for(let x=-W/2+20;x<W/2;x+=56)(Math.floor(x/56)%2?pine:tree)(x+r()*20,Y0+H*.72,.7+r()*.3,HL[1])}
   if(kind==='meadow_day'){for(let x=-W/2+30;x<W/2;x+=70)tree(x+r()*20,Y0+H*.72,.8+r()*.3,HL[1])}
   if(kind==='village_dusk'){[-150,-40,110,230].forEach((x,i)=>hut(x,Y0+H*.72,.9,HL[1]));for(let x=-250;x<260;x+=90)tree(x,Y0+H*.73,.6,HL[1])}
   if(kind==='battle_fire'){glow(0,Y0+H*.7,520,'255,110,40',.4);for(let k=0;k<9;k++){const x=-W/2+60+k*140+r()*40,hh=40+r()*70;ctx.fillStyle=HL[1];ctx.fillRect(x,Y0+H*.7-hh,26,hh);ctx.beginPath();ctx.moveTo(x,Y0+H*.7-hh);ctx.lineTo(x+13,Y0+H*.7-hh-14);ctx.lineTo(x+26,Y0+H*.7-hh);ctx.fill()}for(let k=0;k<5;k++){const x=-W/2+120+k*250;ctx.strokeStyle=HL[2];ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,Y0+H*.8);ctx.lineTo(x,Y0+H*.45);ctx.stroke();ctx.fillStyle='#8a1a18';ctx.beginPath();ctx.moveTo(x,Y0+H*.46);ctx.lineTo(x+34,Y0+H*.5);ctx.lineTo(x,Y0+H*.54);ctx.fill()}}
   if(kind==='sea_night'){for(let k=0;k<6;k++){ctx.strokeStyle='rgba(180,210,255,'+(.5-k*.07)+')';ctx.lineWidth=3;ctx.beginPath();for(let x=0;x<=W;x+=16)ctx.lineTo(X0+x,Y0+H*(.7+k*.045)+Math.sin(x*.03+t*1.3+k)*5);ctx.stroke()}ctx.fillStyle=HL[1];ctx.beginPath();ctx.ellipse(-180,Y0+H*.69,120,18,0,Math.PI,0);ctx.fill()}
   else hill(Y0+H*.8,22,.004,4,HL[2]);
   if(kind==='forest_dusk'||kind==='village_dusk'||kind==='temple_dawn'){for(let x=-W/2+10;x<W/2;x+=90)pine(x+r()*30,Y0+H*.86,1.1,HL[3])}
   hill(Y0+H*.93,14,.007,1,HL[3])}},
 // reel 19: Yama's rope (pasha): a thick rope flung from the left that ends in a loop closing round the lingam; F.loop 0..1
 noose:{s:0,f(w,t,F){const lp=F.loop??1,sw=Math.sin(t*3)*w*.01;ctx.lineCap='round';[['#1a0c04',w*.045],['#9a6a34',w*.032],['#d8b070',w*.01]].forEach(([c2,lw])=>{ctx.strokeStyle=c2;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(-w*.5,-w*.22);ctx.bezierCurveTo(-w*.3,-w*.4+sw,-w*.1,w*.0,w*.12,w*.02);ctx.stroke();ctx.beginPath();ctx.ellipse(w*.2,w*.06,w*.17*lp,w*.07*lp,.15,0,TAU);ctx.stroke()})}},
 // reel 24: Shiva's trident (trishul): gold shaft with bands, silver three-pronged head, damaru and red cloth
 trishul:{s:0,f(w,t,F){const h=w*1.9,sw=Math.sin(t*2)*w*.02;glow(0,-h*.2,w*1.2,'255,200,120',.3);
   const G=(x0,y0,x1,y1,c)=>{const g=ctx.createLinearGradient(x0,y0,x1,y1);c.forEach((cc,i)=>g.addColorStop(i/(c.length-1),cc));return g};
   cutP(()=>{ctx.moveTo(-w*.03,h*.5);ctx.lineTo(w*.03,h*.5);ctx.lineTo(w*.03,-h*.06);ctx.lineTo(-w*.03,-h*.06);ctx.closePath()},G(-w*.03,0,w*.03,0,['#8a5a10','#ffe08a','#a86a14']),{sh:0,lw:2,ink:'#3a2204'});
   [.4,.2,0,-.02].forEach(y=>cutP(()=>ctx.rect(-w*.045,y*h,w*.09,h*.018),'#c9a24a',{sh:0,lw:1.2,ink:'#3a2204'}));
   const prong=(sd,spread)=>{ctx.strokeStyle='#2a2a3a';ctx.lineWidth=w*.07;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,-h*.08);ctx.bezierCurveTo(sd*w*.3,-h*.06,sd*w*.34,-h*.16,sd*spread,-h*.36);ctx.stroke();
     ctx.strokeStyle=sd>0?'#e8ecf4':'#dde2ee';ctx.lineWidth=w*.05;ctx.beginPath();ctx.moveTo(0,-h*.08);ctx.bezierCurveTo(sd*w*.3,-h*.06,sd*w*.34,-h*.16,sd*spread,-h*.36);ctx.stroke();
     cutP(()=>{ctx.moveTo(sd*spread-w*.06,-h*.34);ctx.lineTo(sd*spread,-h*.52);ctx.lineTo(sd*spread+w*.06,-h*.34);ctx.closePath()},G(0,-h*.52,0,-h*.34,['#ffffff','#9aa6c0']),{sh:0,lw:1.6,ink:'#2a2a3a'})};
   prong(-1,w*.3);prong(1,w*.3);
   cutP(()=>{ctx.moveTo(-w*.075,-h*.1);ctx.lineTo(0,-h*.66);ctx.lineTo(w*.075,-h*.1);ctx.closePath()},G(-w*.07,0,w*.07,0,['#9aa6c0','#ffffff','#7a869e']),{sh:0,lw:2,ink:'#2a2a3a'});
   cutP(()=>ctx.ellipse(0,-h*.075,w*.1,w*.05,0,0,TAU),'#e0b040',{sh:0,lw:1.6,ink:'#3a2204'});
   cutP(()=>{ctx.moveTo(-w*.02,-h*.02);ctx.lineTo(-w*.16,h*.02);ctx.lineTo(-w*.16,h*.1);ctx.lineTo(-w*.02,h*.06);ctx.closePath()},'#c8a060',{sh:0,lw:1.4,ink:'#3a2204'});
   cutP(()=>{ctx.moveTo(-w*.02,-h*.02);ctx.lineTo(w*.12,h*.02);ctx.lineTo(w*.12,h*.1);ctx.lineTo(-w*.02,h*.06);ctx.closePath()},'#c8a060',{sh:0,lw:1.4,ink:'#3a2204'});
   ctx.strokeStyle='#c42820';ctx.lineWidth=w*.04;ctx.beginPath();ctx.moveTo(w*.03,-h*.05);ctx.quadraticCurveTo(w*.18+sw,h*.12,w*.1-sw,h*.3);ctx.stroke()}},
 // reel 24: a drawn astra (divine arrow of flame). F.kind: brahma (gold) | pashupata (white-blue)
 astra:{s:0,f(w,t,F){const k=F.kind||'brahma',h=w*1.9,C=k==='pashupata'?['#ffffff','#9ad0ff','#4a5ae8']:['#fff6c0','#ffc040','#e8501a'],rgb=k==='pashupata'?'150,190,255':'255,190,90';glow(0,0,w*1.3,rgb,.4);
   for(let i=0;i<7;i++){const y=h*.1+i*h*.07,sc=w*(.2-i*.018),fl=Math.sin(t*9+i)*w*.02;cutP(()=>{ctx.moveTo(fl,y-sc*.6);ctx.bezierCurveTo(sc*.9+fl,y,sc*.5,y+sc*1.2,fl,y+sc*1.6);ctx.bezierCurveTo(-sc*.5,y+sc*1.2,-sc*.9+fl,y,fl,y-sc*.6)},(()=>{const g=ctx.createLinearGradient(0,y-sc,0,y+sc*1.6);g.addColorStop(0,C[0]);g.addColorStop(.5,C[1]);g.addColorStop(1,C[2]);return g})(),{sh:0,lw:1,ink:'rgba(60,10,0,.45)'})}
   cutP(()=>{ctx.moveTo(-w*.022,h*.46);ctx.lineTo(w*.022,h*.46);ctx.lineTo(w*.022,-h*.28);ctx.lineTo(-w*.022,-h*.28);ctx.closePath()},'#6a4a24',{sh:0,lw:1.6,ink:'#241608'});
   cutP(()=>{ctx.moveTo(-w*.09,-h*.28);ctx.lineTo(0,-h*.5);ctx.lineTo(w*.09,-h*.28);ctx.lineTo(0,-h*.22);ctx.closePath()},(()=>{const g=ctx.createLinearGradient(-w*.09,0,w*.09,0);g.addColorStop(0,'#aab4c8');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'#8a94ac');return g})(),{sh:0,lw:1.8,ink:'#1a1a2a'});
   [-1,1].forEach(sd=>cutP(()=>{ctx.moveTo(sd*w*.02,h*.46);ctx.lineTo(sd*w*.1,h*.5);ctx.lineTo(sd*w*.02,h*.34);ctx.closePath()},k==='pashupata'?'#bcd8ff':'#ffe090',{sh:0,lw:1,ink:'#241608'}))}},
 // reel 25: giant Sheshnag: coils, nine cobra hoods on thick necks, gold crown on the centre hood, Earth on it. F.earth (relative size), F.stack (n mini worlds above), F.seed (tiny Earth)
 sheshnag:{s:0,f(w,t,F){const n=9,by=w*.34,INK='#05201e',DK='#1a5a56',MD='#2a8a80',LT='#8ac8b8';
   const ring=(rx,ry,cy)=>{ctx.lineCap='round';ctx.strokeStyle=INK;ctx.lineWidth=w*.125;ctx.beginPath();ctx.ellipse(0,cy,rx,ry,0,0,TAU);ctx.stroke();ctx.strokeStyle=DK;ctx.lineWidth=w*.1;ctx.beginPath();ctx.ellipse(0,cy,rx,ry,0,0,TAU);ctx.stroke();ctx.strokeStyle=LT;ctx.lineWidth=w*.03;ctx.beginPath();ctx.ellipse(0,cy,rx,ry,0,.15*Math.PI,.85*Math.PI);ctx.stroke()};
   glow(0,-w*.1,w*.95,'120,230,210',.2);ring(w*.44,w*.13,by);ring(w*.35,w*.11,by-w*.1);ring(w*.26,w*.09,by-w*.19);
   const hp=[];for(let i=0;i<n;i++){const u=(i/(n-1))*2-1;hp.push({u,x:u*w*.4,y:-w*.18-(1-u*u)*w*.18+Math.abs(u)*w*.05,sc:w*.2*(1-Math.abs(u)*.3)})}
   hp.slice().sort((a,b)=>Math.abs(b.u)-Math.abs(a.u)).forEach(H=>{const sw=Math.sin(t*1.4+H.u*3)*w*.012;
     ctx.lineCap='round';[[INK,w*.095],[DK,w*.075]].forEach(([c2,lw])=>{ctx.strokeStyle=c2;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(H.u*w*.12,by-w*.2);ctx.bezierCurveTo(H.u*w*.22,by-w*.3,H.x*1.1+sw,H.y+w*.34,H.x+sw,H.y+H.sc*.55);ctx.stroke()});
     ctx.save();ctx.translate(H.x+sw,H.y);const s2=H.sc;
     cutP(()=>{ctx.moveTo(-s2*.18,s2*.7);ctx.bezierCurveTo(-s2*.85,s2*.35,-s2*.7,-s2*.7,0,-s2*.75);ctx.bezierCurveTo(s2*.7,-s2*.7,s2*.85,s2*.35,s2*.18,s2*.7);ctx.closePath()},(()=>{const g=ctx.createLinearGradient(0,-s2*.75,0,s2*.7);g.addColorStop(0,MD);g.addColorStop(1,DK);return g})(),{sh:0,lw:1.8,ink:INK});
     cutP(()=>{ctx.moveTo(-s2*.12,s2*.62);ctx.bezierCurveTo(-s2*.45,s2*.3,-s2*.38,-s2*.35,0,-s2*.45);ctx.bezierCurveTo(s2*.38,-s2*.35,s2*.45,s2*.3,s2*.12,s2*.62);ctx.closePath()},LT,{sh:0,lw:0});
     cutP(()=>{ctx.moveTo(-s2*.18,-s2*.02);ctx.bezierCurveTo(-s2*.36,s2*.32,-s2*.12,s2*.5,0,s2*.2);ctx.bezierCurveTo(s2*.12,s2*.5,s2*.36,s2*.32,s2*.18,-s2*.02);ctx.closePath()},'#0c3a36',{sh:0,lw:0});
     [-1,1].forEach(sd=>cutP(()=>ctx.ellipse(sd*s2*.2,-s2*.3,s2*.09,s2*.065,0,0,TAU),'#ffd34a',{sh:0,lw:1,ink:INK}));
     if(Math.abs(H.u)<.01){cutP(()=>{ctx.moveTo(-s2*.3,-s2*.62);ctx.lineTo(-s2*.2,-s2*.95);ctx.lineTo(-s2*.07,-s2*.72);ctx.lineTo(0,-s2*1.05);ctx.lineTo(s2*.07,-s2*.72);ctx.lineTo(s2*.2,-s2*.95);ctx.lineTo(s2*.3,-s2*.62);ctx.closePath()},'#e8c050',{sh:0,lw:1.6,ink:'#5a3a08'})}
     ctx.restore()});
   const c0=hp[(n-1)/2|0],ex=c0.x,ey=c0.y-c0.sc*1.08;
   if(F.seed){glow(ex,ey-w*.02,w*.06,'255,240,200',.5);ctx.save();ctx.translate(ex,ey-w*.015);cutP(()=>ctx.arc(0,0,w*.012,0,TAU),'#2a5ac8',{sh:0,lw:1,ink:'#081a4a'});ctx.restore()}
   else{const r=w*(F.earth??.075);glow(ex,ey-r*.6,r*3,'160,210,255',.35);ctx.save();ctx.translate(ex,ey-r*.5);cutP(()=>ctx.arc(0,0,r,0,TAU),(()=>{const g=ctx.createRadialGradient(-r*.3,-r*.3,r*.1,0,0,r*1.05);g.addColorStop(0,'#8ac4ff');g.addColorStop(.55,'#2a5ac8');g.addColorStop(1,'#102a70');return g})(),{sh:0,lw:1.6,ink:'#081a4a'});
     ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.clip();ctx.fillStyle='#3a9a58';[[-.35,-.2,.4,.26],[.25,.18,.45,.3],[-.1,.55,.3,.18]].forEach(([x,y,a,b])=>{ctx.beginPath();ctx.ellipse(x*r,y*r,a*r,b*r,x,0,TAU);ctx.fill()});ctx.restore()}
   for(let k=0;k<(F.stack||0);k++){const rr=w*.024,yy=ey-w*.085-k*rr*2.2;ctx.save();ctx.translate(ex,yy);cutP(()=>ctx.arc(0,0,rr,0,TAU),['#2a5ac8','#c04a8a','#3a9a58','#e0a030','#8a4ac8'][k%5],{sh:0,lw:1.2,ink:'#081a4a'});ctx.restore()}}},
 // reel 25: a giant tortoise (Vishnu's Kurma avatar): gold-patterned shell, head, flippers
 tortoise:{s:0,f(w,t,F){const sw=Math.sin(t*1.2)*w*.01;glow(0,0,w*.8,'255,214,120',.25);
   [[-.36,.1],[.3,.12],[-.22,.14],[.18,.15]].forEach(([x,y])=>cutP(()=>ctx.ellipse(x*w,y*w,w*.1,w*.05,x,0,TAU),'#5a7a3a',{sh:0,lw:1.6,ink:'#16240a'}));
   cutP(()=>ctx.ellipse(-w*.5,w*.02,w*.11,w*.085,0,0,TAU),'#6a8a44',{sh:0,lw:2,ink:'#16240a'});cutP(()=>ctx.arc(-w*.53,0,w*.012,0,TAU),'#fff',{sh:0,lw:0});
   const g=ctx.createLinearGradient(0,-w*.2,0,w*.12);g.addColorStop(0,'#c8a040');g.addColorStop(1,'#5a3a10');
   cutP(()=>{ctx.moveTo(-w*.42,w*.1);ctx.bezierCurveTo(-w*.4,-w*.28,w*.4,-w*.28,w*.42,w*.1);ctx.closePath()},g,{sh:0,lw:2.4,ink:'#2a1a04'});
   ctx.strokeStyle='#2a1a04';ctx.lineWidth=2;[-.22,-.04,.14].forEach(x=>{ctx.beginPath();ctx.moveTo(x*w,w*.1);ctx.lineTo(x*w*.9,-w*.2*(1-Math.abs(x)*1.4));ctx.stroke()});ctx.beginPath();ctx.moveTo(-w*.4,-w*.02);ctx.quadraticCurveTo(0,-w*.12,w*.4,-w*.02);ctx.stroke()}},
 // reel 17: a Shiva lingam (dark stone dome on a round base with three ash lines); F.glow 0..1
 lingam:{s:0,f(w,t,F){const g=F.glow??.6;glow(0,-w*.3,w*.9,'255,214,150',.35*g);
   cutP(()=>ctx.ellipse(0,w*.1,w*.5,w*.12,0,0,TAU),(()=>{const q=ctx.createLinearGradient(0,0,0,w*.22);q.addColorStop(0,'#5a4a5a');q.addColorStop(1,'#241a26');return q})(),{sh:0,lw:2,ink:'#0c0610'});
   cutP(()=>{ctx.moveTo(-w*.3,w*.06);ctx.lineTo(-w*.3,w*.12);ctx.quadraticCurveTo(0,w*.24,w*.3,w*.12);ctx.lineTo(w*.3,w*.06);ctx.closePath()},'#3a2c3a',{sh:0,lw:1.6,ink:'#0c0610'});
   const lgr=ctx.createLinearGradient(-w*.2,0,w*.2,0);lgr.addColorStop(0,'#1a1220');lgr.addColorStop(.45,'#6a5a72');lgr.addColorStop(1,'#120c18');
   cutP(()=>{ctx.moveTo(-w*.19,w*.1);ctx.lineTo(-w*.19,-w*.34);ctx.quadraticCurveTo(-w*.19,-w*.62,0,-w*.62);ctx.quadraticCurveTo(w*.19,-w*.62,w*.19,-w*.34);ctx.lineTo(w*.19,w*.1);ctx.closePath()},lgr,{sh:0,lw:2,ink:'#0c0610'});
   ctx.strokeStyle='#f0ece4';ctx.lineWidth=w*.022;ctx.lineCap='round';[-.16,-.08,0].forEach(y=>{ctx.beginPath();ctx.moveTo(-w*.15,y*w);ctx.quadraticCurveTo(0,(y+.04)*w,w*.15,y*w);ctx.stroke()})}},
 // reel 17: a pile of paper-cut lotuses on a mound (F.cnt lotuses, rows narrowing upward); each lotus = 7 pink petals with a gold centre
 lotus_pile:{s:0,f(w,t,F){const n=F.cnt||14,rows=[];let left=n,r=0;while(left>0){const k=Math.min(left,Math.max(1,5-r));rows.push(k);left-=k;r++}
   const draw=(x,y,s,rot)=>{ctx.save();ctx.translate(x,y);ctx.rotate(rot);for(let k=-3;k<=3;k++){const a=k*.34,len=s*(1-Math.abs(k)*.1);ctx.save();ctx.rotate(a);
     const gg=ctx.createLinearGradient(0,0,0,-len);gg.addColorStop(0,'#fff0f4');gg.addColorStop(1,'#e04a7a');
     cutP(()=>{ctx.moveTo(0,0);ctx.bezierCurveTo(-len*.3,-len*.3,-len*.22,-len*.85,0,-len);ctx.bezierCurveTo(len*.22,-len*.85,len*.3,-len*.3,0,0)},gg,{sh:0,lw:1.3,ink:'#5a0a24'});ctx.restore()}
     cutP(()=>ctx.ellipse(0,-s*.12,s*.14,s*.1,0,0,TAU),'#f2c14e',{sh:0,lw:1,ink:'#5a3a08'});ctx.restore()};
   let yy=w*.05;rows.forEach((k,ri)=>{for(let j=0;j<k;j++){const x=(j-(k-1)/2)*w*.2,y=yy-ri*w*.14;draw(x,y,w*.2,(j%2?.12:-.12)*(ri%2?1:-1))}})}},
 // reel 25: Sheshnag's fan of cobra hoods (F.n hoods, centre largest, dark teal with pale bellies, glowing eyes); the worlds sit on the centre hood
 hood_fan:{s:0,f(w,t,F){const n=F.cnt||9;for(let i=0;i<n;i++){const u=n>1?(i/(n-1))*2-1:0,a=u*1.25,R=w*.42,x=Math.sin(a)*R,y=-Math.cos(a)*R*.55+w*.18,sc=(1-Math.abs(u)*.42)*w*.34;
   ctx.save();ctx.translate(x,y);ctx.rotate(a*.35);
   cutP(()=>{ctx.moveTo(-sc*.15,sc*.9);ctx.bezierCurveTo(-sc*.7,sc*.5,-sc*.55,-sc*.55,0,-sc*.6);ctx.bezierCurveTo(sc*.55,-sc*.55,sc*.7,sc*.5,sc*.15,sc*.9);ctx.closePath()},'#1f6a66',{sh:0,lw:1.6,ink:'#06201e'});
   cutP(()=>{ctx.moveTo(-sc*.1,sc*.85);ctx.bezierCurveTo(-sc*.4,sc*.4,-sc*.3,-sc*.3,0,-sc*.4);ctx.bezierCurveTo(sc*.3,-sc*.3,sc*.4,sc*.4,sc*.1,sc*.85);ctx.closePath()},'#7ab8a8',{sh:0,lw:0});
   cutP(()=>{ctx.moveTo(-sc*.12,-sc*.1);ctx.bezierCurveTo(-sc*.3,sc*.2,-sc*.1,sc*.4,0,sc*.1);ctx.bezierCurveTo(sc*.1,sc*.4,sc*.3,sc*.2,sc*.12,-sc*.1);ctx.closePath()},'#0a3a38',{sh:0,lw:0});
   [-1,1].forEach(sd=>cutP(()=>ctx.ellipse(sd*sc*.2,-sc*.28,sc*.07,sc*.05,0,0,TAU),'#ffd34a',{sh:0,lw:.6,ink:'#06201e'}));ctx.restore()}
  glow(0,w*.05,w*.6,'120,220,200',.18)}},
 // reel 25: a paper-cut Earth (blue ocean, green land); small w = a mustard-seed-sized world
 earth_globe:{s:0,f(w,t,F){const r=w*.5;glow(0,0,w*.9,'160,210,255',.35);cutP(()=>ctx.arc(0,0,r,0,TAU),(()=>{const g=ctx.createRadialGradient(-r*.25,-r*.3,r*.08,0,0,r*1.05);g.addColorStop(0,F.hi||'#8ac4ff');g.addColorStop(.55,F.mid||'#2a5ac8');g.addColorStop(1,'#102a70');return g})(),{sh:0,lw:1.4,ink:'#081a4a'});
   ctx.save();ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.clip();ctx.fillStyle=F.land||'#3a9a58';[[-.35,-.2,.4,.26],[.25,.18,.45,.3],[-.1,.55,.3,.18],[.4,-.45,.25,.16]].forEach(([x,y,a,b])=>{ctx.beginPath();ctx.ellipse(x*r,y*r,a*r,b*r,x,0,TAU);ctx.fill()});ctx.restore()}},
 // reel 8: a drawn bow with its string (F.cut 0..1: the string thins as termites chew it, then SNAPS at 1 and the two ends whip apart)
 bowstring:{s:0,f(w,t,F){const k=F.snapk??0,h=w*.62,snap=k>=.98,thin=Math.max(.25,1-k*.8);ctx.save();ctx.lineCap='round';
  ctx.strokeStyle='#1a0c06';ctx.lineWidth=w*.07;ctx.beginPath();ctx.moveTo(w*.46,-h*.5);ctx.quadraticCurveTo(-w*.22,0,w*.46,h*.5);ctx.stroke();
  ctx.strokeStyle='#8a5a2a';ctx.lineWidth=w*.045;ctx.beginPath();ctx.moveTo(w*.46,-h*.5);ctx.quadraticCurveTo(-w*.22,0,w*.46,h*.5);ctx.stroke();
  ctx.strokeStyle='#f0e4c8';ctx.lineWidth=Math.max(1.2,w*.016*thin);
  if(!snap){ctx.beginPath();ctx.moveTo(w*.46,-h*.5);ctx.lineTo(w*.46,h*.5);ctx.stroke()}
  else{const a=Math.sin(t*14)*w*.02;ctx.beginPath();ctx.moveTo(w*.46,-h*.5);ctx.quadraticCurveTo(w*.1+a,-h*.2,-w*.02,-h*.34);ctx.stroke();ctx.beginPath();ctx.moveTo(w*.46,h*.5);ctx.quadraticCurveTo(w*.3-a,h*.22,w*.12,h*.4);ctx.stroke();
   glow(w*.46,0,w*.5,'255,240,200',.5)}ctx.restore()}},
 // reel 8: a swarm of little golden termites (the gods in disguise); F.n count, F.along 0..1 gathers them on the bowstring
 termite_swarm:{s:0,f(w,t,F){const n=F.cnt||14,r=rng(21),al=F.gath??.6;for(let i=0;i<n;i++){const u=r(),ph=r()*6,bx=(r()-.5)*w*.9,by=(r()-.5)*w*.7,tx=w*.46*.0+(u-.5)*0*w,ty=-w*.31+u*w*.62;
   const x=bx*(1-al)+(w*.46-Math.abs(u-.5)*0)*al+Math.sin(t*3+ph)*w*.012,y=by*(1-al)+ty*al+Math.cos(t*3+ph)*w*.01,sz=w*(.045+r()*.02),ang=al>.5?Math.PI/2:r()*6;
   ctx.save();ctx.translate(x,y);ctx.rotate(ang);
   ctx.strokeStyle='#3a2410';ctx.lineWidth=Math.max(1,sz*.12);for(let l=-1;l<=1;l++){ctx.beginPath();ctx.moveTo(l*sz*.35,-sz*.2);ctx.lineTo(l*sz*.5,-sz*.62);ctx.moveTo(l*sz*.35,sz*.2);ctx.lineTo(l*sz*.5,sz*.62);ctx.stroke()}
   cutP(()=>ctx.ellipse(-sz*.7,0,sz*.5,sz*.34,0,0,TAU),'#e0c070',{sh:0,lw:1,ink:'#3a2410'});cutP(()=>ctx.ellipse(0,0,sz*.55,sz*.4,0,0,TAU),'#d8b060',{sh:0,lw:1,ink:'#3a2410'});cutP(()=>ctx.ellipse(sz*.72,0,sz*.38,sz*.32,0,0,TAU),'#9a6a30',{sh:0,lw:1,ink:'#3a2410'});
   cutP(()=>{ctx.moveTo(sz*.62,-sz*.3);ctx.lineTo(sz*.72,-sz*.62);ctx.lineTo(sz*.86,-sz*.3);ctx.closePath()},'#f2c14e',{sh:0,lw:.8,ink:'#5a3a10'});
   ctx.restore()}}},
 ash_speck:{s:0,f(w,t){const r=rng(9);for(let i=0;i<7;i++){const x=(r()-.5)*w,y=(r()-.5)*w*.5,sz=w*(.05+r()*.07);cutP(()=>{ctx.moveTo(x-sz,y);ctx.lineTo(x-sz*.2,y-sz*.8);ctx.lineTo(x+sz,y-sz*.2);ctx.lineTo(x+sz*.3,y+sz*.7);ctx.closePath()},'#141010',{sh:0,lw:.6,ink:'rgba(120,110,100,.5)'})}}},
 // props drawn by engine/v2_cast.js (also figure prop keys): wine_cup (ash 0..1 swirl), burnt_cloth, palm_leaf (glow 0..1, rot), blood_splash (dark-red paper drops; n, spread), wild_flowers
 wine_cup:{s:0,f(w,t,F){V2.FX.wine_cup(ctx,w,t,F)}},
 burnt_cloth:{s:0,f(w,t,F){V2.FX.burnt_cloth(ctx,w,t,F)}},
 palm_leaf:{s:0,f(w,t,F){V2.FX.palm_leaf(ctx,w,t,F)}},
 blood_splash:{s:0,f(w,t,F){V2.FX.blood_splash(ctx,w,t,F)}},
 wild_flowers:{s:0,f(w,t,F){V2.FX.wild_flowers(ctx,w,t,F)}},
 thunder_edge:{s:0,f(w,t,F){ // dark-edge thunder: a thin sharp forked bolt that strikes for a split second under black clouds, white-blue core, no soft blobs
  const cyc=2.4,ph=(t%cyc),st=Math.floor(t/cyc),hit=ph<.5?Math.max(0,1-ph/.5):0,dbl=ph>.62&&ph<.72?.7:0,k=Math.max(hit*(hit>.55?1:(.35+.65*Math.abs(Math.sin(ph*60)))),dbl);if(k<.04)return;
  const sd=31+st*7,r=rng(sd),L=w*1.15,N=16,pts=[[0,-L*.12]];let x=0;for(let i=1;i<=N;i++){x+=(r()-.5)*w*(i<3?.1:.2);pts.push([x,-L*.12+i/N*L])}
  const strokeP=(P,lw,col,al)=>{ctx.globalAlpha=k*al;ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineJoin='miter';ctx.lineCap='butt';ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke()};
  const br=[];[4,7,10,13].forEach((j,i)=>{if(r()<.2)return;const P=[[pts[j][0],pts[j][1]]];let bx=pts[j][0],by=pts[j][1];const dir=(i%2?1:-1),n=4+Math.floor(r()*3);for(let m=1;m<=n;m++){bx+=dir*(10+r()*26)*(w/500);by+=(14+r()*22)*(w/500);P.push([bx,by])}br.push(P)});
  add(()=>{ctx.fillStyle='rgba(170,190,255,'+(.17*k)+')';ctx.fillRect(-w*3,-w*3,w*6,w*6);
   [pts,...br].forEach((P,i)=>{const m=i?.5:1;strokeP(P,14*m,'rgba(110,140,255,1)',.10);strokeP(P,6*m,'rgba(170,200,255,1)',.35);strokeP(P,3.2*m,'#eef4ff',.95);strokeP(P,1.4*m,'#ffffff',1)})
   glow(pts[N][0],pts[N][1],w*.18,'200,215,255',.55*k)})}},
 smoke_dark:{s:0,am:1,f(w,t,F){ // heavy black smoky clouds drifting slowly; lit faintly from above so the shape reads
  const r=rng(21);for(let layer=0;layer<3;layer++){for(let i=0;i<9;i++){const bx=((i/9+layer*.31+t*(.006+layer*.004))%1.3-.15)*w*1.5-w*.75,by=-w*.1+layer*w*.12+Math.sin(t*.3+i*2+layer)*8+(r()-.5)*w*.1,rr=w*(.2+r()*.22+layer*.03),a=.5+layer*.12;
     const g=ctx.createRadialGradient(bx,by-rr*.25,rr*.05,bx,by,rr);g.addColorStop(0,'rgba(6,6,12,'+a+')');g.addColorStop(.6,'rgba(8,8,16,'+(a*.55)+')');g.addColorStop(1,'rgba(8,8,16,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(bx,by,rr*1.35,rr*.7,0,0,TAU);ctx.fill();
     const e=ctx.createRadialGradient(bx,by-rr*.55,0,bx,by-rr*.55,rr*.7);e.addColorStop(0,'rgba(120,130,170,.10)');e.addColorStop(1,'rgba(120,130,170,0)');ctx.fillStyle=e;ctx.beginPath();ctx.ellipse(bx,by-rr*.4,rr,rr*.38,0,0,TAU);ctx.fill()}}}},
 milk_sea:{s:0,f(w,t,F){const lv=F.rise==null?1:F.rise,H=w*.34*lv; // an ocean of milk: cream waves with blue-white ripples, lotuses on top
  if(H<4)return;const y0=w*.1;glow(0,y0-H*.2,w*.6,'255,250,235',.18*lv);
  for(let L=0;L<3;L++){const yy=y0-H+L*H*.26,amp=w*(.014+L*.004),col=['#fffdf4','#f6efdc','#e8e0cc'][L];
   cutP(()=>{ctx.moveTo(-w*.5,y0+w*.4);ctx.lineTo(-w*.5,yy);for(let x=-w*.5;x<=w*.5;x+=w*.03)ctx.lineTo(x,yy+Math.sin(x*.012+t*1.6+L*2)*amp);ctx.lineTo(w*.5,y0+w*.4);ctx.closePath()},col,{sh:0,lw:2,ink:'rgba(120,150,190,.55)'})}
  ctx.strokeStyle='rgba(150,185,225,.75)';ctx.lineWidth=2.4;for(let i=0;i<5;i++){const yy=y0-H+H*(.35+i*.14);ctx.beginPath();for(let x=-w*.46;x<=w*.46;x+=w*.04)x==-w*.46?ctx.moveTo(x,yy+Math.sin(x*.02+t*1.8+i)*4):ctx.lineTo(x,yy+Math.sin(x*.02+t*1.8+i)*4);ctx.stroke()}
  [-.3,-.05,.22,.38].forEach((u,i)=>{const lx=u*w,ly=y0-H+H*.14+Math.sin(t*1.4+i)*3;for(let q=-2;q<=2;q++){ctx.save();ctx.translate(lx,ly);ctx.rotate(q*.36);cutP(()=>ctx.ellipse(0,-w*.03,w*.012,w*.034,0,0,TAU),'#f4a0b8',{sh:0,lw:1.4,ink:'rgba(120,30,60,.6)'});ctx.restore()}cutP(()=>ctx.ellipse(lx,ly-2,w*.012,w*.008,0,0,TAU),'#f2c14e',{sh:0,lw:1})})}},
 elephant_hide:{s:0,f(w,t,F){const sw=Math.sin(t*1.2)*w*.01; // a grey elephant hide draped behind the shoulders, with ears and four hanging legs
  const col=vg(-w*.5,w*.5,['#8a8a94','#6a6a74','#46464e']);
  cutP(()=>{ctx.moveTo(-w*.46,-w*.1);ctx.bezierCurveTo(-w*.5,-w*.5,w*.5,-w*.5,w*.46,-w*.1);ctx.bezierCurveTo(w*.5,w*.2,w*.36,w*.36+sw,w*.3,w*.5);ctx.lineTo(w*.18,w*.38);ctx.lineTo(w*.1,w*.54);ctx.lineTo(-w*.1,w*.54);ctx.lineTo(-w*.18,w*.38);ctx.lineTo(-w*.3,w*.5);ctx.bezierCurveTo(-w*.36,w*.36-sw,-w*.5,w*.2,-w*.46,-w*.1);ctx.closePath()},col,{blur:8,lw:2.4,ink:'rgba(20,20,30,.8)'});
  ctx.strokeStyle='rgba(30,30,40,.5)';ctx.lineWidth=2.2;for(let i=0;i<7;i++){ctx.beginPath();ctx.moveTo(-w*.36+i*w*.12,-w*.28);ctx.quadraticCurveTo(-w*.34+i*w*.12,w*.02,-w*.38+i*w*.13,w*.3);ctx.stroke()}
  [-1,1].forEach(sd=>cutP(()=>{ctx.moveTo(sd*w*.34,-w*.22);ctx.bezierCurveTo(sd*w*.62,-w*.3,sd*w*.64,w*.04,sd*w*.4,w*.14);ctx.bezierCurveTo(sd*w*.38,0,sd*w*.36,-w*.1,sd*w*.34,-w*.22)},'#74747e',{sh:0,lw:2,ink:'rgba(20,20,30,.7)'}))}},
 straw:{s:0,f(w,t,F){const g=F.glow??.4;glow(0,-w*.05,w*.6,'255,230,150',.3*g); // one thin dry blade of grass (tinka) lying on the ground
  cutP(()=>{ctx.moveTo(-w*.5,w*.02);ctx.quadraticCurveTo(0,-w*.06,w*.5,-w*.01);ctx.lineTo(w*.5,w*.015);ctx.quadraticCurveTo(0,-w*.03,-w*.5,w*.045);ctx.closePath()},vg(-w*.06,w*.05,['#f6e3a0','#d8b860','#a8843a']),{sh:0,lw:1.2,ink:'rgba(90,70,30,.6)'})}},
 conch:{s:0,f(w,t,F){const g=F.glow??.5;glow(0,-w*.1,w*.8,'255,240,210',.3*g); // a white conch shell (shankh)
  cutP(()=>{ctx.moveTo(-w*.34,w*.12);ctx.bezierCurveTo(-w*.44,-w*.1,-w*.2,-w*.42,w*.06,-w*.4);ctx.bezierCurveTo(w*.34,-w*.36,w*.44,-w*.1,w*.3,w*.14);ctx.bezierCurveTo(w*.18,w*.3,-w*.2,w*.3,-w*.34,w*.12);ctx.closePath()},vg(-w*.4,w*.3,['#fffdf6','#f0e6d0','#c8b898']),{blur:8,lw:2.4,ink:'rgba(90,70,40,.7)'});
  ctx.strokeStyle='rgba(120,96,60,.6)';ctx.lineWidth=2.4;for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(w*.04,-w*.1,w*(.08+i*.07),Math.PI*.9,Math.PI*1.8);ctx.stroke()}
  cutP(()=>{ctx.moveTo(-w*.34,w*.12);ctx.quadraticCurveTo(-w*.5,w*.06,-w*.52,w*.18);ctx.quadraticCurveTo(-w*.44,w*.22,-w*.34,w*.2);ctx.closePath()},'#e8dcc0',{sh:0,lw:1.6,ink:'rgba(90,70,40,.7)'})}},
 kavach:{s:0,f(w,t,F){const g=F.glow??.7;glow(0,0,w*.9,'255,210,110',.35*g); // golden armour (kavach) breastplate
  cutP(()=>{ctx.moveTo(-w*.4,-w*.3);ctx.quadraticCurveTo(0,-w*.5,w*.4,-w*.3);ctx.lineTo(w*.34,w*.2);ctx.quadraticCurveTo(0,w*.46,-w*.34,w*.2);ctx.closePath()},vg(-w*.4,w*.4,['#fff2b8','#f2c14e','#9a6a14']),{blur:8,lw:2.6,ink:'rgba(70,40,0,.8)'});
  ctx.strokeStyle='rgba(120,70,10,.7)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,-w*.4);ctx.lineTo(0,w*.38);ctx.stroke();for(let i=-2;i<=2;i++){if(!i)continue;ctx.beginPath();ctx.moveTo(i*w*.14,-w*.34);ctx.quadraticCurveTo(i*w*.16,0,i*w*.12,w*.3);ctx.stroke()}
  [[-.2,-.1],[.2,-.1],[-.14,.14],[.14,.14],[0,-.22]].forEach(([x,y])=>cutP(()=>ctx.arc(x*w,y*w,w*.024,0,TAU),'#fffbe0',{sh:0,lw:1.2,ink:'rgba(90,50,0,.8)'}))}},
 empty_bowl:{s:0,f(w,t,F){ // a clay bowl with nothing in it
  cutP(()=>{ctx.moveTo(-w*.4,-w*.06);ctx.quadraticCurveTo(-w*.36,w*.34,0,w*.36);ctx.quadraticCurveTo(w*.36,w*.34,w*.4,-w*.06);ctx.closePath()},vg(-w*.4,w*.4,['#c8864a','#9a5a2a','#5a3216']),{blur:6,lw:2.4,ink:'rgba(40,20,8,.85)'});
  cutP(()=>ctx.ellipse(0,-w*.06,w*.4,w*.1,0,0,TAU),'#3a2010',{sh:0,lw:2,ink:'rgba(30,14,4,.9)'});cutP(()=>ctx.ellipse(0,-w*.04,w*.3,w*.06,0,0,TAU),'#26140a',{sh:0,lw:0})}},
 whirlpool_churn:{s:0,am:1.8,f(w,t){ctx.save();ctx.scale(1,.5);glow(0,0,w*.5,'90,170,230',.35);for(let k=0;k<5;k++){ctx.save();ctx.rotate(k*TAU/5);ctx.strokeStyle=k%2?'rgba(170,225,255,.75)':'rgba(60,140,210,.8)';ctx.lineWidth=w*.03*(1-k*.08);ctx.lineCap='round';ctx.beginPath();
  for(let i=0;i<=40;i++){const u=i/40,R=w*.48*(1-u),an=u*4.4;ctx.lineTo(Math.cos(an)*R,Math.sin(an)*R)}ctx.stroke();ctx.restore()}glow(0,0,w*.1,'10,30,70',.8);ctx.restore()}}
};
window.PFX=E;
/* looks: a shot preset chosen by its grade name (shot.look or shot.grade = 'ep07_dark'): soft-light tint, heavy vignette, low bloom, and for
   every figure (unless the figure sets its own): warm firelight key + soft ember rim + matte filter (less saturation, no gloss) */
window.LOOKS={dark_edge:{grade:'rgba(6,6,26,0.5)',vig:.86,bloom:.012,key:'130,160,255',rim:'rgba(170,200,255,.62)',filt:'saturate(.5) brightness(.8) contrast(1.38)'},ep07_dark:{grade:'rgba(150,60,20,0.26)',vig:.66,bloom:.02,key:'255,140,70',rim:'rgba(255,140,70,.38)',filt:'saturate(.78) brightness(.9) contrast(1.05)'}};
function pfxName(F){if(F.k)return F.k;const s=String(F.src||'').split('/').pop().replace(/\.png$/,'');return s.replace(/^fx_/,'')}
FXV2.pfx=FXV2.fximg=function(F,t,P,d,a){const nm=pfxName(F),e=E[nm];if(!e){(window.FX_ERRORS=window.FX_ERRORS||[]);const m='pfx: unknown effect '+nm;if(window.FX_ERRORS.indexOf(m)<0)window.FX_ERRORS.push(m);return}
  if(F.par!=null&&!F._in){layer(F.par,()=>FXV2.pfx(Object.assign({},F,{_in:1,par:null}),t,P,d,a));return}
  const al=Math.min(1,a*(F.alpha==null?1:F.alpha)*(e.am||1)),go=()=>{ctx.translate(F.x+(F.vx||0)*t,F.y+(F.vy||0)*t);ctx.rotate((F.rot||0)+(F.spin||0)*t);const sc=1+(F.grow||0)*t;ctx.scale(sc*(F.flip||1),sc);e.f(F.w||300,t,F,a,P)};
  if(e.s&&al<.98){ // translucent paper: draw opaque on a spare canvas, then lay it down once (no seams between overlapping pieces)
    const main=ctx,M=ctx.getTransform(),ga=ctx.globalAlpha;if(!SPARE)SPARE=document.createElement('canvas');if(SPARE.width!==main.canvas.width||SPARE.height!==main.canvas.height){SPARE.width=main.canvas.width;SPARE.height=main.canvas.height}
    const o=SPARE.getContext('2d');o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,SPARE.width,SPARE.height);o.setTransform(M);o.globalAlpha=1;ctx=o;try{go()}finally{ctx=main}
    ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=ga*al;ctx.drawImage(SPARE,0,0);ctx.restore();return}
  ctx.save();ctx.globalAlpha*=al;if(!e.s&&F.blend)ctx.globalCompositeOperation=F.blend;go();ctx.restore()};
let SPARE=null;

/* ---- scene: depth layers + background that changes with the story ---- */
const lerpBg=(A,B,u)=>{const o=Object.assign({},A);for(const k in B){if(typeof B[k]==='number'&&typeof A[k]==='number')o[k]=A[k]+(B[k]-A[k])*u;else if(u>=.5)o[k]=B[k]}return o};
let OFF=null;
function bgDraw(S,t,P){let bg=S.bg;if(S.bgTo&&!S.bg2)bg=lerpBg(bg,S.bgTo,q(P,t,S.bgc||0,S.bgd||1.5));BG[bg.k](bg,t);
  if(S.bg2){const u=q(P,t,S.bgc||0,S.bgd||1.2);if(u<=0)return;if(u>=1){BG[S.bg2.k](S.bg2,t);return}
    const main=ctx,M=ctx.getTransform();if(!OFF){OFF=document.createElement('canvas')}OFF.width=main.canvas.width;OFF.height=main.canvas.height;const o=OFF.getContext('2d');o.setTransform(M);ctx=o;BG[S.bg2.k](S.bg2,t);ctx=main;
    ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=u;ctx.drawImage(OFF,0,0);ctx.restore()}}
SHOTS.scene=function(t,d,P){const LK=window.LOOKS[P.look]||window.LOOKS[P.grade];let S=P.sc;
  if(LK){if(!P.look)P.look=P.grade;if(window.LOOKS[P.grade])P.grade=LK.grade;if(P.vig==null)P.vig=LK.vig;if(P.bloom==null)P.bloom=LK.bloom;S=Object.assign({},S,{figs:(S.figs||[]).map(f=>Object.assign({key:LK.key,rim:LK.rim,filt:LK.filt},f))})}
  if(S.bg)bgDraw(S,t,P);
  if(S.layers)drawLayers(S.layers,t,'back');
  layer(1,()=>(S.fxb||[]).forEach(F=>drawFx(F,t,P,d)));
  layer(S.depth??1,()=>(S.figs||[]).forEach(f=>drawWho(f,t,P)));
  const SCR={text:1,dim:1,flash:1};layer(1,()=>(S.fx||[]).forEach(F=>{if(!SCR[F.t])drawFx(F,t,P,d)}));
  if(S.cfl)layer(0.9,()=>{cloudBand('celF',37,CELC,S.cfl-40,14,t,1,1.2);skyG(['rgba(150,146,200,0)','rgba(70,64,130,.9)'],S.cfl+60,H+400)});
  if(S.layers)drawLayers(S.layers,t,'front');
  if(!(S.layers||[]).some(l=>l.d==='near')&&S.bg&&S.bg.fore!==false&&window.BGF[S.bg.k])BGF[S.bg.k](S.bg,t);
  (S.fx||[]).forEach(F=>{if(SCR[F.t])drawFx(F,t,P,d)})};
})();
