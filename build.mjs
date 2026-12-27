import { readFile, writeFile } from 'node:fs/promises';
const { checked, rows } = JSON.parse(await readFile('audit.json'));
const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const OLD = '<p class="old">This technique is disputed by medical professionals. Evidence is limited or inconclusive.</p>';
const show = n => n ? `<p class="notice ${n.level}" role="note"><strong>${e(n.title)}</strong> ${e(n.body)}</p>` : '<p class="none">No medical notice</p>';
const link = r => `<a href="https://looksmaxxing.guide${r.path}">${e(r.name)}</a>`;
const pick = s => rows.find(r => r.path.includes(s)), mew = pick('does-mewing'), bone = pick('is-bonesmashing');
const pair = f => `<div class="pair">${[mew, bone].map(r => `<div><h3>${link(r)}</h3>${f(r)}</div>`).join('')}</div>`;
const n = v => rows.filter(r => r.verdict === v).length;
await writeFile('index.html', `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>A clearer risk notice for looksmaxxing.guide</title><style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#131315;color:#eceae4;font:17px/1.55 system-ui,sans-serif}main{max-width:900px;margin:auto;padding:48px 20px 80px}h1{font-size:clamp(30px,6vw,46px);line-height:1.1;margin:0 0 16px;max-width:17ch;text-wrap:balance}h2{font-size:24px;line-height:1.25;margin:56px 0 12px}h3{font-size:17px;margin:0 0 10px}p{max-width:66ch;margin:0 0 14px}a{color:#e3ae35;text-underline-offset:3px}a:focus-visible,.t:focus-visible{outline:3px solid #e3ae35;outline-offset:3px}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin:20px 0}.old,.notice,.none{margin:0;padding:14px 16px;border-radius:6px;font-size:16px;line-height:1.45}.old{background:#f6e9c6;color:#3d2e06}.notice strong{display:block;font-size:18px}.stop{background:#a11d1d;color:#fff}.doctor{background:#e3ae35;color:#1d1503}.info{background:#2c2c31;color:#eceae4}.none{padding-left:0;color:#b0ada6}
.t{overflow-x:auto}table{border-collapse:collapse;width:100%;min-width:680px;font-size:16px}th,td{text-align:left;vertical-align:top;padding:14px 16px 14px 0;border-bottom:1px solid #35353b}th{color:#b0ada6;font-weight:600}td:nth-child(1){width:25%}td:nth-child(2){width:25%}pre{overflow-x:auto;background:#1e1e22;padding:16px;border-radius:6px;font-size:14px;line-height:1.5}@media(max-width:640px){.pair{grid-template-columns:1fr}table{min-width:0}thead{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}tr{display:block;padding:18px 0;border-bottom:1px solid #35353b}td,td:nth-child(1),td:nth-child(2){display:block;width:auto;border:0;padding:0 0 10px}td:nth-child(2){color:#b0ada6}}
</style></head><body><main>
<h1>One warning can’t cover mewing and a hammer</h1>
<p>looksmaxxing.guide shows the same yellow banner on both of these articles. One is about resting your tongue on the roof of your mouth. The other is about hitting your face until the bone changes.</p>
${pair(() => OLD)}
<p>The bonesmashing article itself says “This isn’t a case where ‘more research is needed.’” The banner above it says the opposite.</p>
<h2>What readers would see instead</h2>
${pair(r => show(r.next))}
<p>“Disputed” only answers whether something works. The new notice also asks what it can cost you, and that second answer sets the tone.</p>
<h2>Ten articles, checked on ${new Date(checked).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}</h2>
<p>${n('missing')} need a warning and have no evidence banner. ${n('too soft')} have one that is too soft. ${n('remove')} carry a medical banner although they aren’t about a medical technique.</p>
<div class="t" tabindex="0" role="region" aria-label="Notices on ten articles"><table><thead><tr><th scope="col">Article</th><th scope="col">Now</th><th scope="col">Proposed</th></tr></thead><tbody>${rows.map(r => `<tr><td>${link(r)}</td><td>${r.disputed ? '“Disputed” banner' : 'No “disputed” banner'}${r.medical ? '<br>General medical disclaimer' : ''}</td><td>${show(r.next)}</td></tr>`).join('')}</tbody></table></div>
<h2>How an editor sets it</h2>
<p>Two fields in the article’s front matter, plus one sentence naming the risk. If the harm is serious and nobody names the risk, the build fails.</p>
<pre><code>evidence: none      # established | plausible | disputed | none
harm: severe        # low | clinician | severe
risk: Hitting your face can fracture thin bones and damage nerves, sometimes permanently.</code></pre>
<p>The ratings come from the site’s own articles. A medical reviewer should confirm them before this goes live. <a href="https://github.com/Ksaffcio/risk-notice">Code, tests and the audit script</a></p>
<p>Unofficial prototype, made with an AI coding agent.</p>
</main></body></html>`);
