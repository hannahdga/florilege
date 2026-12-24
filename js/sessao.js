// Motor das perguntas: serve ao alfabeto, às lições, à gramática, aos textos e à revisão.
// Pergunta: { tipo: "carta" | "escolha" | "montar", id?, topo?, texto, som?, fala?, ops | pecas+certa, resposta, somDepois? }
import * as R from "./revisao.js";
import * as D from "./dados.js";
import { tocar, parar } from "./audio.js";
import { C, P, I, main, ir, esc, estrela, faixa, soar } from "./base.js";
let s = null;
export const emSessao = () => !!s;
export function comecar(fila, { titulo = "Treino feito", etapa, volta = "#/", mais }) {
  s = { fila, titulo, etapa, volta, mais, total: fila.length, feitas: 0, erradas: new Map() };
  document.body.classList.add("praticando"); perguntar();
}
export function encerrar() { s = null; parar(); document.body.classList.remove("praticando"); }
const barra = () => `<div class="topo"><button class="icone" data-sair aria-label="Sair">${I.fechar}</button><div class="barra" role="progressbar" aria-label="Progresso" aria-valuemin="0" aria-valuemax="${s.total}" aria-valuenow="${s.feitas}"><i style="width:${(100 * s.feitas) / s.total}%"></i></div><span class="icone"></span></div>`;
const lang = (sim) => (sim ? `lang="${C().lang}"` : "");

function perguntar() {
  const q = s.fila[0]; if (!q) return fim();
  s.respondida = false; parar(); window.scrollTo(0, 0);
  const falaOuSom = q.som ? `data-som="${q.som}"` : q.fala ? `data-fala="${esc(q.fala)}"` : "";
  const ouvir = falaOuSom ? `<button class="ouvir${q.topo ? " menor" : ""}" ${falaOuSom} aria-label="Ouvir de novo">${I.som}</button>` : "";
  if (q.tipo === "carta") {
    main.innerHTML = `${barra()}<div class="pergunta carta">${ouvir}<div><div class="palavra" lang="${C().lang}">${esc(q.x.t)}</div><p class="pron">${esc(q.x.som)}</p></div><p class="traducao">${esc(q.x.pt)}</p>${q.x.nota ? `<p class="apoio">${q.x.nota}</p>` : ""}</div><button class="botao" data-seguir>Continuar</button>`;
  } else {
    main.innerHTML = `${barra()}<div class="pergunta">${ouvir}${q.som && !q.topo ? `<p>${q.texto}</p>` : `${q.topo ?? ""}<p>${q.texto}</p>`}</div>${q.tipo === "montar" ? montagem(q) : opcoes(q)}<div class="retorno" role="status"></div>`;
  }
  const b = main.querySelector(".ouvir"); if (b) soar(b);
}
function opcoes(q) {
  s.ops = R.embaralhar(q.ops.map((texto, i) => ({ texto, certa: i === 0 }))); // a primeira é a certa
  return `<div class="opcoes${q.ops.some((o) => o.length > 16) || q.ops.length === 3 ? " largas" : ""}">${s.ops.map((o, i) => `<button class="opcao${q.letras ? " ru" : ""}" ${lang(q.estrangeiras)} data-op="${i}">${esc(o.texto)}</button>`).join("")}</div>`;
}
function montagem(q) {
  s.pecas = R.embaralhar(q.pecas); s.postas = [];
  return `<div class="linha" ${lang(true)} aria-label="Sua frase"></div><div class="pecas" ${lang(true)}>${s.pecas.map((p, i) => `<button class="peca" data-peca="${i}">${esc(p)}</button>`).join("")}</div><button class="botao" data-conferir disabled>Conferir</button>`;
}
function mover(i) {
  if (s.respondida) return;
  s.postas = s.postas.includes(i) ? s.postas.filter((x) => x !== i) : [...s.postas, i];
  main.querySelector(".linha").innerHTML = s.postas.map((k) => `<button class="peca" data-peca="${k}">${esc(s.pecas[k])}</button>`).join("");
  main.querySelectorAll(".pecas .peca").forEach((b, k) => { b.classList.toggle("usada", s.postas.includes(k)); b.disabled = s.postas.includes(k); });
  main.querySelector("[data-conferir]").disabled = !s.postas.length;
}
function responder(ok) {
  s.respondida = true;
  const q = s.fila.shift(); let salvou = true;
  if (q.id) P().cartas[q.id] = R.responder(P().cartas[q.id], ok, R.dia());
  D.marcarDia(C().id); salvou = D.salvar();
  if (ok) s.feitas++;
  else { s.erradas.set(q.nome ?? q.id ?? q.texto, q); s.fila.splice(Math.min(3, s.fila.length), 0, q); }
  main.querySelector(".barra i").style.width = `${(100 * s.feitas) / s.total}%`;
  main.querySelector(".retorno").innerHTML = `<div>${ok ? estrela : ""}<b>${ok ? "Isso." : "Ainda não."}</b> ${q.resposta ?? ""}${ok ? "" : " <span class=\"apoio\">Volta daqui a pouco.</span>"}${salvou ? "" : " Não consegui salvar o progresso neste aparelho."}</div><button class="botao" data-seguir>Continuar</button>`;
  const b = main.querySelector("[data-seguir]"); b.focus({ preventScroll: true }); b.scrollIntoView({ block: "nearest" });
  if (q.somDepois) tocar(q.somDepois); else parar();
}
function fim() {
  const { titulo, erradas, volta, etapa, mais } = s;
  if (etapa) D.marcarFeito(C().id, etapa);
  encerrar();
  const nomes = [...erradas].filter(([, q]) => q.nome);
  main.innerHTML = `${faixa(3)}<h1>${titulo}</h1>
    <p class="espaco" style="font-size:18px">${erradas.size ? (nomes.length ? "Vale rever:" : `${erradas.size === 1 ? "Uma pergunta pediu" : `${erradas.size} perguntas pediram`} mais uma volta.`) : "Você acertou todas de primeira."}</p>
    ${nomes.length ? `<ul class="rever">${nomes.map(([n, q]) => `<li><b lang="${C().lang}">${esc(n)}</b> ${esc(q.rever ?? "")}</li>`).join("")}</ul>` : ""}
    <div class="pilha espaco"><a class="botao" href="${volta}">Continuar</a>${mais ? `<a class="botao sec" href="${mais[0]}">${mais[1]}</a>` : ""}</div>`;
  window.scrollTo(0, 0);
}
const normal = (t) => t.toLowerCase().replace(/\s+/g, " ").trim();
export function clique(b) {
  const d = b.dataset;
  if (d.op) { if (s.respondida) return; const i = +d.op, ok = s.ops[i].certa; main.querySelectorAll(".opcao").forEach((x, k) => { x.disabled = true; if (s.ops[k].certa) x.classList.add("certa"); else if (k === i) x.classList.add("errada"); }); responder(ok); }
  else if (d.peca) mover(+d.peca);
  else if ("conferir" in d) { const q = s.fila[0], ok = normal(s.postas.map((k) => s.pecas[k]).join(" ")) === normal(q.certa); main.querySelectorAll(".peca").forEach((x) => (x.disabled = true)); main.querySelector(".linha").classList.add(ok ? "certa" : "errada"); b.remove(); responder(ok); }
  else if ("seguir" in d) { if (s.fila[0]?.tipo === "carta" && !s.respondida) { s.fila.shift(); s.feitas++; } perguntar(); }
  else if ("sair" in d) { const v = s.volta; encerrar(); if (location.hash === v) dispatchEvent(new Event("hashchange")); else ir(v); }
  else return false;
  return true;
}
