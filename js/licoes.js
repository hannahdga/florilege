// Trilha, sons, lições, gramática e textos dos idiomas com unidades.
import * as R from "./revisao.js";
import * as D from "./dados.js";
import { parar } from "./audio.js";
import { C, P, I, estrela, main, ir, esc, floral, voltarPara, urlDe, botaoSom, idDe, vocabulario, soar } from "./base.js";
import { comecar } from "./sessao.js";

const ETAPAS = [["a", "Lição 1", "palavras e frases"], ["b", "Lição 2", "mais palavras e frases"], ["g", "Gramática", ""], ["t", "Texto", ""]];
const chaveEtapa = (n, e) => (e.length === 1 && "ab".includes(e) ? `l${n}${e}` : `${e}${n}`);
const rota = (n, e) => ({ a: `#/licao/${n}/a`, b: `#/licao/${n}/b`, g: `#/gramatica/${n}`, t: `#/texto/${n}` })[e];
export const etapas = () => C().unidades.flatMap((u, i) => ETAPAS.map(([e, nome]) => ({ chave: chaveEtapa(i + 1, e), rota: rota(i + 1, e), nome: e === "g" ? `gramática da unidade ${i + 1}` : e === "t" ? `texto “${u.texto.nome}”` : `${u.nome}, ${nome.toLowerCase()}` })));
export const proxima = () => etapas().find((e) => !P().feito[e.chave]);
export const estados = () => [...C().sons.map((_, i) => `s${i + 1}`), ...etapas().map((e) => e.chave)].map((k) => (P().feito[k] ? 2 : 0));
const marca = (k) => `<span class="marca${P().feito[k] ? " feita" : ""}" ${P().feito[k] ? 'role="img" aria-label="Feito"' : ""}>${P().feito[k] ? I.feito : ""}</span>`;
const som = (t) => `<span class="pron">${esc(t)}</span>`;

export function trilha() {
  const c = C(), f = P().feito, atual = proxima()?.chave, sf = c.sons.filter((_, i) => f[`s${i + 1}`]).length;
  main.innerHTML = `<h1>${c.nome}</h1>
    <div class="dupla espaco"><a class="item" href="#/sons"><b>Sons</b><span>${sf} de ${c.sons.length} ouvidos</span></a><a class="item" href="#/gramatica"><b>Gramática</b><span>Fichas e verbos</span></a></div>
    ${c.unidades.map((u, i) => `<section class="unidade"><h2>${estrela}${i + 1}. ${u.nome}</h2><p class="apoio">${u.sobre}</p><div class="passos">
      ${ETAPAS.map(([e, nome, desc]) => { const k = chaveEtapa(i + 1, e); return `<a class="passo${k === atual ? " atual" : ""}" href="${rota(i + 1, e)}">${marca(k)}<span><b>${nome}</b><small>${e === "g" ? u.gramatica.nome : e === "t" ? u.texto.sobre : desc}</small></span></a>`; }).join("")}</div></section>`).join("")}`;
}

/* ---------- sons ---------- */
export function sons() {
  const c = C();
  main.innerHTML = `${voltarPara("#/trilha")}<h1>Sons do ${c.nome.toLowerCase()}</h1><p class="apoio" style="margin:8px 0 20px">Só os que mudam para um ouvido brasileiro.</p>
    <button class="botao" data-pares>Treinar o ouvido</button>
    <div class="passos espaco">${c.sons.map((s, i) => `<a class="passo" href="#/som/${i + 1}">${marca(`s${i + 1}`)}<span><b lang="${c.lang}">${s.nome}</b><small>${s.soa}</small></span></a>`).join("")}</div>
    <h2 class="espaco">${estrela}Como ler a pronúncia</h2><p style="margin-top:8px">${c.legenda}</p>`;
}
const ouvidos = new Set();
export function umSom(n) {
  const c = C(), i = +n - 1, s = c.sons[i]; if (!s) return ir("#/sons");
  ouvidos.clear();
  main.innerHTML = `${voltarPara("#/sons", `${i + 1} de ${c.sons.length}`)}
    <div class="janela">${floral(i)}<div class="arco"><h1 class="gigante${s.nome.length > 4 ? " longo" : ""}" lang="${c.lang}">${s.nome}</h1><p class="comum">${s.regra ? "" : "soa "}<b>${s.soa}</b></p></div></div>
    <p class="dica">${s.dica}</p><div class="pilha" data-ouvir-tudo="s${n}">${s.ex.map((x) => botaoSom(x)).join("")}</div>
    <div class="vizinhas">${i ? `<a href="#/som/${i}">← anterior</a>` : "<i></i>"}${c.sons[i + 1] ? `<a href="#/som/${i + 2}">próximo →</a>` : `<a href="#/sons">todos os sons</a>`}</div>`;
}
function treinarOuvido() {
  const fila = R.embaralhar(C().pares).map((par) => { const [a, b] = R.embaralhar(par); return { tipo: "escolha", som: urlDe(a), texto: "Qual você ouviu?", ops: [a, b], letras: true, estrangeiras: true, resposta: `É <b lang="${C().lang}">${a}</b>, e não ${b}.`, somDepois: urlDe(a) }; });
  comecar(fila, { titulo: "Ouvido treinado", volta: "#/sons" });
}

