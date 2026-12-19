import { homes, checklist } from './checklists.js';
import { endpoint, showConfirmation } from './confirmation.js';

const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const icon = name => `<svg class="icon" aria-hidden="true"><use href="assets/icons.svg#${name}"/></svg>`;
const dialog = $('dialog');
const modes = {
  booked: ['Ég hef pantað þrif', 'I’ve booked cleaning'],
  self: ['Ég sé sjálfur um þrif', 'I’ll do the cleaning'],
};
let lang, slug, mode, home, installPrompt;
const t = (is, en) => lang === 'en' ? en : is;
const title = () => t('Gátlisti fyrir brottför eigenda', 'Departure checklist for owners');
const url = (property, cleaning, language = lang) => {
  const params = new URLSearchParams();
  if (property) params.set('eign', property);
  if (cleaning) params.set('thrif', cleaning);
  if (language === 'en') params.set('lang', language);
  return './' + (params.size ? '?' + params : '');
};

// Only task identifiers and expiry live here. No photos, access codes or comments.
const lifetime = 24 * 60 * 60 * 1000;
const prefix = 'heimkoma.brottfor.1.';
const memory = new Map();
let storage = true;
function loadProgress(id) {
  let value;
  try {
    value = storage ? JSON.parse(localStorage.getItem(id)) : memory.get(id);
  } catch {
    storage = false;
    value = memory.get(id);
  }
  if (value?.until > Date.now() && value.until <= Date.now() + lifetime && Array.isArray(value.tasks)) {
    return new Set(value.tasks);
  }
  if (value) saveProgress(id, []);
  return new Set();
}
function saveProgress(id, tasks) {
  const entry = { tasks, until: Date.now() + lifetime };
  if (tasks.length) memory.set(id, entry);
  else memory.delete(id);
  try {
    if (tasks.length) localStorage.setItem(id, JSON.stringify(entry));
    else localStorage.removeItem(id);
  } catch { storage = false; }
}
const key = (id, route) => prefix + id + '.' + route;
const currentKey = () => key(slug, mode);
const storageNotice = () => storage
  ? t('Framvindan vistast í þessum vafra í 24 klst. frá síðustu breytingu.', 'Progress is saved in this browser for 24 hours after your last change.')
  : t('Framvindan helst aðeins meðan þessi síða er opin.', 'Progress lasts only while this page stays open.');

function photo(item) {
  return `<div class="photo"><img src="assets/${item.image}" alt="">
    ${item.illustration ? `<small>${t('Sýnimynd', 'Illustration')}</small>` : ''}
  </div>`;
}
function selectHome() {
  return `<div class="intro"><h1 tabindex="-1">${title()}</h1>
    <p>${t('Veldu eign til að sjá gátlistann fyrir þig og fjölskylduna.',
           'Choose a home to see the checklist for you and your family.')}</p></div>
    <div class="homes">${Object.entries(homes).map(([id, item]) =>
      `<a class="home" href="${url(id)}" data-page>
        ${photo(item)}
        <div class="caption"><div><h2>${item.name}</h2><p>${item.street}</p></div>
        <span class="circle">${icon('chevron-right')}</span></div>
      </a>`).join('')}</div>`;
}
function back(href, text) {
  return `<a class="back" href="${href}" data-page>${icon('chevron-left')}${text}</a>`;
}
function selectMode() {
  const descriptions = {
    booked: t('Þú gengur frá eftir dvölina og þrifateymið sér um þrifin.',
      'You tidy up after your stay and the cleaning team takes care of the cleaning.'),
    self: t('Þú þrífur og skilur eignina eftir hreina og tilbúna fyrir næstu fjölskyldu.',
      'You clean the home and leave it ready for the next family.'),
  };
  return `${back(url(), t('Velja aðra eign', 'Change home'))}
    <div class="choose">
      <div class="selected">${photo(home)}
        <div><h1 tabindex="-1">${home.name}</h1><p>${home.street}</p></div>
      </div>
      <div class="choices"><h2>${t('Hver sér um þrifin?', 'Who’s cleaning?')}</h2>
      ${Object.entries(modes).map(([id, label]) => {
        const saved = loadProgress(key(slug, id));
        const tasks = checklist(home, id).flatMap(g => g.tasks.map(([task]) => g.id + '.' + task));
        const count = tasks.filter(task => saved.has(task)).length;
        return `<a href="${url(slug, id)}" class="option" data-page>
          ${icon(id === 'booked' ? 'sparkles' : 'brush-cleaning')}
          <div><h3>${t(...label)}</h3><p>${descriptions[id]}</p>
          ${count ? `<strong>${t('Lokið', 'Completed')} ${count}/${tasks.length}</strong>` : ''}</div>
          ${icon('chevron-right')}</a>`;
      }).join('')}
      <p class="hint">${icon('clock-3')}${t('Miðaðu við brottfarartímann í bókuninni þinni.', 'Check your booking for your departure time.')}</p></div>
    </div>`;
}

