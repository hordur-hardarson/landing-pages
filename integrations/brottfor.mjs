// Candidate for the internal site's Netlify functions directory. Never served under /lp/.
// Requires Node 24 and sharp (external native module). No network traffic in review builds.
import { createHmac, timingSafeEqual } from 'node:crypto';
import sharp from 'sharp';

export const config = {
  rateLimit: { action: 'rate_limit', aggregateBy: ['ip', 'domain'], windowSize: 60, windowLimit: 8 },
};
const origin = 'https://lp.heimkoma.app';
const homes = new Map([
  ['husafell', ['Hraunbrekkur 22', 'hraunbrekkur22@heimkoma.app']],
  ['akureyri', ['Hafnarstræti 45', 'hafnarstraeti45@heimkoma.app']],
  ['reykjavik', ['Laugavegur 170', 'laugavegur170@heimkoma.app']],
]);
const modes = new Map([['self', 'Eigandi sá um þrif'], ['booked', 'Þrif pöntuð']]);
const maxBytes = 3600000;

// One property and one departure day per code. Issue in the verified reminder only.
// No owner or booking identifiers in the link. Iceland uses UTC throughout the year.
function digest(secret, home, date) {
  if (!homes.has(home) || !/^\d{4}-\d\d-\d\d$/.test(date) || !secret || secret.length < 32) {
    throw Error('Invalid departure code configuration');
  }
  return createHmac('sha256', secret).update(`departure/v1/${home}/${date}`).digest('hex');
}
export function departureCode(secret, home, date) {
  return digest(secret, home, date).slice(0, 12).toUpperCase();
}

async function attachments(files) {
  if (files.length > 3 || files.reduce((sum, file) => sum + file.size, 0) > maxBytes) throw Error();
  const result = [];
  for (const file of files) {
    if (!(file instanceof File) || !file.size) throw Error();
    const image = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 16000000, failOn: 'warning' });
    const meta = await image.metadata();
    if (!['jpeg','png','webp'].includes(meta.format) || meta.pages > 1 ||
        file.type !== 'image/' + meta.format || Math.max(meta.width, meta.height) > 8192) throw Error();
    const jpeg = await image.rotate().resize(1600, 1600, {fit:'inside', withoutEnlargement:true})
      .flatten({background:'#fff'}).jpeg({quality:82}).toBuffer();
    result.push({filename: 'brottfor-' + (result.length + 1) + '.jpg', content: jpeg.toString('base64')});
  }
  return result;
}

export async function receive(request, env, transport, now = new Date()) {
  const headers = {'Cache-Control':'no-store', 'Vary':'Origin'};
  const fail = (reason, status) => Response.json({success:false, data:{reason}}, {status, headers});
  if (request.headers.get('Origin') !== origin) return fail('denied', 403);
  headers['Access-Control-Allow-Origin'] = origin;
  if (request.method !== 'POST') return fail('method', 405);
  if (env.context !== 'production' || env.enabled !== 'true' || !env.apiKey || !(env.secret?.length >= 32)) {
    return fail('disabled', 503);
  }
  if (!request.headers.get('Content-Type')?.startsWith('multipart/form-data;')) return fail('format', 415);
  const size = Number(request.headers.get('Content-Length'));
  if (!size || size > maxBytes + 40000) return fail('photo', 413);
  const data = await request.formData().catch(() => null);
  if (!data || data.get('website')) return fail('denied', 403);
  const home = data.get('home');
  const mode = data.get('mode');
  const comment = data.get('comments') ?? '';
  const code = data.get('code');
  const date = now.toISOString().slice(0, 10);
  if (!homes.has(home) || !modes.has(mode) || typeof comment !== 'string' || comment.length > 1200 ||
      typeof code !== 'string' || !/^[0-9a-f]{12}$/i.test(code) ||
      !timingSafeEqual(Buffer.from(code.toUpperCase()), Buffer.from(departureCode(env.secret, home, date)))) {
    return fail('code', 403);
  }
  let photos;
  try {
    photos = await attachments(data.getAll('photos[]'));
  } catch { return fail('photo', 422); }

  const [name, recipient] = homes.get(home);
  const payload = {
    from: 'Heimkoma <tilkynningar@auth.heimkoma.app>',
    to: [recipient],
    subject: `Brottför staðfest – ${name} – ${date}`,
    text: [name, modes.get(mode), 'Gátlista lokið.', comment.trim()].filter(Boolean).join('\n'),
    ...(photos.length ? {attachments:photos} : {}),
  };
  try {
    const response = await transport('https://api.resend.com/emails', {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(10000),
      headers: {Authorization:'Bearer ' + env.apiKey, 'Content-Type':'application/json',
        'Idempotency-Key': 'departure/' + digest(env.secret, home, date).slice(12)},
      body: JSON.stringify(payload),
    });
    if (response.status === 409) return fail('conflict', 409);
    if (response.status === 429) return fail('rate', 429);
    if (!response.ok) return fail('mail', 502);
    const receipt = await response.json();
    if (typeof receipt.id !== 'string' || !receipt.id.trim()) return fail('mail', 502);
    return Response.json({success:true, data:{sent:true}}, {headers});
  } catch { return fail('mail', 502); }
}

export default (request, context) => receive(request, {
  context: context.deploy.context,
  enabled: Netlify.env.get('DEPARTURE_ENABLED'),
  secret: Netlify.env.get('DEPARTURE_CODE_SECRET'),
  apiKey: Netlify.env.get('RESEND_API_KEY'),
}, fetch);
