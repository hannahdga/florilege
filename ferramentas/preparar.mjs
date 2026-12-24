// Rodar antes de publicar: atualiza em sw.js a lista de arquivos e a versão, pelo conteúdo deles.
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
const raiz = fileURLToPath(new URL("..", import.meta.url)), ler = (p) => readFileSync(raiz + p);
const lista = (d) => readdirSync(raiz + d).flatMap((n) => (statSync(`${raiz}${d}/${n}`).isDirectory() ? lista(`${d}/${n}`) : [`${d}/${n}`])).sort();
const hash = (b) => createHash("sha256").update(b).digest("hex").slice(0, 8);
const base = ["index.html", "manifest.webmanifest", ...["css", "js", "conteudo", "icones"].flatMap(lista)];
const midia = ["fontes", "arte", "audio"].flatMap(lista).filter((p) => !p.endsWith(".txt"));
const M = Object.fromEntries(midia.map((p) => [p, hash(ler(p))]));
let sw = readFileSync(raiz + "sw.js", "utf8"); const molde = sw.replace(/\/\*INICIO\*\/[\s\S]*?\/\*FIM\*\//, "");
const versao = hash(molde + JSON.stringify(M) + base.map((p) => p + hash(ler(p))).join());
sw = sw.replace(/\/\*INICIO\*\/[\s\S]*?\/\*FIM\*\//, () => `/*INICIO*/\nconst VERSAO = "${versao}";\nconst BASE = ${JSON.stringify(["./", ...base.filter((p) => p !== "index.html")])};\nconst MIDIA = ${JSON.stringify(M)};\n/*FIM*/`);
writeFileSync(raiz + "sw.js", sw); console.log(`versão ${versao}: ${base.length} arquivos do app, ${midia.length} de mídia`);