function instructions(id, help) {
  if (!help) return '';
  const { title, paragraphs, photo, map } = help;
  return `<details class="guide" id="guide-${id}">
    <summary>${icon('book-open')}<span>${t(...title)}</span>${icon('chevron-down')}</summary>
    <div class="guide-body">
      <div>${paragraphs.map(pair => `<p>${t(...pair)}</p>`).join('')}
        ${map ? `<a class="resource" href="${map}" target="_blank" rel="noopener">${icon('map-pin')}${t('Opna í Google Maps', 'Open in Google Maps')}</a>` : ''}
      </div>
      ${photo ? `<img loading="lazy" src="assets/${photo.image}" alt="${t(...photo.alt)}">` : ''}
    </div>
  </details>`;
}
function section(group, saved) {
  const [noteIs, noteEn, noteHelp] = group.note || [];
  return `<details open class="group" id="${group.id}">
    <summary>${icon(group.icon)}<span>${t(...group.title)}</span><span class="counter"></span>${icon('chevron-down')}</summary>
    ${group.note ? `<div class="note">${icon('recycle')}<p>${t(noteIs, noteEn)}</p></div>
      ${instructions(group.id + '-note', noteHelp)}` : ''}
    ${group.tasks.map(([id, is, en, help]) => {
      const task = group.id + '.' + id;
      return `<label class="task"><input type="checkbox" value="${task}" ${saved.has(task) ? 'checked' : ''}><span>${t(is, en)}</span></label>
        ${instructions(group.id + '-' + id, help)}`;
    }).join('')}
  </details>`;
}
function list() {
  const saved = loadProgress(currentKey());
  const welcome = mode === 'booked'
    ? t('Þótt þú hafir pantað þrif biðjum við þig að taka til það helsta, þurrka upp ef eitthvað helltist niður og skilja heimilið eftir snyrtilegt.',
        'Even with cleaning booked, please tidy up, wipe up spills and leave the home in good order.')
    : t('Sýnum meðeigendum okkar virðingu og skilum heimilinu hreinu. Ef allt var í góðu lagi við komu skaltu miða við að skila því eins.',
        'Let’s leave the home clean and ready for the next owner. If all was well when you arrived, leave it as you found it.');
  return `${back(url(slug), t('Breyta þrifavali', 'Change cleaning option'))}
    <div class="list-top">
      <h1 tabindex="-1">${home.name}</h1>
      <p>${home.street} · ${t(...modes[mode])}</p>
      <a href="#feedback" class="text-link">${icon('mail')}${t('Senda ábendingu', 'Send feedback')}</a>
    </div>
    <p class="welcome">${welcome}</p>
    <div class="progress">
      <div class="row"><strong aria-live="polite" id="count"></strong>
        <button id="jump"></button>
      </div>
      <progress aria-label="${t('Framvinda', 'Progress')}"></progress>
    </div>
    <div class="list-body">
      <div class="tools">
        <p>${t('Merktu við það sem er búið eða á ekki við.', 'Tick what’s done or doesn’t apply.')}</p>
        <button id="expand"></button>
      </div>
      ${checklist(home, mode).map(group => section(group, saved)).join('')}
      <div id="complete" hidden tabindex="-1">
        ${icon('circle-check')}<h2>${t('Takk fyrir að ganga vel frá!', 'Thank you for taking care of the home!')}</h2>
        <p>${t('Gátlistanum er lokið. Þú þarft ekki að senda neitt.', 'Your checklist is complete. You don’t need to send anything.')}</p>
        <button class="primary" id="confirm">${t('Staðfesta frágang', 'Confirm departure')}</button>
        <small>${t('Valfrjálst', 'Optional')}</small>
      </div>
      <div class="tools end">
        <p id="storage"></p>
        <button id="reset">${icon('rotate-ccw')}${t('Byrja aftur', 'Start over')}</button>
      </div>
      <div class="closing">
        <h2>${t('Við eigum þetta saman', 'We share this home')}</h2>
        <p>${t('Það er gott að koma að hreinu heimili þar sem allt er á sínum stað. Takk fyrir að skila fallega af þér.',
          'Let’s leave the home as we’d like to find it. Thank you for making the next family feel welcome.')}</p>
      </div>
    </div>`;
}

