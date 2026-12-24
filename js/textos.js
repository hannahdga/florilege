// Identificador estável de um texto: nome do arquivo de áudio e chave na revisão.
export function chave(t) { let h = 0xcbf29ce484222325n; for (const b of new TextEncoder().encode(t)) h = ((h ^ BigInt(b)) * 0x100000001b3n) & 0xffffffffffffffffn; return h.toString(36); }
// Tudo o que precisa de áudio num idioma com lições.
export function falados(c) {
  const t = new Set(), pal = (l) => l.forEach((x) => t.add(x.t));
  c.sons.forEach((s) => pal(s.ex)); c.pares.flat().forEach((x) => t.add(x));
  c.unidades.forEach((u) => { pal(u.palavras); pal(u.frases); pal(u.gramatica.exemplos); u.texto.linhas.forEach((l) => t.add(l[1])); });
  c.glossario.forEach((g) => pal(g.palavras)); c.verbos?.linhas.forEach((l) => l.slice(1).forEach((x) => t.add(x)));
  return [...t];
}
