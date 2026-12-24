import idioma from "../conteudo/ru.js";
import creditos from "../conteudo/creditos-ru.js";
import * as R from "./revisao.js";
import * as D from "./dados.js";
import { tocar, parar } from "./audio.js";
import { camomila } from "./flor.js";

const main = document.querySelector("main"), nav = document.querySelector("nav");
const { letras, grupos, lang } = idioma;
const porId = Object.fromEntries(letras.map((l, i) => [l.id, { ...l, n: i }]));
const arq = (l, tipo) => `audio/${idioma.id}/${tipo}/${String(porId[l.id].n + 1).padStart(2, "0")}.mp3`;
const P = () => D.progresso(idioma.id);
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const doGrupo = (i) => (grupos[i] ? [...grupos[i].letras].map((x) => porId[x]) : letras.map((l) => porId[l.id]));
const ic = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I = {
  som: ic('<path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'),
  fechar: ic('<path d="M6 6l12 12M18 6L6 18"/>'), voltar: ic('<path d="M15 5l-7 7 7 7"/>'),
  ajustes: ic('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'),
};
const ARTES = ["beija-flor", "passaro", "lotus", "peonia"]; // cada grupo de letras tem seu floral
const estrela = '<i class="estrela" aria-hidden="true"></i>';
let grupoEscolhido = null, sessao = null;
const grupoAtual = () => { const i = grupos.findIndex((g) => [...g.letras].some((x) => !P().cartas[x])); return i < 0 ? grupos.length : i; };

