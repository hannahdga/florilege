// Regras da repetição espaçada e da sequência. Funções puras: não tocam na tela nem no aparelho.
export const INTERVALOS = [0, 1, 3, 7, 14, 30]; // dias até voltar, por nível
export const NIVEL_FLORIDA = 3;                 // acertou em 3 dias diferentes: pétala aberta
const FOLGA = 3;                                // até 2 dias sem praticar não quebram a sequência

export const dia = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const somar = (s, n) => { const [a, m, d] = s.split("-").map(Number); return dia(new Date(a, m - 1, d + n, 12)); };
export const distancia = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);

export function responder(carta, acertou, hoje) {
  if (!acertou) return { nivel: 0, volta: hoje };
  if (carta && carta.volta > hoje) return carta; // treino extra não adianta a revisão
  const nivel = Math.min((carta?.nivel ?? 0) + 1, INTERVALOS.length - 1);
  return { nivel, volta: somar(hoje, INTERVALOS[nivel]) };
}
export const vencidas = (cartas, hoje) => Object.keys(cartas).filter((id) => cartas[id].volta <= hoje);
export const estado = (carta) => (!carta ? 0 : carta.nivel >= NIVEL_FLORIDA ? 2 : 1);

export function sequencia(dias, hoje) {
  let n = 0, ref = hoje;
  for (const d of [...dias].sort().reverse()) {
    if (distancia(d, ref) > FOLGA) break;
    n++; ref = d;
  }
  return n;
}
export function embaralhar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
