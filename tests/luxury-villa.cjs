// Run with Node, playwright-core, axe-core and Chrome against the local static server.
// All non-local traffic is intercepted. No enquiries or contacts are created.
const assert = require('node:assert/strict');
const {chromium} = require('playwright-core');
const origin = 'http://127.0.0.1:8931';
const address = origin + '/luxury-villa/?private=omit';
const endpoint = 'https://api.hsforms.com/submissions/v3/integration/submit/146306237/84f8d05b-7b86-46e2-8687-6a161b328583';

async function test(browser, width, height, reducedMotion) {
  const p = await browser.newPage({viewport:{width,height}, reducedMotion});
  const errors = [], sends = [];
  p.on('pageerror', e => errors.push(e.message));
  p.on('response', res => {
    if (res.url().startsWith(origin) && res.status() >= 400) errors.push(res.url());
  });
  await p.route('**/*', route => {
    const request = route.request();
    if (request.method() === 'GET' && new URL(request.url()).origin === origin) return route.continue();
    if (request.url() !== endpoint || request.method() !== 'POST') {
      errors.push('Unexpected traffic ' + request.url());
      return route.abort();
    }
    sends.push(request.postDataJSON());
    if (sends.length === 1) return route.abort();
    if (sends.length === 2) return route.fulfill({status:400,json:{errors:['invalid']}});
    if (sends.length === 3) return route.fulfill({status:200,body:'<html>Error</html>'});
    return route.fulfill({status:200,json:{inlineMessage:'Thanks'}});
  });
  await p.goto(address);
  await p.evaluate(() => document.fonts.ready);
  const fits = async () => assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await fits();
  await p.keyboard.press('Tab');
  assert.equal(await p.evaluate(() => document.activeElement.hash), '#main');
  const intro = await p.innerText('.headline');
  assert.match(intro, /one, two or three homes/);
  assert.match(intro, /We take care of everything/);
  assert.doesNotMatch(intro, /\d+%/);
  assert.doesNotMatch(await p.innerText('main'), /in development|we.re developing|planned flexible model|proposed options/i);
  const contact = p.locator('.actions a[href="#cta"]');
  const bounds = await contact.boundingBox();
  assert(bounds.y + bounds.height <= height, 'Primary contact action is above the fold');
  await contact.click();
  assert.equal(new URL(p.url()).hash, '#cta');
  await p.locator('.actions a[href="#locations"]').click();
  assert.equal(new URL(p.url()).hash, '#locations');
  for (const place of ['Húsafell','Akureyri','Reykjavík']) {
    await p.getByRole('button',{name:'Next view'}).click();
    assert.equal(await p.textContent('#place'), place);
    await p.locator('.scenes img:not([hidden])').evaluate(img => img.decode());
  }
  for (const [i, count] of [3,3,4].entries()) {
    const button = p.locator('.photos').nth(i);
    await button.click();
    for (let j = 0; j < count; j++) {
      assert.match(await p.textContent('#photo-label'), new RegExp((j+1)+' / '+count));
      await p.locator('#photo').evaluate(img => img.decode());
      await fits();
      await p.keyboard.press('ArrowRight');
    }
    await p.keyboard.press('Escape');
    assert(await button.evaluate(b => document.activeElement === b));
  }
  for (const [i, days] of [[1,[42,28]],[2,[42,28,42]],[0,[42]]]) {
    await p.locator('.choices button').nth(i).click();
    assert.deepEqual(await p.locator('#breakdown div span:last-child').allTextContents(), days.map(d => d + ' days'));
    assert.equal(await p.textContent('#total'), days.reduce((a,b)=>a+b)/7 + ' weeks a year');
    await fits();
  }
  const service = p.locator('#buying-from-abroad');
  await p.locator('.lead a[href="#buying-from-abroad"]').click();
  assert.equal(new URL(p.url()).hash, '#buying-from-abroad');
  assert.equal(await service.locator('ol li').count(), 4);
  const regions = service.locator('summary');
  assert.deepEqual(await regions.allTextContents(), ['United States','United Kingdom','European Union']);
  for (const region of await regions.all()) {
    await region.focus();
    await p.keyboard.press('Enter');
    const answer = region.locator('~ p');
    assert(await answer.isVisible());
    await fits();
    await region.click();
    assert(await answer.isHidden());
  }
  await service.locator('a[href="#cta"]').click();
  assert.equal(new URL(p.url()).hash, '#cta');
  for (const s of await p.locator('#questions summary').all()) await s.click();
  await fits();
  await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
  const issues = await p.evaluate(async () => (await axe.run({runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa']})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)]));
  assert.deepEqual(issues, []);
  const send = p.locator('button[type=submit]');
  await send.click();
  assert.equal(sends.length,0);
  await p.fill('[name=email]','test@example.invalid');
  for(let i = 1; i <= 3; i++) {
    await send.click();
    await p.locator('#receipt a').waitFor();
    assert.equal(sends.length,i);
    assert.equal(await p.inputValue('[name=email]'),'test@example.invalid');
    assert.equal(await send.isEnabled(),true);
    await fits();
  }
  await send.click();
  await p.getByText('Enquiry sent',{exact:true}).waitFor();
  assert.equal(sends.length,4);
  assert(await send.isDisabled());
  assert(sends.every(v => v.context.pageUri === 'https://lp.heimkoma.app/luxury-villa/' && !v.context.hutk));
  assert.deepEqual(errors, []);
  await p.close();
  console.log('Passed', width, reducedMotion);
}
(async () => {
  const browser = await chromium.launch({channel:'chrome'});
  try {
    for(const size of [[390,844,'reduce'],[768,1024,'reduce'],[1440,900,'no-preference'],[320,640,'reduce']])
      await test(browser,...size);
    const page = await browser.newPage({javaScriptEnabled:false});
    await page.goto(address);
    await page.locator('nav a[href="#buying-from-abroad"]').click();
    await page.locator('.countries summary').first().click();
    assert(await page.locator('.countries details[open] p').isVisible());
    assert.equal(await page.locator('form').isVisible(),false);
    assert(await page.locator('a[href^="mailto:"]').isVisible());
    assert(await page.locator('a[href^="tel:"]').isVisible());
  } finally { await browser.close(); }
})().catch(e => {console.error(e);process.exitCode=1});
