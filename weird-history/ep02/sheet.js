const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),http=require('http');
(async()=>{const b=await chromium.launch();const srv=http.createServer((q,r)=>{const f=path.join(__dirname,q.url.split('?')[0]==='/'?'scene.html':q.url.split('?')[0]);try{r.end(fs.readFileSync(f))}catch(e){r.statusCode=404;r.end()}}).listen(0);
const p=await b.newPage({viewport:{width:720,height:1280}});p.on('pageerror',e=>console.log('PAGEERR',e.message));
await p.goto('http://localhost:'+srv.address().port+'/');await p.waitForFunction('window.READY');
await p.evaluate(()=>outfitSheet());await (await p.$('#c')).screenshot({path:'outfits_sheet.jpg',type:'jpeg',quality:92});
// large single: italian + mexican
for(const n of ['italian','papal']){await p.evaluate(n=>{const g=document.getElementById('c').getContext('2d');g.setTransform(1,0,0,1,0,0);g.fillStyle='#4a1a5a';g.fillRect(0,0,720,1280);anchor(360,1180,2.2,{outfit:n,t:1})},n);await (await p.$('#c')).screenshot({path:'outfit_'+n+'.jpg',type:'jpeg',quality:92})}
await b.close();srv.close();console.log('DONE')})();
