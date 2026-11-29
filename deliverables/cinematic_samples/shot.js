const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1920,height:1080}});
const names={'1':'Style1_Temple_Mural','2':'Style4_Cosmic_Epic','3':'Style5_Silhouette_Epic'};
for(const s of Object.keys(names)){await pg.goto('file://'+path.resolve('frames.html')+'?s='+s);await pg.waitForTimeout(1200);
await pg.locator('#c').screenshot({path:'EP03_Sample_'+names[s]+'.png'})}
await b.close()})();
