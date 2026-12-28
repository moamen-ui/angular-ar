// Turns the translated Angular docs (../content) into a VitePress source folder (src/, generated).
import fs from 'node:fs';
import path from 'node:path';
import {stripTypeScriptTypes} from 'node:module';

const SITE = import.meta.dirname, ROOT = path.dirname(SITE), OUT = path.join(SITE, 'src');
const CONTENT = path.join(ROOT, 'content'), ORIGIN = path.join(ROOT, 'origin'), UP = path.join(ROOT, 'upstream');
const BASE = ('/' + (process.env.BASE ?? '/angular-ar/').replace(/^\/+|\/+$/g, '') + '/').replace('//', '/');
const COMMIT = fs.readFileSync(path.join(ROOT, 'UPSTREAM_COMMIT'), 'utf8').trim();
const read = (f) => fs.readFileSync(f, 'utf8');
const problems = new Map(); // kind -> Set of names
const report = (kind, name) => (problems.get(kind) ?? problems.set(kind, new Set()).get(kind)).add(name);
const esc = (s) => s.replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/\{\{/g, '&#123;&#123;');

// ---------- pages and navigation ----------
const files = fs.readdirSync(CONTENT, {recursive: true}).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)).sort();
const h1 = (c) => {
  const t = read(path.join(CONTENT, c + '.md'));
  const m = t.match(/<docs-decorative-header[^>]*?title="([^"]+)"/) ?? t.match(/^# +(.+)$/m);
  return m ? m[1].replace(/\{#.*?\}/, '').replace(/`/g, '').trim() : path.basename(c);
};
const routesOf = (dir) => files.filter((f) => path.dirname(f) === dir).map((c) => {
  const name = path.basename(c), title = h1(c);
  return {label: title.startsWith(name) ? title : /^NG/.test(name) ? `${name}: ${title}` : title, path: c, contentPath: c};
});
const tutorial = (name) => {
  const base = `tutorials/${name}`, num = (f) => parseInt(f.split('/')[3]);
  const steps = files.filter((f) => f.startsWith(base + '/steps/')).sort((a, b) => num(a) - num(b));
  return {label: h1(`${base}/intro/README`), path: base, contentPath: `${base}/intro/README`,
    children: steps.map((c) => ({label: h1(c), path: `${base}/${c.split('/')[3]}`, contentPath: c}))};
};
globalThis.__nav = {
  isDevMode: () => false, API_MANIFEST_JSON: [],
  ERRORS_NAV_DATA: routesOf('reference/errors').filter((r) => /\/NG/.test(r.path)),
  EXT_DIAGNOSTICS_NAV_DATA: routesOf('reference/extended-diagnostics').filter((r) => /\/NG/.test(r.path)),
  FIRST_APP_TUTORIAL_NAV_DATA: tutorial('first-app'), LEARN_ANGULAR_TUTORIAL_NAV_DATA: tutorial('learn-angular'),
  DEFERRABLE_VIEWS_TUTORIAL_NAV_DATA: tutorial('deferrable-views'), SIGNALS_TUTORIAL_NAV_DATA: tutorial('signals'),
  SIGNAL_FORMS_TUTORIAL_NAV_DATA: tutorial('signal-forms'),
};
const navSrc = read(path.join(ROOT, 'app/adev/src/app/routing/navigation-entries/index.ts')).replace(/^import .*$/gm, '');
const nav = await import('data:text/javascript;base64,' + Buffer.from(
  `const {${Object.keys(globalThis.__nav)}} = globalThis.__nav;\n` + stripTypeScriptTypes(navSrc)).toString('base64'));

const urlOf = new Map(); // content path -> page address
const walk = (items, fn) => items.forEach((i) => { fn(i); if (i.children) walk(i.children, fn); });
walk(nav.ALL_ITEMS, (i) => {
  if (!i.contentPath) return;
  if (!files.includes(i.contentPath)) return report('navigation entry without a content file', i.contentPath);
  if (!urlOf.has(i.contentPath)) urlOf.set(i.contentPath, i.path);
});
for (const f of files) if (!urlOf.has(f)) urlOf.set(f, f.replace(/\/README$/, '/readme'));
const urls = new Set(urlOf.values());
if (urls.size !== files.length) throw new Error('two pages share one address');
// a page that has pages below it becomes folder/index, so that every static host serves it
const isDir = new Set([...urls].filter((u) => [...urls].some((o) => o.startsWith(u + '/'))));
const lower = new Map([...urls].map((u) => [u.toLowerCase(), u]));
for (const [c, u] of urlOf) if (!lower.has(c.toLowerCase())) lower.set(c.toLowerCase(), u);
const pageLink = (u) => '/' + u + (isDir.has(u) ? '/' : '');
const EXTERNAL_SECTIONS = /^(api|cli|playground|press-kit|features|update-guide|update|assets|llms)(\/|$|[-.])/;

function link(target, from) {
  target = target.replace(/^<|>$/g, '');
  if (/^(#|mailto:|[a-z]+:\/\/)/i.test(target)) {
    const own = target.match(/^https:\/\/angular\.dev\/([^?#]+?)\/?(#.*)?$/);
    return own && lower.has(own[1].toLowerCase()) ? pageLink(lower.get(own[1].toLowerCase())) + (own[2] ?? '') : target;
  }
  const [, p, rest] = target.match(/^([^?#]*)(.*)$/s);
  let clean = p.replace(/^(\.?\/)+/, '').replace(/\/+$/, '').replace(/\.md$/, '');
  if (/^\.\.\//.test(clean)) clean = path.posix.join(path.posix.dirname(urlOf.get(from)), clean);
  if (/^(adev\/src\/)?assets\//.test(clean)) return image(clean);
  if (clean === '') return '/' + rest;
  const u = lower.get(clean.toLowerCase());
  if (u) return pageLink(u) + rest.replace(/^\?[^#]*/, '');
  if (!EXTERNAL_SECTIONS.test(clean)) report('link to a page we do not have, sent to angular.dev', clean);
  return 'https://angular.dev/' + clean + rest;
}
const htmlLink = (t, from) => { const l = link(t, from); return esc(l.startsWith('/') ? BASE + l.slice(1) : l); };
function image(src) {
  if (/^(https?:|data:)/.test(src)) return src;
  const rel = src.replace(/^\/+/, '').replace(/^adev\/src\//, '').replace(/[?#].*$/, '');
  const f = path.join(UP, 'adev/src', rel);
  if (!fs.existsSync(f)) { report('image missing upstream', rel); return 'https://angular.dev/' + rel; }
  const to = path.join(OUT, 'public', rel);
  fs.mkdirSync(path.dirname(to), {recursive: true});
  fs.copyFileSync(f, to);
  return '/' + rel;
}

// ---------- heading ids (same rule as ../heading_ids.py) ----------
const slug = (s) => s.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').toLowerCase().trim().replace(/[\s/]/g, '-').replace(/[^\p{L}\p{N}-]/gu, '');
function headings(lines) {
  const found = []; let fence = null;
  lines.forEach((l, i) => {
    const m = l.match(/^\s*(`{3,}|~{3,})/);
    if (m && !fence) { fence = m[1]; return; }
    if (m && m[1][0] === fence[0] && m[1].length >= fence.length) { fence = null; return; }
    if (!fence && /^\s*#{2,6}\s+\S/.test(l)) found.push(i);
  });
  return found;
}
const STEP = /<docs-step\b[^>]*?title=("[^"]*"|'[^']*')/g;
function addHeadingIds(text, c) {
  const ef = path.join(ORIGIN, c + '.md');
  const en = fs.existsSync(ef) ? read(ef) : text;
  const A = text.split('\n'), E = en.split('\n'), ha = headings(A), he = headings(E);
  if (ha.length !== he.length) report('headings differ from the English page', c);
  else ha.forEach((y, k) => {
    if (/\{\s*#/.test(A[y])) return;
    const t = E[he[k]].replace(/^\s*#+\s+/, '').trim(), id = t.match(/\{\s*#([^}\s]+)\s*\}/);
    A[y] = A[y].trimEnd() + ` {#${id ? id[1] : slug(t)}}`;
  });
  const steps = [...en.matchAll(STEP)].map((m) => slug(m[1].slice(1, -1)));
  let k = 0;
  return A.join('\n').replace(STEP, (m) => (steps[k] ? `${m} stepid="${steps[k++]}"` : m));
}

// ---------- code ----------
const parseAttrs = (s) => Object.fromEntries([...s.matchAll(/([\w-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>/]+)))?/g)].map((m) => [m[1], m[2] ?? m[3] ?? m[4] ?? true]));
// "[[3,7], 9]" -> "3-7,9"; a flat pair such as [3,10] is a range only for visibleLines
function ranges(v, pairIsRange) {
  if (typeof v !== 'string') return [];
  let a; try { a = JSON.parse(/^\s*\[/.test(v) ? v : `[${v}]`); } catch { return []; }
  if (pairIsRange && a.length === 2 && a.every(Number.isInteger)) a = [a];
  return a.map((x) => (Array.isArray(x) ? [x[0], x[1] ?? x[0]] : [x, x]));
}
const MARK = /(?:\/\/|\/\*|<!--|#)\s*#?(docregion|enddocregion|docplaster)\b([^*\n]*?)(?:\*\/|-->)?\s*$/;
function region(src, name, where) {
  const out = [], open = new Set(); let plaster = '', gap = false, seen = false;
  for (const l of src.replace(/\r/g, '').split('\n')) {
    const m = l.match(MARK);
    if (m) {
      const names = m[2].replace(/--$/, '').split(',').map((s) => s.trim());
      if (m[1] === 'docplaster') plaster = m[2].trim();
      else if (m[1] === 'docregion') { if (names.includes(name)) { if (seen && plaster && gap) out.push(plaster); open.add(name); seen = true; gap = false; } }
      else if (names.includes(name) || (names[0] === '' && open.size)) { open.delete(name); gap = true; }
      continue;
    }
    if (!name || open.has(name)) out.push(l);
  }
  if (name && !seen) { report('code region missing upstream', `${where}#${name}`); return region(src, '', where); }
  const cut = Math.min(...out.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
  return out.map((l) => l.slice(Number.isFinite(cut) ? cut : 0)).join('\n').replace(/^\n+|\s+$/g, '');
}
const LANGS = {typescript: 'ts', javascript: 'js', mjs: 'js', mts: 'ts', markdown: 'md', txt: 'text', none: 'text', sh: 'shell', conf: 'nginx', 'angular-ts': 'angular-ts', svg: 'xml'};
const langOf = (attrs, src) => {
  const ext = (attrs.path ?? '').split('.').pop();
  let l = attrs.language ?? {ts: /@(Component|Directive)\(/.test(src) ? 'angular-ts' : 'ts', html: 'angular-html'}[ext] ?? (attrs.path ? ext : 'ts');
  return LANGS[l] ?? l;
};

// ---------- markdown ----------
const ALERTS = {NOTE: ['info', 'ملاحظة'], TIP: ['tip', 'نصيحة'], HELPFUL: ['tip', 'معلومة مفيدة'], IMPORTANT: ['warning', 'مهم'], CRITICAL: ['danger', 'تحذير'],
  SUMMARY: ['info', 'ملخص'], TLDR: ['info', 'الخلاصة'], QUESTION: ['info', 'سؤال'], TODO: ['info', 'سيُستكمل لاحقًا']};
const HTML_OK = /^<\/?(a|abbr|b|blockquote|br|code|dd|del|details|div|dl|dt|em|figure|figcaption|h[1-6]|hr|i|img|kbd|li|mark|ol|p|pre|s|small|span|strong|sub|summary|sup|table|tbody|td|th|thead|tr|u|ul)(\s[^<>]*)?\/?>/i;
const S = '\uE000', T = '\uE001', OPEN = '\uE002', CLOSE = '\uE003';

function convert(raw, c) {
  const codes = [], inl = [];
  const putCode = (o) => `${S}F${codes.push(o) - 1}${T}`;
  const inlineRaw = (s) => s.replace(/\uE000C(\d+)\uE001/g, (_, n) => inl[n]);
  const inlineHtml = (s) => esc(s).replace(/\uE000C(\d+)\uE001/g, (_, n) => `<code v-pre>${esc(inl[n].replace(/^`+ ?| ?`+$/g, ''))}</code>`);
  const plain = (s) => inlineRaw(s).replace(/`/g, '');
  let text = addHeadingIds(raw.replace(/\r/g, ''), c);

  // 1. fences
  const lines = text.split('\n'), kept = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^(\s*(?:[-*+] |\d+[.)] )?\s*)(`{3,}|~{3,})\s*([\w+-]*)\s*(.*)$/);
    if (!m || (m[2][0] === '`' && m[4].includes('`'))) { kept.push(lines[i]); continue; }
    const body = []; let j = i + 1;
    while (j < lines.length && !new RegExp(`^\\s*${m[2][0]}{${m[2].length},}\\s*$`).test(lines[j])) body.push(lines[j++]);
    const ws = m[1].length, o = m[4];
    codes.push({lang: LANGS[m[3]] ?? (m[3] || 'text'), code: body.map((l) => l.slice(Math.min(ws, l.match(/^ */)[0].length))).join('\n'),
      header: (o.match(/header:\s*(?:"([^"]*)"|'([^']*)')/) ?? []).slice(1).find(Boolean),
      highlight: ranges((o.match(/highlight:\s*(\[(?:[^[\]]|\[[^\]]*\])*\])/) ?? [])[1]), linenums: /linenums/.test(o),
      mood: /\bprefer\b/.test(o) ? 'prefer' : /\bavoid\b/.test(o) ? 'avoid' : ''});
    kept.push(`${m[1]}${S}F${codes.length - 1}${T}`);
    i = j;
  }
  text = kept.join('\n');

  // 2. <docs-code> and comments, but not where they are mentioned in inline code
  const restoreFences = (s) => s.replace(/\uE000F(\d+)\uE001/g, (_, n) => '```' + codes[n].lang + '\n' + codes[n].code + '\n```');
  text = text.replace(/`[^`\n]*`|<!--[\s\S]*?-->|<docs-code(?![\w-])((?:"[^"]*"|'[^']*'|[^>"'])*?)(?:\/>|>([\s\S]*?)<\/docs-code>)/g, (m, a, body) => {
    if (m[0] === '`') return m;
    if (m.startsWith('<!--')) return '';
    const at = parseAttrs(a);
    let src = restoreFences(body ?? '').replace(/^\s*\n|\s+$/g, '');
    if (at.path) {
      const f = path.join(UP, at.path);
      if (fs.existsSync(f)) src = region(read(f), at.region ?? '', at.path);
      else { report('code file missing upstream', at.path); return `\n\n[${at.header ?? path.basename(at.path)}](https://github.com/angular/angular/blob/${COMMIT}/${at.path})\n\n`; }
    } else src = region(src, '', c);
    let highlight = ranges(at.highlight);
    const vis = ranges(at.visibleLines, true);
    if (vis.length) {
      const all = src.split('\n'), picked = vis.map(([x, y]) => all.slice(x - 1, y).join('\n')).filter(Boolean);
      if (picked.length) { src = region(picked.join('\n'), '', c); highlight = []; }
    }
    return putCode({lang: langOf(at, src), code: src, header: at.header ?? (at.path ? path.basename(at.path) : undefined), highlight, linenums: 'linenums' in at, mood: ''});
  });

  // 3. inline code, stray "<" and "{{"
  text = text.replace(/(?<!`)(`+)(?!`)((?:[^\n]|\n(?!\s*\n))*?[^`])\1(?!`)/g, (m) => `${S}C${inl.push(m) - 1}${T}`);
  text = text.replace(/<[^\s<>]+>|<|\{\{/g, (m, at) => {
    if (m === '{{') return '&#123;&#123;';
    const rest = text.slice(at);
    if (/^<\/?docs-/.test(rest) || HTML_OK.test(rest) || /^<(https?:\/\/|mailto:)[^\s<>]+>$/.test(m)) return m;
    return '&lt;' + m.slice(1);
  });

  // 4. links and images
  text = text.replace(/(!?)\[((?:[^[\]]|\[[^\]]*\])*)\]\(\s*(<[^>]*>|[^\s)]+)((?:\s+(?:"[^"]*"|'[^']*'))?)\s*(?:\{[^}]*\})?\s*\)/g, function md(_, bang, label, to, title) {
    if (!bang) label = label.replace(/(!)\[([^\]]*)\]\(\s*([^\s)]+)\s*\)/g, (_, b, l, t) => `![${l}](${image(t)})`);
    return `${bang}[${label}](${bang ? image(to) : link(to, c)}${title})`;
  });
  text = text.replace(/^(\s*\[[^\]]+\]:\s+)(\S+)/gm, (_, a, to) => a + link(to, c));
  text = text.replace(/<(a|img)\s[^<>]*>/g, (m) => m.replace(/\b(href|src)=(?:"([^"]*)"|'([^']*)')/, (_, k, x, y) => `${k}="${k === 'src' ? BASE + image(x ?? y).replace(/^\//, '') : htmlLink(x ?? y, c)}"`).replace(`="${BASE}http`, '="http'));

  // 5. alerts: a paragraph that starts with NOTE: and so on
  const al = text.split('\n'), withAlerts = [];
  for (let i = 0; i < al.length; i++) {
    const m = al[i].match(/^(\s*)(NOTE|TIP|HELPFUL|IMPORTANT|CRITICAL|SUMMARY|TLDR|QUESTION|TODO): ?(.*)$/);
    if (!m) { withAlerts.push(al[i]); continue; }
    const [type, title] = ALERTS[m[2]];
    withAlerts.push('', `${m[1]}::: ${type} ${title}`, m[1] + m[3]);
    while (i + 1 < al.length && al[i + 1].trim() && !/^\s*<\/?docs-/.test(al[i + 1])) withAlerts.push(al[++i]);
    withAlerts.push(`${m[1]}:::`, '');
  }
  text = withAlerts.join('\n');

  // 6. docs-* components
  const dedent = (s) => {
    s = s.replace(/^([ \t]*\n)+/, '').trimEnd();
    const ls = s.split('\n'), rest = ls.slice(1).filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length);
    const cut = rest.length ? Math.min(...rest) : 99;
    return ls.map((l) => l.slice(Math.min(cut, l.match(/^ */)[0].length))).join('\n');
  };
  const block = (open, body, close) => `${OPEN}${open}\n\n${body}\n\n${CLOSE}${close}`;
  const TAG = /<docs-([a-z-]+)((?:"[^"]*"|'[^']*'|[^>"'])*?)(\/?)>/g;
  let step = 0, title = '';
  function render(s) {
    let out = '', pos = 0; TAG.lastIndex = 0;
    for (let m; (m = TAG.exec(s)); ) {
      const [all, name, a, self] = m; let end = TAG.lastIndex, body = '';
      if (!self) {
        const pair = new RegExp(`<docs-${name}(?![\\w-])(?:"[^"]*"|'[^']*'|[^>"'])*?(/?)>|</docs-${name}>`, 'g');
        pair.lastIndex = end; let depth = 1, x;
        while (depth && (x = pair.exec(s))) { if (x[0][1] === '/') depth--; else if (!x[1]) depth++; }
        if (depth) report('component without an end tag', `${c}: docs-${name}`);
        else { body = s.slice(end, x.index); end = pair.lastIndex; }
      }
      const before = s.slice(pos, m.index), ws = before.match(/(?:^|\n)([ \t]*)$/)?.[1];
      const html = component(name, parseAttrs(a), body);
      out += ws === undefined ? before + '\n\n' : before.slice(0, before.length - ws.length) + '\n';
      out += html.split('\n').map((l) => (l ? (ws ?? '') + l : l)).join('\n') + '\n\n';
      pos = TAG.lastIndex = end;
    }
    return out + s.slice(pos);
  }
  const inner = (b) => { const at = TAG.lastIndex, r = render(dedent(b)); TAG.lastIndex = at; return r; };
  const anchor = (cls, href, label) => `<a class="${cls}" href="${htmlLink(href, c)}"${/^https?:/.test(link(href, c)) ? ' target="_blank" rel="noreferrer"' : ''}>${inlineHtml(label)}</a>`;
  function component(name, at, body) {
    const img = at.imgSrc ?? at.headerImgSrc ?? at.iconImgSrc;
    const picture = img ? `<img class="d-img" alt="" src="${(image(img).startsWith('/') ? BASE : '') + image(img).replace(/^\//, '')}">` : '';
    switch (name) {
      case 'decorative-header': title = at.title; return `# ${inlineRaw(at.title)}\n\n${inner(body)}`;
      case 'callout': {
        const [type] = 'critical' in at ? ['danger'] : 'important' in at ? ['warning'] : ['tip'];
        return block(`<div class="custom-block ${type}"><p class="custom-block-title">${inlineHtml(at.title ?? 'معلومة مفيدة')}</p>`, inner(body), '</div>');
      }
      case 'pill-row': return `<div class="d-pills">${[...body.matchAll(TAG)].map((p) => parseAttrs(p[2])).map((p) => anchor('d-pill', p.href ?? '#', p.title ?? '')).join('')}</div>`;
      case 'pill': return `<div class="d-pills">${anchor('d-pill', at.href ?? '#', at.title ?? '')}</div>`;
      case 'card-container': return block('<div class="d-cards">', inner(body), '</div>');
      case 'card': case 'nav-card': {
        const t = at.title ?? at.headerTitle ?? '';
        const foot = at.href ? '\n\n' + anchor('d-card-link', at.href, at.link ?? 'اقرأ المزيد') : '';
        return block(`<div class="d-card">${picture}<p class="d-card-title">${inlineHtml(t)}</p>`, inner(body) + foot, '</div>');
      }
      case 'nav-link': return `<div class="d-pills">${anchor('d-pill', at.href ?? at.path ?? '#', at.title ?? at.label ?? plain(body).trim())}</div>`;
      case 'workflow': { const old = step; step = 0; const r = block('<div class="d-workflow">', inner(body), '</div>'); step = old; return r; }
      case 'step': return block(`<div class="d-step"><h3${at.stepid ? ` id="${at.stepid}"` : ''}><span class="d-num">${++step}</span> ${inlineHtml(at.title ?? '')}</h3>`, inner(body), '</div>');
      case 'tab-group': return block('<div class="d-tabs">', inner(body), '</div>');
      case 'tab': return block(`<details class="d-tab" open><summary>${inlineHtml(at.label ?? '')}</summary>`, inner(body), '</details>');
      case 'video': {
        const id = (at.src ?? '').match(/embed\/([\w-]+)/)?.[1], t = (at.src ?? '').match(/start=(\d+)/)?.[1];
        const href = id ? `https://www.youtube.com/watch?v=${id}${t ? `&t=${t}s` : ''}` : at.src;
        return `<p class="d-video"><a href="${esc(href)}" target="_blank" rel="noreferrer">▶ شاهد الفيديو على YouTube${at.title ? ': ' + inlineHtml(at.title) : ''}</a></p>`;
      }
      case 'code-multifile': {
        const ids = [...body.matchAll(/\uE000F(\d+)\uE001/g)].map((x) => +x[1]);
        if (ids.length < 2) return ids.map((n) => `${S}F${n}${T}`).join('\n\n');
        return putCode({group: ids});
      }
      default: report('unknown component', name); return inner(body);
    }
  }
  text = render(text);

  // 7. put blocks at an indentation markdown accepts, and the code back
  const fence = (o, label) => {
    const ticks = '`'.repeat(Math.max(3, ...[...o.code.matchAll(/`{3,}/g)].map((x) => x[0].length + 1)));
    const hl = o.highlight.length ? ` {${o.highlight.map(([x, y]) => (x === y ? x : `${x}-${y}`)).join(',')}}` : '';
    return `${ticks}${o.lang}${o.linenums ? ':line-numbers' : ''}${hl}${label ? ` [${label}]` : ''}\n${o.code}\n${ticks}`;
  };
  const codeBlock = (n) => {
    const o = codes[n];
    if (o.group) return `::: code-group\n\n${o.group.map((k, i) => fence(codes[k], plain(codes[k].header ?? `ملف ${i + 1}`).replace(/[[\]]/g, ''))).join('\n\n')}\n\n:::`;
    const head = [o.mood && `<span class="d-${o.mood}">${o.mood === 'prefer' ? 'يُفضَّل' : 'تجنَّب'}</span>`, o.header && `<bdi>${inlineHtml(plain(o.header))}</bdi>`].filter(Boolean).join(' ');
    return (head ? `<div class="d-code-head">${head}</div>\n\n` : '') + fence(o);
  };
  const out = [], stack = [];
  const place = (ws) => { // column of the list item (if any) that a block with this indentation belongs to
    const top = stack.at(-1); let want = ws;
    for (let i = out.length - 1; i >= (top?.at ?? 0); i--) for (const l of out[i].split('\n').slice(0, 1)) {
      if (!l.trim()) continue;
      const lead = l.match(/^ */)[0].length;
      if (lead >= want) continue;
      const li = l.match(/^( *)([-*+]|\d+[.)]) +/);
      if (li) return li[0].length;
      want = lead;
      if (!want) break;
    }
    return top?.ws ?? 0;
  };
  const pad = (s, n) => s.split('\n').map((l) => (l ? ' '.repeat(n) + l : l)).join('\n');
  for (const l of text.split('\n')) {
    const lead = l.match(/^\s*/)[0].length, t = l.trim(); let m;
    if (t[0] === OPEN) { const ws = place(lead); out.push('', pad(t.slice(1), ws)); stack.push({ws, at: out.length}); }
    else if (t[0] === CLOSE) out.push('', pad(t.slice(1), stack.pop().ws), '');
    else if (/^::: \w/.test(t)) { const ws = place(lead); out.push(pad(t, ws)); stack.push({ws, at: out.length}); }
    else if (t === ':::') out.push(pad(t, stack.pop().ws));
    else if ((m = l.match(/^(\s*(?:(?:[-*+]|\d+[.)])\s+)?)([^\uE000]*)\uE000F(\d+)\uE001(.*)$/s))) {
      const marker = m[1].trim(), ws = marker ? m[1].length : place(lead);
      if (m[2].trim()) { out.push(m[1] + m[2], '', pad(codeBlock(m[3]), ws)); }
      else if (marker) out.push(m[1] + pad(codeBlock(m[3]), ws).trimStart());
      else out.push('', pad(codeBlock(m[3]), ws));
      if (m[4].trim()) out.push('', ' '.repeat(ws) + m[4].trim().replace(/\uE000F(\d+)\uE001/g, (_, n) => '\n\n' + codeBlock(n)));
      out.push('');
    } else if (/^<(div|p|a) class="d-/.test(t)) out.push('', pad(t, place(lead)), '');
    else if (/^#{1,6}\s/.test(t) && lead) out.push(pad(t, place(lead)));
    else out.push(l);
  }
  if (stack.length) report('unbalanced blocks', c);
  title = plain(title || h1(c)).replace(/&#123;/g, '{');
  return {title, body: inlineRaw(out.join('\n')).replace(/\n{3,}/g, '\n\n')};
}

// ---------- write ----------
fs.rmSync(OUT, {recursive: true, force: true});
fs.mkdirSync(path.join(OUT, '.vitepress'), {recursive: true});
for (const c of files) {
  const u = urlOf.get(c), {title, body} = convert(read(path.join(CONTENT, c + '.md')), c);
  const f = path.join(OUT, u + (isDir.has(u) ? '/index' : '') + '.md');
  fs.mkdirSync(path.dirname(f), {recursive: true});
  fs.writeFileSync(f, `---\ntitle: ${JSON.stringify(title)}\n---\n\n${body.trim()}\n`);
}
fs.copyFileSync(path.join(SITE, 'home.md'), path.join(OUT, 'index.md'));
fs.cpSync(path.join(SITE, 'theme'), path.join(OUT, '.vitepress/theme'), {recursive: true});
fs.copyFileSync(path.join(SITE, 'config.mjs'), path.join(OUT, '.vitepress/config.mjs'));

const toSidebar = (items, depth = 0) => items.map((i) => {
  const o = {text: i.label};
  if (i.path) { const l = link(i.path, ''); o.link = l; }
  if (i.children?.length) { o.items = toSidebar(i.children, depth + 1); o.collapsed = depth > 0 || undefined; }
  return o;
});
const DOCS = toSidebar(nav.DOCS_SUB_NAVIGATION_DATA), REF = toSidebar(nav.REFERENCE_SUB_NAVIGATION_DATA.concat(nav.FOOTER_NAVIGATION_DATA));
const TUT = toSidebar([...nav.TUTORIALS_SUB_NAVIGATION_DATA].reverse());
const sidebar = {'/': DOCS};
const claim = (items, sb) => walk(items, (i) => { if (i.contentPath && urls.has(i.path)) sidebar[pageLink(i.path)] = sb; });
claim(nav.REFERENCE_SUB_NAVIGATION_DATA.concat(nav.FOOTER_NAVIGATION_DATA), 'REF');
claim(nav.TUTORIALS_SUB_NAVIGATION_DATA, 'TUT');
const inNav = new Set(); walk(nav.ALL_ITEMS, (i) => i.contentPath && inNav.add(i.contentPath));
fs.writeFileSync(path.join(OUT, '.vitepress/data.json'), JSON.stringify({base: BASE, commit: COMMIT, DOCS, REF, TUT, sidebar: {...sidebar, '/': 'DOCS'},
  nav: [{text: 'التوثيق', link: pageLink('overview')}, {text: 'الدروس التعليمية', link: pageLink('tutorials')}, {text: 'المرجع', link: pageLink('roadmap')}]}));
fs.writeFileSync(path.join(SITE, 'pages.json'), JSON.stringify([...urls].map((u) => u + (isDir.has(u) ? '/index' : '') + '.html').sort(), null, 1));
console.log(`pages: ${files.length}, base: ${BASE}, not in the navigation: ${files.filter((f) => !inNav.has(f)).length}`);
for (const [k, v] of problems) console.log(`${k} (${v.size}): ${[...v].sort().join(', ')}`);