/* ---------- lições ---------- */
const outras = (lista, x, campo, n = 3) => { const r = []; for (const y of R.embaralhar(lista)) if (r.length < n && y[campo] !== x[campo] && !r.includes(y[campo])) r.push(y[campo]); return r; };
const respostaDe = (x) => `<b lang="${C().lang}">${esc(x.t)}</b>${x.som ? ` · ${som(x.som)}` : ""} · ${esc(x.pt)}`;
const grande = (t) => `<div class="palavra" lang="${C().lang}">${esc(t)}</div>`;
export function perguntaPalavra(x, modo, lista) {
  const temSom = x.minha ? { fala: x.t } : { som: urlDe(x.t) }, comum = { tipo: "escolha", id: idDe(x), nome: x.t, rever: x.pt, resposta: respostaDe(x) };
  if (modo === "ouvir") return { ...comum, ...temSom, texto: "O que você ouviu?", ops: [x.pt, ...outras(lista, x, "pt")] };
  if (modo === "ler") return { ...comum, topo: grande(x.t), texto: "O que quer dizer?", ops: [x.pt, ...outras(lista, x, "pt")], somDepois: x.minha ? undefined : urlDe(x.t) };
  return { ...comum, topo: `<div class="palavra pt">${esc(x.pt)}</div>`, texto: `Como se diz em ${C().nome.toLowerCase()}?`, ops: [x.t, ...outras(lista, x, "t")], estrangeiras: true, somDepois: x.minha ? undefined : urlDe(x.t) };
}
const limpa = (p) => p.replace(/[.,!?;:…«»]+$/u, "");
function lacuna(fr) {
  const i = fr.t.toLowerCase().search(new RegExp(`(?<![\\p{L}])${fr.lacuna.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").toLowerCase()}(?![\\p{L}])`, "u"));
  const t = fr.t.slice(0, i) + "____" + fr.t.slice(i + fr.lacuna.length);
  return { tipo: "escolha", topo: `<div class="frase" lang="${C().lang}">${esc(t)}</div>`, texto: esc(fr.pt), ops: [fr.t.slice(i, i + fr.lacuna.length), ...fr.erradas], estrangeiras: true, resposta: respostaDe(fr), somDepois: urlDe(fr.t) };
}
function montar(fr, ouvindo) {
  const pecas = fr.t.split(/\s+/).map(limpa).filter(Boolean);
  return { tipo: "montar", ...(ouvindo ? { som: urlDe(fr.t) } : { topo: `<div class="frase">${esc(fr.pt)}</div>` }), texto: ouvindo ? "Monte a frase que você ouviu." : `Monte em ${C().nome.toLowerCase()}.`, pecas: [...pecas, ...(ouvindo ? [] : fr.erradas.slice(0, 1).filter((e) => !e.includes(" ") && !pecas.includes(e)))], certa: pecas.join(" "), resposta: respostaDe(fr), somDepois: urlDe(fr.t) };
}
export function licao(n, parte) {
  const u = C().unidades[+n - 1]; if (!u || !["a", "b"].includes(parte)) return ir("#/trilha");
  const b = parte === "b", palavras = b ? u.palavras.slice(5) : u.palavras.slice(0, 5), frases = b ? u.frases.slice(4) : u.frases.slice(0, 4), lista = u.palavras, fila = [];
  for (let i = 0; i < palavras.length; i += 2) {
    const par = palavras.slice(i, i + 2);
    par.forEach((x) => fila.push({ tipo: "carta", som: urlDe(x.t), x })); par.forEach((x) => fila.push(perguntaPalavra(x, i % 4 ? "ler" : "ouvir", lista)));
  }
  R.embaralhar(palavras).forEach((x) => fila.push(perguntaPalavra(x, "dizer", lista)));
  frases.forEach((f) => fila.push(lacuna(f))); frases.forEach((f, i) => fila.push(montar(f, i % 2 === 1)));
  comecar(fila, { titulo: "Lição feita", etapa: chaveEtapa(+n, parte), volta: "#/trilha", mais: ["#/", "Ver o jardim"] });
}

