t=open('anim.html').read()
a=t.index(" const SK=")
b=t.index(" // turban (wrapped bands + jewel)")
face=t[a:b]
sage=r"""
function hand(x,y,rot,pose,sc){g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);
 const SKN='#c98f60',OL='rgba(40,16,8,.75)';
 const seg=(x0,y0,ang,len,w)=>{const x1=x0+Math.sin(ang)*len,y1=y0-Math.cos(ang)*len;g.lineCap='round';g.strokeStyle=OL;g.lineWidth=w+5;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle=SKN;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();return[x1,y1]};
 if(pose=='open'){
  // thumb first (behind palm edge)
  let p=seg(-30,-30,-.95,26,19);seg(p[0],p[1],-.55,24,16);
  // palm
  P(()=>{g.beginPath();g.moveTo(-30,0);g.bezierCurveTo(-42,-28,-40,-70,-30,-92);g.lineTo(30,-92);g.bezierCurveTo(40,-70,42,-28,30,0);g.bezierCurveTo(12,10,-12,10,-30,0)},SKN,4);
  g.strokeStyle='rgba(110,60,34,.5)';g.lineWidth=2.5;g.beginPath();g.moveTo(-24,-48);g.quadraticCurveTo(0,-34,24,-52);g.moveTo(-22,-26);g.quadraticCurveTo(-4,-22,18,-34);g.stroke();
  const fl=[[-27,.-.16,38,27],[-9,-.05,48,24],[9,.05,44,23],[27,.17,34,20]];
  [[-24,-.17,42,18],[-8,-.05,52,19],[8,.05,48,18],[24,.17,38,15]].forEach(([fx,an,L,w])=>{let q=seg(fx,-88,an,L*.46,w);q=seg(q[0],q[1],an*1.1,L*.34,w-1.5);q=seg(q[0],q[1],an*1.25,L*.24,w-3);g.fillStyle='rgba(255,220,190,.55)';g.beginPath();g.ellipse(q[0],q[1]+3,4,5,an,0,7);g.fill()});
 }else{ // fist holding a mala
  P(()=>{g.beginPath();g.ellipse(0,-36,38,44,0,0,7)},SKN,4);
  [[-24,-70],[-8,-76],[10,-76],[26,-68]].forEach(([fx,fy],i)=>{P(()=>{g.beginPath();g.roundRect(fx-10,fy-6,20,34,10)},SKN,2)});
  P(()=>{g.beginPath();g.ellipse(-30,-34,12,22,.5,0,7)},SKN,2);
  g.strokeStyle='rgba(110,60,34,.5)';g.lineWidth=2.5;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-18+i*18,-60);g.lineTo(-18+i*18,-44);g.stroke()}
 }
 g.restore()}
function sage(t,talk){const cx=540;g.save();g.translate(0,110);g.translate(0,Math.sin(t*1.6)*3);
 const SKB='#c58a5a';
 // torso (bare chest)
 P(()=>{g.beginPath();g.moveTo(cx-66,1000);g.bezierCurveTo(cx-250,1030,cx-340,1090,cx-362,1220);g.lineTo(cx-400,H);g.lineTo(cx+400,H);g.lineTo(cx+362,1220);g.bezierCurveTo(cx+340,1090,cx+250,1030,cx+66,1000);g.closePath()},SKB,22);
 let tg=g.createLinearGradient(cx-360,0,cx+360,0);tg.addColorStop(0,'rgba(255,190,120,.30)');tg.addColorStop(.5,'rgba(255,210,160,.05)');tg.addColorStop(1,'rgba(40,20,40,.42)');g.fillStyle=tg;g.fillRect(cx-362,1000,724,H-1000);
 g.strokeStyle='rgba(100,50,28,.45)';g.lineWidth=4;g.lineCap='round';
 [-1,1].forEach(s=>{g.beginPath();g.moveTo(cx+s*30,1030);g.quadraticCurveTo(cx+s*150,1050,cx+s*250,1090);g.stroke();g.beginPath();g.moveTo(cx+s*40,1150);g.quadraticCurveTo(cx+s*130,1190,cx+s*220,1180);g.stroke()});
 g.beginPath();g.moveTo(cx,1040);g.lineTo(cx,1300);g.stroke();
 // neck
 P(()=>{g.beginPath();g.moveTo(cx-54,930);g.lineTo(cx-60,1030);g.quadraticCurveTo(cx,1060,cx+60,1030);g.lineTo(cx+54,930);g.closePath()},'#b87c4e',8,false);
 // janeu (sacred thread)
 g.strokeStyle='#f6f0e0';g.lineWidth=7;g.beginPath();g.moveTo(cx+150,1030);g.quadraticCurveTo(cx+20,1250,cx-170,1560);g.stroke();g.strokeStyle='rgba(120,100,80,.5)';g.lineWidth=2;g.stroke();
 // dhoti (lap)
 let dg=g.createLinearGradient(cx-440,0,cx+440,0);dg.addColorStop(0,'#f3ecda');dg.addColorStop(.5,'#fbf6ea');dg.addColorStop(1,'#cfc6b0');
 P(()=>{g.beginPath();g.moveTo(cx-380,1580);g.bezierCurveTo(cx-200,1540,cx+200,1540,cx+380,1580);g.lineTo(cx+470,H);g.lineTo(cx-470,H);g.closePath()},dg,18);
 g.strokeStyle='rgba(120,100,80,.4)';g.lineWidth=4;for(let i=-5;i<=5;i++){g.beginPath();g.moveTo(cx+i*60,1560+Math.abs(i)*4);g.quadraticCurveTo(cx+i*78+Math.sin(t+i)*2,1720,cx+i*90,H);g.stroke()}
 g.strokeStyle='#d9a93a';g.lineWidth=10;g.beginPath();g.moveTo(cx-380,1582);g.bezierCurveTo(cx-200,1542,cx+200,1542,cx+380,1582);g.stroke();
 // angavastra (saffron shawl over one shoulder, across the chest)
 let sg=g.createLinearGradient(cx-380,1050,cx+360,1700);sg.addColorStop(0,'#f09a34');sg.addColorStop(.5,'#e0801e');sg.addColorStop(1,'#b8560c');
 P(()=>{g.beginPath();g.moveTo(cx-430,1090);g.bezierCurveTo(cx-330,1010,cx-160,1000,cx-40,1040);g.bezierCurveTo(cx+80,1150,cx+240,1330,cx+400,1480);g.lineTo(cx+430,1640);g.bezierCurveTo(cx+260,1620,cx+120,1560,cx-20,1480);g.bezierCurveTo(cx-160,1400,cx-300,1340,cx-440,1330);g.closePath()},sg,18);
 g.strokeStyle='rgba(110,40,0,.4)';g.lineWidth=4;for(let i=0;i<7;i++){g.beginPath();g.moveTo(cx-380+i*14,1100+i*34);g.bezierCurveTo(cx-200+i*30,1080+i*50,cx+60+i*40,1230+i*40,cx+300+i*20,1450+i*20);g.stroke()}
 g.strokeStyle='rgba(255,215,150,.35)';g.lineWidth=3;for(let i=0;i<5;i++){g.beginPath();g.moveTo(cx-370+i*16,1080+i*36);g.bezierCurveTo(cx-190+i*30,1062+i*50,cx+70+i*40,1214+i*40,cx+310+i*20,1432+i*20);g.stroke()}
 g.strokeStyle='#d9a93a';g.lineWidth=9;g.beginPath();g.moveTo(cx-440,1332);g.bezierCurveTo(cx-300,1342,cx-160,1402,cx-20,1482);g.bezierCurveTo(cx+120,1562,cx+260,1622,cx+430,1642);g.stroke();
 // rudraksha mala around the neck
 for(let i=0;i<15;i++){const a=.22+i*.17;const bx=cx+Math.cos(a)*86,by=1015+Math.sin(a)*64;P(()=>{g.beginPath();g.arc(bx,by,11,0,7)},'#6a3a1a',3);g.fillStyle='rgba(255,210,150,.5)';g.beginPath();g.arc(bx-3,by-3,3.5,0,7);g.fill()}
 // raised right arm (viewer right): upper arm + forearm
 limbS=(x0,y0,x1,y1,w0,w1,col)=>{g.lineCap='round';g.strokeStyle='rgba(40,16,8,.75)';g.lineWidth=w0+6;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle=col;g.lineWidth=w0;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()};
 const wv=Math.sin(t*3.2)*.07*(talk?1:.3);
 limbS(cx+312,1130,cx+420,1330,70,60,SKB);limbS(cx+420,1330,cx+420+Math.sin(wv)*0,1020,60,50,SKB);
 g.fillStyle='rgba(255,210,160,.18)';g.beginPath();g.ellipse(cx+404,1180,16,58,.3,0,7);g.fill();
 // left arm (viewer left) holding the mala
 limbS(cx-318,1130,cx-392,1380,70,60,SKB);limbS(cx-392,1380,cx-250,1300,60,50,SKB);
 // mala hanging from left hand
 g.fillStyle='#6a3a1a';for(let i=0;i<20;i++){const a=i/19;const bx=cx-250+Math.sin(a*3.1)*20-a*16,by=1320+a*210;g.beginPath();g.arc(bx,by,10,0,7);g.fill();g.fillStyle='rgba(255,210,150,.5)';g.beginPath();g.arc(bx-3,by-3,3,0,7);g.fill();g.fillStyle='#6a3a1a'}
 hand(cx-250,1330,-.5,'hold',1.05);
 hand(cx+420,1020,wv,'open',1.28);
 // head
 g.save();g.translate(cx,770);g.rotate(Math.sin(t*1.3)*.015);g.translate(-cx,-770);
 // hair behind the face: side locks, knot, skull
 [-1,1].forEach(s=>{P(()=>{g.beginPath();g.moveTo(cx+s*118,690);g.bezierCurveTo(cx+s*196,800,cx+s*206,960,cx+s*170,1090);g.lineTo(cx+s*110,1030);g.bezierCurveTo(cx+s*140,900,cx+s*130,780,cx+s*104,700);g.closePath()},'#dcd8ce',10)});
 P(()=>{g.beginPath();g.ellipse(cx,500,66,60,0,0,7)},'#e4e0d6',10);
 g.strokeStyle='rgba(130,120,110,.55)';g.lineWidth=3;for(let k=0;k<6;k++){g.beginPath();g.arc(cx,500,12+k*8,k*.9,k*.9+3.2);g.stroke()}
 g.strokeStyle='#b3202a';g.lineWidth=9;g.beginPath();g.arc(cx,538,58,.15,3.0);g.stroke();
 P(()=>{g.beginPath();g.ellipse(cx,630,142,132,0,0,7)},'#e6e2d8',14);
 g.strokeStyle='rgba(130,120,110,.45)';g.lineWidth=3;for(let k=-6;k<=6;k++){g.beginPath();g.moveTo(cx+k*20,560);g.quadraticCurveTo(cx+k*24,600,cx+k*18,670);g.stroke()}
 {
"""+face+r""" // hairline over the forehead
 P(()=>{g.beginPath();g.moveTo(cx-126,704);g.bezierCurveTo(cx-120,610,cx+120,610,cx+126,704);g.bezierCurveTo(cx+90,656,cx-90,656,cx-126,704)},'#e6e2d8',6,false);
 }
 g.restore();g.restore()}
"""
i=t.index("function diya")
t=t[:i]+sage+t[i:]
t=t.replace("man(t,talk);","sage(t,talk);")
# new 3-line timeline
t=t.replace("const T0=2.3,T1=7.5;","const T0=2.7,T1=6.7;")
t=t.replace("const talk=t>.5&&t<7.6;","const talk=t>.4&&t<7.4;")
t=t.replace("if(t>2.0&&t<7.9){const a=Math.min(1,(t-2.0)/.5)*Math.min(1,(7.9-t)/.4)","if(t>2.6&&t<7.2){const a=Math.min(1,(t-2.6)/.4)*Math.min(1,(7.2-t)/.4)")
t=t.replace("if(t>.6&&t<2.4){const a=Math.min(1,(t-.6)/.3)*Math.min(1,(2.4-t)/.2)","if(t>.4&&t<2.6){const a=Math.min(1,(t-.4)/.3)*Math.min(1,(2.6-t)/.2)")
t=t.replace("const u=Math.max(0,Math.min(1,(t-8.0)/1.7));","const u=Math.max(0,Math.min(1,(t-7.6)/1.7));")
# add third line subtitle
t=t.replace(" // text\n"," // text\n")
t=t.replace(" g.textAlign='center';g.lineJoin='round';\n"," g.textAlign='center';g.lineJoin='round';\n if(t>6.3&&t<7.7){g.globalAlpha=Math.min(1,(t-6.3)/.25)*Math.min(1,(7.7-t)/.2);g.font='bold 52px FreeSans, sans-serif';const s3='सुनो… ध्यान से।';g.strokeStyle='#120408';g.lineWidth=12;g.strokeText(s3,540,1790);g.fillStyle='#fff';g.fillText(s3,540,1790);g.globalAlpha=1}\n",1)
open('anim.html','w').write(t)
print('patched')
