/* Device-aware app handoff for Gmail links + toast notifications + clipboard helper.
   Supports <a href="mailto:..." data-gm data-to="..." data-subject="..." data-body="..."> */
(function () {
  const M = window.MADHURIMA = window.MADHURIMA || {};
  const ua = navigator.userAgent || '';
  const enc = encodeURIComponent;
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const L = M.links = { isAndroid, isIOS, mobile: isAndroid || isIOS };

  L.gmail = (to, subject, body) => {
    const q = `subject=${enc(subject)}&body=${enc(body)}`;
    const web = `https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=${enc(to)}&su=${enc(subject)}&body=${enc(body)}`;
    return {
      web,
      mailto: `mailto:${to}?${q}`,
      ios: `googlegmail:///co?to=${enc(to)}&${q}`,
      android: `intent:${to}?${q}#Intent;scheme=mailto;action=android.intent.action.SENDTO;package=com.google.android.gm;S.browser_fallback_url=${enc(web)};end`
    };
  };

  let left = false;
  const gone = () => { left = true; };
  document.addEventListener('visibilitychange', () => { if (document.hidden) gone(); });
  addEventListener('pagehide', gone);
  addEventListener('blur', gone);

  let toastEl = null;
  let toastT = 0;
  L.toast = (msg, actions) => {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.id = 'toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = '';
    const p = document.createElement('p');
    p.textContent = msg;
    toastEl.appendChild(p);

    const row = document.createElement('div');
    toastEl.appendChild(row);
    (actions || []).forEach(a => {
      const el = document.createElement(a.href ? 'a' : 'button');
      el.textContent = a.label;
      if (a.href) {
        el.href = a.href;
        if (a.blank) {
          el.target = '_blank';
          el.rel = 'noopener';
        }
      } else {
        el.type = 'button';
        el.addEventListener('click', a.click);
      }
      row.appendChild(el);
    });

    const x = document.createElement('button');
    x.type = 'button';
    x.className = 'x';
    x.setAttribute('aria-label', 'Dismiss');
    x.textContent = '×';
    x.addEventListener('click', () => toastEl.classList.remove('show'));
    toastEl.appendChild(x);

    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('show'), 12000);
  };

  L.copy = text => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise((res, rej) => {
      const t = document.createElement('textarea');
      t.value = text;
      t.setAttribute('readonly', '');
      t.style.cssText = 'position:fixed;opacity:0;top:0';
      document.body.appendChild(t);
      t.select();
      try {
        document.execCommand('copy') ? res() : rej();
      } catch (e) {
        rej(e);
      }
      t.remove();
    });
  };

  L.openGmail = (to, subject, body) => {
    const l = L.gmail(to, subject, body);
    left = false;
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
        try { w.opener = null; } catch (e) { /* cross-origin */ }
        left = true;
      }
    }
    setTimeout(() => {
      if (left) return;
      L.toast('Gmail did not open by itself.', [
        { label: 'Gmail on the web', href: l.web, blank: true },
        { label: 'Mail app', href: l.mailto },
        { label: 'Copy address', click: () => L.copy(to).then(() => L.toast('Address copied: ' + to), () => {}) }
      ]);
    }, L.mobile ? 1700 : 800);
  };

  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a');
    if (!a) return;
    if (a.hasAttribute('data-gm')) {
      e.preventDefault();
      L.openGmail(a.dataset.to, a.dataset.subject || '', a.dataset.body || '');
    }
  });
})();
