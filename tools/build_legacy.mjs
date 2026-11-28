#!/usr/bin/env node
/* KalkuGraf – budowanie wersji zgodnej ze starszymi iPadami/iPhone'ami (Safari 10–14).
 *
 *   npm i -D typescript acorn   (jednorazowo)
 *   node tools/build_legacy.mjs
 *
 * Tworzy w katalogu głównym:
 *   index-legacy.html  – ta sama aplikacja, kod JS przetłumaczony do ES5 (TypeScript jako transpiler)
 *   *.legacy.js        – lib.js, i18n.js, help.js w ES5
 * Wynik jest sprawdzany parserem acorn w trybie ES5 – składnia, której nie da się przetłumaczyć
 * (literały BigInt, nowe flagi wyrażeń regularnych), zatrzymuje budowanie.
 *   compat.css         – zastępcze marginesy dla flex „gap” (Safari < 14.1) i grid-gap (Safari < 12)
 * index.html sam przekierowuje stare przeglądarki na index-legacy.html.
 * Uruchom po każdej zmianie index.html, lib.js, i18n.js lub help.js.
 */
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const need = n => { for (const p of [n, '/opt/npm-tools/node_modules/' + n]) { try { return require(p); } catch (e) {} }
  console.error('Brak pakietu ' + n + ' – zainstaluj: npm i -D typescript acorn'); process.exit(1); };
const ts = need('typescript'), acorn = need('acorn');

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = fs.existsSync(path.join(HERE, '..', 'index.html')) ? path.join(HERE, '..') : process.cwd();
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const wr = (f, s) => { fs.writeFileSync(path.join(ROOT, f), s); console.log('  ' + f.padEnd(22) + (s.length / 1024).toFixed(0).padStart(5) + ' KB'); };
const HEADER = '/* PLIK GENEROWANY przez tools/build_legacy.mjs – nie edytuj ręcznie. */\n';
const OPTS = { target: ts.ScriptTarget.ES5, downlevelIteration: true, removeComments: true, newLine: ts.NewLineKind.LineFeed };
if (parseInt(ts.version) >= 6) OPTS.ignoreDeprecations = '6.0';  // TS 6 oznacza ES5 jako przestarzały, ale nadal go obsługuje
function es5check(code, name) {
  try { acorn.parse(code, { ecmaVersion: 5, sourceType: 'script', allowReturnOutsideFunction: true }); }
  catch (e) { const ln = code.split('\n')[e.loc.line - 1] || ''; console.error('Niezgodne z ES5 w ' + name + ': ' + e.message + '\n  ' + ln.slice(Math.max(0, e.loc.column - 60), e.loc.column + 60)); process.exit(1); }
  return code;
}
const tr = (code, name, wrap) => {
  const o = ts.transpileModule(wrap ? '(function(){\n' + code + '\n})();' : code, { compilerOptions: OPTS, fileName: name.replace(/[#]/g, '_') + '.js', reportDiagnostics: true });
  const errs = (o.diagnostics || []).filter(d => d.category === ts.DiagnosticCategory.Error && !/isolatedModules/.test(ts.flattenDiagnosticMessageText(d.messageText, ' ')));
  if (errs.length) { console.error('Błędy w ' + name + ':\n' + errs.map(d => ts.flattenDiagnosticMessageText(d.messageText, ' ')).join('\n')); process.exit(1); }
  return es5check(o.outputText, name);
};

console.log('Wersja zgodna (Safari 10+):');
for (const f of ['lib.js', 'i18n.js', 'help.js']) wr(f.replace(/\.js$/, '.legacy.js'), HEADER + tr(rd(f), f));

/* --- index-legacy.html --- */
let h = rd('index.html');
h = h.replace(/<script id="legacy-check">[\s\S]*?<\/script>\n?/, '');
for (const f of ['lib', 'i18n', 'help']) h = h.replace(`<script src="${f}.js"></script>`, `<script src="${f}.legacy.js"></script>`);
let n = 0;
h = h.replace(/<script>([\s\S]*?)<\/script>/g, (m, code) => { n++; return '<script>\n' + tr(code, 'index.html#' + n, true) + '</script>'; });
for (const f of fs.readdirSync(ROOT).filter(f => /^lang-.*\.js$/.test(f))) es5check(rd(f), f);
es5check(rd('polyfills.js'), 'polyfills.js');
h = h.replace('<html', '<!-- PLIK GENEROWANY przez tools/build_legacy.mjs z index.html – nie edytuj ręcznie. -->\n<html');
wr('index-legacy.html', h);

/* --- compat.css: flex gap → marginesy pod klasą .nfg (ustawianą w polyfills.js) --- */
const css = ((rd('index.html').match(/<style>([\s\S]*?)<\/style>/) || [, ''])[1]).replace(/\/\*[\s\S]*?\*\//g, '');
const out = [];
for (const m of css.matchAll(/([^{}@;]+)\{([^{}]*)\}/g)) {
  const sel = m[1].trim(), body = m[2];
  const g = body.match(/(?:^|;)\s*gap:\s*([^;]+)/); if (!g) continue;
  const [row, col = row] = g[1].trim().split(/\s+/);
  const sels = sel.split(',').map(s => s.trim()).filter(Boolean);
  if (/display:\s*grid/.test(body)) { out.push(`${sel}{grid-gap:${g[1].trim()}}`); continue; }
  if (!/display:\s*(inline-)?flex/.test(body)) continue;
  const column = /flex-direction:\s*column/.test(body), wrap = /flex-wrap:\s*wrap|flex-flow:[^;]*wrap/.test(body);
  const decl = wrap ? `margin:0 ${col} ${row} 0` : column ? `margin-top:${row}` : `margin-left:${col}`;
  out.push(sels.map(s => '.nfg ' + s + (wrap ? '>*' : '>*+*')).join(',') + '{' + decl + '}');
}
wr('compat.css', '/* PLIK GENEROWANY przez tools/build_legacy.mjs – zastępstwa dla starszych Safari. */\n' + out.join('\n') + '\n');
console.log('Gotowe.');
