// Navegação, início, revisão e ajustes. As outras telas estão em módulos próprios.
import creditos from "../conteudo/creditos-ru.js";
import * as R from "./revisao.js";
import * as D from "./dados.js";
import { parar } from "./audio.js";
import { flores } from "./flor.js";
import { idiomas, C, P, I, estrela, main, ir, plural, faixa, floral, voltarPara, soar } from "./base.js";
import * as S from "./sessao.js";
import * as A from "./alfabeto.js";
import * as L from "./licoes.js";
import * as G from "./glossario.js";
const nav = document.querySelector("nav");
let novaVersao = false;

function inicio() {
  const c = C(), { cartas, dias } = P(), hoje = R.dia(), alfabeto = !c.unidades;
  const est = alfabeto ? c.letras.map((l) => R.estado(cartas[l.id])) : L.estados(), abertas = est.filter((e) => e === 2).length;
  const semana = dias.filter((d) => { const n = R.distancia(d, hoje); return n >= 0 && n < 7; }).length, seq = R.sequencia(dias, hoje), venc = vencidas().length;
  let acao, resumo, frase, outra = "";
  if (alfabeto) {
    const g = A.grupoAtual(), novo = c.grupos[g] && A.doGrupo(g).every((l) => !cartas[l.id]);
    acao = venc ? ["#/revisao", `Revisar ${plural(venc, "letra", "letras")}`] : novo ? [`#/letra/${A.doGrupo(g)[0].id}/${g}`, "Conhecer letras novas"] : ["#/treino", "Treinar"];
    frase = "Cada letra é uma pétala. Ela abre quando você acerta em três dias diferentes.";
    resumo = [[`${abertas}/${est.length}`, "pétalas abertas"], [est.filter((e) => e === 1).length, "em botão"]];
  } else {
    const p = L.proxima(), seguir = p ? [p.rota, abertas ? "Continuar a trilha" : "Começar a trilha"] : ["#/trilha", "Rever a trilha"];
    acao = venc ? ["#/revisao", `Revisar ${plural(venc, "palavra", "palavras")}`] : seguir;
    outra = venc ? `<a class="botao sec" href="${seguir[0]}">${seguir[1]}</a>` : "";
    frase = p ? `A seguir: ${p.nome}.` : "Trilha completa. A revisão mantém tudo vivo.";
    resumo = [[`${abertas}/${est.length}`, "botões abertos"], [Object.keys(cartas).length, "palavras em estudo"]];
  }
  const instalado = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  main.innerHTML = `
    <div class="topo"><h1>Florilège</h1><a class="icone" href="#/ajustes" aria-label="Ajustes">${I.ajustes}</a></div>
    <div class="idiomas" role="group" aria-label="Idioma em estudo">${Object.values(idiomas).map((x) => `<button data-idioma="${x.id}" aria-pressed="${x === c}">${x.nome}</button>`).join("")}</div>
    ${novaVersao ? `<button class="botao sec" data-atualizar style="margin-bottom:14px">Há novidades: atualizar</button>` : ""}
    <p class="apoio">${frase}</p>
    <div class="canteiro">${floral(alfabeto ? 0 : 1)}<div class="veu"></div>${flores[c.flor](est, semana, `Flor do ${c.nome.toLowerCase()}: ${abertas} de ${est.length} abertas, ${plural(semana, "folha", "folhas")}`)}<div class="borboleta"></div></div>
    <div class="pilha"><a class="botao" href="${acao[0]}">${acao[1]}</a>${outra}</div>
    <div class="resumo">${[...resumo, [seq, `${seq === 1 ? "dia" : "dias"} em sequência`]].map(([n, t]) => `<div><b>${n}</b>${t}</div>`).join("")}</div>
    <p class="apoio" style="font-size:14px">Pode faltar até dois dias sem perder a sequência. Nada murcha.</p>
    ${instalado ? "" : `<p class="aviso"><b>Para instalar no iPhone:</b> abra no Safari, toque em Compartilhar e escolha “Adicionar à Tela de Início”. Faça isso antes de começar: o app instalado guarda o progresso separado do Safari.</p>`}`;
}
const perguntaRevisao = (id) => (C().unidades ? L : A).perguntaRevisao(id);
const vencidas = () => R.vencidas(P().cartas, R.dia()).filter(perguntaRevisao);
function revisao() {
  const v = R.embaralhar(vencidas()), hoje = R.dia(), letras = !C().unidades;
  if (v.length) return S.comecar(v.slice(0, 20).map(perguntaRevisao), { titulo: "Revisão feita", volta: "#/", mais: v.length > 20 ? ["#/revisao", `Revisar mais ${v.length - 20}`] : undefined });
  const prox = Object.values(P().cartas).map((c) => c.volta).sort()[0], quando = prox && (R.distancia(hoje, prox) === 1 ? "amanhã" : `em ${R.distancia(hoje, prox)} dias`);
  main.innerHTML = `${faixa(2)}<h1>Revisão</h1><p class="espaco" style="font-size:18px">${prox ? `Tudo em dia. A próxima revisão é ${quando}.` : letras ? "As letras aparecem aqui depois do primeiro treino." : "As palavras aparecem aqui depois da primeira lição."}</p>
    <p class="apoio" style="margin:8px 0 24px">O que você erra volta logo. O que você acerta volta em 1, 3, 7, 14 e 30 dias.</p><a class="botao" href="${letras ? "#/treino" : "#/trilha"}">${letras ? "Ir para o treino" : "Ir para a trilha"}</a>`;
}
function ajustes() {
  main.innerHTML = `${voltarPara("#/")}<h1 style="margin-bottom:24px">Ajustes</h1>
    <section><h2>${estrela}Cópia do progresso</h2><p class="apoio" style="margin-bottom:14px">O progresso de todos os idiomas fica só neste aparelho. Guarde uma cópia de vez em quando, por exemplo no app Arquivos.</p>
      <div class="pilha"><button class="botao" data-exportar>Salvar cópia</button><button class="botao sec" data-importar>Restaurar cópia</button></div>
      <input type="file" accept=".json,application/json" hidden><div class="retorno-copia espaco" role="status"></div></section>
    <section><h2>${estrela}Sem internet</h2><p class="guardados apoio" role="status">Conferindo…</p></section>
    <section class="creditos"><h2>${estrela}Créditos</h2>
      <p>Francês: voz sintética gerada com Piper, treinada com o corpus <a href="https://datashare.ed.ac.uk/handle/10283/2353">SIWIS</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. A pronúncia escrita é aproximada.</p>
      <p style="margin-top:10px">${creditos.alfabeto}</p><p style="margin-top:10px">Palavras russas, do Wikimedia Commons, com volume ajustado e silêncio cortado:</p>
      <ul>${creditos.palavras.map((c) => `<li><a lang="ru" style="font-family:inherit" href="${c.url}">${c.palavra}</a>: ${c.autor}, <a href="${c.licurl}">${c.lic}</a></li>`).join("")}</ul>
      <p>Desenhos florais e borboleta: acervo autoral, todos os direitos reservados.</p><p>Fontes Italiana, Cormorant Garamond e Montserrat, sob a SIL Open Font License.</p></section>`;
  main.querySelector("input").addEventListener("change", lerCopia); guardar();
}