/* ---------- telas ---------- */
function inicio() {
  const { cartas, dias } = P(), hoje = R.dia();
  const est = letras.map((l) => R.estado(cartas[l.id])), abertas = est.filter((e) => e === 2).length;
  const semana = dias.filter((d) => { const n = R.distancia(d, hoje); return n >= 0 && n < 7; }).length;
  const seq = R.sequencia(dias, hoje), venc = R.vencidas(cartas, hoje).length, g = grupoAtual(), novo = grupos[g] && doGrupo(g).every((l) => !cartas[l.id]);
  const acao = venc ? ["#/revisao", `Revisar ${plural(venc, "letra", "letras")}`] : novo ? [`#/letra/${doGrupo(g)[0].id}/${g}`, "Conhecer letras novas"] : ["#/treino", "Treinar"];
  const instalado = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  main.innerHTML = `
    <div class="topo"><h1>Florilège</h1><a class="icone" href="#/ajustes" aria-label="Ajustes">${I.ajustes}</a></div>
    <p class="apoio">Cada letra é uma pétala. Ela abre quando você acerta em três dias diferentes.</p>
    <div class="canteiro"><div class="floral beija-flor"></div><div class="veu"></div>${camomila(est, semana, `Camomila do russo: ${abertas} de ${letras.length} pétalas abertas, ${plural(semana, "folha", "folhas")}`)}<div class="borboleta"></div></div>
    <a class="botao" href="${acao[0]}">${acao[1]}</a>
    <div class="resumo"><div><b>${abertas}/${letras.length}</b>pétalas abertas</div><div><b>${est.filter((e) => e === 1).length}</b>em botão</div><div><b>${seq}</b>${seq === 1 ? "dia" : "dias"} em sequência</div></div>
    <p class="apoio" style="font-size:14px">Pode faltar até dois dias sem perder a sequência. Nada murcha.</p>
    ${instalado ? "" : `<p class="aviso"><b>Para instalar no iPhone:</b> abra no Safari, toque em Compartilhar e escolha “Adicionar à Tela de Início”. Faça isso antes de começar: o app instalado guarda o progresso separado do Safari.</p>`}`;
}
function alfabeto() {
  main.innerHTML = `<h1>Alfabeto russo</h1>
    <p class="legenda"><span><i style="background:var(--areia)"></i>por conhecer</span><span><i style="background:var(--rosa-malva)"></i>em botão</span><span><i style="background:var(--rosa-antigo)"></i>aberta</span></p>
    <div class="grade">${letras.map((l) => `<a class="letra p${R.estado(P().cartas[l.id])}" href="#/letra/${l.id}"><span lang="${lang}">${l.letra}${l.id}</span><small>${l.soa.split(":")[0]}</small></a>`).join("")}</div>`;
}
function ficha(id, g) {
  const l = porId[id]; if (!l) return ir("#/alfabeto");
  const emGrupo = grupos[g], lista = emGrupo ? doGrupo(g) : letras.map((x) => porId[x.id]), i = lista.findIndex((x) => x.id === id);
  if (i < 0) return ir("#/alfabeto");
  const suf = emGrupo ? `/${g}` : "", ant = lista[i - 1], prox = lista[i + 1];
  const palavra = [...l.palavra].map((c) => (c === l.id ? `<em>${c}</em>` : c)).join("");
  main.innerHTML = `
    <div class="topo"><a class="icone" href="${emGrupo ? "#/treino" : "#/alfabeto"}" aria-label="Voltar">${I.voltar}</a><span class="apoio">${emGrupo ? `${emGrupo.nome}, ${i + 1} de ${lista.length}` : `${i + 1} de ${lista.length}`}</span><span class="icone"></span></div>
    <div class="janela"><div class="floral ${ARTES[grupos.findIndex((x) => x.letras.includes(l.id)) % ARTES.length]}"></div><div class="arco">
      <h1 class="gigante" lang="${lang}">${l.letra}${l.id}</h1>
      <p class="comum"><span lang="${lang}">${l.letra} ${l.id}</span>em telas e placas</p></div></div>
    <p class="soa">${l.soa.startsWith("sem som") ? `<b>${l.soa}</b>` : `soa como <b>${l.soa}</b>`}</p>
    <p class="dica">${l.dica}</p>
    <div class="pilha">
      <button class="som" data-som="${arq(l, "letras")}"><span class="disco">${I.som}</span><span><span class="ru" lang="${lang}">${l.letra}</span><small>Nome da letra em russo</small></span></button>
      <button class="som" data-som="${arq(l, "palavras")}"><span class="disco">${I.som}</span><span><span class="ru" lang="${lang}">${palavra}</span><small>${l.le} · ${l.pt}</small></span></button>
    </div>
    ${l.nota ? `<p class="aviso">${l.nota}</p>` : ""}
    <div class="vizinhas">${ant ? `<a href="#/letra/${ant.id}${suf}" aria-label="Letra anterior">${"←"} <span lang="${lang}">${ant.letra}</span></a>` : "<i></i>"}${prox ? `<a href="#/letra/${prox.id}${suf}" aria-label="Próxima letra"><span lang="${lang}">${prox.letra}</span> →</a>` : "<i></i>"}</div>
    ${emGrupo && !prox ? `<button class="botao espaco" data-treinar="${g}">Treinar estas letras</button>` : ""}`;
}
function treino() {
  const g = grupoEscolhido ?? grupoAtual(), lista = doGrupo(g), semOuvir = lista.every((l) => l.semSom);
  const linhas = [...grupos.map((x) => [x.nome, x.letras.toUpperCase().split("").join(" ")]), ["Todas as letras", String(letras.length)]];
  main.innerHTML = `<h1>Treino</h1>
    <h2 class="espaco">${estrela}Letras</h2>
    <div class="grupos">${linhas.map(([n, x], i) => `<button class="grupo" data-grupo="${i}" aria-pressed="${i === g}">${n}<span lang="${lang}">${x}</span></button>`).join("")}</div>
    <h2>${estrela}Como treinar</h2>
    <div class="pilha" style="margin-top:12px">
      <a class="item" style="text-decoration:none;color:inherit" href="#/letra/${lista[0].id}${grupos[g] ? `/${g}` : ""}"><b>Conhecer</b><span>Veja a ficha de cada letra antes de treinar.</span></a>
      <button class="item" data-modo="ouvir" ${semOuvir ? "disabled" : ""}><b>Ouvir e escolher a letra</b><span>${semOuvir ? "Ъ e Ь não têm som para ouvir." : "Você ouve o nome da letra em russo."}</span></button>
      <button class="item" data-modo="ver"><b>Ver a letra e escolher o som</b><span>Depois de responder, você ouve a palavra de exemplo.</span></button>
      <button class="item" data-modo="falsos"><b>Falsos amigos</b><span>В, Н, Р, С, У e Х: parecem nossas, mas soam diferente.</span></button>
    </div>`;
}
function revisao() {
  const { cartas } = P(), hoje = R.dia(), v = R.vencidas(cartas, hoje).filter((id) => porId[id]);
  if (v.length) return comecar("revisao", R.embaralhar(v).map((id) => ({ id, modo: !porId[id].semSom && Math.random() < 0.5 ? "ouvir" : "ver" })));
  const prox = Object.values(cartas).map((c) => c.volta).sort()[0];
  const quando = prox && (R.distancia(hoje, prox) === 1 ? "amanhã" : `em ${R.distancia(hoje, prox)} dias`);
  main.innerHTML = `<div class="faixa"><div class="floral lotus"></div><div class="selo"><div class="borboleta"></div></div></div><h1>Revisão</h1><p class="espaco" style="font-size:18px">${prox ? `Tudo em dia. A próxima revisão é ${quando}.` : "As letras aparecem aqui depois do primeiro treino."}</p>
    <p class="apoio" style="margin:8px 0 24px">O que você erra volta logo. O que você acerta volta em 1, 3, 7, 14 e 30 dias.</p><a class="botao" href="#/treino">Ir para o treino</a>`;
}
function ajustes() {
  main.innerHTML = `<div class="topo"><a class="icone" href="#/" aria-label="Voltar">${I.voltar}</a></div><h1 style="margin-bottom:24px">Ajustes</h1>
    <section><h2>${estrela}Cópia do progresso</h2><p class="apoio" style="margin-bottom:14px">O progresso fica só neste aparelho. Guarde uma cópia de vez em quando, por exemplo no app Arquivos.</p>
      <div class="pilha"><button class="botao" data-exportar>Salvar cópia</button><button class="botao sec" data-importar>Restaurar cópia</button></div>
      <input type="file" accept=".json,application/json" hidden><div class="retorno-copia espaco" role="status"></div></section>
    <section class="creditos"><h2>${estrela}Créditos</h2>
      <p>${creditos.alfabeto}</p><p style="margin-top:10px">Palavras, do Wikimedia Commons, com volume ajustado e silêncio cortado:</p>
      <ul>${creditos.palavras.map((c) => `<li><a lang="${lang}" style="font-family:inherit" href="${c.url}">${c.palavra}</a>: ${c.autor}, <a href="${c.licurl}">${c.lic}</a></li>`).join("")}</ul>
      <p>Desenhos florais e borboleta: acervo autoral, todos os direitos reservados.</p><p>Fontes Italiana, Cormorant Garamond e Montserrat, sob a SIL Open Font License.</p></section>`;
  main.querySelector("input").addEventListener("change", lerCopia);
}

