// Compiles the repo presentations into JSON used by tools/build.js.
//   English : data/articles/*.txt        -> data/articles_en.json
//   Others  : data/articles/<lang>/*.txt -> data/articles_<lang>.json   (lang = fr, es, de, ar)
// Entry format (blank line between entries):
//   @owner/repo
//   ~ one-line description           (translations only)
//   Intro paragraph
//   - feature
//   > Best for: ...                  (translations may use "> " followed by the text)
const fs = require('fs'), path = require('path');
const { LANGS } = require('./i18n');
const ROOT = path.join(__dirname, '..'), DIR = path.join(ROOT, 'data', 'articles');
const active = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'all.json'), 'utf8')).filter(r => r.status === 'ok' && !r.flag);

function parse(dir) {
  const out = {};
  if (!fs.existsSync(dir)) return out;
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.txt')).sort()) {
    for (const block of fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r/g, '').split(/\n(?=@)/)) {
      const lines = block.trim().split('\n').filter(Boolean);
      if (!lines[0] || !lines[0].startsWith('@')) continue;
      const intro = [], features = []; let best = '', short = '';
      for (const l of lines.slice(1)) {
        if (l.startsWith('- ')) features.push(l.slice(2).trim());
        else if (l.startsWith('~ ')) short = l.slice(2).trim();
        else if (l.startsWith('>')) best = l.replace(/^>\s*(Best for:)?\s*/, '').trim();
        else intro.push(l.trim());
      }
      out[lines[0].slice(1).trim()] = { ...(short ? { short } : {}), intro: intro.join(' '), features, best };
    }
  }
  return out;
}

for (const L of LANGS) {
  const data = parse(L === 'en' ? DIR : path.join(DIR, L));
  fs.writeFileSync(path.join(ROOT, 'data', `articles_${L}.json`), JSON.stringify(data, null, 1));
  const missing = active.filter(r => !data[r.repo]).length;
  console.log(`${L}: ${Object.keys(data).length} articles${missing ? ` (${missing} published repos still without one)` : ''}`);
}
