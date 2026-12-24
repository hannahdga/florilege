// Peças que todas as telas usam.
import ru from "../conteudo/ru.js";
import fr from "../conteudo/fr.js";
import * as D from "./dados.js";
import { chave } from "./textos.js";
import { tocar, falar } from "./audio.js";

export const idiomas = { fr, ru };
export const C = () => idiomas[D.idiomaAtual()] ?? fr; // idioma em estudo
export const P = () => D.progresso(C().id);
export const main = document.querySelector("main");
export const ir = (h) => { location.hash = h; };
export const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
export const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const ARTES = ["beija-flor", "passaro", "lotus", "peonia"];
export const estrela = '<i class="estrela" aria-hidden="true"></i>';
const ic = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
export const I = {
  som: ic('<path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'),
  fechar: ic('<path d="M6 6l12 12M18 6L6 18"/>'), voltar: ic('<path d="M15 5l-7 7 7 7"/>'), feito: ic('<path d="M5 12.500l4.500 4.500L19 7.500"/>'),
  ajustes: ic('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'),
  microfone: ic('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>'), parar: ic('<rect x="7" y="7" width="10" height="10" rx="1.500"/>'),
};
export const voltarPara = (href, meio = "") => `<div class="topo"><a class="icone" href="${href}" aria-label="Voltar">${I.voltar}</a><span class="apoio">${meio}</span><span class="icone"></span></div>`;
export const floral = (n) => `<div class="floral ${ARTES[n % ARTES.length]}"></div>`;
export const faixa = (n) => `<div class="faixa">${floral(n)}<div class="selo"><div class="borboleta"></div></div></div>`;

// Áudio de um texto do idioma atual: arquivo gerado, ou voz do aparelho nas palavras cadastradas.
export const urlDe = (t) => `audio/${C().id}/${chave(t)}.mp3`;
export const botaoSom = (x, classe = "som") => `<button class="${classe}" data-som="${urlDe(x.t)}"><span class="disco">${I.som}</span><span><span class="ru" lang="${C().lang}">${esc(x.t)}</span><small>${x.som ? `<span class="pron">${esc(x.som)}</span> · ` : ""}${esc(x.pt)}</small>${x.nota ? `<small class="apoio">${x.nota}</small>` : ""}</span></button>`;
export async function soar(b, opcoes) {
  if (b.dataset.fala) return falar(b.dataset.fala, C().lang, b);
  if (!(await tocar(b.dataset.som, b, opcoes)) && b.isConnected && b.matches(".ouvir") && b.nextElementSibling?.tagName === "P") b.nextElementSibling.textContent = "Toque para ouvir. " + b.nextElementSibling.textContent;
}

// Todas as palavras do idioma, por identificador da revisão.
const mapas = {};
export function vocabulario() {
  const c = C(); if (!c.unidades) return {};
  mapas[c.id] ??= Object.fromEntries([...c.unidades.flatMap((u) => u.palavras), ...c.glossario.flatMap((g) => g.palavras)].map((x) => ["p:" + chave(x.t), x]));
  return { ...mapas[c.id], ...Object.fromEntries(P().minhas.map((m) => [m.id, { ...m, minha: true }])) };
}
export const idDe = (x) => x.id ?? "p:" + chave(x.t);
