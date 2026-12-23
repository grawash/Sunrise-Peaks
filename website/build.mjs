// Builds the website from src/ and site.json into dist/, ready to drag into the host's upload page.
// node build.mjs --draft   builds with a visible placeholder while the email is still missing
import { cpSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)), out = join(here, 'dist');
const S = JSON.parse(readFileSync(join(here, 'site.json'), 'utf8')), draft = process.argv.includes('--draft');
const missing = ['url', 'email'].filter(k => !S[k]);
if (missing.length && !draft) { console.error(`Fill in ${missing.join(' and ')} in site.json first (or use --draft).`); process.exit(1); }

const buttons = [
  S.play ? `<a class="btn" href="${S.play}">Get it on Google Play</a>` : '<span class="btn soon">Coming soon to Android</span>',
  S.itch && `<a class="btn" href="${S.itch}">Play in your browser</a>`,
].filter(Boolean).join('');
const fill = { URL: S.url.replace(/\/$/, ''), EMAIL: S.email || 'EMAIL-MISSING', DATE: S.policyDate, BUTTONS: buttons };

rmSync(out, { recursive: true, force: true });
cpSync(join(here, 'src'), out, { recursive: true });
for (const f of ['index.html', 'privacy.html']) {
  const p = join(out, f);
  writeFileSync(p, readFileSync(p, 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => fill[k]));
}
// lets advertisers check that the app's ads are really ours (AdMob shows the publisher ID, pub-…)
if (S.admobPublisherId) writeFileSync(join(out, 'app-ads.txt'), `google.com, ${S.admobPublisherId}, DIRECT, f08c47fec0942fa0\n`);
console.log('website/dist is ready' + (draft ? ' (draft, do not upload)' : '') + (S.admobPublisherId ? '' : ', without app-ads.txt'));
