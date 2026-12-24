// Telas e treinos do alfabeto (russo).
import * as R from "./revisao.js";
import { C, P, I, ARTES, estrela, main, ir, voltarPara } from "./base.js";
import { comecar } from "./sessao.js";
let escolhido = null;
export const esquecerGrupo = () => { escolhido = null; };
const porId = () => { const { letras } = C(); return (letras.mapa ??= Object.fromEntries(letras.map((l, i) => [l.id, { ...l, n: i }]))); };
const arq = (l, tipo) => `audio/${C().id}/${tipo}/${String(porId()[l.id].n + 1).padStart(2, "0")}.mp3`;
export const doGrupo = (i) => { const { grupos, letras } = C(); return grupos[i] ? [...grupos[i].letras].map((x) => porId()[x]) : letras.map((l) => porId()[l.id]); };
export const grupoAtual = () => { const { grupos } = C(), i = grupos.findIndex((g) => [...g.letras].some((x) => !P().cartas[x])); return i < 0 ? grupos.length : i; };

export function alfabeto() {
  const { letras, lang } = C();
  main.innerHTML = `<h1>Alfabeto russo</h1>
    <p class="legenda"><span><i style="background:var(--areia)"></i>por conhecer</span><span><i style="background:var(--rosa-malva)"></i>em botão</span><span><i style="background:var(--rosa-antigo)"></i>aberta</span></p>
    <div class="grade">${letras.map((l) => `<a class="letra p${R.estado(P().cartas[l.id])}" href="#/letra/${l.id}"><span lang="${lang}">${l.letra}${l.id}</span><small>${l.soa.split(":")[0]}</small></a>`).join("")}</div>`;
}
export function ficha(id, b) {
  const { grupos, letras, lang } = C(), g = b === undefined ? -1 : +b, l = porId()[id]; if (!l) return ir("#/alfabeto");
  const emGrupo = grupos[g], lista = emGrupo ? doGrupo(g) : letras.map((x) => porId()[x.id]), i = lista.findIndex((x) => x.id === id);
  if (i < 0) return ir("#/alfabeto");
  const suf = emGrupo ? `/${g}` : "", ant = lista[i - 1], prox = lista[i + 1];
  const palavra = [...l.palavra].map((c) => (c === l.id ? `<em>${c}</em>` : c)).join("");
  main.innerHTML = `${voltarPara(emGrupo ? "#/treino" : "#/alfabeto", `${emGrupo ? `${emGrupo.nome}, ` : ""}${i + 1} de ${lista.length}`)}
    <div class="janela"><div class="floral ${ARTES[grupos.findIndex((x) => x.letras.includes(l.id)) % ARTES.length]}"></div><div class="arco">
      <h1 class="gigante" lang="${lang}">${l.letra}${l.id}</h1>
      <p class="comum"><span lang="${lang}">${l.letra} ${l.id}</span>em telas e placas</p></div></div>
    <p class="soa">${l.soa.startsWith("sem som") ? `<b>${l.soa}</b>` : `soa como <b>${l.soa}</b>`}</p>
    <p class="dica">${l.dica}</p>
    <div class="pilha">
      <button class="som" data-som="${arq(l, "letras")}"><span class="disco">${I.som}</span><span><span class="ru" lang="${lang}">${l.letra}</span><small>Nome da letra em russo</small></span></button>
      <button class="som" data-som="${arq(l, "palavras")}"><span class="disco">${I.som}</span><span><span class="ru" lang="${lang}">${palavra}</span><small>${l.le} · ${l.pt}</small></span></button>
    </div>
    ${l.nota ? `<p class="aviso">${l.nota}</p>` : ""}
    <div class="vizinhas">${ant ? `<a href="#/letra/${ant.id}${suf}" aria-label="Letra anterior">← <span lang="${lang}">${ant.letra}</span></a>` : "<i></i>"}${prox ? `<a href="#/letra/${prox.id}${suf}" aria-label="Próxima letra"><span lang="${lang}">${prox.letra}</span> →</a>` : "<i></i>"}</div>
    ${emGrupo && !prox ? `<button class="botao espaco" data-treinar="${g}">Treinar estas letras</button>` : ""}`;
}
export function treino() {
  const { grupos, letras, lang } = C(), g = escolhido ?? grupoAtual(), lista = doGrupo(g), semOuvir = lista.every((l) => l.semSom);
  const linhas = [...grupos.map((x) => [x.nome, x.letras.toUpperCase().split("").join(" ")]), ["Todas as letras", String(letras.length)]];
  main.innerHTML = `<h1>Treino</h1>
    <h2 class="espaco">${estrela}Letras</h2>
    <div class="grupos">${linhas.map(([n, x], i) => `<button class="grupo" data-grupo="${i}" aria-pressed="${i === g}">${n}<span lang="${lang}">${x}</span></button>`).join("")}</div>
    <h2>${estrela}Como treinar</h2>
    <div class="pilha" style="margin-top:12px">
      <a class="item" href="#/letra/${lista[0].id}${grupos[g] ? `/${g}` : ""}"><b>Conhecer</b><span>Veja a ficha de cada letra antes de treinar.</span></a>
      <button class="item" data-modo="ouvir" ${semOuvir ? "disabled" : ""}><b>Ouvir e escolher a letra</b><span>${semOuvir ? "Ъ e Ь não têm som para ouvir." : "Você ouve o nome da letra em russo."}</span></button>
      <button class="item" data-modo="ver"><b>Ver a letra e escolher o som</b><span>Depois de responder, você ouve a palavra de exemplo.</span></button>
      <button class="item" data-modo="falsos"><b>Falsos amigos</b><span>В, Н, Р, С, У e Х: parecem nossas, mas soam diferente.</span></button>
    </div>`;
}
export function pergunta(id, modo, soFalsos) {
  const { letras, grupos, lang } = C(), l = porId()[id], usa = (x) => x.id !== id && (modo === "ver" || !x.semSom);
  const perto = soFalsos ? letras.filter((x) => x.parece && x.id !== id) : doGrupo(grupos.findIndex((x) => x.letras.includes(id))).filter(usa);
  const cand = [...R.embaralhar(perto), ...R.embaralhar(letras.filter((x) => usa(x) && !perto.some((p) => p.id === x.id)))];
  const comum = { tipo: "escolha", id, nome: l.letra, rever: l.soa, resposta: `<span lang="${lang}" style="font-weight:600;font-size:20px">${l.letra}</span>: ${l.dica}` };
  if (modo === "ouvir") return { ...comum, som: arq(l, "letras"), texto: "Que letra é esta?", letras: true, estrangeiras: true, ops: [l, ...cand.slice(0, 3)].map((x) => x.letra) };
  const ops = [l.soa, ...(l.parece ? [l.parece[1]] : [])];
  for (const x of cand) if (ops.length < 4 && !ops.includes(x.soa)) ops.push(x.soa);
  return { ...comum, topo: `<div class="gigante" lang="${lang}">${l.letra}${l.id}</div>`, texto: "Que som ela tem?", ops, somDepois: arq(l, "palavras") };
}
export const perguntaRevisao = (id) => porId()[id] && pergunta(id, !porId()[id].semSom && Math.random() < 0.5 ? "ouvir" : "ver");
function iniciar(modo, g) {
  const fim = { volta: "#/", mais: ["#/treino", "Treinar mais"] };
  if (modo === "falsos") { const f = C().letras.filter((l) => l.parece).map((l) => l.id); return comecar(["ver", "ouvir"].flatMap((m) => R.embaralhar(f).map((id) => pergunta(id, m, true))), fim); }
  const ids = doGrupo(g).filter((l) => modo !== "ouvir" || !l.semSom).map((l) => l.id), alvo = Math.min(10, ids.length * 2), fila = [];
  const ordem = () => R.embaralhar(ids).sort((a, b) => (P().cartas[a]?.nivel ?? 0) - (P().cartas[b]?.nivel ?? 0)); // o mais fraco primeiro
  while (fila.length < alvo) for (const id of ordem()) if (fila.length < alvo) fila.push(pergunta(id, modo));
  comecar(fila, fim);
}
export function clique(b) {
  const d = b.dataset;
  if (d.grupo) { escolhido = +d.grupo; const y = scrollY; treino(); scrollTo(0, y); main.querySelector(`[data-grupo="${d.grupo}"]`).focus({ preventScroll: true }); }
  else if (d.modo) iniciar(d.modo, escolhido ?? grupoAtual());
  else if (d.treinar) { escolhido = +d.treinar; iniciar("ver", escolhido); }
  else return false;
  return true;
}
