const {chromium}=require('playwright-core');
const path=require('node:path'), assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome'});
 try{
 for(const [width,height,style] of [[1440,1000,'arena'],[1440,1000,'cronica'],[390,844,'arena'],[390,844,'cronica']]){
 const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'});
 p.on('pageerror',err=>console.error(err));p.setDefaultTimeout(4000);
 await p.goto(require('url').pathToFileURL(path.resolve('index.html')).href+'?estilo='+style,{waitUntil:'domcontentloaded'});
 await p.evaluate(()=>document.fonts.ready);
 console.log(style,width,await p.locator('#stats').innerText(),await p.evaluate(()=>document.body.scrollWidth));
 await p.screenshot({path:'capturas/'+style+width+'.png'});
 assert.equal(await p.evaluate(()=>document.body.scrollWidth),width);
 await p.click('#verLigas');
 assert.equal(await p.locator('.insignias img').count(),22);
 await p.locator('.insignias img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
 assert.equal(await p.locator('.insignias .actual').count(),1);
 await p.keyboard.press('Escape');
 await p.click('#verNiveles');
 assert.equal(await p.locator('.niveles img').count(),8);
 await p.locator('.niveles img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
 await p.keyboard.press('Escape');
 await p.click('nav a[href="#galeria"]');
 assert.equal(await p.locator('.social').count(),2);
 await p.locator('#redes').scrollIntoViewIfNeeded();
 await p.screenshot({path:'capturas/redes-'+style+width+'.png'});
 await p.evaluate(()=>iniciarGaleria([{archivo:'ligas/gold_league_1.png',texto:'A'},{archivo:'ligas/crystal_league_3.png',texto:'B'}]));
 await p.locator('#fotos button').first().click();
 await p.keyboard.press('ArrowLeft');
 assert.equal(await p.locator('#leyenda').innerText(),'B · 2 / 2');
 await p.click('#siguiente');
 assert.equal(await p.locator('#leyenda').innerText(),'A · 1 / 2');
 await p.keyboard.press('Escape');
 await p.click('#lineup');assert.ok(await p.locator('.fighter').count()>0);
 await p.click('[data-back]');assert.ok(await p.locator('[data-match]').count()>1);
 await p.click('[data-match="1"]');assert.ok(await p.locator('.fighter').count()>0);
 await p.keyboard.press('Escape');
 await p.click('#allSeasons');assert.ok(await p.locator('article').count()>0);await p.click('#close');
 const members=await p.evaluate(()=>window.TITAROSCA.profile.data.members);
 if(members.length>8)await p.click('#expand');
 assert.equal(await p.locator('#players a').count(),members.length);
 await p.selectOption('#role','Líder');
 const leader=members.find(m=>m.role==='Líder');
 if(leader){await p.fill('#find',leader.tag);assert.equal(await p.locator('#players a').count(),1)}
 await p.click('[data-mode][aria-pressed=false]');assert.notEqual(await p.getAttribute('html','data-estilo'),style);
 await p.close();
 }
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
