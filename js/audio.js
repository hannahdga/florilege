// Um único <audio>, reaproveitado: depois do primeiro toque, o iPhone deixa tocar as próximas perguntas.
// Caminho normal: endereço direto (offline, o sw.js responde com os trechos que o Safari pede).
// Reservas, se o navegador recusar: o mesmo arquivo como blob e, por fim, WebAudio
// (a última porque fica muda quando o iPhone está no silencioso).
const tocador = new Audio();
const ESPERA = 1200; // ms: alguns navegadores deixam o play() pendurado, sem erro
let botaoAtual = null, pedido = 0, contexto = null, fonte = null, direto = true, comBlob = true;

async function peloContexto(dados, meu) {
  contexto ??= new AudioContext();
  await contexto.resume();
  const som = await contexto.decodeAudioData(dados);
  if (meu !== pedido) return;
  fonte = contexto.createBufferSource(); fonte.buffer = som; fonte.connect(contexto.destination);
  fonte.onended = () => { if (meu === pedido) parar(); };
  fonte.start();
}
async function peloAudio(url) {
  tocador.src = url;
  let t; const limite = new Promise((_, nao) => { t = setTimeout(() => nao(new Error("demorou")), ESPERA); });
  try { await Promise.race([tocador.play(), limite]); } finally { clearTimeout(t); }
}

export async function tocar(url, botao) {
  const meu = ++pedido;
  parar(); botaoAtual = botao;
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
  tocador.pause();
  if (fonte) { fonte.onended = null; try { fonte.stop(); } catch {} fonte = null; }
  botaoAtual?.classList.remove("tocando"); botaoAtual = null;
}
tocador.addEventListener("ended", parar);
