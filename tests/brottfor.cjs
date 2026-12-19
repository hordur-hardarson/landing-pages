// Run with Node 24, playwright-core, axe-core and Chrome. Local server only.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const url = 'http://127.0.0.1:8931/brottfor/';
const homes = {
  husafell: ['hraunbrekkur22', /sánuofn|sauna heater/i, /kald[a-z]* pott|cold plunge/i],
  akureyri: ['hafnarstraeti45', /kalda pott|cold plunge/i, /sán|sauna|aðalrofa/i],
  reykjavik: ['laugavegur170', /ruslarenn|rubbish chute/i, /sán|sauna|heita pott|hot tub|grill/i],
};
const linen = {
  husafell: /stjórnbúnaði heita pottsins|hot tub controls/,
  akureyri: /geymslunni við ruslatunnurnar|storage room near the outdoor bins/,
  reykjavik: /eftir í geymslunni\.|in the storage room\./,
};
const errors = [];
const wide = async page => assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), page.url());
async function audit(page) {
  await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
  const issues = await page.evaluate(async () => (await axe.run(document, {
    runOnly: {type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']},
  })).violations.map(v => [v.id,v.nodes.map(n => n.target)]));
  assert.deepEqual(issues, []);
}
async function test(browser) {
  const page = await browser.newPage({serviceWorkers:'block'});
  page.setDefaultTimeout(4000);
  page.on('pageerror', error => errors.push(String(error)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.route('**/*', route => route.request().url().startsWith(url)
    ? route.continue() : route.abort());
  let runs = 0;
  for (const width of [390,768,1440]) {
    await page.setViewportSize({width,height:844});
    await page.emulateMedia({reducedMotion:width === 768 ? 'reduce' : 'no-preference'});
    await page.goto(url);
    await wide(page);
    assert.match(await page.locator('[name=robots]').getAttribute('content'), /noindex/);
    assert.equal(await page.locator('html').getAttribute('lang'),'is');
    assert.equal(await page.innerText('h1'), 'Gátlisti fyrir brottför eigenda');
    await audit(page);
    await page.click('#install');
    assert.match(await page.innerText('dialog'),/Safari/);
    await page.keyboard.press('Escape');
    await page.click('#pick-mail');
    assert.equal(await page.locator('dialog a[href^="mailto:"]').count(),3);
    await page.keyboard.press('Escape');
    for (const lang of ['is','en']) for (const [id,[email,required,excluded]] of Object.entries(homes)) {
      await page.goto(url + '?eign=' + id + '&lang=' + lang);
      await wide(page);
      if (width === 390 && lang === 'is') await audit(page);
      for (const mode of ['booked','self']) {
        await page.locator('.option[href*="thrif=' + mode + '"]').click();
        await wide(page);
        const list = await page.innerText('.list-body');
        assert.match(list, required);
        assert.doesNotMatch(list, excluded);
        assert.match(list, /sængurver|duvet cover/);
        assert.match(list, /mat sem aðrir geta nýtt|food others can use/);
        assert.match(list, /Síðasta umferðin í uppþvottavélinni|last dishwasher load running/);
        assert.match(list, /Við eigum þetta saman|We share this home/);
        assert.doesNotMatch(await page.textContent('.list-body'), /aðalrofa|main power|nýja poka|fresh liners|mundu eftir|check corners/i);
        const self = mode === 'self';
        assert.equal(await page.locator('.note').count(), Number(!self));
        assert.equal(await page.locator('[value="finish.waste"]').count(), Number(self));
        if (self) {
          assert.match(list, /Brjóttu saman sængurnar|Fold the duvets/);
          assert.match(list, /skúraðu eftir þörfum|mop as needed/);
          assert.match(await page.textContent('#kitchen'), /aðeins að þrífa|Only clean/);
        } else {
          assert.match(list, /vel þegið|appreciate it/);
        }
        assert.equal(await page.locator('html').getAttribute('lang'),lang);
        assert.equal(await page.locator('#bath').count(),Number(mode === 'self'));
        assert.equal(await page.locator('#feedback a').getAttribute('href').then(s=>s.split('?')[0]), 'mailto:' + email + '@heimkoma.app');
        assert.equal(await page.locator('a[href="tel:+3546476000"]').count(),1);
        const boxes = page.locator('.task input');
        const ids = await boxes.evaluateAll(inputs => inputs.map(el => el.value));
        assert.equal(new Set(ids).size,ids.length);
        assert(ids.length <= (self ? 17 : 11));
        const current = page.url();
        const help = page.locator('#beds .guide');
        await help.locator('summary').focus();
        await page.keyboard.press('Enter');
        assert.match(await help.innerText(),linen[id]);
        assert.equal(page.url(),current);
        assert.equal(await page.locator('progress').evaluate(el => el.value),0);
        if (width === 390) {
          await page.locator('.guide:not([open]) summary').evaluateAll(items => items.forEach(el => el.click()));
          await page.locator('.guide img').evaluateAll(imgs => Promise.all(imgs.map(img => {
            img.loading = 'eager';
            return img.decode();
          })));
          await wide(page);
          assert.doesNotMatch(await page.innerText('.list-body'), excluded);
          await audit(page);
        }
        assert.equal(await page.locator('.task input:checked').count(),0);
        await boxes.first().focus();
        await page.keyboard.press('Space');
        await page.reload();
        assert.equal(await boxes.first().isChecked(),true);
        await page.click('[data-lang="' + (lang === 'is' ? 'en' : 'is') + '"]');
        assert.equal(await boxes.first().isChecked(),true);
        await page.click('[data-lang="' + lang + '"]');
        assert.deepEqual(await boxes.evaluateAll(inputs => inputs.map(el=>el.value)), ids);
        await help.locator('summary').click();
        await page.click('[data-lang="' + (lang === 'is' ? 'en' : 'is') + '"]');
        assert.equal(await help.evaluate(el => el.open),true);
        assert.match(await help.innerText(), linen[id]);
        await page.click('[data-lang="' + lang + '"]');
        await page.click('#expand');
        assert.equal(await page.locator('details[open]').count(),0);
        await page.click('#jump');
        assert.equal(await boxes.nth(1).evaluate(e=>document.activeElement===e),true);
        await page.evaluate(() => document.querySelectorAll('.task input:not(:checked)').forEach(e=>e.click()));
        assert.equal(await page.isVisible('#complete'),true);
        assert.equal(await page.locator('progress').evaluate(e=>e.value===e.max),true);
        if (width === 390 && mode === 'self') await audit(page);
        await page.click('#reset');
        await page.click('#cancel');
        assert.equal(await page.isVisible('#complete'),true);
        await page.click('#reset');
        await page.click('#clear');
        assert.equal(await page.isVisible('#complete'),false);
        await page.click('.back');
        ++runs;
      }
    }
  }
  for (const width of [320,360,600,720,1024]) {
    await page.setViewportSize({width,height:740});
    await page.goto(url + '?lang=en&eign=constructor&thrif=bogus');
    await wide(page);
    await page.click('.home:last-child');
    await wide(page);
    await page.click('.option:last-of-type');
    await wide(page);
  }
  await page.evaluate(() => localStorage.setItem('heimkoma.brottfor.1.reykjavik.self', JSON.stringify({until:Date.now()-10,tasks:['kitchen.food']})));
  await page.reload();
  assert.equal(await page.isChecked('.task input:first-child >> nth=0'),false);
  await page.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('denied')}}));
  await page.reload();
  await page.locator('.task input').first().click();
  await page.click('[data-lang=is]');
  assert.equal(await page.locator('.task input').first().isChecked(),true);
  assert.match(await page.innerText('#storage'), /aðeins/);
  assert.deepEqual(errors,[]);
  await page.close();
  const offline = await browser.newPage();
  await offline.goto(url);
  await offline.evaluate(() => navigator.serviceWorker.ready);
  await offline.reload();
  await offline.context().setOffline(true);
  await offline.goto(url+'?eign=akureyri&lang=en&thrif=self');
  await offline.waitForSelector('#equipment');
  await offline.click('[data-lang=is]');
  assert.match(await offline.innerText('#equipment'),/rof[a-z]*/);
  for (const home of ['akureyri','husafell']) {
    await offline.goto(url+'?eign='+home+'&thrif=booked');
    await offline.waitForSelector('#equipment');
    const pictures = offline.locator('#equipment .guide img');
    assert.equal(await pictures.count(), home === 'husafell' ? 3 : 1);
    for (const img of await pictures.all()) {
      await img.locator('xpath=ancestor::details[1]').locator('summary').click();
      await img.evaluate(el => el.decode());
    }
    assert.equal(await offline.locator('progress').evaluate(el => el.value),0);
  }
  console.log(runs, 'checklist combinations passed, plus small screens, invalid URL, storage denial, expiry, keyboard, offline, axe WCAG A/AA and contact links.');
}
(async () => {
  const browser=await chromium.launch({channel:'chrome'});
  try { await test(browser); } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode=1; });
