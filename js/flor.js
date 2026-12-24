const folha = (i) => {
  const y = 366 - i * 19, s = i % 2 ? -1 : 1, x = 160 + Math.sin((366 - y) / 45) * 4, t = 58 - i * 4;
  return `<path d="M${x} ${y}c${s * t * 0.3} ${-20} ${s * t * 0.8} ${-22} ${s * t} ${-16}c${s * -t * 0.15} ${14} ${s * -t * 0.6} ${20} ${s * -t} ${16}Z" fill="var(--${i % 3 ? "salvia" : "verde-medio"})"/><path d="M${x} ${y}q${s * t * 0.5} -12 ${s * t * 0.85} -14" stroke="var(--fundo)" stroke-width=".8" fill="none"/>`;
};
const haste = '<path d="M160 384C150 320 172 250 160 130" stroke="var(--verde-medio)" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
const chao = '<path d="M70 388q90 -16 180 0" stroke="var(--areia)" stroke-width="3" fill="none" stroke-linecap="round"/>';
// A camomila do russo: uma pétala por letra, uma folha por dia praticado na última semana.
export function camomila(estados, folhas, rotulo) {
  const cx = 160, cy = 118, fora = 19;
  const petala = (e, i) => {
    const ext = i < fora, n = ext ? fora : estados.length - fora, k = ext ? i : i - fora;
    const ang = (360 / n) * k + (ext ? 0 : 9), r = ext ? 104 : 76, w = ext ? 13 : 11;
    return `<path class="petala p${e}" transform="rotate(${ang.toFixed(1)} ${cx} ${cy})" d="M${cx} ${cy - 18}C${cx - w} ${cy - r * 0.5} ${cx - w - 1} ${cy - r + 8} ${cx - 3} ${cy - r}Q${cx} ${cy - r + 4} ${cx + 3} ${cy - r}C${cx + w + 1} ${cy - r + 8} ${cx + w} ${cy - r * 0.5} ${cx} ${cy - 18}Z"/>`;
  };
  return `<svg class="flor" viewBox="0 0 320 400" role="img" aria-label="${rotulo}">
    <path d="M70 388q90 -16 180 0" stroke="var(--areia)" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g class="copa"><path d="M160 384C150 320 172 250 160 130" stroke="var(--verde-medio)" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${Array.from({ length: folhas }, (_, i) => folha(i)).join("")}
    ${estados.map(petala).join("")}
    <circle cx="${cx}" cy="${cy}" r="21" fill="var(--ameixa)"/>
    ${Array.from({ length: 34 }, (_, i) => { const a = i * 2.39996, r = 3.2 * Math.sqrt(i); return `<circle cx="${(cx + r * Math.cos(a)).toFixed(1)}" cy="${(cy + r * Math.sin(a)).toFixed(1)}" r="1.1" fill="var(--rosa-malva)"/>`; }).join("")}
    </g></svg>`;
}
// A lavanda do francês: um botão por etapa da trilha, de baixo para cima.
export function lavanda(estados, folhas, rotulo) {
  const voltas = Math.ceil(estados.length / 3);
  const botao = (e, i) => {
    const volta = Math.floor(i / 3), lado = (i % 3) - 1, k = volta / (voltas - 1), y = 236 - k * 206, x = 160 + (1 - k) * 2, t = 1.75 - k * 0.8;
    return `<path class="petala p${e}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${lado * (62 - k * 14)}) scale(${t.toFixed(2)})" d="M0 2C-9 -4 -10 -18 -4 -26Q-2 -22 0 -27Q2 -22 4 -26C10 -18 9 -4 0 2Z"/>`;
  };
  const ordem = estados.map((e, i) => [e, i]).sort((a, b) => Math.floor(b[1] / 3) - Math.floor(a[1] / 3) || Math.abs(b[1] % 3 - 1) - Math.abs(a[1] % 3 - 1));
  return `<svg class="flor" viewBox="0 0 320 400" role="img" aria-label="${rotulo}">${chao}
    <g class="copa"><path d="M160 384C152 330 166 280 162 30" stroke="var(--verde-medio)" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${Array.from({ length: folhas }, (_, i) => folha(i)).join("")}${ordem.map(([e, i]) => botao(e, i)).join("")}</g></svg>`;
}
export const flores = { camomila, lavanda };
