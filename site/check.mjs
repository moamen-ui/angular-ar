// After a build: every content page is in dist/, no <docs- tag is left, internal links and #ids exist.
import fs from 'node:fs';
import path from 'node:path';
const D = path.join(import.meta.dirname, 'dist'), pages = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'pages.json')));
const base = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'src/.vitepress/data.json'))).base;
const content = fs.readdirSync(path.join(import.meta.dirname, '../content'), {recursive: true}).filter((f) => f.endsWith('.md')).length;
const missing = pages.filter((p) => !fs.existsSync(path.join(D, p)));
const html = fs.readdirSync(D, {recursive: true}).filter((f) => f.endsWith('.html'));
const text = new Map(html.map((f) => [f, fs.readFileSync(path.join(D, f), 'utf8')]));
const ids = new Map([...text].map(([f, t]) => [f, new Set([...t.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
const tags = html.filter((f) => /<\/?docs-/.test(text.get(f)));
const deadPages = new Set(), deadIds = new Set(), external = new Set();
const target = (p) => [p + '.html', path.posix.join(p, 'index.html'), p].find((x) => text.has(x) || (x === p && p && fs.existsSync(path.join(D, p)) && fs.statSync(path.join(D, p)).isFile()));
for (const [f, t] of text) {
  for (const m of t.matchAll(/<(?:a|img)\s[^>]*?(?:href|src)="([^"]+)"/g)) {
    const [p, id] = m[1].replace(/&amp;/g, '&').split('#');
    let to = f;
    if (p) { if (!p.startsWith(base)) { if (p.startsWith('/')) deadPages.add(`${f} -> ${p}`); continue; } to = target(decodeURI(p.slice(base.length)).replace(/\/$/, '')); }
    if (!to) deadPages.add(`${f} -> ${p}`);
    else if (id && ids.has(to) && !ids.get(to).has(decodeURIComponent(id))) deadIds.add(`${f} -> ${to}#${id}`);
  }
  for (const m of t.matchAll(/<(?:script|img|iframe|link|source|video)\s[^>]*?(?:src|href)="(https?:[^"]+)"/g)) external.add(`${f}: ${m[1]}`);
}
console.log(`content pages: ${content}, expected: ${pages.length}, in dist: ${pages.length - missing.length}, all html: ${html.length}`);
for (const [k, v] of Object.entries({missing, 'pages with a docs- tag': tags, 'dead links': [...deadPages], 'external requests': [...external], 'missing #ids': [...deadIds]})) console.log(`${k}: ${v.length}${v.length ? '\n  ' + v.slice(0, 40).join('\n  ') : ''}`);
process.exit(missing.length || tags.length || deadPages.size || content !== pages.length ? 1 : 0);
