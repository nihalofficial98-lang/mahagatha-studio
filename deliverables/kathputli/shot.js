const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1920,height:1080}});
for(const [v,n] of [['sheet','Kathputli_Character_Sheet'],['stage','Kathputli_Stage_Mockup']]){await pg.goto('file://'+path.resolve('sheet.html')+'?v='+v);await pg.waitForTimeout(800);await pg.locator('#c').screenshot({path:n+'.png'})}
await b.close()})();
