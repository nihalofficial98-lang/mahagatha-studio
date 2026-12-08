const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
// usage: node render.js <html> <data.json> <outdir> [fps]
(async()=>{const [html,dj,out,fpsA]=process.argv.slice(2);const FPS=+(fpsA||24);const D=JSON.parse(fs.readFileSync(dj));
const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file://'+path.resolve(html));await pg.waitForTimeout(600);await pg.evaluate(d=>{BD=d},D);
fs.mkdirSync(out,{recursive:true});const N=Math.round((D.dur+D.tail)*FPS);let done=0;
for(let i=0;i<N;i++){const f=out+'/f_'+String(i).padStart(4,'0')+'.jpg';if(fs.existsSync(f)&&fs.statSync(f).size>5000)continue;
 const d=await pg.evaluate(t=>{frame(t);return document.getElementById('c').toDataURL('image/jpeg',.9)},i/FPS);fs.writeFileSync(f,Buffer.from(d.split(',')[1],'base64'));done++}
console.log('frames',N,'new',done,'errors',errs.slice(0,3));await b.close()})();
