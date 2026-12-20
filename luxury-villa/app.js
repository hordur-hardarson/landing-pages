'use strict';

const views = document.querySelector('.views');
const scenes = [...document.querySelectorAll('.scenes img')];
let current = 0;
views.querySelectorAll('button').forEach((button, index) => {
  button.addEventListener('click', () => {
    current = (current + (index ? 1 : -1) + scenes.length) % scenes.length;
    scenes.forEach((scene, i) => { scene.hidden = i !== current; });
    document.getElementById('place').textContent = scenes[current].dataset.place;
    document.getElementById('position').textContent = String(current + 1).padStart(2, '0');
  });
});
views.hidden = false;

// These are examples of independent allocations, never a pooled booking balance.
const examples = [
  [['Húsafell', 12]],
  [['Húsafell', 12], ['Reykjavík', 8]],
  [['Húsafell', 12], ['Reykjavík', 8], ['Akureyri', 12]]
];
const choices = document.querySelector('.choices');
const buttons = choices.querySelectorAll('button');
buttons.forEach((button, i) => {
  button.addEventListener('click', () => {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    let weeks = 0;
    const rows = examples[i].map(([home, share]) => {
      const row = document.createElement('div');
      const time = share === 12 ? 6 : 4;
      weeks += time;
      for (const value of [home, share + '%', time * 7 + ' days']) {
        const field = document.createElement('span');
        field.textContent = value;
        row.append(field);
      }
      return row;
    });
    document.getElementById('breakdown').replaceChildren(...rows);
    document.getElementById('total').textContent = weeks + ' weeks a year';
  });
});
choices.hidden = false;

// Use the English site's general holiday-home enquiry form. No tracking cookies
// or query parameters are sent, and the page works by email or phone without JS.
const endpoint = 'https://api.hsforms.com/submissions/v3/integration/submit/146306237/84f8d05b-7b86-46e2-8687-6a161b328583';
const form = document.querySelector('form');
const send = form.querySelector('[type=submit]');
const receipt = document.getElementById('receipt');
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (send.disabled || !form.reportValidity()) return;
  send.disabled = true;
  receipt.textContent = 'Sending your enquiry…';
  const data = new FormData(form);
  data.set('hvernig_samfelag_viltu', 'Veit ekki');
  const fields = [...data].map(([name, value]) => ({objectTypeId:'0-1', name, value:value.trim()}))
    .filter(field => field.value);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(endpoint, {
      method:'POST', signal:controller.signal, credentials:'omit', redirect:'error', referrerPolicy:'no-referrer',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
        submittedAt:Date.now(), fields,
        context:{pageUri:document.querySelector('link[rel=canonical]').href, pageName:document.title}
      })
    });
    if (!response.ok) throw new Error('Unconfirmed');
    const result = await response.json();
    if (!result || result.errors || result.status === 'error' ||
        !(result.inlineMessage || result.redirectUri)) throw new Error('Unconfirmed');
    form.reset();
    for (const field of form.elements) field.disabled = true;
    send.textContent = 'Enquiry sent';
    receipt.textContent = 'Thank you. We received your enquiry and will reply by email.';
  } catch {
    send.disabled = false;
    receipt.textContent = 'We couldn’t confirm receipt. Please try again or email ';
    const email = document.querySelector('.direct a').cloneNode(true);
    receipt.append(email, '.');
  } finally {
    clearTimeout(timeout);
  }
});
form.hidden = false;

// The two Reykjavík renderings show the development, not the selected flat.
const galleries = [
  [['heklureitur', 'Development rendering'], ['terrace', 'Illustrative terrace rendering'], ['reykjavik', 'Reykjavík skyline']],
  [['dining', 'Dining room'], ['husafell', 'Living room'], ['hot-tub', 'Outdoor hot tub']],
  [['akureyri', 'Hafnarstræti'], ['fireplace', 'Living room fireplace'], ['akureyri-tubs', 'The terrace'], ['fjord', 'Eyjafjörður']]
];
const dialog = document.querySelector('dialog');
const photo = document.getElementById('photo');
let gallery;
let slide;
function showPhoto(n) {
  slide = (n + gallery.length) % gallery.length;
  const [file, label] = gallery[slide];
  photo.src = 'assets/' + file + '.webp';
  photo.alt = label;
  document.getElementById('photo-label').textContent = label + ' · ' + (slide + 1) + ' / ' + gallery.length;
}
if (typeof dialog.showModal === 'function') {
  document.querySelectorAll('.photos').forEach((button, i) => {
    button.hidden = false;
    button.addEventListener('click', () => {
      gallery = galleries[i];
      document.getElementById('gallery-name').textContent = button.parentElement.querySelector('h3').textContent;
      showPhoto(0);
      dialog.showModal();
    });
  });
  document.getElementById('close').onclick = () => dialog.close();
  document.getElementById('previous').onclick = () => showPhoto(slide - 1);
  document.getElementById('next').onclick = () => showPhoto(slide + 1);
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showPhoto(slide - 1);
    if (event.key === 'ArrowRight') showPhoto(slide + 1);
  });
  let start;
  photo.addEventListener('touchstart', event => { start = event.touches[0].clientX; });
  photo.addEventListener('touchend', event => {
    const dx = event.changedTouches[0].clientX - start;
    if (Math.abs(dx) > 45) showPhoto(slide + (dx > 0 ? -1 : 1));
  });
}