function mail(item) {
  const subject = t('Ábending', 'Feedback') + ' – ' + item.street + ', ' + item.name;
  return 'mailto:' + item.email + '?subject=' + encodeURIComponent(subject);
}
function contacts() {
  const button = t('Senda ábendingu', 'Send feedback');
  $('#feedback').innerHTML = `<div>
    <h2 id="feedback-title">${t('Er eitthvað sem má laga?', 'Does anything need attention?')}</h2>
    <p>${t('Láttu okkur vita ef eitthvað vantar, er bilað eða þarfnast viðhalds. Við tökum líka vel á móti tillögum að úrbótum.',
      'Tell us if anything is missing, broken or needs maintenance. We’d love to hear your suggestions too.')}</p>
    <p>${t('Komstu að eigninni í óviðunandi ástandi? Hafðu samband sem fyrst, helst með myndum.',
      'Was the home in an unacceptable condition when you arrived? Please contact us as soon as possible, ideally with photos.')}</p>
    </div><div class="send">
    ${home ? `<a class="primary" href="${mail(home)}">${icon('mail')}${button}</a><span>${home.email}</span>`
      : `<button class="primary" id="pick-mail">${icon('mail')}${button}</button>`}
    </div>`;
  $('#pick-mail')?.addEventListener('click', () => modal(button, `<p>${t('Veldu eign til að opna tölvupóst.', 'Choose a home to open your email app.')}</p>
    ${Object.values(homes).map(item => `<a class="option" href="${mail(item)}">${icon('mail')}<div><strong>${item.name}</strong><p>${item.email}</p></div></a>`).join('')}`));
  $('footer .wrap').innerHTML = `<strong>Heimkoma</strong>
    <a href="tel:+3546476000">${icon('phone')}+354 647 6000</a>
    <a href="mailto:help@heimkoma.app">${icon('mail')}help@heimkoma.app</a>
    <a href="https://wa.me/3546476000">${icon('message-square-text')}WhatsApp</a>
    <a href="https://heimkoma.app/">heimkoma.app</a>`;
}
function modal(heading, contents) {
  dialog.innerHTML = `<div class="row"><h2 id="dialog-title">${heading}</h2>
    <button id="close" aria-label="${t('Loka', 'Close')}">${icon('x')}</button></div>${contents}`;
  $('#close').onclick = () => dialog.close();
  dialog.showModal();
}
dialog.addEventListener('close', () => dialog.replaceChildren());

