// Static site generator for RepoKiosk (multilingual).
// Reads data/all.json, data/descriptions_en.json, data/articles_<lang>.json, site.config.json
// and writes every language to public/ (English at the root, others under /fr/, /es/, /de/, /ar/).
// Usage: node tools/build.js   (or npm run build, which compiles the articles first)
const fs = require('fs');
const path = require('path');
const { LANGS, T, CAT_I18N, PAGES } = require('./i18n');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'public');
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.config.json'), 'utf8'));
const all = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'all.json'), 'utf8'));
const en = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'descriptions_en.json'), 'utf8'));
const readJSON = f => fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {};
const ART = Object.fromEntries(LANGS.map(l => [l, readJSON(path.join(ROOT, 'data', `articles_${l}.json`))]));

const SITE = cfg.siteUrl.replace(/\/$/, '');
const BASE = (cfg.basePath || '').replace(/\/$/, '');
const NAME = cfg.siteName;
const YEAR = new Date().getFullYear();
const TODAY = new Date().toISOString().slice(0, 10);

// ---------- categories (English source + matching rules) ----------
const CATS = [
  { slug: 'ai-agents-skills', title: 'AI agents & skills', name: 'AI agents & skills', re: /\b(claude|codex|cursor|skill|skills|agent|agents|agentic|antigravity|hermes|prompt|prompts)\b/i,
    intro: 'Open-source AI agents, coding assistants, Claude Code and Codex skills, plugins and agent frameworks you can run, extend and self-host.' },
  { slug: 'mcp-servers', title: 'MCP servers', name: 'MCP servers', re: /\bmcp\b/i,
    intro: 'Model Context Protocol (MCP) servers and gateways that connect AI assistants like Claude, ChatGPT and Cursor to your tools, apps and data.' },
  { slug: 'security-osint', title: 'security & OSINT tools', name: 'Security & OSINT', re: /(cybersecurity|security|osint|forensics|firewall|pentest|penetration|red team|red-team|bug bounty|bug hunting|spyware|vulnerabilit|exfiltration)/i,
    intro: 'Open-source security, OSINT, forensics and authorized penetration-testing tools.' },
  { slug: 'video-audio-3d', title: 'video, audio & 3D tools', name: 'Video, audio & 3D', re: /(video|audio|music|speech|voice|whisper|tts|ffmpeg|\b3d\b|blender|mesh|motion|image|photo|watermark|subtitle|reel|shorts|record|camera|animation|font)/i,
    intro: 'Free and open-source tools for video editing, screen recording, AI voice, music, image generation, animation and 3D.' },
  { slug: 'llms-models', title: 'LLMs & AI models', name: 'LLMs & models', re: /\b(llm|llms|gguf|ollama|model|models|ocr|inference|openvino|local-ai|local-llm|vlm|fine-tun\w*|transformers)\b/i,
    intro: 'Open-source large language models, local inference engines, OCR and machine-learning tooling you can run on your own hardware.' },
  { slug: 'windows-mac-apps', title: 'Windows & Mac apps', name: 'Windows & Mac apps', re: /\b(windows|macos|mac|desktop|tray|menu bar|explorer|file manager|clipboard|tiling)\b/i,
    intro: 'Free, open-source desktop apps and utilities for Windows and macOS.' },
  { slug: 'developer-tools', title: 'developer tools', name: 'Developer tools', re: /\b(cli|terminal|ide|editor|devtools|developer|sdk|framework|api|typescript|rust|golang|python|emulator|testing|git|docker|kubernetes|database)\b/i,
    intro: 'Developer tools, frameworks, CLIs, editors and libraries loved by the open-source community.' },
  { slug: 'self-hosted', title: 'self-hosted apps', name: 'Self-hosted', re: /(self-hosted|selfhosted|self-host|homelab|home assistant|home-assistant|docker|jellyfin|plex)/i,
    intro: 'Self-hosted alternatives to popular cloud services: keep your data on your own server.' },
  { slug: 'productivity', title: 'productivity apps', name: 'Productivity', re: /(productivity|notes|notion|docs|todo|task|knowledge|markdown|document|pdf|calendar|wiki|crm|email|mail)/i,
    intro: 'Open-source productivity apps: notes, knowledge bases, documents, PDFs, email, CRM and task management.' },
  { slug: 'finance-trading', title: 'finance & trading tools', name: 'Finance & trading', re: /(trading|invest|stock|finance|crypto|hedge|market)/i,
    intro: 'Open-source finance, investing and trading tools, backtesting engines and market data platforms.' },
  { slug: 'games-emulation', title: 'games & emulators', name: 'Games & emulation', re: /(game|gaming|emulat|ps4|ps5|xbox|switch|decomp|gta|minecraft|skyrim|steam)/i,
    intro: 'Open-source game engines, emulators, mods and gaming tools.' },
  { slug: 'mobile', title: 'mobile apps', name: 'Mobile', re: /\b(android|ios|iphone|ipad|apk|phone)\b/i,
    intro: 'Open-source apps and tools for Android, iPhone and iPad.' },
  { slug: 'seo-web', title: 'SEO & web tools', name: 'SEO & web', re: /\b(seo|website|websites|landing|web design|awwwards|css|ui|analytics|backlink\w*)\b/i,
    intro: 'Open-source SEO tools, web analytics, UI libraries and website builders.' },
];
const OTHER = { slug: 'other', title: 'tools', name: 'Other', intro: 'More useful open-source projects that do not fit a single category.' };
// localized category fields
const catName = (c, L) => L === 'en' ? c.name : CAT_I18N[c.slug][L][0];
const catTitle = (c, L) => L === 'en' ? c.title : CAT_I18N[c.slug][L][1];
const catIntro = (c, L) => L === 'en' ? c.intro : CAT_I18N[c.slug][L][2];

