// A camomila do russo: uma pétala por letra, uma folha por dia praticado na última semana.
export function camomila(estados, folhas, rotulo) {
  const cx = 160, cy = 118, fora = 19;
  const petala = (e, i) => {
    const ext = i < fora, n = ext ? fora : estados.length - fora, k = ext ? i : i - fora;
    const ang = (360 / n) * k + (ext ? 0 : 9), r = ext ? 104 : 76, w = ext ? 13 : 11;
    return `<path class="petala p${e}" transform="rotate(${ang.toFixed(1)} ${cx} ${cy})" d="M${cx} ${cy - 18}C${cx - w} ${cy - r * 0.5} ${cx - w - 1} ${cy - r + 8} ${cx - 3} ${cy - r}Q${cx} ${cy - r + 4} ${cx + 3} ${cy - r}C${cx + w + 1} ${cy - r + 8} ${cx + w} ${cy - r * 0.5} ${cx} ${cy - 18}Z"/>`;
  };
  const folha = (i) => {
    const y = 366 - i * 19, s = i % 2 ? -1 : 1, x = 160 + Math.sin((366 - y) / 45) * 4, t = 58 - i * 4;
    return `<path d="M${x} ${y}c${s * t * 0.3} ${-20} ${s * t * 0.8} ${-22} ${s * t} ${-16}c${s * -t * 0.15} ${14} ${s * -t * 0.6} ${20} ${s * -t} ${16}Z" fill="var(--${i % 3 ? "salvia" : "verde-medio"})"/><path d="M${x} ${y}q${s * t * 0.5} -12 ${s * t * 0.85} -14" stroke="var(--fundo)" stroke-width=".8" fill="none"/>`;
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
