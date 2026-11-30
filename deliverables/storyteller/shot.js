const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});
for(const [v,n] of [['a','Storyteller_Opening_Frame'],['b','Storyteller_Transition_Frame'],['c','Storyteller_Title_Cutaway_Frame']]){await pg.goto('file://'+path.resolve('open.html')+'?v='+v);await pg.waitForTimeout(700);await pg.locator('#c').screenshot({path:n+'.png'})}
await b.close()})();
