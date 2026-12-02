const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const FPS=30,DUR=46.0,out=path.join(__dirname,'frames');fs.mkdirSync(out,{recursive:true});
const only=process.argv[2]?process.argv[2].split(',').map(Number):null;
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:720,height:1280}});
p.on('pageerror',e=>console.log('PAGEERR',e.message));
const http=require('http');const srv=http.createServer((q,r)=>{const f=path.join(__dirname,q.url.split('?')[0]==='/'?'scene.html':q.url.split('?')[0]);try{r.end(fs.readFileSync(f))}catch(e){r.statusCode=404;r.end()}}).listen(0);
await p.goto('http://localhost:'+srv.address().port+'/?outfit='+(process.env.OUTFIT||'default'));await p.waitForFunction('window.READY');
const N=Math.round(DUR*FPS);let n=0;
for(let i=0;i<N;i++){const f=path.join(out,String(i).padStart(5,'0')+'.jpg');if(only&&!only.includes(i))continue;if(fs.existsSync(f))continue;
 await p.evaluate(t=>draw(t),i/FPS);const el=await p.$('#c');await el.screenshot({path:f,type:'jpeg',quality:92});n++;if(n%60==0)console.log('frames',i+1,'/',N)}
console.log('DONE');await b.close();srv.close()})();
