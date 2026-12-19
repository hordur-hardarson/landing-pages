// Set the internal site's API URL only after its handler and reminder codes are live.
// The private review build uses 'preview' and never transmits anything.
export const endpoint = null;

// Keep phone uploads small. Re-encode before sending to drop original names and EXIF.
async function prepare(file) {
  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, 1440 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext('2d');
    context.fillStyle = 'white';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const jpeg = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', .8));
    if (!jpeg || jpeg.size > 1200000) throw Error();
    return jpeg;
  } finally { bitmap.close(); }
}

export function showConfirmation({ t, home, slug, mode, modal, dialog }) {
  const preview = endpoint === 'preview';
  const title = t('Staðfesta frágang', 'Confirm departure');
  const explain = t(
    'Staðfestingin fer á ' + home.email + ' og á Trello-borð eignarinnar. Sendu aðeins myndir af frágangi, án fólks, kóða eða persónuupplýsinga.',
    'Your confirmation goes to ' + home.email + ' and the home’s Trello board. Only include photos of the home, without people, codes or personal information.'
  );
  modal(title, `<p>${explain}</p>
    <form>
      ${preview ? `<p><strong>${t('Forskoðun. Ekkert verður sent.', 'Preview only. Nothing will be sent.')}</strong></p>` :
      `<label>${t('Staðfestingarkóði frá Heimkomu', 'Confirmation code from Heimkoma')}
        <input name="code" required autocomplete="one-time-code" pattern="[A-Fa-f0-9]{12}" maxlength="12" autocapitalize="characters"></label>
        <p class="form-note">${t('12 stafir úr áminningarpóstinum. Kóðinn gildir á brottfarardegi.', '12 characters from your reminder email. Valid on your departure date.')}</p>`}
      <label class="trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
      <label>${t('Athugasemdir (valfrjálst)', 'Comments (optional)')}
        <textarea name="comments" rows="3" maxlength="1200"></textarea></label>
      <label>${t('Myndir (valfrjálst)', 'Photos (optional)')}
        <input type="file" name="photos[]" multiple accept="image/jpeg,image/png,image/webp" aria-describedby="formats"></label>
      <p class="form-note" id="formats">${t('Allt að 3 myndir, 10 MB hver.', 'Up to 3 photos, 10 MB each.')} JPEG, PNG, WebP.</p>
      <p role="alert"></p>
      <button type="submit" class="primary">${preview ? t('Prófa staðfestingu', 'Test confirmation') : t('Senda staðfestingu', 'Send confirmation')}</button>
    </form>`);
  const form = dialog.querySelector('form');
  const submit = form.querySelector('button');
  const error = form.querySelector('[role=alert]');
  const close = dialog.querySelector('#close');
  const label = submit.textContent;
  dialog.oncancel = e => { if (submit.disabled) e.preventDefault(); };
  dialog.addEventListener('close', () => { dialog.oncancel = null; }, { once: true });

  form.onsubmit = async event => {
    event.preventDefault();
    if (!endpoint || submit.disabled) return;
    const files = Array.from(form.querySelector('[type=file]').files);
    if (files.length > 3 || files.some(f => !f.size || f.size > 10000000 ||
        !['image/jpeg', 'image/png', 'image/webp'].includes(f.type))) {
      error.textContent = t('Athugaðu fjölda, stærð og skráarsnið mynda.', 'Check the number, size and format of your photos.');
      return;
    }
    const data = new FormData(form);
    data.delete('photos[]');
    data.set('home', slug);
    data.set('mode', mode);
    const busy = value => {
      for (const control of [...form.elements, close]) control.disabled = value;
      submit.textContent = value ? t('Augnablik…', 'One moment…') : label;
    };
    error.textContent = '';
    busy(true);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    try {
      try {
        for (const [i, file] of files.entries()) {
          data.append('photos[]', await prepare(file), 'photo-' + (i + 1) + '.jpg');
        }
      } catch {
        error.textContent = t('Ekki tókst að lesa myndina. Prófaðu aðra mynd.', 'Could not read the photo. Try another image.');
        return;
      }
      if (!preview) {
        const response = await fetch(endpoint, {
          method: 'POST', body: data, credentials: 'omit', redirect: 'error',
          referrerPolicy: 'no-referrer', signal: controller.signal,
        });
        const result = await response.json();
        if (!response.ok || result.success !== true || result.data?.sent !== true) {
          const reasons = {
            code: t('Athugaðu kóðann og að rétt eign sé valin.', 'Check your code and the selected home.'),
            photo: t('Myndin var ekki samþykkt. Prófaðu minni mynd eða annað skráarsnið.', 'Photo not accepted. Try a smaller image or a different format.'),
            rate: t('Of margar tilraunir. Reyndu aftur síðar.', 'Too many attempts. Please try again later.'),
            conflict: t('Staðfesting hefur þegar verið send eða er í vinnslu. Sendu nýjar upplýsingar með ábendingu.', 'A confirmation was sent or is pending. Use feedback to send further details.'),
          };
          error.textContent = reasons[result.data?.reason] || t('Sending mistókst. Reyndu aftur.', 'Could not send. Please try again.');
          return;
        }
      }
      if (!form.isConnected) return;
      dialog.querySelector('#dialog-title').textContent = preview
        ? t('Prófun lokið', 'Test complete') : t('Staðfesting send', 'Confirmation sent');
      const message = document.createElement('p');
      message.role = 'status';
      message.textContent = preview
        ? t('Engin gögn voru send úr forskoðuninni.', 'No data was sent from this preview.')
        : t('Takk! Póstþjónustan tók við staðfestingunni til sendingar á ', 'Thank you! The email service accepted your confirmation for delivery to ') + home.email + '.';
      dialog.querySelector('p').replaceWith(message);
      form.remove();
      close.disabled = false;
      close.focus();
    } catch {
      error.textContent = t('Ekki tókst að staðfesta sendingu. Athugaðu nettenginguna og reyndu aftur með sama kóða.', 'Could not confirm delivery. Check your connection and retry with the same code.');
    } finally {
      clearTimeout(timer);
      busy(false);
    }
  };
}