// ---------- data ----------
const repos = all
  .filter(r => r.status === 'ok')
  .filter(r => !(cfg.excludeFlagged && r.flag))
  .map(r => {
    const short = en[r.repo] || r.short_en || r.description || '';
    const hay = [r.repo, short, r.description, (r.topics || []).join(' ')].join(' ');
    let cats = CATS.filter(c => c.re.test(hay));
    if (!cats.length) cats = [OTHER];
    const desc = (r.description || '').replace(/\s+-\s+[\w.-]+\/[\w.-]+\s*$/, '').replace(/\s*Contribute to [\w.-]+\/[\w.-]+ development by creating an account on GitHub\.?/, '').trim();
    return {
      repo: r.repo, owner: r.owner, name: r.name, url: r.url, stars: r.stars || 0, license: r.license,
      homepage: r.homepage && !/github\.com/.test(r.homepage) ? r.homepage : null,
      topics: (r.topics || []).slice(0, 8), short, desc, cats,
      slug: (r.owner + '--' + r.name).toLowerCase().replace(/[^a-z0-9._-]+/g, '-'),
    };
  })
  .sort((a, b) => b.stars - a.stars);

const byCat = new Map();
for (const r of repos) for (const c of r.cats) { if (!byCat.has(c.slug)) byCat.set(c.slug, []); byCat.get(c.slug).push(r); }
const catList = [...CATS, OTHER].filter(c => byCat.has(c.slug));

// a repo page exists "for real" in a language when its presentation is translated
const translated = (r, L) => L === 'en' ? !!ART.en[r.repo] : !!(ART[L][r.repo] && ART[L][r.repo].intro);
const art = (r, L) => (translated(r, L) ? ART[L][r.repo] : ART.en[r.repo]) || null;
const shortOf = (r, L) => (L !== 'en' && ART[L][r.repo] && ART[L][r.repo].short) || r.short;

// ---------- helpers ----------
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// logo: the last capitalised word is highlighted (RepoKiosk -> Repo + <b>Kiosk</b>)
const logoName = (m => m ? esc(m[1]) + '<b>' + esc(m[2]) + '</b>' : esc(NAME))(NAME.match(/^(.+?)([A-Z][a-z]+)$/));
const fmt = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.0', '') + 'M' : n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace('.0', '') + 'k' : String(n);
const pre = L => L === 'en' ? '' : '/' + L;
const uL = (L, p) => BASE + pre(L) + p;          // site-relative link in language L
const absL = (L, p) => SITE + BASE + pre(L) + p; // absolute URL in language L
const clip = (s, n) => s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s;
const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
const GH_SVG = '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.34c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.72 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 014 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
const MOON = '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg>';
const SUN = '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg>';
const SUGGEST = JSON.stringify(Object.fromEntries(LANGS.map(l => [l, T[l].suggest])));
const THEME_INIT = `(function(){var t;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light')t='dark';document.documentElement.dataset.theme=t})();window.RR_SUGGEST=${SUGGEST};`;

