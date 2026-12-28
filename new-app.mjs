// node new-app.mjs <id> <NUME> "<slogan>" <director>
import { cpSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const [id, name, tagline, out] = process.argv.slice(2);
if (!/^[a-z0-9-]+$/.test(id || '') || !out || existsSync(out)) { console.error('Utilizare: node new-app.mjs <id> <NUME> "<slogan>" <director nou>'); process.exit(1); }
const here = p => fileURLToPath(new URL(p, import.meta.url));
cpSync(here('./template'), out, { recursive: true });
cpSync(here('./LICENSE'), `${out}/LICENSE`);
const esc = s => JSON.stringify(s).slice(1, -1);
writeFileSync(`${out}/app.json`, readFileSync(`${out}/app.json`, 'utf8').replaceAll('__ID__', id).replaceAll('__NAME__', () => esc(name)).replaceAll('__TAGLINE__', () => esc(tagline)));
writeFileSync(`${out}/README.md`, `# ${name}\n\n${tagline}\n\nParte din VATRA. Date © OpenStreetMap (ODbL). Cod Apache-2.0 — Alexio.\n`);
