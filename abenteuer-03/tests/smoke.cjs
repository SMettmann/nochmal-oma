// Browser smoke test. Run after starting python -m http.server 8765.
// Requires Node.js, Playwright and its installed Chromium browser.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async()=>{
 const options={headless:true,args:['--no-sandbox']};
 if(process.env.CHROMIUM_PATH) options.executablePath=process.env.CHROMIUM_PATH;
 const browser=await chromium.launch(options);
 const base=process.env.TEST_URL||'http://127.0.0.1:8765/abenteuer-03/';
 const child=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const adult=await browser.newPage({viewport:{width:1024,height:768}});
 const errs=[];
 for(const p of [child,adult]){
   p.on('pageerror',e=>errs.push(e.message));
   p.on('response',r=>{if(r.status()>=400) errs.push(r.status()+': '+r.url());});
 }
 const noOverflow=async p=>{assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'horizontal overflow '+p.url());};
 for(const w of [320,375,390,740,768,1024,1440]){
   await adult.setViewportSize({width:w,height:850});await adult.goto(base);await noOverflow(adult);
   assert.ok(await adult.locator('.home-content h1').evaluate(h=>{const r=document.createRange(),b=h.getBoundingClientRect();r.selectNodeContents(h);return Array.from(r.getClientRects()).every(x=>x.left>=b.left-1&&x.right<=b.right+1);}), 'clipped title at '+w);
 }
 await adult.setViewportSize({width:1024,height:768});await child.goto(base);
 await child.getByRole('link',{name:/Ich bin das Kind/}).click();await adult.getByRole('link',{name:/Ich bin Oma/}).click();
 await child.locator('#begin').click();await adult.locator('#begin').click();
 const ca=[[2],[2],[1],[3,0],[2,0],[2]],aa=[1,0,2,1,0,1];
 for(let i=0;i<6;i++){
   for(const p of [child,adult]){assert.match(p.url(),new RegExp('s='+(i+1)+'$'));assert.equal(await p.locator('#next').count(),0);await noOverflow(p);}
   await child.locator('#heard').click();
   if(i===0){await child.locator('#listen-again').click();assert.ok(await child.locator('#heard').isVisible());await child.locator('#heard').click();}
   if(i===3){await adult.reload();assert.match(adult.url(),/s=4$/);assert.equal(await adult.locator('#next').count(),0);}
   await adult.locator('[data-choice="'+aa[i]+'"]').click();assert.ok(await adult.locator('.private-solution').isVisible());assert.equal(await adult.locator('#next').count(),0);
   const count=await child.locator('[data-choice]').count(),wrong=(ca[i][0]+1)%count;
   assert.ok(await child.locator('.scene-art').isVisible());
   await noOverflow(child);
   assert.equal(await child.locator('.option').count(),count);
   for(let t=0;t<2;t++){await child.locator('[data-choice="'+wrong+'"]').click();await child.waitForFunction(()=>!document.querySelector('.option.wrong'));}
   assert.equal(await child.locator('.option.hint').count(),1);
   for(const index of ca[i]) {await child.locator('[data-choice="'+index+'"]').click();}
   assert.ok(await child.locator('#next').isVisible());assert.equal(await adult.locator('#next').count(),0);
   await adult.locator('#confirm-child').click();await noOverflow(child);await noOverflow(adult);
   await child.locator('#next').click();await adult.locator('#next').click();console.log('Station '+(i+1)+': beide Rollen, falsche Lösung, Hilfestellung, richtige Lösung: OK');
 }
 for(const p of [child,adult]){assert.match(await p.locator('h1').innerText(),/Der Schatz ist gefunden/);assert.ok(await p.locator('.end-greeting').isVisible());}
 await child.locator('#last-chapter').click();assert.match(child.url(),/s=6$/);
 await child.locator('.chapter-recovery summary').click();await child.locator('[data-jump="3"]').click();assert.match(child.url(),/s=3$/);
 await child.locator('#about-button').click();assert.ok(await child.locator('dialog').isVisible());await child.locator('dialog button').click();
 assert.deepEqual(errs,[]);await browser.close();console.log('PASS: title at 7 widths, 6 stations x 2 roles, recovery, reload, help, finale, dialog, no page errors.');
})().catch(e=>{console.error(e);process.exit(1);});