// pathname is language-neutral ("/repo/x/"); avail = languages where this page is a real translation
function layout(L, { title, description, pathname, body, jsonld = [], noindex = false, avail = LANGS }) {
  const t = T[L];
  const adsense = cfg.adsenseClient
    ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(cfg.adsenseClient)}" crossorigin="anonymous"></script>` : '';
  const alternates = noindex ? '' : [...avail.map(l => `<link rel="alternate" hreflang="${l}" href="${absL(l, pathname)}">`),
    avail.includes('en') ? `<link rel="alternate" hreflang="x-default" href="${absL('en', pathname)}">` : ''].join('\n');
  const langMenu = `<details class="lang"><summary class="icon-btn" aria-label="${esc(t.language)}">${GLOBE}<span>${L.toUpperCase()}</span></summary><div class="menu">${
    LANGS.map(l => `<a hreflang="${l}" lang="${l}" class="${l === L ? 'on' : ''}" href="${uL(l, pathname)}">${esc(T[l].name)}<small>${l}</small></a>`).join('')}</div></details>`;
  return `<!DOCTYPE html>
<html lang="${L}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${absL(L, pathname)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : ''}
${alternates}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(NAME)}">
<meta property="og:locale" content="${L}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${absL(L, pathname)}">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#0b0d12">
<script>${THEME_INIT}</script>
<link rel="icon" href="${BASE}/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${BASE}/assets/style.css">
${adsense}
${jsonld.map(j => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
</head>
<body>
<header class="top"><div class="wrap">
  <a class="logo" href="${uL(L, '/')}"><span class="dot"></span><span>${logoName}</span></a>
  <nav class="links"><a href="${uL(L, '/categories/')}">${t.nav.categories}</a><a href="${uL(L, '/about/')}">${t.nav.about}</a><a href="${uL(L, '/contact/')}">${t.nav.submit}</a></nav>
  <div class="tools">${langMenu}<button class="icon-btn theme-btn" id="theme" type="button" aria-label="${esc(t.theme)}" title="${esc(t.theme)}">${MOON}${SUN}</button></div>
</div></header>
${body}
<footer><div class="wrap">
  <nav><a href="${uL(L, '/')}">${t.nav.home}</a><a href="${uL(L, '/categories/')}">${t.nav.categories}</a><a href="${uL(L, '/about/')}">${t.nav.about}</a><a href="${uL(L, '/contact/')}">${t.nav.contact}</a><a href="${uL(L, '/privacy/')}">${t.nav.privacy}</a><a href="${uL(L, '/terms/')}">${t.nav.terms}</a></nav>
  © ${YEAR} ${esc(NAME)} · ${t.footer}
</div></footer>
<script src="${BASE}/assets/app.js" defer></script>
</body>
</html>`;
}

