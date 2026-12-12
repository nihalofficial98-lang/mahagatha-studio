const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),http=require('http');
const DIR=process.argv[2];const meta=JSON.parse(fs.readFileSync(path.join(DIR,'meta.json')));
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:720,height:1280}});p.on('pageerror',e=>console.log('PAGEERR',e.message));
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=path.join(DIR,u==='/'?'scene.html':u);try{r.end(fs.readFileSync(f))}catch(e){r.statusCode=404;r.end()}}).listen(0);
await p.goto('http://localhost:'+srv.address().port+'/');await p.waitForFunction('window.READY');
const bad=await p.evaluate((D)=>{const g=document.getElementById('c').getContext('2d');const rec=[];let T=0;
 for(const fn of ['fillText','strokeText']){const o=g[fn].bind(g);g[fn]=(s,x,y)=>{const m=g.measureText(s).width,tr=g.getTransform(),al=g.textAlign;const x0=al=='center'?x-m/2:x,x1=x0+m;const a=tr.a*x0+tr.e,bb=tr.a*x1+tr.e;rec.push([T,s,Math.min(a,bb),Math.max(a,bb)]);return o(s,x,y)}}
 const out=[];for(let i=0;i<D*30;i+=2){T=i/30;rec.length=0;window.draw(T);for(const r of rec)if(r[2]<14||r[3]>706)out.push([+r[0].toFixed(2),r[1],Math.round(r[2]),Math.round(r[3])])}return out},meta.DUR);
console.log('overflow',bad.length);const seen=new Set();for(const r of bad){if(!seen.has(r[1])){seen.add(r[1]);console.log(r.join(' | '))}}
await b.close();srv.close()})();
