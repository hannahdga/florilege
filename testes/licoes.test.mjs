import assert from "node:assert/strict";
import { chave, falados } from "../js/textos.js";
for (const id of process.argv.slice(2).length ? process.argv.slice(2) : ["fr"]) {
  const c = (await import(`../conteudo/${id}.js`)).default, erros = [], t = falados(c);
  if (new Set(t.map(chave)).size !== t.length) erros.push("chaves repetidas");
  const som = (x, onde) => { if (!x.som || !x.pt) erros.push(`${onde}: falta som/pt em ${x.t}`); };
  const quiz = (p, onde) => { if (new Set(p.o).size !== p.o.length || p.o.length < 3 || !p.pq) erros.push(`${onde}: ${p.p}`); };
  c.unidades.forEach((u) => {
    u.palavras.forEach((x) => som(x, u.nome)); assert.equal(u.palavras.length, 10, u.nome);
    u.frases.forEach((x) => { som(x, u.nome); if (!x.t.toLowerCase().includes(x.lacuna.toLowerCase()) || x.erradas.some((e) => e === x.lacuna)) erros.push(`lacuna: ${x.t}`); });
    u.gramatica.exemplos.forEach((x) => som(x, "gram")); u.gramatica.linhas.forEach((l) => { if (l.length !== u.gramatica.cab.length) erros.push(`tabela ${u.nome}: ${l}`); });
    [...u.gramatica.treino, ...u.texto.perguntas].forEach((p) => quiz(p, u.nome)); u.texto.linhas.forEach((l) => { if (l.length !== 4 || l.slice(1).some((x) => !x)) erros.push(`texto: ${l}`); });
  });
  c.sons.forEach((s) => s.ex.forEach((x) => som(x, s.id))); c.glossario.forEach((g) => g.palavras.forEach((x) => som(x, g.nome)));
  assert.deepEqual(erros, []); console.log(`${id}: conteúdo ok, ${t.length} áudios`);
}