function card(L, r, headingTag = 'h3') {
  const t = T[L];
  const short = shortOf(r, L);
  const search = [r.repo, short, r.short, r.desc, r.topics.join(' '), r.cats.map(c => catName(c, L) + ' ' + c.name).join(' ')].join(' ').toLowerCase();
  const page = uL(L, '/repo/' + r.slug + '/');
  return `<article class="card" data-search="${esc(search)}" data-stars="${r.stars}" data-name="${esc(r.name.toLowerCase())}">
  <div class="head">
    <img loading="lazy" width="40" height="40" src="https://github.com/${esc(r.owner)}.png?size=80" alt="${esc(r.owner)} avatar">
    <div class="t"><${headingTag}><a href="${page}">${esc(r.name)}</a></${headingTag}><div class="own">${esc(r.owner)}</div></div>
    <span class="stars" title="${r.stars.toLocaleString(t.locale)} ${esc(t.stars)}">★ ${fmt(r.stars)}</span>
  </div>
  <p class="desc" dir="auto">${esc(short)}</p>
  <div class="tags"><a class="cat" href="${uL(L, '/category/' + r.cats[0].slug + '/')}">${esc(catName(r.cats[0], L))}</a>${r.topics.slice(0, 4).map(x => `<span class="tag">#${esc(x)}</span>`).join('')}</div>
  <div class="foot">
    <span class="lic">${esc(r.license || '')}</span>
    <div class="btns">
      ${r.homepage ? `<a class="btn" href="${esc(r.homepage)}" target="_blank" rel="noopener nofollow">${t.website} ↗</a>` : ''}
      <a class="btn" href="${page}">${t.details}</a>
      <a class="btn gh" href="${esc(r.url)}" target="_blank" rel="noopener">${GH_SVG}${t.github}</a>
    </div>
  </div>
</article>`;
}

function listing(L, list) {
  const t = T[L];
  return `<div class="toolbar">
    <span class="count" id="count">${(list.length === 1 ? t.one : t.many).replace('{n}', list.length)}</span>
    <div class="right"><select id="sort" aria-label="${esc(t.sort)}"><option value="stars">${t.sortStars}</option><option value="name">${t.sortName}</option></select></div>
  </div>
  <main class="grid" id="grid" data-one="${esc(t.one)}" data-many="${esc(t.many)}">
${list.map(r => card(L, r)).join('\n')}
<div class="empty" id="empty" hidden>${t.empty}</div>
  </main>`;
}

const searchBox = (L, ph) => `<div class="search">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
    <input id="q" type="search" placeholder="${esc(ph)}" autocomplete="off" aria-label="${esc(T[L].searchLabel)}">
  </div>`;

const chips = (L, active) => `<div class="cats">${catList.map(c => `<a class="chip ${active === c.slug ? 'on' : ''}" href="${uL(L, '/category/' + c.slug + '/')}">${esc(catName(c, L))} <span class="n">${byCat.get(c.slug).length}</span></a>`).join('')}</div>`;

// ---------- write ----------
const sitemap = [];
function write(L, pathname, html, priority = 0.6) {
  const rel = (pre(L) + pathname).replace(/^\//, '');
  const file = path.join(OUT, rel, pathname.endsWith('/') ? 'index.html' : '');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  if (priority > 0) sitemap.push({ loc: absL(L, pathname), priority });
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
fs.copyFileSync(path.join(ROOT, 'src', 'style.css'), path.join(OUT, 'assets', 'style.css'));
fs.copyFileSync(path.join(ROOT, 'src', 'app.js'), path.join(OUT, 'assets', 'app.js'));
fs.writeFileSync(path.join(OUT, 'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4ade80"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs><rect width="32" height="32" rx="8" fill="url(#g)"/></svg>`);

const totalStars = repos.reduce((s, r) => s + r.stars, 0);
const stats = Object.fromEntries(LANGS.map(l => [l, 0]));