function setExpandLabel() {
  $('#expand').textContent = $('.group[open]') ? t('Loka öllum', 'Collapse all') : t('Opna alla', 'Expand all');
}
function update() {
  const inputs = all('.task input');
  const n = inputs.filter(input => input.checked).length;
  const done = n === inputs.length;
  $('#count').textContent = t(`${n} af ${inputs.length} lokið`, `${n} of ${inputs.length} done`);
  $('progress').max = inputs.length;
  $('progress').value = n;
  $('#jump').textContent = done ? t('Sjá lokaskref', 'View finish') : t('Næsta atriði', 'Next item');
  $('#storage').textContent = storageNotice();
  $('#complete').hidden = !done;
  for (const group of all('.group')) {
    const total = group.querySelectorAll('input').length;
    const checked = group.querySelectorAll('input:checked').length;
    group.querySelector('.counter').textContent = checked + '/' + total;
    group.classList.toggle('done', checked === total);
  }
}
function wireList() {
  $('#confirm').hidden = $('#complete small').hidden = !endpoint;
  setExpandLabel();
  update();
  for (const group of all('.group')) group.ontoggle = setExpandLabel;
  $('#expand').onclick = () => {
    const open = !$('.group[open]');
    if (!open) for (const help of all('.guide[open]')) help.open = false;
    for (const group of all('.group')) group.open = open;
  };
  $('#jump').onclick = () => {
    const next = $('.task input:not(:checked)') || $('#complete');
    const group = next.closest('details');
    if (group) group.open = true;
    next.focus({ preventScroll: true });
    next.scrollIntoView({ block: 'center' });
  };
  $('.list-body').onchange = event => {
    if (!event.target.matches('.task input')) return;
    saveProgress(currentKey(), all('.task input:checked').map(input => input.value));
    update();
  };
  $('#reset').onclick = () => {
    modal(t('Byrja aftur?', 'Start over?'), `<p>${t('Þetta hreinsar aðeins þennan gátlista.', 'This clears only this checklist.')} ${home.name} · ${t(...modes[mode])}</p>
      <div class="actions"><button id="cancel">${t('Hætta við', 'Cancel')}</button>
      <button class="primary" id="clear">${t('Hreinsa gátlista', 'Clear checklist')}</button></div>`);
    $('#cancel').onclick = () => dialog.close();
    $('#clear').onclick = () => {
      dialog.close();
      saveProgress(currentKey(), []);
      render(true);
    };
  };
  $('#confirm').onclick = () => {
    if (!$('.task input:not(:checked)')) showConfirmation({ t, home, slug, mode, modal, dialog });
  };
}
function render(focus = false) {
  const params = new URLSearchParams(location.search);
  lang = params.get('lang') === 'en' ? 'en' : 'is';
  slug = Object.hasOwn(homes, params.get('eign')) ? params.get('eign') : null;
  home = homes[slug];
  mode = home && Object.hasOwn(modes, params.get('thrif')) ? params.get('thrif') : null;
  document.documentElement.lang = lang;
  $('.skip').textContent = t('Fara í efni', 'Skip to content');
  document.title = (home ? home.name + ' – ' : '') + title() + ' | Heimkoma';
  $('.logo').href = url();
  $('nav').ariaLabel = t('Aðalvalmynd', 'Main menu');
  $('#install').innerHTML = icon('smartphone') +
    `<span class="long">${t('Bæta á heimaskjá', 'Add to home screen')}</span><span class="short">${t('Á heimaskjá', 'Home screen')}</span>`;
  $('#install').ariaLabel = $('#install .long').textContent;
  $('#install').hidden = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  for (const button of all('[data-lang]')) button.setAttribute('aria-pressed', button.dataset.lang === lang);
  $('#content').innerHTML = mode ? list() : home ? selectMode() : selectHome();
  if (mode) wireList();
  contacts();
  if (focus) {
    window.scrollTo(0, 0);
    $('h1').focus({ preventScroll: true });
  }
}

for (const button of all('[data-lang]')) button.onclick = () => {
  if (button.dataset.lang === lang) return;
  const expanded = new Set(all('details[open]').map(d => d.id));
  history.replaceState(null, '', url(slug, mode, button.dataset.lang));
  render();
  for (const section of all('details')) section.open = expanded.has(section.id);
};
document.addEventListener('click', event => {
  const link = event.target.closest('[data-page], .logo');
  if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  history.pushState(null, '', link.href);
  render(true);
});
window.addEventListener('popstate', () => {
  if (location.hash) return;
  if (dialog.open) dialog.close();
  render();
});
function sync() {
  if (!mode) return;
  const saved = loadProgress(currentKey());
  for (const input of all('.task input')) input.checked = saved.has(input.value);
  update();
}
window.addEventListener('pageshow', sync);
window.addEventListener('storage', sync);
document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  installPrompt = e;
});
window.addEventListener('appinstalled', () => { $('#install').hidden = true; });
$('#install').onclick = async () => {
  if (installPrompt) {
    const prompt = installPrompt;
    installPrompt = null;
    await prompt.prompt();
    return;
  }
  modal($('#install .long').textContent, `<h3>iPhone / iPad</h3>
    <p>${t('Opnaðu síðuna í Safari. Ýttu á deilihnappinn', 'Open this page in Safari. Tap Share')} ${icon('share')}
    ${t('og veldu „Bæta á heimaskjá“. Staðfestu með „Bæta við“.', 'and choose “Add to Home Screen”, then “Add”.')}</p>
    <h3>Android</h3>
    <p>${t('Opnaðu valmyndina í Chrome og veldu „Bæta á heimaskjá“ eða „Setja upp forrit“.', 'Open the Chrome menu and choose “Add to Home screen” or “Install app”.')}</p>`);
};

for (const id of Object.keys(homes)) for (const route of Object.keys(modes)) loadProgress(key(id, route));
render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {
  // Online use and local progress work independently of the offline cache.
});
