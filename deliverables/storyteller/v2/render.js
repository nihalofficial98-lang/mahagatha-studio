const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});
await pg.goto('file://'+path.resolve('anim.html'));await pg.waitForTimeout(800);
fs.mkdirSync('frames',{recursive:true});const FPS=24,DUR=9.5;
for(let i=0;i<Math.round(FPS*DUR);i++){const d=await pg.evaluate(t=>{frame(t);return document.getElementById('c').toDataURL('image/jpeg',.92)},i/FPS);fs.writeFileSync('frames/f_'+String(i).padStart(4,'0')+'.jpg',Buffer.from(d.split(',')[1],'base64'))}
await b.close();console.log('done')})();
