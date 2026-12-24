# Florilège

App de idiomas para uso pessoal, no iPhone. Interface em português. O escopo completo fica fora do repositório; pedir a quem usa, se precisar.
**Estamos na Fase 1** (alfabeto russo). Glossário, outros idiomas e "Como soa" são da Fase 2. Sem IA paga, contas ou pagamentos.

## Decisões
- HTML, CSS e JS puros, sem build nem dependências. Caminhos sempre relativos (GitHub Pages usa subpasta).
- Cores e fontes só em `css/tema.css`. Italiana não tem cirílico: russo usa Cormorant Garamond.
- Conteúdo só em `conteudo/<idioma>.js`. Áudios numerados pela ordem das letras (01 a 33).
- Áudio nativo do Wikimedia Commons; créditos em `conteudo/creditos-ru.js` e na tela Ajustes (a licença exige).
- Áudio: um único `<audio>` com endereço direto; `sw.js` devolve trechos (206), que o Safari exige. Reservas em `js/audio.js`: blob e depois WebAudio (última, por ficar muda no silencioso).
- A ficha mostra também a letra em Montserrat: na Cormorant, Л e Д têm desenho incomum.
- Revisão: 1, 3, 7, 14, 30 dias; erro volta na mesma sessão. Treino extra não adianta a data. Pétala abre no nível 3.
- Sequência tolera até 2 dias sem praticar. Nada murcha.
- Decoração em `arte/`: só desenhos autorais (florais, borboleta, estrela), usados como máscara; a cor vem do tema. Não incluir recortes de terceiros: o repositório é público.
- Progresso em `localStorage`; cópia manual em Ajustes.

## Ao publicar
Aumentar `VERSAO` em `sw.js` e incluir arquivos novos em `ARQUIVOS`; sem isso o celular não atualiza.

## Testar
`python -m http.server 8123` na pasta e tela de 390x844 e 320x568. Regras: `node testes/revisao.test.mjs`.
