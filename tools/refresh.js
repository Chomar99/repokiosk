// Refreshes stars, license, topics, homepage and status of every repo in data/all.json from github.com.
// Usage: node tools/refresh.js
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', 'data', 'all.json');
const all = JSON.parse(fs.readFileSync(FILE, 'utf8'));

async function check(r) {
  try {
    const res = await fetch(`https://github.com/${r.repo}`, { headers: { 'User-Agent': 'Mozilla/5.0 repo-directory' }, redirect: 'follow' });
    if (res.status === 404) { r.status = 'dead'; return; }
    if (res.status === 451) { r.status = 'http_451'; return; }
    if (!res.ok) return; // keep previous data on temporary errors (429, 5xx)
    const h = await res.text();
    const stars = h.match(/"stargazerCount":(\d+)/);
    if (stars) r.stars = +stars[1];
    const lic = h.match(/"spdxId":"([^"]+)"/);
    if (lic) r.license = lic[1];
    const home = h.match(/<a class="text-bold prc-Link-Link[^"]*" data-component="Link" href="(https?:\/\/[^"]+)"/);
    if (home) r.homepage = home[1];
    const topics = [...new Set([...h.matchAll(/href="\/topics\/([a-z0-9-]+)"/g)].map(m => m[1]))];
    if (topics.length) r.topics = topics;
    const moved = new URL(res.url).pathname.replace(/^\//, '').split('/').slice(0, 2).join('/');
    if (moved && moved.toLowerCase() !== r.repo.toLowerCase()) {
      r.old_repo = r.repo; r.repo = moved; r.url = `https://github.com/${moved}`;
      [r.owner, r.name] = moved.split('/');
    }
    r.status = 'ok';
    r.checked = new Date().toISOString().slice(0, 10);
  } catch { /* network error: keep previous data */ }
}

(async () => {
  const todo = all.filter(r => r.status === 'ok' || r.status === 'http_451');
  let i = 0, done = 0;
  async function worker() {
    while (i < todo.length) {
      await check(todo[i++]);
      if (++done % 50 === 0) console.log(`${done}/${todo.length}`);
      await new Promise(r => setTimeout(r, 400));
    }
  }
  await Promise.all([worker(), worker(), worker()]);
  fs.writeFileSync(FILE, JSON.stringify(all, null, 2));
  console.log(`Refreshed ${todo.length} repos.`);
})();
