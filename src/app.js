// RepoKiosk client script: theme toggle, language suggestion, search + sort over server-rendered cards.
(function () {
  // ---- theme (the initial value is set by an inline script in <head> to avoid a flash) ----
  const root = document.documentElement;
  const tbtn = document.getElementById('theme');
  if (tbtn) tbtn.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // ---- language menu: remember the choice, close on outside click ----
  const menu = document.querySelector('details.lang');
  if (menu) {
    document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
    menu.querySelectorAll('.menu a').forEach(a => a.addEventListener('click', () => {
      try { localStorage.setItem('lang', a.hreflang); } catch (e) {}
    }));
  }

  // ---- suggest the visitor's language (never redirects automatically) ----
  const alts = [...document.querySelectorAll('link[rel="alternate"][hreflang]')]
    .filter(l => l.hreflang !== 'x-default');
  const cur = root.lang;
  let saved = null, dismissed = null;
  try { saved = localStorage.getItem('lang'); dismissed = localStorage.getItem('lang-dismissed'); } catch (e) {}
  const want = saved || (navigator.languages || [navigator.language || ''])
    .map(l => l.slice(0, 2).toLowerCase()).find(l => alts.some(a => a.hreflang === l));
  const SUGGEST = window.RR_SUGGEST || {};
  if (want && want !== cur && !dismissed && SUGGEST[want]) {
    const target = alts.find(a => a.hreflang === want);
    if (target) {
      const bar = document.createElement('div');
      bar.className = 'suggest';
      bar.setAttribute('dir', want === 'ar' ? 'rtl' : 'ltr');
      bar.innerHTML = `<div class="wrap"><span>${SUGGEST[want].text}</span><a class="go" hreflang="${want}" href="${new URL(target.href).pathname + location.search}">${SUGGEST[want].go} →</a><button type="button" aria-label="Close">×</button></div>`;
      bar.querySelector('button').onclick = () => { bar.remove(); try { localStorage.setItem('lang-dismissed', '1'); } catch (e) {} };
      bar.querySelector('a').onclick = () => { try { localStorage.setItem('lang', want); } catch (e) {} };
      document.querySelector('header.top').after(bar);
    }
  }

  // ---- search + sort ----
  const q = document.getElementById('q');
  const grid = document.getElementById('grid');
  if (!q || !grid) return;
  const sort = document.getElementById('sort');
  const count = document.getElementById('count');
  const cards = [...grid.querySelectorAll('.card')];
  const empty = document.getElementById('empty');
  const one = grid.dataset.one || '{n} tool', many = grid.dataset.many || '{n} tools';

  function apply() {
    const term = q.value.toLowerCase().trim();
    let shown = 0;
    for (const c of cards) {
      const hit = !term || c.dataset.search.includes(term);
      c.hidden = !hit;
      if (hit) shown++;
    }
    if (count) count.textContent = (shown === 1 ? one : many).replace('{n}', shown);
    if (empty) empty.hidden = shown !== 0;
  }
  function reorder() {
    const s = sort.value;
    const sorted = [...cards].sort((a, b) =>
      s === 'name' ? a.dataset.name.localeCompare(b.dataset.name) : (+b.dataset.stars) - (+a.dataset.stars));
    for (const c of sorted) grid.appendChild(c);
    if (empty) grid.appendChild(empty);
  }
  q.addEventListener('input', apply);
  if (sort) sort.addEventListener('change', reorder);
  const p = new URLSearchParams(location.search).get('q');
  if (p) { q.value = p; apply(); }
})();
