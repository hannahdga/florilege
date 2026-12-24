# Florilège

App de idiomas para uso pessoal, no iPhone. Interface em português. O escopo completo fica fora do repositório; pedir a quem usa, se precisar.
**Fase 2 em curso:** russo (alfabeto) e francês (completo) prontos; faltam italiano, espanhol, lições de russo e, por último, inglês profissional. Sem IA paga, contas ou pagamentos.

## Onde está cada coisa
- `conteudo/<idioma>.js`: só dados. Idioma com `unidades` ganha trilha, sons, gramática, textos e glossário; só com `letras`, alfabeto e treino. Registrar em `js/base.js`, com uma flor em `js/flor.js`.
- `js/sessao.js` é o motor de perguntas de tudo. `js/licoes.js` trilha e textos, `js/glossario.js`, `js/alfabeto.js`, `js/app.js` rotas, início, revisão e ajustes.
- `ferramentas/gerar-audio.py` cria os áudios que faltam (Piper); `ferramentas/preparar.mjs` atualiza a lista e a versão em `sw.js`.

## Decisões
- HTML, CSS e JS puros, sem dependências. Caminhos sempre relativos (GitHub Pages usa subpasta).
- Cores, fontes e desenhos só em `css/tema.css`. Italiana não tem cirílico, œ nem ẽ: idiomas estudados usam Cormorant Garamond. Na Cormorant, Л e Д são incomuns: a ficha mostra também a Montserrat.
- Áudio das letras russas é nativo (Wikimedia Commons); frases usam voz sintética de licença aberta. Créditos na tela Ajustes são exigidos pelas licenças.
- Nome do áudio = hash do texto (`js/textos.js`): mudou o texto, mudou o arquivo.
- Um único `<audio>` com endereço direto; `sw.js` devolve trechos (206), que o Safari exige. Reservas: blob e depois WebAudio.
- Gravação da voz fica só na memória da página. Texto digitado pela pessoa passa sempre por `esc()`.
- Revisão: 1, 3, 7, 14, 30 dias; erro volta na mesma sessão. Sequência tolera 2 dias de falta. Nada murcha.
- Decoração em `arte/`: só desenhos autorais, usados como máscara. Nada de recortes de terceiros: o repositório é público.
- Progresso em `localStorage`; a validação em `js/dados.js` precisa continuar aceitando cópias antigas.

## Publicar
`node testes/revisao.test.mjs && node testes/licoes.test.mjs fr && node ferramentas/preparar.mjs`, testar em 390x844 e 320x568, commit e push. Sem o `preparar`, o celular não atualiza.
