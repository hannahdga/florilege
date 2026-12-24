// Glossário com busca, "Minhas palavras" e escolha do que entra na revisão.
import * as R from "./revisao.js";
import * as D from "./dados.js";
import { C, P, I, estrela, main, esc, urlDe, idDe } from "./base.js";
const simples = (t) => t.normalize("NFD").replace(/\p{M}/gu, "").replace(/œ/g, "oe").toLowerCase();
const abertos = new Set(["Minhas palavras"]);
const linha = (x) => {
  const id = idDe(x), c = P().cartas[id];
  return `<div class="verbete"><button class="ouve" ${x.minha ? `data-fala="${esc(x.t)}"` : `data-som="${urlDe(x.t)}"`}><span class="ru" lang="${C().lang}">${esc(x.t)}</span>${x.som ? `<span class="pron">${esc(x.som)}</span>` : ""}<span>${esc(x.pt)}</span>${x.nota ? `<small class="apoio">${x.nota}</small>` : ""}</button>
    ${x.minha ? `<button class="icone" data-apagar="${id}" aria-label="Apagar ${esc(x.t)}">${I.fechar}</button>` : `<button class="na-revisao" data-revisar="${id}" aria-pressed="${!!c}">${c ? "Na revisão" : "Revisar"}</button>`}</div>`;
};
const grupos = () => [...C().unidades.map((u) => ({ nome: u.nome, palavras: u.palavras })), ...C().glossario];
function lista(busca = "") {
  const b = simples(busca.trim()), minhas = P().minhas.map((m) => ({ ...m, minha: true }));
  if (b) {
    const vistos = new Set(), r = [...minhas, ...grupos().flatMap((g) => g.palavras)].filter((x) => !vistos.has(x.t) && (simples(x.t).includes(b) || simples(x.pt).includes(b)) && vistos.add(x.t));
    return r.length ? r.map(linha).join("") : `<p class="espaco">Nada encontrado. Você pode incluir em “Minhas palavras”.</p>`;
  }
  return [{ nome: "Minhas palavras", palavras: minhas, minhas: true }, ...grupos()].map((g) => `<details ${abertos.has(g.nome) ? "open" : ""} data-grupo-nome="${esc(g.nome)}"><summary><h2>${estrela}${esc(g.nome)}</h2><span class="apoio">${g.palavras.length}</span></summary>
    ${g.minhas ? `<form class="nova"><input name="t" placeholder="Em ${C().nome.toLowerCase()}" aria-label="Palavra em ${C().nome.toLowerCase()}" lang="${C().lang}" autocapitalize="none" autocomplete="off" maxlength="200" required><input name="pt" placeholder="Em português" aria-label="Em português" autocapitalize="none" autocomplete="off" maxlength="200" required><button class="botao">Guardar palavra</button><p class="apoio" role="status">Ela entra na revisão. O som vem da voz do seu aparelho.</p></form>` : ""}${g.palavras.map(linha).join("")}</details>`).join("");
}
export function glossario() {
  main.innerHTML = `<h1>Glossário</h1><input type="search" class="busca" placeholder="Buscar em ${C().nome.toLowerCase()} ou português" aria-label="Buscar no glossário" autocapitalize="none" autocomplete="off"><div class="verbetes">${lista()}</div>`;
  main.querySelector(".busca").addEventListener("input", (e) => { main.querySelector(".verbetes").innerHTML = lista(e.target.value); });
  main.querySelector(".verbetes").addEventListener("toggle", (e) => { const n = e.target.dataset.grupoNome; e.target.open ? abertos.add(n) : abertos.delete(n); }, true);
  main.querySelector(".verbetes").addEventListener("submit", (e) => {
    e.preventDefault(); const f = new FormData(e.target), t = f.get("t").trim(), pt = f.get("pt").trim(); if (!t || !pt) return;
    const id = "m:" + Date.now().toString(36); P().minhas.unshift({ id, t, pt }); P().cartas[id] = { nivel: 0, volta: R.dia() };
    const ok = D.salvar(); refazer(); main.querySelector(".nova [role=status]").textContent = ok ? "Guardada, e já está na revisão." : "Não consegui salvar neste aparelho.";
  });
}
function refazer() { const y = scrollY; main.querySelector(".verbetes").innerHTML = lista(main.querySelector(".busca").value); scrollTo(0, y); }
export function clique(b) {
  const d = b.dataset, p = P();
  if (d.revisar) { if (p.cartas[d.revisar]) delete p.cartas[d.revisar]; else p.cartas[d.revisar] = { nivel: 0, volta: R.dia() }; D.salvar(); const s = !!p.cartas[d.revisar]; b.setAttribute("aria-pressed", s); b.textContent = s ? "Na revisão" : "Revisar"; }
  else if (d.apagar) { if (!b.classList.contains("certeza")) { b.classList.add("certeza"); b.textContent = "Apagar?"; return true; } p.minhas = p.minhas.filter((m) => m.id !== d.apagar); delete p.cartas[d.apagar]; D.salvar(); refazer(); }
  else return false;
  return true;
}