/* ---------- cópia ---------- */
const avisar = (html) => { main.querySelector(".retorno-copia").innerHTML = html; };
async function salvarCopia() {
  const nome = `${R.dia()} - Florilege.json`, f = new File([D.exportar()], nome, { type: "application/json" });
  if (navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); avisar("Cópia pronta."); return; } catch (e) { if (e.name === "AbortError") return; } }
  const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); avisar("Cópia salva nos downloads.");
}
let copia = null;
async function lerCopia(e) {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  try { copia = D.validar(JSON.parse(await f.text())); } catch { copia = null; }
  if (!copia) return avisar("Este arquivo não é uma cópia do Florilège.");
  const conta = (p) => Object.keys(p?.cartas ?? {}).length, nomes = Object.values(idiomas).map((x) => `${x.nome}: ${conta(copia.idiomas[x.id])} na cópia, ${conta(D.progresso(x.id))} aqui`);
  avisar(`<p>Letras e palavras em estudo. ${nomes.join(". ")}.</p><p>Restaurar substitui o progresso deste aparelho.</p><button class="botao espaco" data-confirmar>Substituir pelo da cópia</button>`);
}

/* ---------- toques ---------- */
document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href^="#"]'); // mesmo endereço não dispara hashchange
  if (link) { if (link.hash === location.hash) { e.preventDefault(); rota(); } return; }
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (S.emSessao() && S.clique(b)) return;
  if (L.clique(b) || G.clique(b) || A.clique(b)) return;
  if (d.som || d.fala) soar(b);
  else if (d.idioma) { D.trocarIdioma(d.idioma); rota(); main.querySelector(`[data-idioma="${d.idioma}"]`)?.focus({ preventScroll: true }); }
  else if ("exportar" in d) salvarCopia();
  else if ("importar" in d) main.querySelector("input[type=file]").click();
  else if ("confirmar" in d && copia) { avisar(D.importar(copia) ? "Progresso restaurado." : "Não consegui salvar neste aparelho."); copia = null; abas(""); }
  else if ("atualizar" in d) location.reload();
});