/* ---------- gramática ---------- */
export function gramatica(n) {
  const c = C();
  if (n === undefined) {
    main.innerHTML = `${voltarPara("#/trilha")}<h1>Gramática</h1><div class="passos espaco">${c.unidades.map((u, i) => `<a class="passo" href="#/gramatica/${i + 1}">${marca(`g${i + 1}`)}<span><b>${u.gramatica.nome}</b><small>Unidade ${i + 1}, ${u.nome.toLowerCase()}</small></span></a>`).join("")}${c.verbos ? `<a class="passo" href="#/verbos"><span class="marca"></span><span><b>Verbos em quatro tempos</b><small>${c.verbos.linhas.length} verbos com je, para consultar e ouvir</small></span></a>` : ""}</div>`;
    return;
  }
  const u = c.unidades[+n - 1]; if (!u) return ir("#/gramatica");
  const g = u.gramatica;
  main.innerHTML = `${voltarPara("#/trilha", `Unidade ${n}`)}<h1>${g.nome}</h1>${g.texto.map((p) => `<p class="dica">${p}</p>`).join("")}
    ${tabela(g.cab, g.linhas)}<p class="aviso">${g.cuidado}</p>
    <h2 class="espaco">${estrela}Exemplos</h2><div class="pilha" style="margin-top:10px">${g.exemplos.map((x) => botaoSom(x)).join("")}</div><button class="botao espaco" data-gramatica="${n}">Treinar</button>`;
}
const tabela = (cab, linhas, celula = (x) => x) => `<div class="rola" tabindex="0"><table><thead><tr>${cab.map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody>${linhas.map((l) => `<tr>${l.map((x, i) => (i ? `<td>${celula(x)}</td>` : `<th>${x}</th>`)).join("")}</tr>`).join("")}</tbody></table></div>`;
export function verbos() {
  const v = C().verbos; if (!v) return ir("#/gramatica");
  main.innerHTML = `${voltarPara("#/gramatica")}<h1>Verbos em quatro tempos</h1><p class="dica">Toque numa forma para ouvir. Os particípios estão no feminino: allée, venue, sentie.</p>${tabela(v.cab, v.linhas, (x) => `<button class="forma" data-som="${urlDe(x)}" lang="${C().lang}">${x}</button>`)}`;
}
const quiz = (lista, exemploLang) => lista.map((p) => ({ tipo: "escolha", topo: `<div class="frase">${p.p.replace("___", "____")}</div>`, texto: "", ops: p.o, estrangeiras: exemploLang, resposta: p.pq }));

/* ---------- textos ---------- */
let leitura = { lento: false, pausa: false, som: true, pt: false }, tocandoTudo = 0;
export function texto(n) {
  const u = C().unidades[+n - 1]; if (!u) return ir("#/trilha");
  const t = u.texto, chaves = [["som", "Pronúncia"], ["pt", "Tradução"], ["lento", "Devagar"], ["pausa", "Pausa para repetir"]];
  main.innerHTML = `${voltarPara("#/trilha", `Unidade ${n}`)}<h1 lang="${C().lang}" class="titulo-texto">${t.nome}</h1><p class="apoio">${t.sobre}</p>
    <div class="chaves">${chaves.map(([k, nome]) => `<button data-chave="${k}" aria-pressed="${leitura[k]}">${nome}</button>`).join("")}</div>
    <button class="botao" data-tudo>Ouvir tudo</button>
    <div class="texto${leitura.som ? "" : " sem-som"}${leitura.pt ? "" : " sem-pt"}">${t.linhas.map(([quem, fr, sm, pt], i) => `<div class="fala" data-linha="${i}">${quem ? `<small class="quem">${quem}</small>` : ""}
      <button class="ler" data-som="${urlDe(fr)}"><span lang="${C().lang}">${fr}</span></button>${`<p class="pron">${sm}</p>`}<p class="pt">${pt}</p>
      <div class="voz"><button data-gravar="${i}">${I.microfone}<span>Gravar minha voz</span></button><button data-minha="${i}" hidden>${I.som}<span>Ouvir a minha</span></button></div></div>`).join("")}</div>
    <p class="apoio nota-voz" role="status">Sua gravação fica só nesta tela e some quando você sai.</p><button class="botao espaco" data-perguntas="${n}">Responder sobre o texto</button>`;
}
function tocarTudo(i = 0, vez = ++tocandoTudo) {
  const linhas = [...main.querySelectorAll(".ler")], b = main.querySelector("[data-tudo]"); if (!b || vez !== tocandoTudo) return;
  if (i >= linhas.length) { b.textContent = "Ouvir tudo"; return; }
  b.textContent = "Parar"; linhas[i].scrollIntoView({ block: "center", behavior: "smooth" });
  const inicio = performance.now();
  soar(linhas[i], { lento: leitura.lento, fim: () => { linhas[i].classList.toggle("repetir", leitura.pausa); setTimeout(() => { linhas[i].classList.remove("repetir"); tocarTudo(i + 1, vez); }, leitura.pausa ? (performance.now() - inicio) * 1.2 + 600 : 350); } });
}
export function pararTudo() { tocandoTudo++; const b = main.querySelector("[data-tudo]"); if (b) b.textContent = "Ouvir tudo"; main.querySelector(".repetir")?.classList.remove("repetir"); parar(); }

