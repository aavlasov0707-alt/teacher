// Run from the game directory. Browser-test dependencies are optional.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('assert/strict');
const root=path.resolve(__dirname,'..'),url=process.env.SITE_URL||require('node:url').pathToFileURL(path.resolve(__dirname,'../index.html')).href;
fs.mkdirSync('work',{recursive:true});let b,p;const results=[],errors=[];
async function c(s){const modal=p.locator('.modal'),target=await modal.locator(s).count()?modal.locator(s):p.locator(s);for(let i=0;i<await target.count();i++)if(await target.nth(i).isVisible()){await target.nth(i).click();return;}await p.locator('.v3-tools summary').click();await target.first().click();}
async function close(){if(await p.locator('.modal-close').count())await c('.modal-close');}
function pass(test){results.push({test,status:'PASS'});console.log('PASS '+test);}
(async()=>{b=await chromium.launch({executablePath:process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});try{
 p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errors.push(e.message));await p.goto(url);await c('[data-v3=mode][data-mode=challenge]');await c('[data-action=start]');await close();
 await c('[data-task=letter]');await c('[data-select="1"]');await c('[data-action=check]');assert.equal(await p.evaluate(()=>isDueV3(state.cards.letter)),false);await c('[data-select="0"]');await c('[data-action=check]');await close();assert.equal(await p.evaluate(()=>isDueV3(state.cards.letter)),false);
 await c('[data-task=board]');await c('[data-select="0"]');await c('[data-action=check]');await close();assert.equal(await p.evaluate(()=>isDueV3(state.cards.letter)),true);pass('error card waits for two later answers before returning');
 await c('[data-v3=cards]');await c('[data-v3=card-reveal]');await c('[data-v3=card-grade][data-good=yes]');assert.equal(await p.evaluate(()=>state.cards.letter.dueTick-state.tick),2);
 for(let i=0;i<2;i++){await p.evaluate(()=>{state.cards.letter.due=Date.now()-1;render();});await c('[data-v3=card-reveal]');await c('[data-v3=card-grade][data-good=yes]');}
 assert(await p.evaluate(()=>state.achievements.includes('reviewer')));assert.equal(await p.evaluate(()=>state.cards.letter.dueTick-state.tick),8);await close();pass('calendar due condition, expanding intervals, and three-review achievement');
 // Fixture unlocks locations for layout measurements only.
 await p.evaluate(()=>{state.unlocked=3;render();});for(let ch=0;ch<4;ch++){
  await p.evaluate(ch=>{state.scene=ch;view.modal=null;render();},ch);await p.mouse.move(0,0);await p.waitForTimeout(250);
  const targets=await p.locator('.scene button').evaluateAll(els=>els.map(el=>{const r=el.getBoundingClientRect();return {id:el.dataset.task||el.dataset.prop||'sources',x:r.x,y:r.y,w:r.width,h:r.height};}));
  for(const t of targets){assert(t.w>=43.9&&t.h>=43.9,JSON.stringify(t));}
  for(let i=0;i<targets.length;i++)for(let j=i+1;j<targets.length;j++){const a=targets[i],c=targets[j],dx=Math.min(a.x+a.w,c.x+c.w)-Math.max(a.x,c.x),dy=Math.min(a.y+a.h,c.y+c.h)-Math.max(a.y,c.y);assert(dx<=0||dy<=0,'overlap '+ch+' '+a.id+' '+c.id);}
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }pass('all four mobile locations: 44px scene targets, no target overlap, no page overflow');
 await p.evaluate(()=>{state.scene=0;view.modal=null;render();});await p.waitForTimeout(250);await p.screenshot({path:'work/preview-mobile.png',fullPage:true});await c('.v3-tools summary');await c('[data-action=teacher]');await p.waitForTimeout(250);await p.screenshot({path:'work/mobile-report.png',fullPage:true});await close();
 await p.setViewportSize({width:1440,height:1000});assert(await p.locator('.v3-tools').getAttribute('open')!==null);await p.waitForTimeout(250);await p.screenshot({path:'work/preview-desktop.png',fullPage:true});pass('responsive tools reopen after resize; desktop and mobile screenshots captured after transitions');
 // Fixtures isolate wrong deductions and save/reload behaviour after a complete case.
 const imported=JSON.parse(fs.readFileSync('work/roundtrip-save.json','utf8')).save;
 await p.evaluate(s=>{state=validateSaveV3(s);initV3();state.scene=3;state.boardLinks=state.boardLinks.filter(id=>id!=='lab');state.finalProof=[];state.finished=false;view.modal=null;render();},imported);
 await c('[data-v2=board]');await c('[data-v2=evidence][data-evidence=terminal]');await c('[data-v2=evidence][data-evidence=report]');await c('[data-v2=board-choice][data-i="1"]');await c('[data-v2=board-check]');const boardErr=await p.evaluate(()=>state.boardErrors);await p.reload();assert.equal(await p.evaluate(()=>state.boardErrors),boardErr);await c('[data-v2=board]');await c('[data-v2=evidence][data-evidence=terminal]');await c('[data-v2=evidence][data-evidence=report]');await c('[data-v2=board-choice][data-i="0"]');await c('[data-v2=board-check]');await close();await c('[data-action=next]');await c('[data-v2=final-choice][data-i="1"]');await c('[data-v2=final-check]');assert.equal(await p.evaluate(()=>state.finalProof.length),0);await c('[data-v2=final-choice][data-i="0"]');await c('[data-v2=final-check]');assert.equal(await p.evaluate(()=>state.finalProof.length),1);await close();pass('wrong board deduction persists after reload; board and final reasoning allow retry');
 // TTS fallback and assisted listening observations use the text alternative.
 await p.evaluate(()=>{state.scene=2;state.done=state.done.filter(id=>id!=='voice');delete state.hints.voice;state.mode='challenge';view.modal=null;render();});await c('[data-task=voice]');await c('[data-action=transcript]');assert(await p.locator('.audio-transcript').count());await c('[data-select="0"]');await c('[data-action=check]');assert(await p.evaluate(()=>state.events.filter(e=>e.id==='voice').at(-1).transcript));await close();pass('listening transcript allows completion and is recorded as assistance');
 assert.equal(errors.length,0,errors.join('\n'));
 }catch(e){results.push({test:'final suite',status:'FAIL',error:e.stack});console.error(e);if(p&&!p.isClosed())await p.screenshot({path:'work/final-failure.png',fullPage:true});process.exitCode=1;}finally{fs.writeFileSync('work/final-results.json',JSON.stringify({results,errors},null,2));console.log(JSON.stringify({results,errors},null,2));await b.close();}})();
