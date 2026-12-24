// Progresso no aparelho, por idioma.
import { dia } from "./revisao.js";
const CHAVE = "florilege", DATA = /^\d{4}-\d{2}-\d{2}$/;
const vazio = () => ({ versao: 1, idiomas: {} });
const novo = () => ({ cartas: {}, dias: [], feito: {}, minhas: [] });
const texto = (x, max = 200) => (typeof x === "string" ? x.trim().slice(0, max) : "");

// Aceita só o formato esperado: serve para o aparelho e para cópias importadas (inclusive as da primeira versão).
export function validar(bruto) {
  if (!bruto || bruto.versao !== 1 || typeof bruto.idiomas !== "object" || !bruto.idiomas) return null;
  const ok = vazio();
  if (/^[a-z]{2}$/.test(bruto.atual)) ok.atual = bruto.atual;
  for (const [id, i] of Object.entries(bruto.idiomas)) {
    if (!/^[a-z]{2}$/.test(id)) continue;
    const p = novo();
    for (const [l, c] of Object.entries(i?.cartas ?? {})) // letra do alfabeto, p:palavra ou m:minha palavra
      if (/^(\p{L}|[pm]:[a-z0-9]{1,16})$/u.test(l) && Number.isInteger(c?.nivel) && c.nivel >= 0 && c.nivel <= 5 && DATA.test(c.volta)) p.cartas[l] = { nivel: c.nivel, volta: c.volta };
    if (Array.isArray(i?.dias)) p.dias = [...new Set(i.dias.filter((d) => DATA.test(d)))].sort();
    for (const [k, d] of Object.entries(i?.feito ?? {})) if (/^[a-z]\d{1,2}[ab]?$/.test(k) && DATA.test(d)) p.feito[k] = d;
    if (Array.isArray(i?.minhas)) p.minhas = i.minhas.map((m) => ({ id: texto(m?.id, 18), t: texto(m?.t), pt: texto(m?.pt) })).filter((m) => /^m:[a-z0-9]{1,16}$/.test(m.id) && m.t && m.pt);
    ok.idiomas[id] = p;
  }
  return ok;
}
let tudo;
try { tudo = validar(JSON.parse(localStorage.getItem(CHAVE))) ?? vazio(); } catch { tudo = vazio(); }

export const progresso = (id) => (tudo.idiomas[id] ??= novo());
export const idiomaAtual = () => tudo.atual;
export function trocarIdioma(id) { tudo.atual = id; salvar(); }
export function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(tudo)); return true; } catch { return false; } }
export function marcarDia(id) { const p = progresso(id), h = dia(); if (!p.dias.includes(h)) p.dias.push(h); }
export function marcarFeito(id, etapa) { progresso(id).feito[etapa] ??= dia(); marcarDia(id); return salvar(); }
export const exportar = () => JSON.stringify(tudo);
export function importar(copia) { tudo = copia; return salvar(); }
