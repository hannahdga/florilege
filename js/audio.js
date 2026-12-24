// Um único <audio>, reaproveitado: depois do primeiro toque, o iPhone deixa tocar as próximas perguntas.
// Caminho normal: endereço direto (offline, o sw.js responde com os trechos que o Safari pede).
// Reservas, se o navegador recusar: o mesmo arquivo como blob e, por fim, WebAudio
// (a última porque fica muda quando o iPhone está no silencioso).
const tocador = new Audio();
const ESPERA = 1200; // ms: alguns navegadores deixam o play() pendurado, sem erro
let velocidade = 1, aoFim = null, botaoAtual = null, pedido = 0, contexto = null, fonte = null, direto = true, comBlob = true;

async function peloContexto(dados, meu) {
  contexto ??= new AudioContext();
  await contexto.resume();
  const som = await contexto.decodeAudioData(dados);
  if (meu !== pedido) return;
  fonte = contexto.createBufferSource(); fonte.buffer = som; fonte.playbackRate.value = velocidade; fonte.connect(contexto.destination);
  fonte.onended = () => { if (meu === pedido) terminou(); };
  fonte.start();
}
async function peloAudio(url) {
  tocador.src = url; tocador.defaultPlaybackRate = tocador.playbackRate = velocidade;
  let t; const limite = new Promise((_, nao) => { t = setTimeout(() => nao(new Error("demorou")), ESPERA); });
  try { await Promise.race([tocador.play(), limite]); } finally { clearTimeout(t); }
}

// opcoes: lento (bool), fim (função chamada quando o som termina sozinho)
export async function tocar(url, botao, opcoes = {}) {
  const meu = ++pedido;
  parar(); botaoAtual = botao; velocidade = opcoes.lento ? 0.72 : 1; aoFim = opcoes.fim ?? null;
  const passou = (e) => meu !== pedido || e.name === "AbortError" || e.name === "NotAllowedError";
  try {
    try { if (!direto) throw new Error("reserva"); await peloAudio(url); }
    catch (e) {
      if (passou(e)) throw e;
      direto = false; tocador.pause();
      const b = await (await fetch(url)).blob(), u = URL.createObjectURL(b);
      if (meu !== pedido) return true;
      try { if (!comBlob) throw new Error("reserva"); await peloAudio(u); }
      catch (e2) { if (passou(e2)) throw e2; comBlob = false; tocador.pause(); await peloContexto(await b.arrayBuffer(), meu); }
      finally { setTimeout(() => URL.revokeObjectURL(u), 10000); }
    }
    if (meu === pedido) botao?.classList.add("tocando");
    return true;
  } catch (e) { if (meu !== pedido) return true; parar(); return false; }
}
export function parar() {
  aoFim = null; tocador.pause(); globalThis.speechSynthesis?.cancel();
  if (fonte) { fonte.onended = null; try { fonte.stop(); } catch {} fonte = null; }
  botaoAtual?.classList.remove("tocando"); botaoAtual = null;
}
function terminou() { const f = aoFim; parar(); f?.(); }
tocador.addEventListener("ended", terminou);
// Voz do próprio aparelho: só para palavras que a pessoa cadastra, que não têm arquivo.
export function falar(texto, lang, botao) {
  if (!globalThis.speechSynthesis) return false;
  ++pedido; parar();
  const fala = new SpeechSynthesisUtterance(texto); fala.lang = lang; fala.rate = 0.9;
  botaoAtual = botao; botao?.classList.add("tocando"); fala.onend = fala.onerror = () => { if (botaoAtual === botao) parar(); };
  speechSynthesis.speak(fala); return true;
}