/* gravação: fica na memória da página, nunca sai do aparelho */
let gravador = null, vozes = {};
const minhaVoz = new Audio();
export function largarVoz() { if (gravador?.state === "recording") gravador.stop(); gravador = null; minhaVoz.pause(); Object.values(vozes).forEach(URL.revokeObjectURL); vozes = {}; }
async function gravar(b) {
  const i = b.dataset.gravar, aviso = main.querySelector(".nota-voz");
  if (gravador?.state === "recording") { const mesma = gravador.linha === i; gravador.stop(); if (mesma) return; }
  pararTudo(); minhaVoz.pause();
  let canal;
  try { canal = await navigator.mediaDevices.getUserMedia({ audio: true }); }
  catch { aviso.textContent = "Não consegui usar o microfone. No iPhone, libere em Ajustes, Safari, Microfone."; aviso.scrollIntoView({ block: "center" }); return; }
  if (!b.isConnected) return canal.getTracks().forEach((t) => t.stop());
  const g = new MediaRecorder(canal), partes = []; g.linha = i; gravador = g;
  g.ondataavailable = (e) => partes.push(e.data);
  g.onstop = () => {
    canal.getTracks().forEach((t) => t.stop()); // solta o microfone: senão o iPhone abaixa o som
    b.classList.remove("gravando"); b.querySelector("span").textContent = "Gravar de novo";
    if (!b.isConnected || !partes.length) return;
    if (vozes[i]) URL.revokeObjectURL(vozes[i]);
    vozes[i] = URL.createObjectURL(new Blob(partes, { type: g.mimeType })); main.querySelector(`[data-minha="${i}"]`).hidden = false;
  };
  g.start(); b.classList.add("gravando"); b.querySelector("span").textContent = "Parar";
  setTimeout(() => { if (g.state === "recording") g.stop(); }, 30000);
}

export function clique(b) {
  const d = b.dataset;
  if (b.matches(".ler")) { pararTudo(); soar(b, { lento: leitura.lento }); }
  else if ("tudo" in d) (b.textContent === "Parar" ? pararTudo() : tocarTudo());
  else if (d.chave) { leitura[d.chave] = !leitura[d.chave]; b.setAttribute("aria-pressed", leitura[d.chave]); const t = main.querySelector(".texto"); t.classList.toggle("sem-som", !leitura.som); t.classList.toggle("sem-pt", !leitura.pt); }
  else if (d.gravar) gravar(b);
  else if (d.minha) { pararTudo(); minhaVoz.src = vozes[d.minha]; minhaVoz.play().catch(() => { main.querySelector(".nota-voz").textContent = "Não consegui tocar a gravação neste navegador."; }); }
  else if (d.perguntas) { const n = +d.perguntas; pararTudo(); comecar(quiz(C().unidades[n - 1].texto.perguntas), { titulo: "Texto feito", etapa: `t${n}`, volta: "#/trilha", mais: [`#/texto/${n}`, "Ler de novo"] }); }
  else if (d.gramatica) { const n = +d.gramatica; comecar(quiz(C().unidades[n - 1].gramatica.treino, true), { titulo: "Gramática feita", etapa: `g${n}`, volta: "#/trilha", mais: [`#/gramatica/${n}`, "Rever a ficha"] }); }
  else if ("pares" in d) treinarOuvido();
  else {
    const grupo = b.closest("[data-ouvir-tudo]"); if (grupo && d.som) { ouvidos.add(d.som); if (ouvidos.size === grupo.children.length) D.marcarFeito(C().id, grupo.dataset.ouvirTudo); }
    return false; // o toque do som segue para o app
  }
  return true;
}
export function perguntaRevisao(id) { const v = vocabulario(), x = v[id]; if (!x) return null; return perguntaPalavra(x, ["ouvir", "ler", "dizer"][Math.floor(Math.random() * 3)], Object.values(v)); }