/* ---------- sessão de perguntas ---------- */
function comecar(modo, fila) {
  sessao = { modo, fila, total: fila.length, feitas: 0, certas: 0, erradas: new Set() };
  document.body.classList.add("praticando"); perguntar();
}
function iniciarTreino(modo, g) {
  if (modo === "falsos") {
    const f = letras.filter((l) => l.parece).map((l) => l.id);
    return comecar(modo, [...R.embaralhar(f).map((id) => ({ id, modo: "ver" })), ...R.embaralhar(f).map((id) => ({ id, modo: "ouvir" }))]);
  }
  const ids = doGrupo(g).filter((l) => modo !== "ouvir" || !l.semSom).map((l) => l.id), alvo = Math.min(10, ids.length * 2), fila = [];
  // no conjunto completo, primeiro o que está mais fraco
  const ordem = () => R.embaralhar(ids).sort((a, b) => (P().cartas[a]?.nivel ?? 0) - (P().cartas[b]?.nivel ?? 0));
  while (fila.length < alvo) for (const id of ordem()) if (fila.length < alvo) fila.push({ id, modo });
  comecar(modo, fila);
}
function opcoes(q) {
  const l = porId[q.id], falsos = letras.filter((x) => x.parece && x.id !== l.id);
  const g = grupos.findIndex((x) => x.letras.includes(l.id)), usa = (x) => x.id !== l.id && (q.modo === "ver" || !x.semSom);
  const perto = sessao.modo === "falsos" ? falsos : doGrupo(g).filter(usa);
  const outros = R.embaralhar(letras.filter((x) => usa(x) && !perto.some((p) => p.id === x.id)));
  const cand = [...R.embaralhar(perto), ...outros];
  if (q.modo === "ouvir") return R.embaralhar([l, ...cand.slice(0, 3)]).map((x) => ({ texto: x.letra, certa: x.id === l.id }));
  const textos = [l.soa, ...(l.parece ? [l.parece[1]] : [])];
  for (const x of cand) if (textos.length < 4 && !textos.includes(x.soa)) textos.push(x.soa);
  return R.embaralhar(textos).map((t) => ({ texto: t, certa: t === l.soa }));
}
function perguntar() {
  const q = sessao.fila[0]; if (!q) return fim();
  const l = porId[q.id], ouvir = q.modo === "ouvir"; sessao.respondida = false; sessao.ops = opcoes(q);
  main.innerHTML = `
    <div class="topo"><button class="icone" data-sair aria-label="Sair do treino">${I.fechar}</button><div class="barra" role="progressbar" aria-label="Progresso" aria-valuemin="0" aria-valuemax="${sessao.total}" aria-valuenow="${sessao.feitas}"><i style="width:${(100 * sessao.feitas) / sessao.total}%"></i></div><span class="icone"></span></div>
    <div class="pergunta">${ouvir ? `<button class="ouvir som-pergunta" data-som="${arq(l, "letras")}" aria-label="Ouvir de novo">${I.som}</button><p>Que letra é esta?</p>` : `<div class="gigante" lang="${lang}">${l.letra}${l.id}</div><p>Que som ela tem?</p>`}</div>
    <div class="opcoes">${sessao.ops.map((o, i) => `<button class="opcao${ouvir ? " ru" : ""}" ${ouvir ? `lang="${lang}"` : ""} data-op="${i}">${o.texto}</button>`).join("")}</div>
    <div class="retorno" role="status"></div>`;
  window.scrollTo(0, 0);
  if (ouvir) soar(main.querySelector(".ouvir"));
}
function escolher(i) {
  if (sessao.respondida) return; sessao.respondida = true;
  const q = sessao.fila.shift(), l = porId[q.id], ok = sessao.ops[i].certa;
  P().cartas[l.id] = R.responder(P().cartas[l.id], ok, R.dia()); D.marcarDia(idioma.id); const salvou = D.salvar();
  if (ok) { sessao.feitas++; if (!sessao.erradas.has(l.id)) sessao.certas++; }
  else { sessao.erradas.add(l.id); sessao.fila.splice(Math.min(3, sessao.fila.length), 0, q); }
  main.querySelectorAll(".opcao").forEach((b, k) => { b.disabled = true; if (sessao.ops[k].certa) b.classList.add("certa"); else if (k === i) b.classList.add("errada"); });
  main.querySelector(".barra i").style.width = `${(100 * sessao.feitas) / sessao.total}%`;
  main.querySelector(".retorno").innerHTML = `<p>${ok ? estrela : ""}<b>${ok ? "Isso." : "Ainda não."}</b> <span lang="${lang}" style="font-weight:600;font-size:20px">${l.letra}</span>: ${l.dica}${ok ? "" : " Ela volta daqui a pouco."}${salvou ? "" : " Não consegui salvar o progresso neste aparelho."}</p>
    <button class="botao" data-seguir>Continuar</button>`;
  main.querySelector("[data-seguir]").focus({ preventScroll: true });
  main.querySelector("[data-seguir]").scrollIntoView({ block: "nearest" });
  if (q.modo === "ver") tocar(arq(l, "palavras")); else parar();
}
function fim() {
  const s = sessao, n = s.erradas.size; sessao = null; document.body.classList.remove("praticando");
  main.innerHTML = `<div class="faixa"><div class="floral peonia"></div><div class="selo"><div class="borboleta"></div></div></div><h1>${s.modo === "revisao" ? "Revisão feita" : "Treino feito"}</h1>
    <p class="espaco" style="font-size:18px">${n ? `Estas letras pediram mais uma volta:` : "Você acertou todas de primeira."}</p>
    ${n ? `<div class="grade">${[...s.erradas].map((id) => `<a class="letra p1" href="#/letra/${id}"><span lang="${lang}">${porId[id].letra}${id}</span><small>${porId[id].soa.split(":")[0]}</small></a>`).join("")}</div>` : ""}
    <div class="pilha espaco"><a class="botao" href="#/">Ver o jardim</a><a class="botao sec" href="#/treino">Treinar mais</a></div>`;
  window.scrollTo(0, 0);
}