for (const L of LANGS) {
  const t = T[L];
  const crumbHome = { '@type': 'ListItem', position: 1, name: t.nav.home, item: absL(L, '/') };

  // Home
  write(L, '/', layout(L, {
    title: `${NAME} — ${t.tagline}`,
    description: t.homeDesc(repos.length),
    pathname: '/',
    jsonld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: NAME, url: absL(L, '/'), inLanguage: L,
      potentialAction: { '@type': 'SearchAction', target: absL(L, '/') + '?q={search_term_string}', 'query-input': 'required name=search_term_string' } }],
    body: `<section class="hero"><div class="wrap">
  <h1>${t.homeH1}</h1>
  <p>${t.homeP}</p>
  ${searchBox(L, t.searchHome)}
  <div class="stats"><div><strong>${repos.length}</strong>${t.statTools}</div><div><strong>${fmt(totalStars)}</strong>${t.statStars}</div><div><strong>${catList.length}</strong>${t.statCats}</div></div>
</div></section>
<div class="wrap">
  ${chips(L, null)}
  ${listing(L, repos)}
</div>`,
  }), 1.0);

  // Categories index
  write(L, '/categories/', layout(L, {
    title: `${t.catsTitle} — ${NAME}`,
    description: t.catsDesc(catList.map(c => catName(c, L)).join(', ')),
    pathname: '/categories/',
    body: `<section class="hero small"><div class="wrap"><h1>${t.catsH1}</h1><p>${t.catsP(catList.length)}</p></div></section>
<div class="wrap"><div class="grid">${catList.map(c => {
      const top = byCat.get(c.slug).slice(0, 3).map(r => esc(r.name)).join(', ');
      const n = byCat.get(c.slug).length;
      return `<a class="card" href="${uL(L, '/category/' + c.slug + '/')}"><div class="head"><div class="t"><h2>${esc(catName(c, L))}</h2><div class="own">${(n === 1 ? t.one : t.many).replace('{n}', n)}</div></div></div><p class="desc">${esc(catIntro(c, L))}</p><div class="tags"><span class="tag">${t.top}: ${top}</span></div></a>`;
    }).join('')}</div></div>`,
  }), 0.9);

  // Category pages
  for (const c of catList) {
    const list = byCat.get(c.slug);
    const ct = catTitle(c, L), ci = catIntro(c, L);
    write(L, `/category/${c.slug}/`, layout(L, {
      title: `${t.catTitle(ct, YEAR)} — ${NAME}`,
      description: clip(t.catDesc(ci, list.length, list.slice(0, 4).map(r => r.name).join(', ')), 158),
      pathname: `/category/${c.slug}/`,
      jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: t.itemList(ct),
        itemListElement: list.slice(0, 50).map((r, i) => ({ '@type': 'ListItem', position: i + 1, url: absL(L, '/repo/' + r.slug + '/'), name: r.name })) },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [crumbHome,
        { '@type': 'ListItem', position: 2, name: catName(c, L), item: absL(L, `/category/${c.slug}/`) }] }],
      body: `<section class="hero small"><div class="wrap">
  <h1>${t.catH1(esc(ct))}</h1>
  <p>${esc(t.catP(ci, list.length))}</p>
  ${searchBox(L, t.filter(catName(c, L)))}
</div></section>
<div class="wrap">
  ${chips(L, c.slug)}
  ${listing(L, list)}
</div>`,
    }), 0.8);
  }

  // Repo pages
  for (const r of repos) {
    const ok = translated(r, L);
    if (ok) stats[L]++;
    const a = art(r, L);
    const short = shortOf(r, L);
    const avail = LANGS.filter(l => translated(r, l));
    const related = (byCat.get(r.cats[0].slug) || []).filter(x => x.repo !== r.repo).slice(0, 6);
    const lic = r.license ? esc(r.license) : '';
    const ghLink = `<a href="${esc(r.url)}" target="_blank" rel="noopener">${t.ghRepo}</a>`;
    const webLink = r.homepage ? `<a href="${esc(r.homepage)}" target="_blank" rel="noopener nofollow">${t.webLink}</a>` : '';
    write(L, `/repo/${r.slug}/`, layout(L, {
      title: clip(`${r.name}: ${short}`, 62) + ` | ${NAME}`,
      description: clip(`${a ? a.intro : short} ${t.repoDescTail(r.owner, r.stars.toLocaleString(t.locale), r.license)}`, 158),
      pathname: `/repo/${r.slug}/`,
      noindex: !ok,
      avail,
      jsonld: [{ '@context': 'https://schema.org', '@type': 'SoftwareSourceCode', name: r.name, description: short, inLanguage: L,
        codeRepository: r.url, url: absL(L, `/repo/${r.slug}/`), author: { '@type': 'Person', name: r.owner },
        ...(r.license ? { license: `https://spdx.org/licenses/${r.license}.html` } : {}), keywords: r.topics.join(', ') },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [crumbHome,
        { '@type': 'ListItem', position: 2, name: catName(r.cats[0], L), item: absL(L, `/category/${r.cats[0].slug}/`) },
        { '@type': 'ListItem', position: 3, name: r.name, item: absL(L, `/repo/${r.slug}/`) }] }],
      body: `<div class="wrap narrow">
  <div class="crumbs"><a href="${uL(L, '/')}">${t.nav.home}</a> › <a href="${uL(L, '/category/' + r.cats[0].slug + '/')}">${esc(catName(r.cats[0], L))}</a> › <bdi>${esc(r.name)}</bdi></div>
  <article class="detail">
    <div class="top"><img width="72" height="72" src="https://github.com/${esc(r.owner)}.png?size=144" alt="${esc(r.owner)} avatar">
      <div><h1><bdi>${esc(r.name)}</bdi></h1><div class="own">${t.by} <bdi>${esc(r.owner)}</bdi></div></div></div>
    <p class="lead"${ok ? "" : " lang=\"en\" dir=\"ltr\""}>${esc(short)}</p>
    <div class="facts">
      <div class="fact"><strong>★ ${r.stars.toLocaleString(t.locale)}</strong>${t.stars}</div>
      ${r.license ? `<div class="fact"><strong>${lic}</strong>${t.license}</div>` : ''}
      <div class="fact"><strong><bdi>${esc(r.owner)}</bdi></strong>${t.maintainer}</div>
      <div class="fact"><strong>${r.cats.map(c => `<a href="${uL(L, '/category/' + c.slug + '/')}">${esc(catName(c, L))}</a>`).join(', ')}</strong>${t.categories}</div>
    </div>
    <div class="prose"${a && !ok ? ' lang="en" dir="ltr"' : ''}>
      ${a ? `<h2>${esc(t.whatIs(r.name))}</h2>
      <p>${esc(a.intro)}</p>
      <h2>${t.features}</h2>
      <ul class="features">${a.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
      <h2>${t.whoFor}</h2>
      <p>${esc(cap(a.best))}</p>` : ''}
    </div>
    <div class="cta">
      <div><strong>${esc(t.ready(r.name))}</strong><span>${t.readySub}</span></div>
      <div class="actions">
        <a class="btn gh big" href="${esc(r.url)}" target="_blank" rel="noopener">${GH_SVG}${t.viewGh}</a>
        ${r.homepage ? `<a class="btn big" href="${esc(r.homepage)}" target="_blank" rel="noopener nofollow">${t.site} ↗</a>` : ''}
      </div>
    </div>
    <div class="prose">
      ${r.desc && r.desc !== r.short ? `<h2>${t.authors}</h2><p lang="en" dir="auto">${esc(r.desc)}</p>` : ''}
      <h2>${esc(t.howGet(r.name))}</h2>
      <p>${t.howGetText(esc(r.name), lic, ghLink, webLink)}</p>
      ${r.topics.length ? `<h2>${t.topics}</h2><div class="tags">${r.topics.map(x => `<a class="tag" href="${uL(L, '/?q=' + encodeURIComponent(x))}">#${esc(x)}</a>`).join('')}</div>` : ''}
    </div>
  </article>
  ${related.length ? `<section class="related"><h2>${esc(t.similar(catName(r.cats[0], L)))}</h2><div class="grid">${related.map(x => card(L, x)).join('')}</div></section>` : ''}
</div>`,
    }), ok ? 0.6 : 0);
  }

  // Static pages
  const ctx = { NAME: esc(NAME), SITE: esc(SITE), email: esc(cfg.contactEmail), today: TODAY, link: p => uL(L, p) };
  for (const key of ['about', 'contact', 'privacy', 'terms']) {
    const [ti, d, html] = PAGES[L][key](ctx);
    write(L, `/${key}/`, layout(L, { title: `${ti} — ${NAME}`, description: d, pathname: `/${key}/`,
      body: `<div class="wrap narrow page">${html}</div>` }), 0.3);
  }
}

// 404 (English shell; the language menu still works)
const nf = T.en.notFound;
fs.writeFileSync(path.join(OUT, '404.html'), layout('en', { title: `${nf[0]} — ${NAME}`, description: nf[0], pathname: '/', noindex: true,
  body: `<div class="wrap narrow page"><h1>${nf[0]}</h1><p>${nf[1]} <a href="${uL('en', '/')}">${nf[2]}</a>.</p></div>` }));

// sitemap, robots, ads.txt
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map(p => `  <url><loc>${p.loc}</loc><lastmod>${TODAY}</lastmod><priority>${p.priority.toFixed(1)}</priority></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE + BASE}/sitemap.xml\n`);
if (cfg.adsenseClient) fs.writeFileSync(path.join(OUT, 'ads.txt'), `google.com, ${cfg.adsenseClient.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`);
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');

console.log(`Built ${LANGS.length} languages, ${sitemap.length} indexable URLs -> public/`);
console.log('Translated repo pages: ' + LANGS.map(l => `${l} ${stats[l]}/${repos.length}`).join(' · '));
if (cfg.excludeFlagged) console.log(`Excluded ${all.filter(r => r.status === 'ok' && r.flag).length} flagged repos (excludeFlagged=true).`);
