/* Contact: builds a pre-filled Gmail compose window addressed to Madhurima,
   with tap-through fallback buttons and one-click brief copy. */
(function () {
  const M = window.MADHURIMA = window.MADHURIMA || {};
  const TO = 'madhurima.analytics@gmail.com';
  const enc = encodeURIComponent;
  const ua = navigator.userAgent || '';
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const $ = (s, r = document) => r.querySelector(s);

  /* keep every email display & mailto link synchronized */
  document.querySelectorAll('[data-mail]').forEach(a => {
    a.href = 'mailto:' + TO;
    a.textContent = TO;
    if (a.hasAttribute('data-gm')) a.dataset.to = TO;
  });

  const copyMailBtn = $('#copyMail');
  if (copyMailBtn && M.links && M.links.copy) {
    copyMailBtn.addEventListener('click', () => {
      M.links.copy(TO).then(
        () => {
          copyMailBtn.textContent = 'Email copied';
          setTimeout(() => { copyMailBtn.textContent = 'Copy email'; }, 2200);
        },
        () => {}
      );
    });
  }

  const form = $('#cform');
  if (!form) return;
  const status = $('#cstatus');
  const alt = $('#calt');
  const aApp = $('#aApp');
  const aWeb = $('#aWeb');
  const aMail = $('#aMail');
  const aCopy = $('#aCopy');

  function compose() {
    const d = new FormData(form);
    const g = k => String(d.get(k) || '').trim();
    const name = g('name');
    const who = g('contact');
    const need = g('need');
    const msg = g('msg');
    const subject = `Data Analyst Inquiry — ${name} (${need})`;
    const body = [
      'Hi Madhurima,',
      '',
      'I reached out through your Data Analyst portfolio.',
      '',
      `Name: ${name}`,
      `Email / LinkedIn: ${who}`,
      `Inquiry: ${need}`,
      '',
      'Details:',
      msg || '(to discuss)',
      '',
      '— sent from Madhurima portfolio'
    ].join('\n');
    return { name, who, subject, body };
  }

  function links(subject, body) {
    const q = `subject=${enc(subject)}&body=${enc(body)}`;
    const web = `https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=${enc(TO)}&su=${enc(subject)}&body=${enc(body)}`;
    return {
      web,
      mailto: `mailto:${TO}?${q}`,
      ios: `googlegmail:///co?to=${enc(TO)}&${q}`,
      android: `intent:${TO}?${q}#Intent;scheme=mailto;action=android.intent.action.SENDTO;package=com.google.android.gm;S.browser_fallback_url=${enc(web)};end`
    };
  }

  function copy(text) {
    if (M.links && M.links.copy) return M.links.copy(text);
    return navigator.clipboard.writeText(text);
  }

  let left = false;
  let timer = 0;
  const gone = () => { left = true; };
  document.addEventListener('visibilitychange', () => { if (document.hidden) gone(); });
  addEventListener('pagehide', gone);
  addEventListener('blur', gone);

  form.addEventListener('submit', e => {
    e.preventDefault();
    form.querySelectorAll('input').forEach(i => i.classList.remove('bad'));
    const c = compose();
    if (!c.name || !c.who) {
      if (!c.name) form.name.classList.add('bad');
      if (!c.who) form.contact.classList.add('bad');
      status.textContent = 'Add your name and a way to reach you.';
      return;
    }

    const l = links(c.subject, c.body);
    aApp.href = isIOS ? l.ios : isAndroid ? l.android : l.web;
    aApp.textContent = (isIOS || isAndroid) ? 'Open Gmail app' : 'Open Gmail';
    aWeb.href = l.web;
    aMail.href = l.mailto;
    aWeb.hidden = !(isIOS || isAndroid);
    aCopy.onclick = () => {
      copy(`To: ${TO}\nSubject: ${c.subject}\n\n${c.body}`).then(
        () => { aCopy.textContent = 'Copied'; },
        () => { aCopy.textContent = 'Copy failed'; }
      );
    };
    aCopy.textContent = 'Copy brief';
    alt.hidden = true;
    left = false;
    clearTimeout(timer);
    status.textContent = 'Opening Gmail with your message…';

    if (isAndroid) {
      location.href = l.android;
    } else if (isIOS) {
      const f = document.createElement('iframe');
      f.style.display = 'none';
      f.src = l.ios;
      document.body.appendChild(f);
      setTimeout(() => f.remove(), 4000);
    } else {
      const w = window.open(l.web, '_blank');
      if (w) {
        try { w.opener = null; } catch (err) { /* cross-origin */ }
      }
      left = !!w;
    }

    timer = setTimeout(() => {
      status.textContent = left ? 'Gmail is open with your message — just press send.' : 'Tap below if Gmail did not open.';
      alt.hidden = left;
    }, (isIOS || isAndroid) ? 1600 : 700);
  });
})();
