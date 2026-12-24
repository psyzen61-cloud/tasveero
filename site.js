{ const all = (s, r = document) => [...r.querySelectorAll(s)];
  // type a name on the three cards
  const who = document.getElementById('who');
  if (who) {
    const put = () => { const n = who.value.trim() || 'Mira';
      for (const t of all('.named text')) { t.textContent = n; t.setAttribute('font-size', t.dataset.s); const w = t.getBBox().width; if (w > +t.dataset.w) t.setAttribute('font-size', t.dataset.s * t.dataset.w / w); }
      try { sessionStorage.setItem('tasveero-name', who.value); } catch {} };
    try { who.value = sessionStorage.getItem('tasveero-name') || ''; } catch {}
    who.addEventListener('input', put); put(); document.fonts?.ready.then(put); addEventListener('hashchange', () => setTimeout(put, 0));
  }
  // photo and card
  const ba = document.getElementById('ba');
  if (ba) { const f = () => ba.parentNode.style.setProperty('--p', ba.value + '%'); ba.addEventListener('input', f); f(); }
  // gallery
  for (const g of all('.gal')) {
    const cards = all('.card', g), more = g.querySelector('.more'), count = g.querySelector('.count'); let k = '', n = 24;
    const draw = () => { const hit = cards.filter(c => !k || (k === 'free' ? c.dataset.f === '1' : c.dataset.k === k)); for (const c of cards) c.hidden = true; hit.slice(0, n).forEach(c => c.hidden = false); more.hidden = hit.length <= n; count.textContent = 'Showing ' + Math.min(n, hit.length) + ' of ' + hit.length; };
    for (const b of all('.pick button', g)) b.addEventListener('click', () => { k = b.dataset.k; n = 24; for (const x of all('.pick button', g)) x.setAttribute('aria-pressed', x === b); draw(); });
    more.addEventListener('click', () => { n += 24; draw(); }); draw();
  }
  // copy a line, jump to a group
  document.addEventListener('click', async e => {
    const c = e.target.closest('[data-copy]'), j = e.target.closest('[data-to]'), a = e.target.closest('[data-at-id]');
    if (a) a.closest('.post').querySelector('#' + a.dataset.atId).scrollIntoView();
    if (!e.target.closest('.menu')) for (const m of all('.menu[open]')) m.open = false;
    if (j) document.querySelector('[data-at=' + j.dataset.to + ']').scrollIntoView();
    if (c) { const was = c.dataset.was ||= c.textContent, hi = /[\u0900-\u097f]/.test(was), s = c.parentNode.querySelector('span');
      try { await navigator.clipboard.writeText(s.textContent); c.textContent = hi ? 'कॉपी हो गया' : 'Copied'; }
      catch { getSelection().selectAllChildren(s); c.textContent = hi ? 'चुन लिया' : 'Selected'; }
      setTimeout(() => c.textContent = was, 1600); }
  });
}
