// Empacota o jogo para publicação: junta os scripts e as folhas de estilo do index.html
// em um arquivo de cada (com o conteúdo no nome, para o navegador saber quando mudou).
// Roda só na publicação (GitHub Actions), sobre a cópia do repositório. Nada disto é salvo no git.
// Uso: node tools/build.mjs [pasta]   (padrão: pasta atual)
import {readFileSync, writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join} from 'node:path';

const root = process.argv[2] || '.';
const htmlPath = join(root, 'index.html');
let html = readFileSync(htmlPath, 'utf8');
const hash = s => createHash('sha256').update(s).digest('hex').slice(0, 10);

// scripts locais, na ordem em que aparecem
const scriptRe = /<script src="((?:js|casos)\/[^"]+\.js)"><\/script>\n?/g;
const scripts = [...html.matchAll(scriptRe)].map(m => m[1]);
if (!scripts.length) throw new Error('Nenhum script encontrado no index.html');
// cada arquivo vai como estava; o ";" separa arquivos que não terminam com ponto e vírgula
const js = scripts.map(f => `/* ${f} */\n` + readFileSync(join(root, f), 'utf8')).join('\n;\n');
const jsName = `js/app.${hash(js)}.js`;
writeFileSync(join(root, jsName), js);
let first = true;
html = html.replace(scriptRe, () => {
  if (!first) return '';
  first = false;
  return `<script src="${jsName}"></script>\n`;
});

// folhas de estilo da pasta css (o pacote fica na mesma pasta, então os caminhos ../assets continuam valendo)
const cssRe = /<link rel="stylesheet" href="(css\/[^"]+\.css)">\n?/g;
const sheets = [...html.matchAll(cssRe)].map(m => m[1]);
const css = sheets.map(f => `/* ${f} */\n` + readFileSync(join(root, f), 'utf8')).join('\n');
const cssName = `css/app.${hash(css)}.css`;
writeFileSync(join(root, cssName), css);
first = true;
html = html.replace(cssRe, () => {
  if (!first) return '';
  first = false;
  return `<link rel="stylesheet" href="${cssName}">\n`;
});

writeFileSync(htmlPath, html);
console.log(`Pacote: ${scripts.length} scripts -> ${jsName} (${Math.round(js.length / 1024)} KB); ` +
  `${sheets.length} estilos -> ${cssName} (${Math.round(css.length / 1024)} KB)`);
