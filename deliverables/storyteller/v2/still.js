const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});
await pg.goto('file://'+path.resolve('anim.html'));await pg.waitForTimeout(800);
const e=await pg.evaluate(()=>{try{frame(1.2);return 'ok'}catch(x){return String(x)}});console.log(e);
await pg.locator('#c').screenshot({path:'Dada_Still_v3.png'});await b.close()})();
