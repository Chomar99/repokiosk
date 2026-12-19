// Prints an English batch with each repo's one-line description, as a source for translation.
// Usage: node tools/print-batch.js b01
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const en = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'descriptions_en.json'), 'utf8'));
const all = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'all.json'), 'utf8')).map(r => [r.repo, r]));
const txt = fs.readFileSync(path.join(ROOT, 'data', 'articles', process.argv[2] + '.txt'), 'utf8').replace(/\r/g, '');
for (const block of txt.split(/\n(?=@)/)) {
  const repo = block.trim().split('\n')[0].slice(1).trim();
  const r = all[repo] || {};
  if (r.flag) continue;
  console.log(block.trim().replace(/^(@.*)$/m, `$1\n~ ${en[repo] || r.short_en || ''}`) + '\n');
}
