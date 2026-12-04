// Run from the game directory. Browser-test dependencies are optional.
const {chromium}=require('playwright');
const path=require('path');const fs=require('fs');const assert=require('assert/strict');
const url=process.env.SITE_URL||require('node:url').pathToFileURL(path.resolve(__dirname,'../index.html')).href;
fs.mkdirSync('work',{recursive:true});
const results=[];let page,browser,context;const errors=[];const requests=[];
async function click(s){const modal=page.locator('.modal');const target=await modal.locator(s).count()?modal.locator(s):page.locator(s);for(let i=0;i<await target.count();i++)if(await target.nth(i).isVisible()){await target.nth(i).click({timeout:8000});return;}if(await page.locator('.v3-tools:not([open]) summary').count())await page.locator('.v3-tools summary').click();await target.first().click({timeout:8000});}
async function state(){return page.evaluate(()=>JSON.parse(JSON.stringify(state)));}
async function close(){if(await page.locator('.modal-close').count())await click('.modal-close');}
async function openAction(a){await close();await click(`[data-action="${a}"]`);}
async function openV3(a){await close();await click(`[data-v3="${a}"]`);}
async function newPage(viewport={width:1440,height:1000}){
 context=await browser.newContext({viewport,acceptDownloads:true});page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(/^https?:/.test(r.url())&&(!process.env.SITE_URL||new URL(r.url()).origin!==new URL(url).origin))requests.push(r.url());});await page.goto(url);await page.waitForSelector('[data-action=start]');
}
async function start(mode='challenge'){await click(`[data-v3=mode][data-mode=${mode}]`);await click('[data-action=start]');await close();}
async function solveTask(id,dialogueChoice=0){
 await close();await click(`[data-task="${id}"]`);const t=await page.evaluate(id=>JSON.parse(JSON.stringify(TASKS[id])),id);
 if(t.options)await click(`[data-select="${t.type==='dialogue'?dialogueChoice:t.answers[0]}"]`);
 if(t.type==='input')await page.fill('#answer-input',t.answersText[0]);
 if(t.type==='order'){
  const order=await page.evaluate(id=>{const t=TASKS[id],used=[];return t.answer.split(' ').map(w=>{const i=t.words.findIndex((v,i)=>v===w&&!used.includes(i));used.push(i);return i;});},id);
  for(const i of order)await click(`[data-order-add="${i}"]`);
 }
 if(t.type==='match')for(let i=0;i<t.pairs.length;i++){await click(`[data-match-left="${i}"]`);await click(`[data-match-right="${i}"]`);}
 if(t.type==='timeline'){
  for(let dest=0;dest<t.order.length;dest++){
   let idx=await page.evaluate(id=>view.timeline.indexOf(id),t.order[dest]);
   while(idx>dest){await click(`[data-move="${idx}:up"]`);idx--;}
  }
 }
 await click('[data-action=check]');assert((await state()).done.includes(id),id+' solved');await close();
}
async function checkQuestion(id,answer=0){await click(`[data-v3=choice][data-choice="${answer}"]`);await click(`[data-v3=q-check][data-id="${id}"]`);}
async function solveRoute(ch,choice=0){
 await openV3('case');await click(`[data-v3=route][data-choice="${choice}"]`);await checkQuestion(`route-${ch}-${choice}`);await checkQuestion(`deduction-${ch}`);assert((await state()).caseSolved.includes(ch));await close();
}
async function solveSide(ch){await openV3('side');await checkQuestion(`side-${ch}-0`);await checkQuestion(`side-${ch}-1`);assert((await state()).sideDone.includes(ch));await close();}
async function solveBoard(ch){
 await close();await click('[data-v2=board]');const l=await page.evaluate(ch=>CASE_LINKS[ch],ch);
 for(const id of l.items)await click(`[data-v2=evidence][data-evidence="${id}"]`);
 await click(`[data-v2=board-choice][data-i="${l.answer}"]`);await click('[data-v2=board-check]');assert((await state()).boardLinks.includes(l.id));await close();
}
async function assessment(phase){
 await close();if(phase==='pre')await click('[data-v2=assessment-pre]');else{await openAction('report');await click('[data-v2=assessment-post]');}
 for(let i=0;i<14;i++){await click('[data-v2=assessment-choice][data-i="0"]');await click('[data-v3=assessment-next]');}
 assert.equal((await state()).assess[phase].score,14);assert.equal(await page.locator('.v3-result').count(),14);await close();
}
async function fullRun(kind){
 await newPage();if(kind==='secret')await assessment('pre');await start();
 for(let ch=0;ch<4;ch++){
  const tasks=await page.evaluate(ch=>CHAPTERS[ch].required,ch);for(const id of tasks)await solveTask(id,kind==='standard'?1:0);
  if(kind==='secret'){
   await solveTask(await page.evaluate(ch=>CHAPTERS[ch].bonus,ch));await solveSide(ch);
  }
  // First prove the new deduction gate works.
  await click('[data-action=next]');assert.equal(await page.evaluate(()=>view.modal),'case');await close();
  await solveRoute(ch,kind==='good'?1:0);
  await click('[data-action=next]');assert.equal(await page.evaluate(()=>view.modal),'board');await close();
  await solveBoard(ch);
  if(kind==='secret'){
   if(ch===0){await openV3('case');await close();await click('[data-v2=inventory]');await close();}
   await click(`[data-v2=prop][data-prop="${['cabinet','drawer','lamp','archive'][ch]}"]`);
   const needed=await page.evaluate(ch=>INSPECTION_PROPS[ch].needed,ch);await click(`[data-v2=use-item][data-item="${needed}"]`);await close();
  }
  await click('[data-action=next]');if(ch<3)await close();
 }
 for(let i=0;i<3;i++){await click('[data-v2=final-choice][data-i="0"]');await click('[data-v2=final-check]');}
 assert((await state()).finished);const ending=await page.locator('.modal').innerText();assert(ending.includes(kind==='secret'?'The Hidden Author':kind==='good'?'Truth and Trust':'Case Closed'));
 results.push({test:`full UI run: ${kind} ending, four chapters, four links, three final reasons`,status:'PASS'});
 if(kind==='secret'){
  await assessment('post');await page.reload();assert((await state()).finished);assert.equal((await state()).assess.post.total,14);
  await openAction('teacher');for(const format of ['json','csv']){const down=page.waitForEvent('download');await click(`[data-action=export-${format}]`);const download=await down;await download.saveAs('work/report-test.'+format);const content=fs.readFileSync('work/report-test.'+format,'utf8');assert(content.includes(format==='json'?'3.0.0':'observedCorrect'));}
  results.push({test:'14-item entry and exit checks, answer review, reload, CSV/JSON downloads',status:'PASS'});
  await close();await openAction('settings');const downloadPromise=page.waitForEvent('download');await click('[data-v3=export-save]');const download=await downloadPromise;await download.saveAs('work/roundtrip-save.json');
  await page.setInputFiles('#v3-import','work/roundtrip-save.json');await page.waitForSelector('[data-v3=import-apply]');await click('[data-v3=import-apply]');assert((await state()).finished);
  await openAction('settings');await click('[data-v3=demo]');await click('[data-v3=demo-scene][data-scene="2"]');assert((await state()).demo);await click('[data-v3=demo-exit]');assert((await state()).finished);assert(!(await state()).demo);
  results.push({test:'save export/import roundtrip and isolated demonstration',status:'PASS'});
 }
 await context.close();
}
(async()=>{
 browser=await chromium.launch({executablePath:process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 try{
 await fullRun('secret');await fullRun('good');await fullRun('standard');
 await newPage();await start('story');await click('[data-task=letter]');assert.equal((await state()).hints.letter,1);
 for(let i=0;i<3;i++){await click('[data-select="1"]');await click('[data-action=check]');}
 assert.equal((await state()).mistakes.Changes,3);assert((await state()).cards.letter);assert(await page.locator('.v2-training').count());
 for(let i=0;i<3;i++){await click('[data-drill-answer="0"]');}assert((await state()).drills.Changes);
 await click('[data-select="0"]');await click('[data-action=check]');await close();
 await openAction('dictionary');await page.fill('[name=word]','evidence');await page.fill('[name=translation]','доказательство');await click('#v3-word-form [type=submit]');assert(Object.values((await state()).cards).some(c=>c.word==='evidence'));
 await click('[data-v3=cards]');await click('[data-v3=card-reveal]');await click('[data-v3=card-grade][data-good=yes]');assert(Object.values((await state()).cards).some(c=>c.seen===1));
 await close();await openV3('case');await click('[data-v3=route][data-choice="0"]');await checkQuestion('route-0-0',1);assert.equal((await state()).routes[0].solved,false);await click('[data-v3=q-hint]');await checkQuestion('route-0-0');await checkQuestion('deduction-0');
 results.push({test:'Story initial hint, three wrong answers, mini-lesson, custom card, recall, wrong route answer and retry',status:'PASS'});
 // Reset should initialise both extension schemas immediately.
 await close();await openAction('settings');await click('[data-action=reset-confirm]');await click('[data-action=reset]');assert.equal((await state()).done.length,0);assert.equal((await state()).schemaVersion,3);await page.reload();assert.equal((await state()).done.length,0);
 results.push({test:'reset and reload with v2/v3 state fields',status:'PASS'});
 await context.close();
 for(const width of [360,390,768,1440]){
  await newPage({width,height:900});await start();assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'No page horizontal overflow '+width);
  await page.screenshot({path:`work/viewport-${width}.png`,fullPage:true});await openV3('case');await click('[data-v3=route][data-choice="0"]');assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  const dialog=page.locator('.modal');await dialog.focus();await page.keyboard.press('Tab');assert(await page.evaluate(()=>!!document.activeElement.closest('.modal')));await page.keyboard.press('Shift+Tab');assert(await page.evaluate(()=>!!document.activeElement.closest('.modal')));
  results.push({test:`viewport ${width}px, page overflow, modal focus navigation`,status:'PASS'});await context.close();
 }
 assert.equal(errors.length,0,errors.join('\n'));assert.equal(requests.length,0,'No external network requests');
 results.push({test:'no uncaught JavaScript exceptions and no external HTTP requests during the tested scenarios',status:'PASS'});
 }catch(e){results.push({test:'suite',status:'FAIL',error:e.stack});console.error(e);if(page&&!page.isClosed())await page.screenshot({path:'work/test-failure.png',fullPage:true});process.exitCode=1;}
 finally{fs.writeFileSync('work/test-results.json',JSON.stringify({results,errors,requests},null,2));console.log(JSON.stringify({results,errors,requests},null,2));await browser.close();}
})();
