// Progresso no aparelho, por idioma.
import { dia } from "./revisao.js";
const CHAVE = "florilege";
const vazio = () => ({ versao: 1, idiomas: {} });
const DATA = /^\d{4}-\d{2}-\d{2}$/;

// Aceita só o formato esperado: serve para o aparelho e para cópias importadas.
export function validar(bruto) {
  if (!bruto || bruto.versao !== 1 || typeof bruto.idiomas !== "object" || !bruto.idiomas) return null;
  const ok = vazio();
  for (const [id, i] of Object.entries(bruto.idiomas)) {
    if (!/^[a-z]{2}$/.test(id)) continue;
    const cartas = {};
    for (const [l, c] of Object.entries(i?.cartas ?? {}))
      if ([...l].length === 1 && Number.isInteger(c?.nivel) && c.nivel >= 0 && c.nivel <= 5 && DATA.test(c.volta)) cartas[l] = { nivel: c.nivel, volta: c.volta };
    const dias = Array.isArray(i?.dias) ? [...new Set(i.dias.filter((d) => DATA.test(d)))].sort() : [];
    ok.idiomas[id] = { cartas, dias };
  }
  return ok;
}
let tudo;
try { tudo = validar(JSON.parse(localStorage.getItem(CHAVE))) ?? vazio(); } catch { tudo = vazio(); }

export const progresso = (id) => (tudo.idiomas[id] ??= { cartas: {}, dias: [] });
export function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(tudo)); return true; } catch { return false; } }
export function marcarDia(id) { const p = progresso(id), h = dia(); if (!p.dias.includes(h)) p.dias.push(h); }
export const exportar = () => JSON.stringify(tudo);
export function importar(novo) { tudo = novo; return salvar(); }
