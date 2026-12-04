const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { join } = require('node:path');
const { pathToFileURL } = require('node:url');
const url = process.env.SITE_URL || pathToFileURL(join(__dirname,'..','index.html')).href;

(async () => {
  const browser = await chromium.launch({executablePath:process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'});
  try {
    const page = await browser.newPage({viewport:{width:1440,height:1000},acceptDownloads:true});
    const errors = [];
    page.on('pageerror',error => errors.push(error.message));
    await page.goto(url);
    const campus = page.locator('.detective-study-card[data-campus=open]');
    await campus.click();
    assert.equal(await page.locator('#app').evaluate(app=>app.inert),true);
    assert.equal(await page.locator('.campus-tile').count(),6);
    await page.locator('[data-id=library]').click();
    await page.waitForFunction(()=>document.querySelector('audio').readyState>=1);
    assert(await page.locator('audio').evaluate(audio=>audio.duration>1));
    await page.locator('audio').evaluate(audio=>audio.play());
    await page.waitForFunction(()=>document.querySelector('audio').currentTime>0.1);
    await page.locator('.campus-transcript summary').click();
    assert.equal(await page.locator('details[open] [lang=en]').textContent(),'This book is for use in the library only.');
    await page.locator('[data-campus=answer][data-choice="0"]').click();
    await page.locator('[data-campus=check]').click();
    await page.getByText('Попробуй ещё раз',{exact:true}).waitFor();
    assert.equal(await page.locator('.campus-transcript').evaluate(details=>details.open),true);
    await page.locator('[data-campus=answer][data-choice="1"]').click();
    await page.locator('[data-campus=check]').click();
    await page.getByText('Подходит',{exact:true}).waitFor();
    await page.keyboard.press('Escape');
    assert(await campus.evaluate(button=>document.activeElement===button));
    await page.reload();
    assert.equal((await campus.textContent()).includes('1/6'),true);
    await page.locator('[data-setting=lang]').click();
    await page.getByRole('heading',{name:'English practice'}).waitFor();
    await page.locator('[data-v2=practice]').click();
    await page.locator('[data-v2=practice-choice]').first().click();
    await page.locator('[data-v2=practice-check]').click();
    await page.keyboard.press('Escape');
    await page.locator('[data-action=start]').click();
    await page.keyboard.press('Escape');
    await page.locator('.objective[data-task=letter]').click();
    await page.locator('.modal').waitFor();
    await page.keyboard.press('Escape');
    assert(await page.locator('.objective[data-task=letter]').evaluate(el=>el===document.activeElement));
    await page.locator('.game-top [data-action=home]').click();
    assert.match(await page.locator('[data-action=start]').textContent(),/Continue the case/);
    await page.locator('[data-action=settings]').click();
    const [download] = await Promise.all([page.waitForEvent('download'),page.locator('[data-v3=export-save]').click()]);
    const savePath = await download.path();
    const offline = await browser.newPage();
    const externalRequests=[];
    await offline.route(/^https?:/,route=>{
      if(process.env.SITE_URL&&new URL(route.request().url()).origin===new URL(url).origin)return route.continue();
      externalRequests.push(route.request().url());
      return route.abort();
    });
    await offline.goto(url);
    await offline.locator('[data-action=settings]').click();
    await offline.locator('#v3-import').setInputFiles(savePath);
    await offline.locator('[data-v3=import-apply]').click();
    assert.match(await offline.locator('.detective-study-card[data-campus=open]').textContent(),/1\/6/);
    await offline.locator('[data-action=settings]').click();
    await offline.locator('[data-v3=demo]').click();
    await offline.locator('[data-v3=demo-scene][data-scene="2"]').click();
    await offline.locator('.game-top [data-action=settings]').click();
    await offline.locator('[data-v3=demo]').click();
    await offline.locator('.modal [data-v3=demo-exit]').click();
    assert.match(await offline.locator('.detective-study-card[data-campus=open]').textContent(),/1\/6/);
    await offline.locator('.detective-study-card[data-campus=open]').click();
    for(const id of ['classroom','library','directions','team','seminar','file']){
      await offline.locator(`[data-campus=exercise][data-id=${id}]`).click();
      await offline.waitForFunction(()=>document.querySelector('audio').readyState>=1);
      await offline.locator('.modal [data-campus=open]').click();
    }
    await page.keyboard.press('Escape');
    for(const width of [320,390,768,1024]){
      await page.setViewportSize({width,height:844});
      await page.reload();
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`home fits ${width}`);
      await page.locator('[data-action=start]').click();
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`game fits ${width}`);
      if(width<961){
        await page.locator('#investigation-tools').click();
        await page.locator('.v3-tools [data-action=notebook]').click();
        await page.keyboard.press('Escape');
        assert.equal(await page.locator('.v3-tools').evaluate(details=>details.open),true);
        assert(await page.locator('.v3-tools [data-action=notebook]').evaluate(el=>el===document.activeElement));
      }
      await page.locator('.game-top [data-action=home]').click();
    }
    assert.deepEqual(externalRequests,[]);
    assert.deepEqual(errors,[]);
    console.log('Campus practice, bundled audio, save round-trip, navigation and four responsive widths passed.');
  }finally{ await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
