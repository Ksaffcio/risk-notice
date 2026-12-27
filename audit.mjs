// node audit.mjs <folder of saved pages>   or   node audit.mjs --live
import { readFile, writeFile } from 'node:fs/promises';
import { notice } from './notice.mjs';
const SITE = 'https://looksmaxxing.guide', arg = process.argv[2];
const list = JSON.parse(await readFile(new URL('./articles.json', import.meta.url)));
const load = async p => {
  if (arg !== '--live') return readFile(`${arg}/${p.slice(1, -1).replaceAll('/', '__')}.html`, 'utf8');
  const r = await fetch(SITE + p); if (!r.ok) throw new Error(`${p}: HTTP ${r.status}`); return r.text();
};
const text = h => h.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, '')
  .replace(/&#39;|&rsquo;|’/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const rows = [];
for (const a of list) {
  const html = await load(a.path), next = notice(a);
  if (a.quote && !text(html).includes(a.quote)) throw new Error(`Quote no longer on ${a.path}`);
  const disputed = html.includes('class="disputed-banner"'), medical = html.includes('class="medical-disclaimer"');
  const verdict = next?.level === 'stop' || next?.level === 'doctor' ? (disputed ? 'too soft' : 'missing')
    : !next && disputed ? 'remove' : 'keep, reword';
  rows.push({ ...a, disputed, medical, next, verdict });
}
await writeFile(new URL('./audit.json', import.meta.url), JSON.stringify({ checked: new Date().toISOString().slice(0, 10), rows }, null, 1));
console.table(rows.map(r => ({ page: r.name, disputed: r.disputed, medical: r.medical, next: r.next?.level ?? '-', verdict: r.verdict })));
