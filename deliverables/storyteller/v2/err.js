const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();pg.on('pageerror',e=>console.log('ERR',e.message));await pg.goto('file://'+path.resolve('anim.html'));await pg.waitForTimeout(500);await b.close()})();