/* ---------- rotas ---------- */
const ABAS = { licoes: [["", "Jardim"], ["trilha", "Trilha"], ["glossario", "Glossário"], ["revisao", "Revisão"]], letras: [["", "Jardim"], ["alfabeto", "Alfabeto"], ["treino", "Treino"], ["revisao", "Revisão"]] };
const DESENHOS = {
  "": '<circle cx="12" cy="8" r="2"/><path d="M12 6c-2-4 2-4 0 0M14 8c4-2 4 2 0 0M10 8c-4-2-4 2 0 0M12 10v11M12 18c1-3 3-4 6-4-1 3-3 4-6 4"/>',
  trilha: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3.500 3.500 0 0 0 0-7H9a3.500 3.500 0 0 1 0-7h7"/>', glossario: '<path d="M12 6c-2-1.500-5-2-8-1.500v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500v-13C17 4 14 4.500 12 6zM12 6v13"/>',
  alfabeto: '<path d="M17 20V4h-6a4.500 4.500 0 0 0 0 9h6M12 13l-5 7"/>', treino: '<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z"/>', revisao: '<path d="M20 12a8 8 0 1 1-2.500-5.800M20 3v4h-4"/>',
};
function abas(atual) { nav.innerHTML = `<div>${ABAS[C().unidades ? "licoes" : "letras"].map(([k, n]) => `<a href="#/${k}" ${k === atual ? 'aria-current="page"' : ""}><svg viewBox="0 0 24 24" aria-hidden="true">${DESENHOS[k]}</svg>${n}</a>`).join("")}</div>`; }
const LICOES = { trilha: L.trilha, sons: L.sons, som: L.umSom, licao: L.licao, gramatica: L.gramatica, verbos: L.verbos, texto: L.texto, glossario: G.glossario };
const LETRAS = { alfabeto: A.alfabeto, letra: A.ficha, treino: A.treino };
function rota() {
  S.encerrar(); L.pararTudo(); L.largarVoz(); parar();
  const [, tela = "", a, b] = decodeURIComponent(location.hash).split("/"), telas = { revisao, ajustes, ...(C().unidades ? LICOES : LETRAS) };
  if (!["treino", "letra"].includes(tela)) A.esquecerGrupo();
  const existe = Object.hasOwn(telas, tela);
  abas(!existe ? "" : { letra: b === undefined ? "alfabeto" : "treino", ajustes: "", sons: "trilha", som: "trilha", licao: "trilha", gramatica: "trilha", verbos: "trilha", texto: "trilha" }[tela] ?? tela);
  window.scrollTo(0, 0); (existe ? telas[tela] : inicio)(a, b);
}
addEventListener("hashchange", rota);
rota();

/* ---------- offline ---------- */
const sw = navigator.serviceWorker, noInicio = () => !S.emSessao() && /^(#\/?)?$/.test(location.hash);
async function guardar() { // pede ao service worker que complete os áudios que faltam
  const reg = await sw?.ready.catch(() => null), onde = () => main.querySelector(".guardados");
  if (!reg?.active) { if (onde()) onde().textContent = "Este navegador não guarda o app para uso sem internet."; return; }
  const canal = new MessageChannel();
  canal.port1.onmessage = ({ data }) => { if (onde()) onde().textContent = data.tem === data.total ? `Tudo guardado: ${data.total} arquivos. O app funciona sem internet.` : `${data.tem} de ${data.total} arquivos guardados. ${data.fim ? "Abra de novo com internet para completar." : "Guardando o resto…"}`; };
  reg.active.postMessage("guardar", [canal.port2]);
}
if (sw) {
  const jaTinha = !!sw.controller;
  sw.register("sw.js").then(guardar).catch(() => {});
  sw.addEventListener("controllerchange", () => { if (jaTinha) { novaVersao = true; if (noInicio()) inicio(); } });
}
document.addEventListener("visibilitychange", () => { if (document.hidden) return; sw?.getRegistration().then((r) => r?.update()).catch(() => {}); if (noInicio()) inicio(); });
navigator.storage?.persist?.().catch(() => {});
