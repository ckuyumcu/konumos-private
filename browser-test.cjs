const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');

(async()=>{
  const browser = await chromium.launch({headless:true, executablePath:process.env.KONUMOS_BROWSER || undefined});
  try {
    const page = await browser.newPage();
    const outbound=[];
    page.on('request',r=>{if (/^https?:/.test(r.url())) outbound.push(r.url());});
    await page.goto(pathToFileURL(path.join(__dirname,'index.html')).href);
    await page.locator('#question').fill('SENTETIK SORU 2030');
    await page.locator('#save').click();
    assert.match(await page.locator('#status').innerText(),/oturum türünü/);
    for (const name of ['Codex','Kimi','Gemini','Grok','Claude','ChatGPT','Perplexity']) {
      await page.getByRole('button',{name,exact:true}).click();
      assert.equal(await page.locator('#confirm').isChecked(), false);
      await page.locator('#confirm').check();
      await page.locator('#answer').fill(name+' <example> yanıtı');
      await page.locator('#save').click();
    }
    assert.equal(await page.locator('#results article').count(),7);
    assert.equal(await page.locator('#question').getAttribute('readonly'),'');
    assert.equal(await page.locator('#results example').count(),0);
    await page.setViewportSize({width:390,height:750});
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    page.once('dialog',d=>d.accept());
    await page.locator('#reset').click();
    assert.equal(await page.locator('#results article').count(),0);
    assert.equal(await page.locator('#question').inputValue(),'');
    await page.locator('#question').fill('YENILEME ISARETI');
    await page.reload();
    assert.equal(await page.locator('#question').inputValue(),'');
    assert.deepEqual(outbound,[]);
    console.log('PASS: seven provider selections; consent; round lock; plain text; session reset; reload; 390px layout; zero web requests.');
  } finally { await browser.close(); }
})().catch(e=>{console.error(e.message);process.exitCode=1;});
