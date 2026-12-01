const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),http=require('http');
(async()=>{const b=await chromium.launch();const out=path.join(__dirname,'intro_options');fs.mkdirSync(out,{recursive:true});
const srv=http.createServer((q,r)=>{const f=path.join(__dirname,q.url.split('?')[0]==='/'?'scene.html':q.url.split('?')[0]);try{r.end(fs.readFileSync(f))}catch(e){r.statusCode=404;r.end()}}).listen(0);
const times=[0.05,0.15,0.3,0.6,1.0,1.8,2.6,3.6];
for(const st of ['A','B','C']){const p=await b.newPage({viewport:{width:720,height:1280}});p.on('pageerror',e=>console.log('PAGEERR',e.message));
 await p.goto('http://localhost:'+srv.address().port+'/?style='+st);await p.waitForFunction('window.READY');
 for(let i=0;i<times.length;i++){await p.evaluate(t=>draw(t),times[i]);await (await p.$('#c')).screenshot({path:`${out}/${st}_${i}.jpg`,type:'jpeg',quality:90})}await p.close()}
await b.close();srv.close();console.log('DONE')})();
