import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { receive, departureCode } from '../integrations/brottfor.mjs';
import { randomBytes } from 'node:crypto';
import { readFile } from 'node:fs/promises';

// No real credentials. All browser submits and all outbound email are intercepted.
const env = {secret:randomBytes(32).toString('hex'), apiKey:'test', enabled:'true', context:'production'};
const day = '2026-12-18';
const secret = env.secret;
const url = 'http://127.0.0.1:8931/brottfor/';
const api = 'https://departure.invalid/api/brottfor';
const origin = 'https://lp.heimkoma.app';
const sent = [];
const testPhoto = await sharp({create:{width:100,height:80,channels:3,background:'navy'}}).png().withMetadata().toBuffer();
const mock = async (dest, options) => {
  assert.equal(dest,'https://api.resend.com/emails');
  const payload = JSON.parse(options.body);
  assert.equal(payload.to.length,1);
  assert(!payload.cc && !payload.bcc);
  assert.match(payload.text,/Prófun/);
  const jpeg = Buffer.from(payload.attachments[0].content, 'base64');
  const metadata = await sharp(jpeg).metadata();
  assert.equal(metadata.format,'jpeg');
  assert(!metadata.exif);
  assert.match(payload.attachments[0].filename,/^brottfor-1\.jpg$/);
  sent.push({payload, key:options.headers['Idempotency-Key']});
  return Response.json({id:'mock-receipt'});
};
async function probe({headers={},extra={},config={},file=null,send=async()=>Response.json({}),method='POST'}={}) {
  const data = new FormData();
  const fields = {code:departureCode(secret,'husafell',day),home:'husafell',mode:'self',...extra};
  for (const [key,value] of Object.entries(fields)) data.set(key,value);
  if (file) data.append('photos[]',file);
  const req = new Request(api,{method,headers:{origin,...headers},body:method==='POST'?data:undefined});
  req.headers.set('Content-Length',String((await req.clone().arrayBuffer()).byteLength));
  return (await receive(req,{...env,...config},send,new Date(day))).status;
}
assert.equal(await probe({config:{context:'deploy-preview'}}),503);
assert.equal(await probe({method:'GET'}),405);
assert.equal(await probe({headers:{origin:'https://invalid.example'}}),403);
assert.equal(await probe({extra:{home:'akureyri'}}),403);
assert.equal(await probe({extra:{website:'bot'}}),403);
assert.equal(await probe({extra:{mode:'other'}}),403);
assert.equal(await probe({extra:{code:departureCode(secret,'husafell','2026-12-17')}}),403);
assert.equal(await probe({file:new File(['invalid'],'file.jpg',{type:'image/jpeg'})}),422);
assert.equal(await probe({file:new File([new Uint8Array(3700000)],'big.jpg')}),413);
assert.equal(await probe(),502);
assert.equal(await probe({send:async()=>new Response(null,{status:429})}),429);
assert.equal(await probe({send:async()=>new Response(null,{status:409})}),409);
assert.equal(await probe({send:async()=>Response.json({id:'test'})}),200);

const browser = await chromium.launch({channel:'chrome'});
try {
  const page = await browser.newPage({serviceWorkers:'block',viewport:{width:390,height:844}});
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror',error=>errors.push(error.message));
  await page.route('**/*', async route => {
    const req = route.request();
    if (req.url() === url+'confirmation.js') {
      const source = await readFile(new URL('../brottfor/confirmation.js',import.meta.url),'utf8');
      return route.fulfill({body:source.replace('endpoint = null',"endpoint = '"+api+"'"),contentType:'text/javascript'});
    }
    if (req.url().startsWith(url)) return route.continue();
    assert.equal(req.url(),api);
    const body = req.postDataBuffer();
    const request = new Request(api,{method:'POST',body,headers:{origin,
      'Content-Type':req.headers()['content-type'],'Content-Length':String(body.length)}});
    const response = await receive(request, env, mock, new Date(day));
    return route.fulfill({status:response.status,body:await response.text(),
      headers:{'Access-Control-Allow-Origin':new URL(url).origin,'Content-Type':'application/json'}});
  });
  const addresses = {husafell:'hraunbrekkur22',akureyri:'hafnarstraeti45',reykjavik:'laugavegur170'};
  for (const [home,to] of Object.entries(addresses)) for (const mode of ['self','booked']) {
    await page.goto(url+'?eign='+home+'&thrif='+mode+(mode==='self'?'':'&lang=en'));
    await page.evaluate(()=>document.querySelectorAll('.task input').forEach(e=>e.click()));
    await page.click('#confirm');
    assert.equal(await page.evaluate(()=>document.querySelector('dialog').scrollWidth <= document.querySelector('dialog').clientWidth),true);
    await page.fill('textarea','Prófun');
    await page.fill('input[name=code]',departureCode(secret,home,day));
    const input=page.locator('input[type=file]');
    const file={name:'private-name.png',mimeType:'image/png',buffer:testPhoto};
    await input.setInputFiles([file,file,file,file]);
    await page.click('form button');
    assert(await page.innerText('[role=alert]'));
    await input.setInputFiles(file);
    await page.click('form button');
    await page.waitForSelector('dialog [role=status]');
    assert.match(await page.innerText('dialog'),/Staðfesting send|Confirmation sent/);
    assert.equal(sent.at(-1).payload.to[0],to+'@heimkoma.app');
    assert(!JSON.stringify(sent.at(-1)).includes('private-name'));
    assert(!await page.evaluate(()=>JSON.stringify(localStorage).includes('Prófun')));
    await page.keyboard.press('Escape');
  }
  assert.equal(sent.length,6);
  assert.equal(new Set(sent.map(x=>x.key)).size,3);
  assert.deepEqual(errors,[]);
  console.log('13 server assertions and six browser submissions passed with mock mail, processed images and private form fields.');
} finally { await browser.close(); }