/* ---------- ações ---------- */
async function soar(b) { if (!(await tocar(b.dataset.som, b)) && b.isConnected && b.matches(".ouvir")) b.nextElementSibling.textContent = "Toque para ouvir. Que letra é esta?"; }
const avisar = (html) => { main.querySelector(".retorno-copia").innerHTML = html; };
async function salvarCopia() {
  const nome = `${R.dia()} - Florilege.json`, f = new File([D.exportar()], nome, { type: "application/json" });
  if (navigator.canShare?.({ files: [f] })) {
    try { await navigator.share({ files: [f] }); avisar("Cópia pronta."); return; } catch (e) { if (e.name === "AbortError") return; }
  }
  const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); avisar("Cópia salva nos downloads.");
}
let copia = null;
async function lerCopia(e) {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  try { copia = D.validar(JSON.parse(await f.text())); } catch { copia = null; }
  if (!copia) return avisar("Este arquivo não é uma cópia do Florilège.");
  const n = Object.keys(copia.idiomas[idioma.id]?.cartas ?? {}).length;
  avisar(`<p>A cópia tem ${plural(n, "letra praticada", "letras praticadas")}. Neste aparelho há ${Object.keys(P().cartas).length}. Restaurar substitui o progresso daqui.</p><button class="botao espaco" data-confirmar>Substituir pelo da cópia</button>`);
}
const ir = (h) => { location.hash = h; };
document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href^="#"]'); // mesmo endereço não dispara hashchange (ex.: "Treinar mais")
  if (link) { if (link.hash === location.hash) { e.preventDefault(); rota(); } return; }
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.som) soar(b);
  else if (d.op) escolher(+d.op);
  else if ("seguir" in d) perguntar();
  else if ("sair" in d) { const veioDaRevisao = sessao?.modo === "revisao"; sessao = null; veioDaRevisao ? ir("#/") : rota(); }
  else if (d.grupo) { grupoEscolhido = +d.grupo; const y = scrollY; treino(); scrollTo(0, y); main.querySelector(`[data-grupo="${d.grupo}"]`).focus({ preventScroll: true }); }
  else if (d.modo) iniciarTreino(d.modo, grupoEscolhido ?? grupoAtual());
  else if (d.treinar) { grupoEscolhido = +d.treinar; iniciarTreino("ver", +d.treinar); }
  else if ("exportar" in d) salvarCopia();
  else if ("importar" in d) main.querySelector("input[type=file]").click();
  else if ("confirmar" in d && copia) { avisar(D.importar(copia) ? "Progresso restaurado." : "Não consegui salvar neste aparelho."); copia = null; }
});
function rota() {
  sessao = null; parar(); document.body.classList.remove("praticando");
  const [, tela = "", a, b] = decodeURIComponent(location.hash).split("/");
  if (tela !== "treino" && tela !== "letra") grupoEscolhido = null;
  ({ alfabeto, treino, revisao, ajustes, letra: () => ficha(a, b === undefined ? -1 : +b) }[tela] ?? inicio)();
  const aba = { letra: b === undefined ? "alfabeto" : "treino", ajustes: "" }[tela] ?? tela;
  nav.querySelectorAll("a").forEach((x) => (x.dataset.aba === aba ? x.setAttribute("aria-current", "page") : x.removeAttribute("aria-current")));
  window.scrollTo(0, 0);
}
addEventListener("hashchange", rota);
document.addEventListener("visibilitychange", () => { if (!document.hidden && !sessao && /^(#\/?)?$/.test(location.hash)) inicio(); });
rota();
navigator.storage?.persist?.().catch(() => {});
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
