// Conteúdo do francês. Só dados. Voz das frases: sintética (ver ferramentas/gerar-audio.py).
// Linha de vocabulário: "francês | como soa | português | nota opcional"
// Como soa: ü = "u" com boca de "i" · ö = "eu" · ã õ ẽ = nasais · ê fechado, é aberto · r raspado · j de já, ch de chá
const v = (txt) => txt.trim().split("\n").map((l) => { const [t, som, pt, nota] = l.split("|").map((x) => x.trim()); return { t, som, pt, ...(nota ? { nota } : {}) }; });
// Frase: texto, como soa, português, palavra da lacuna, [erradas da lacuna]
const f = (t, som, pt, lacuna, erradas) => ({ t, som, pt, lacuna, erradas });
// Pergunta: enunciado, opções (a primeira é a certa), explicação
const q = (p, o, pq) => ({ p, o, pq });

export default {
  id: "fr", nome: "Francês", lang: "fr", flor: "lavanda",
  legenda: "<b>ü</b>: diga “i” com a boca de “u”. <b>ö</b>: diga “ê” com a boca de “ô”. <b>ã, õ, ẽ</b>: o som sai pelo nariz, sem fechar em “n”. <b>ê</b> fechado e <b>é</b> aberto, como em português. O <b>r</b> é sempre raspado, no fundo da garganta. A força vai para o fim da frase.",
  sons: [
    { id: "u", nome: "u", soa: "ü", dica: "Não existe em português. Diga “i”, mantenha a língua parada e arredonde os lábios como para “u”.", ex: v(`
      tu | tü | você
      une rue | ün rü | uma rua
      sûr | sür | certo, seguro`) },
    { id: "ou", nome: "ou", soa: "u", dica: "Este é o nosso “u” de uva. Trocar “ou” por “u” muda a palavra.", ex: v(`
      vous | vu | você (formal), vocês
      où | u | onde
      un jour | ẽ jur | um dia`) },
    { id: "eu", nome: "eu, œu", soa: "ö", dica: "Diga “ê” com a boca de “ô”. Antes de r, f ou l, abra um pouco mais, como um “é” arredondado.", ex: v(`
      deux | dö | dois
      un peu | ẽ pö | um pouco
      une sœur | ün sör | uma irmã`) },
    { id: "e", nome: "é, è, ê", soa: "ê fechado, é aberto", dica: "Cuidado: o acento funciona ao contrário do nosso. O é francês é fechado, como em “você”. O è e o ê são abertos, como em “café”.", ex: v(`
      un café | ẽ ka-fê | um café
      une mère | ün mér | uma mãe
      une fête | ün fét | uma festa`) },
    { id: "an", nome: "an, en, am, em", soa: "ã", dica: "Como o “ã” de maçã, com a boca mais aberta e arredondada. O “n” não se pronuncia.", ex: v(`
      un enfant | ẽ-nã-fã | uma criança
      le temps | lö tã | o tempo
      maintenant | mẽt-nã | agora`) },
    { id: "on", nome: "on, om", soa: "õ", dica: "Como “bom”, mas sem fechar os lábios no fim.", ex: v(`
      bon | bõ | bom
      un nom | ẽ nõ | um nome
      une maison | ün mê-zõ | uma casa`) },
    { id: "in", nome: "in, ain, ein, un", soa: "ẽ", dica: "Um “é” aberto que sai pelo nariz. Não é o nosso “im”: a boca fica mais aberta.", ex: v(`
      le vin | lö vẽ | o vinho
      le pain | lö pẽ | o pão
      demain | dö-mẽ | amanhã`) },
    { id: "r", nome: "r", soa: "r raspado", dica: "Raspa no fundo da garganta, como um “rr” suave de carro. Vale para todo r, até no meio e no fim da palavra.", ex: v(`
      rouge | ruj | vermelho
      Paris | pa-ri | Paris
      partir | par-tir | partir, ir embora`) },
    { id: "oi", nome: "oi, oy", soa: "uá", dica: "Sempre “uá”, nunca “ói”.", ex: v(`
      moi | muá | eu, mim
      le soir | lö suár | a noite, o fim do dia
      un voyage | ẽ vuá-iáj | uma viagem`) },
    { id: "s", nome: "s, ss, ç", soa: "z ou s", dica: "Um s sozinho entre vogais soa “z”; ss e ç soam sempre “s”. Igual ao português.", ex: v(`
      une rose | ün rôz | uma rosa
      le poisson | lö puá-sõ | o peixe
      un garçon | ẽ gar-sõ | um menino`) },
    { id: "mudas", nome: "letras mudas", soa: "o fim some", regra: true, dica: "Em geral, t, d, s, x e p finais não soam, nem o -e final. O h também é mudo.", ex: v(`
      petit | pö-ti | pequeno
      beaucoup | bô-ku | muito
      une heure | ü-nör | uma hora`) },
    { id: "liaison", nome: "ligação (liaison)", soa: "o fim volta a soar", regra: true, dica: "Uma consoante muda volta a soar quando a palavra seguinte começa por vogal. O s ligado soa “z”.", ex: v(`
      les amis | lê-za-mi | os amigos
      vous avez | vu-za-vê | vocês têm
      un grand arbre | ẽ grã-tarbr | uma árvore grande`) },
  ],
  // ouvir e escolher: palavras que só mudam no som treinado
  pares: [["tu", "tout"], ["dessus", "dessous"], ["rue", "roue"], ["vin", "vent"], ["bon", "bain"], ["poisson", "poison"], ["jeu", "joue"], ["sur", "sœur"], ["père", "peur"], ["temps", "thon"]],

  unidades: [
    { nome: "Retomar a conversa", sobre: "Apresentar-se e falar um pouco de si",
      palavras: v(`
        se présenter | sö prê-zã-tê | apresentar-se
        habiter | a-bi-tê | morar
        parler | par-lê | falar
        apprendre | a-prãdr | aprender
        un métier | ẽ mê-tiê | uma profissão
        une langue | ün lãg | um idioma, uma língua
        rouillée | ru-iê | enferrujada | No masculino, rouillé: o som é o mesmo.
        depuis | dö-püi | desde, há (tempo)
        enchantée | ã-chã-tê | prazer em conhecer
        avoir envie de | a-vuár ã-vi dö | ter vontade de`),
      frases: [
        f("Je m'appelle Claire et j'habite à Lyon.", "jö ma-pél klér ê ja-bit a li-õ", "Eu me chamo Claire e moro em Lyon.", "habite", ["parle", "appelle"]),
        f("Je suis un peu rouillée.", "jö süi ẽ pö ru-iê", "Estou um pouco enferrujada.", "suis", ["ai", "es"]),
        f("J'apprends le français depuis un an.", "ja-prã lö frã-sé dö-püi ẽ-nã", "Aprendo francês há um ano.", "depuis", ["pour", "avant"]),
        f("Vous habitez où ?", "vu-za-bi-tê u", "Onde o senhor mora?", "habitez", ["habites", "habite"]),
        f("Quel est votre métier ?", "ké-lé vótr mê-tiê", "Qual é a sua profissão?", "métier", ["langue", "nom"]),
        f("Tu parles quelles langues ?", "tü parl kél lãg", "Que línguas você fala?", "parles", ["parle", "parlez"]),
        f("J'ai envie de parler français.", "jê ã-vi dö par-lê frã-sé", "Tenho vontade de falar francês.", "envie", ["depuis", "peu"]),
      ],
      gramatica: { nome: "Presente: être, avoir e verbos em -er",
        texto: ["O francês sempre usa o pronome. Em português dá para dizer só “moro”; em francês é preciso dizer <b>j'habite</b>.", "A maioria dos verbos termina em <b>-er</b>. As formas de je, tu, il e ils soam iguais: muda só a escrita."],
        cab: ["", "être (ser, estar)", "avoir (ter)", "parler (falar)"],
        linhas: [["je", "suis", "ai (j'ai)", "parle"], ["tu", "es", "as", "parles"], ["il, elle, on", "est", "a", "parle"], ["nous", "sommes", "avons", "parlons"], ["vous", "êtes", "avez", "parlez"], ["ils, elles", "sont", "ont", "parlent"]],
        cuidado: "Idade se diz com avoir, como em português: j'ai trente ans. E <b>tu</b> é íntimo; com desconhecidos e no trabalho, comece com <b>vous</b>.",
        exemplos: v(`
          On parle français ici. | õ parl frã-sé i-si | A gente fala francês aqui.
          Nous avons le temps. | nu-za-võ lö tã | Nós temos tempo.`),
        treino: [q("Je ___ brésilienne.", ["suis", "ai", "est"], "Nacionalidade pede être: je suis."), q("Nous ___ deux enfants.", ["avons", "sommes", "avez"], "Ter filhos: avoir. Com nous, avons."), q("Vous ___ portugais ?", ["parlez", "parles", "parlent"], "Com vous, o verbo em -er termina em -ez."), q("Elle ___ à Recife.", ["habite", "habites", "habitons"], "Il, elle e on terminam em -e."), q("J'___ trente ans.", ["ai", "suis", "es"], "Idade se diz com avoir.")] },
      texto: { nome: "Au cours de français", sobre: "Duas colegas se conhecem na aula", linhas: [
        ["Claire", "Bonjour ! Moi, c'est Claire. Et toi ?", "bõ-jur, muá sé klér, ê tuá", "Oi! Eu sou a Claire. E você?"],
        ["Ana", "Enchantée ! Je m'appelle Ana. Je suis brésilienne.", "ã-chã-tê, jö ma-pél a-na, jö süi brê-zi-lién", "Prazer! Eu me chamo Ana. Sou brasileira."],
        ["Claire", "Tu parles très bien français !", "tü parl tré biẽ frã-sé", "Você fala francês muito bem!"],
        ["Ana", "Merci, mais je suis un peu rouillée.", "mér-si, mé jö süi ẽ pö ru-iê", "Obrigada, mas estou um pouco enferrujada."],
        ["Claire", "Tu apprends le français depuis longtemps ?", "tü a-prã lö frã-sé dö-püi lõ-tã", "Você aprende francês há muito tempo?"],
        ["Ana", "Depuis un an. J'ai envie de parler sans avoir honte.", "dö-püi ẽ-nã, jê ã-vi dö par-lê sã-za-vuár õt", "Há um ano. Tenho vontade de falar sem ter vergonha."],
        ["Claire", "Alors, on parle français ensemble !", "a-lór, õ parl frã-sé ã-sãbl", "Então a gente fala francês juntas!"]],
        perguntas: [q("Como Ana descreve o francês dela?", ["Enferrujado", "Perfeito", "Muito rápido"], "Je suis un peu rouillée."), q("O que Ana quer?", ["Falar sem vergonha", "Mudar de curso", "Morar em Lyon"], "J'ai envie de parler sans avoir honte.")] } },

    { nome: "No café", sobre: "Pedir, agradecer e pagar",
      palavras: v(`
        je voudrais | jö vu-dré | eu gostaria de, eu queria
        un verre d'eau | ẽ vér dô | um copo d'água
        le petit-déjeuner | lö pö-ti dê-jö-nê | o café da manhã
        du pain | dü pẽ | pão
        du beurre | dü bör | manteiga
        sans sucre | sã sükr | sem açúcar
        l'addition | la-di-siõ | a conta
        boire | buár | beber
        manger | mã-jê | comer
        autre chose | ôtr chôz | outra coisa`),
      frases: [
        f("Je voudrais un café sans sucre.", "jö vu-dré ẽ ka-fê sã sükr", "Eu queria um café sem açúcar.", "voudrais", ["suis", "prends"]),
        f("Je prends du pain et du beurre.", "jö prã dü pẽ ê dü bör", "Vou querer pão e manteiga.", "du", ["de la", "des"]),
        f("Vous voulez autre chose ?", "vu vu-lê ôtr chôz", "Deseja mais alguma coisa?", "chose", ["sucre", "peu"]),
        f("Je ne bois pas de lait.", "jö nö buá pa dö lé", "Eu não bebo leite.", "de", ["du", "le"]),
        f("Un verre d'eau, s'il vous plaît.", "ẽ vér dô, sil vu plé", "Um copo d'água, por favor.", "verre", ["pain", "café"]),
        f("L'addition, s'il vous plaît.", "la-di-siõ, sil vu plé", "A conta, por favor.", "plaît", ["avez", "voulez"]),
        f("On mange ici ou on y va ?", "õ mãj i-si u õ-ni va", "A gente come aqui ou vai embora?", "ou", ["et", "mais"]),
      ],
      gramatica: { nome: "Du, de la, des e a negação",
        texto: ["Em português dizemos “bebo água”. Em francês, uma quantidade não contada pede um artigo: <b>je bois de l'eau</b>.", "A negação abraça o verbo: <b>ne</b> + verbo + <b>pas</b>. Depois dela, du, de la e des viram <b>de</b>."],
        cab: ["Quando", "Artigo", "Exemplo"],
        linhas: [["masculino", "du", "du pain"], ["feminino", "de la", "de la confiture"], ["antes de vogal", "de l'", "de l'eau"], ["plural", "des", "des croissants"], ["depois de pas", "de, d'", "pas de sucre"]],
        cuidado: "Com gosto e preferência, o artigo é le, la, les: <b>j'aime le café</b>, mesmo na negativa: je n'aime pas le café.",
        exemplos: v(`
          Je bois de l'eau. | jö buá dö lô | Eu bebo água.
          Il n'y a pas de pain. | il ni a pa dö pẽ | Não tem pão.
          J'aime le chocolat. | jém lö chô-kô-la | Eu gosto de chocolate.`),
        treino: [q("Je mange ___ pain.", ["du", "de la", "des"], "Pain é masculino: du pain."), q("Tu veux ___ eau ?", ["de l'", "du", "des"], "Antes de vogal: de l'eau."), q("Je ne prends pas ___ sucre.", ["de", "du", "le"], "Depois de pas, du vira de."), q("J'aime ___ café.", ["le", "du", "de"], "Gosto em geral pede le, la, les."), q("Qual está certa?", ["Je ne bois pas de vin.", "Je bois ne pas de vin.", "Je ne pas bois de vin."], "Ne e pas ficam em volta do verbo.")] },
      texto: { nome: "Au café", sobre: "Um pedido simples, do começo ao fim", linhas: [
        ["Le serveur", "Bonjour madame, vous désirez ?", "bõ-jur ma-dam, vu dê-zi-rê", "Bom dia, senhora, o que deseja?"],
        ["Ana", "Bonjour. Je voudrais un café et un croissant.", "bõ-jur, jö vu-dré ẽ ka-fê ê ẽ kruá-sã", "Bom dia. Eu queria um café e um croissant."],
        ["Le serveur", "Je suis désolé, il n'y a plus de croissants.", "jö süi dê-zô-lê, il ni a plü dö kruá-sã", "Sinto muito, não tem mais croissant."],
        ["Ana", "Alors, du pain et du beurre, s'il vous plaît.", "a-lór, dü pẽ ê dü bör, sil vu plé", "Então pão e manteiga, por favor."],
        ["Le serveur", "Vous prenez du sucre dans le café ?", "vu prö-nê dü sükr dã lö ka-fê", "A senhora põe açúcar no café?"],
        ["Ana", "Non merci, pas de sucre. Et un verre d'eau.", "nõ mér-si, pa dö sükr, ê ẽ vér dô", "Não, obrigada, sem açúcar. E um copo d'água."],
        ["Le serveur", "Très bien, j'arrive tout de suite.", "tré biẽ, ja-riv tut-süit", "Muito bem, volto já."]],
        perguntas: [q("O que falta no café?", ["Croissants", "Pão", "Açúcar"], "Il n'y a plus de croissants."), q("Como Ana toma o café?", ["Sem açúcar", "Com leite", "Com açúcar"], "Pas de sucre.")] } },

    { nome: "O meu dia", sobre: "Rotina, horários e planos próximos",
      palavras: v(`
        se réveiller | sö rê-vê-iê | acordar
        se lever | sö lö-vê | levantar-se
        se coucher | sö ku-chê | ir dormir
        tôt | tô | cedo
        tard | tar | tarde
        d'abord | da-bór | primeiro, antes de tudo
        ensuite | ã-süit | em seguida
        une réunion | ün rê-ü-niõ | uma reunião
        une séance | ün sê-ãs | uma sessão (com paciente, de cinema)
        se reposer | sö rö-pô-zê | descansar`),
      frases: [
        f("Je me réveille à sept heures.", "jö mö rê-véi a sé-tör", "Eu acordo às sete horas.", "me", ["te", "se"]),
        f("D'abord, je prends un café.", "da-bór, jö prã ẽ ka-fê", "Primeiro, tomo um café.", "abord", ["accord", "ensuite"]),
        f("Ensuite, j'ai une réunion.", "ã-süit, jê ün rê-ü-niõ", "Em seguida, tenho uma reunião.", "ensuite", ["tard", "hier"]),
        f("Tu te couches tard ?", "tü tö kuch tar", "Você vai dormir tarde?", "te", ["me", "se"]),
        f("Ce soir, je vais me reposer.", "sö suár, jö vé mö rö-pô-zê", "Hoje à noite vou descansar.", "vais", ["suis", "fais"]),
        f("Demain, on va travailler ensemble.", "dö-mẽ, õ va tra-va-iê ã-sãbl", "Amanhã vamos trabalhar juntas.", "va", ["vais", "vont"]),
        f("Je ne me lève pas tôt le dimanche.", "jö nö mö lév pa tô lö di-mãch", "Não me levanto cedo aos domingos.", "pas", ["plus", "ne"]),
      ],
      gramatica: { nome: "Verbos com se e o futuro com aller",
        texto: ["Muitos verbos de rotina levam pronome, como em “levantar-se”. O pronome muda com a pessoa: <b>je me lève, tu te lèves, elle se lève</b>.", "Para falar do que vai acontecer, use <b>aller</b> no presente + verbo no infinitivo. É igual ao nosso “vou descansar”."],
        cab: ["", "se lever", "aller + verbo"],
        linhas: [["je", "me lève", "vais partir"], ["tu", "te lèves", "vas partir"], ["il, elle, on", "se lève", "va partir"], ["nous", "nous levons", "allons partir"], ["vous", "vous levez", "allez partir"], ["ils, elles", "se lèvent", "vont partir"]],
        cuidado: "Com aller, o pronome fica perto do segundo verbo: <b>je vais me coucher</b>, e não “je me vais coucher”.",
        exemplos: v(`
          On se voit demain ? | õ sö vuá dö-mẽ | A gente se vê amanhã?
          Je vais me coucher. | jö vé mö ku-chê | Vou dormir.`),
        treino: [q("Elle ___ lève à six heures.", ["se", "me", "te"], "Com elle, o pronome é se."), q("Demain, je ___ travailler.", ["vais", "va", "suis"], "Je vais + infinitivo."), q("Nous ___ reposons.", ["nous", "se", "vous"], "Nous nous reposons: o pronome repete."), q("Vou dormir.", ["Je vais me coucher.", "Je me vais coucher.", "Je vais coucher me."], "O pronome vem antes do segundo verbo."), q("Ils ___ partir.", ["vont", "va", "allons"], "Ils vont.")] },
      texto: { nome: "Une journée bien remplie", sobre: "Ana conta como é o dia dela", linhas: [
        ["", "Le matin, je me réveille vers six heures et demie.", "lö ma-tẽ, jö mö rê-véi vér si-zör ê dö-mi", "De manhã, acordo por volta das seis e meia."],
        ["", "D'abord, je bois un café en silence.", "da-bór, jö buá ẽ ka-fê ã si-lãs", "Primeiro, bebo um café em silêncio."],
        ["", "Ensuite, je travaille jusqu'à midi.", "ã-süit, jö tra-vai jüs-ka mi-di", "Em seguida, trabalho até o meio-dia."],
        ["", "L'après-midi, j'ai souvent des réunions.", "la-pré mi-di, jê su-vã dê rê-ü-niõ", "À tarde, tenho reuniões com frequência."],
        ["", "Le soir, je lis un peu et je me couche tôt.", "lö suár, jö li ẽ pö ê jö mö kuch tô", "À noite, leio um pouco e durmo cedo."],
        ["", "Demain, je ne vais pas travailler : je vais me reposer !", "dö-mẽ, jö nö vé pa tra-va-iê, jö vé mö rö-pô-zê", "Amanhã não vou trabalhar: vou descansar!"]],
        perguntas: [q("Quando ela tem reuniões?", ["À tarde", "De manhã", "À noite"], "L'après-midi, j'ai souvent des réunions."), q("O que ela vai fazer amanhã?", ["Descansar", "Trabalhar", "Viajar"], "Je vais me reposer.")] } },

    { nome: "Ontem", sobre: "Contar o que aconteceu",
      palavras: v(`
        hier | i-ér | ontem
        la semaine dernière | la sö-mén dér-niér | a semana passada
        déjà | dê-ja | já
        faire la fête | fér la fét | festejar, sair para festas
        rencontrer | rã-kõ-trê | encontrar, conhecer
        rentrer | rã-trê | voltar para casa
        oublier | u-bli-ê | esquecer
        tenir compagnie à | tö-nir kõ-pa-nhi a | fazer companhia a
        faire des erreurs | fér dê-zé-rör | cometer erros
        réussir | rê-ü-sir | conseguir, ter êxito`),
      frases: [
        f("Hier, j'ai travaillé toute la journée.", "i-ér, jê tra-va-iê tut la jur-nê", "Ontem trabalhei o dia todo.", "ai", ["suis", "as"]),
        f("Je suis allée au cinéma.", "jö süi-za-lê ô si-nê-ma", "Fui ao cinema.", "suis", ["ai", "vais"]),
        f("On a beaucoup fait la fête.", "õ-na bô-ku fé la fét", "Festejamos muito.", "fait", ["faire", "faisons"]),
        f("J'ai oublié ton nom, pardon.", "jê u-bli-ê tõ nõ, par-dõ", "Esqueci seu nome, desculpe.", "oublié", ["oublier", "oublie"]),
        f("Elle est rentrée tard.", "é-lé rã-trê tar", "Ela voltou tarde para casa.", "est", ["a", "es"]),
        f("Tu as déjà mangé ?", "tü a dê-ja mã-jê", "Você já comeu?", "déjà", ["hier", "demain"]),
        f("Je n'ai pas fait d'erreurs.", "jö nê pa fé dé-rör", "Não cometi erros.", "pas", ["ne", "plus"]),
      ],
      gramatica: { nome: "Passé composé: o que aconteceu",
        texto: ["É o passado mais usado na conversa. Junta duas peças: <b>avoir</b> ou <b>être</b> no presente + o particípio. J'ai mangé = eu comi.", "A maioria dos verbos usa avoir. Usam être os verbos com <b>se</b> e alguns de movimento ou mudança: aller, venir, partir, arriver, entrer, rentrer, sortir, naître, mourir, rester."],
        cab: ["Final", "Particípio", "Exemplo"],
        linhas: [["-er", "-é", "parler, parlé"], ["-ir", "-i", "finir, fini"], ["faire", "fait", "j'ai fait"], ["voir", "vu", "j'ai vu"], ["prendre", "pris", "j'ai pris"], ["être", "été", "j'ai été"], ["avoir", "eu (diz-se ü)", "j'ai eu"]],
        cuidado: "Com être, o particípio concorda. Uma mulher escreve <b>je suis allée</b>, com -e no fim. O som é o mesmo.",
        exemplos: v(`
          Je suis venue seule. | jö süi vö-nü söl | Eu vim sozinha.
          Nous avons vu un film. | nu-za-võ vü ẽ film | Vimos um filme.
          Je me suis sentie bien. | jö mö süi sã-ti biẽ | Eu me senti bem.`),
        treino: [q("Hier, j'___ mangé au restaurant.", ["ai", "suis", "es"], "Manger usa avoir."), q("Elle ___ partie à midi.", ["est", "a", "ai"], "Partir usa être."), q("Fui sozinha (uma mulher escreve):", ["Je suis allée seule.", "J'ai allé seule.", "Je suis allé seul."], "Aller usa être e concorda no feminino."), q("Nous avons ___ un café.", ["pris", "prendre", "prenons"], "O particípio de prendre é pris."), q("Je n'ai pas ___.", ["compris", "comprends", "comprendre"], "Comprendre segue prendre: compris.")] },
      texto: { nome: "Le week-end dernier", sobre: "Uma mensagem para uma amiga", linhas: [
        ["Ana", "Samedi, je suis allée à l'anniversaire de Sofia.", "sam-di, jö süi-za-lê a la-ni-vér-sér dö sô-fi-a", "No sábado, fui ao aniversário da Sofia."],
        ["Ana", "On a dansé et on a beaucoup ri.", "õ-na dã-sê ê õ-na bô-ku ri", "Dançamos e rimos muito."],
        ["Ana", "J'ai rencontré une fille très sympa.", "jê rã-kõ-trê ün fii tré sẽ-pa", "Conheci uma moça muito simpática."],
        ["Ana", "Nous avons parlé français pendant une heure !", "nu-za-võ par-lê frã-sé pã-dã ü-nör", "Falamos francês durante uma hora!"],
        ["Ana", "J'ai fait des erreurs, mais elle a tout compris.", "jê fé dê-zé-rör, mé é-la tu kõ-pri", "Cometi erros, mas ela entendeu tudo."],
        ["Ana", "Je suis rentrée tard, fatiguée et contente.", "jö süi rã-trê tar, fa-ti-guê ê kõ-tãt", "Voltei tarde, cansada e contente."]],
        perguntas: [q("Quanto tempo falaram francês?", ["Uma hora", "A noite toda", "Dez minutos"], "Pendant une heure."), q("Como Ana voltou para casa?", ["Cansada e contente", "Cedo e triste", "Com Sofia"], "Fatiguée et contente.")] } },

    { nome: "Lembranças", sobre: "Descrever como as coisas eram",
      palavras: v(`
        un souvenir | ẽ suv-nir | uma lembrança
        l'enfance | lã-fãs | a infância
        quand j'étais petite | kã jê-té pö-tit | quando eu era pequena
        tous les jours | tu lê jur | todos os dias
        souvent | su-vã | muitas vezes, com frequência
        d'habitude | da-bi-tüd | normalmente, de costume
        soudain | su-dẽ | de repente
        ressentir | rö-sã-tir | sentir (algo profundo)
        une âme | ü-nam | uma alma
        un jardin | ẽ jar-dẽ | um jardim`),
      frases: [
        f("Quand j'étais petite, j'habitais près de la mer.", "kã jê-té pö-tit, ja-bi-té pré dö la mér", "Quando eu era pequena, morava perto do mar.", "étais", ["suis", "ai été"]),
        f("Ma grand-mère avait un jardin.", "ma grã-mér a-vé ẽ jar-dẽ", "Minha avó tinha um jardim.", "avait", ["a eu", "ai"]),
        f("On jouait dehors tous les jours.", "õ ju-é dö-ór tu lê jur", "A gente brincava lá fora todos os dias.", "jouait", ["joue", "a joué"]),
        f("Soudain, il a commencé à pleuvoir.", "su-dẽ, il a kó-mã-sê a plö-vuár", "De repente, começou a chover.", "soudain", ["souvent", "d'habitude"]),
        f("Mon âme a ressenti quelque chose.", "mõ-nam a rö-sã-ti kél-kö chôz", "Minha alma sentiu alguma coisa.", "ressenti", ["ressentir", "ressent"]),
        f("Je lisais quand tu as téléphoné.", "jö li-zé kã tü a tê-lê-fô-nê", "Eu estava lendo quando você ligou.", "lisais", ["lis", "ai lu"]),
        f("Il faisait froid et j'étais fatiguée.", "il fö-zé fruá ê jê-té fa-ti-guê", "Fazia frio e eu estava cansada.", "faisait", ["fait", "a fait"]),
      ],
      gramatica: { nome: "Imparfait ou passé composé?",
        texto: ["O imparfait é o nosso “era, tinha, morava”: cenário, hábito, estado. O passé composé é o nosso “fui, tive, morei”: o que aconteceu e terminou.", "Para formar, pegue a forma de nous no presente, tire -ons e ponha os finais: nous parl<b>ons</b>, je parl<b>ais</b>. Só être muda a base: j'étais."],
        cab: ["", "parler", "être", "avoir"],
        linhas: [["je", "parlais", "étais", "avais"], ["tu", "parlais", "étais", "avais"], ["il, elle, on", "parlait", "était", "avait"], ["nous", "parlions", "étions", "avions"], ["vous", "parliez", "étiez", "aviez"], ["ils, elles", "parlaient", "étaient", "avaient"]],
        cuidado: "As terminações -ais, -ait e -aient soam iguais: “é”. Numa história, os dois tempos se encontram: <b>je lisais</b> (cenário) <b>quand tu as téléphoné</b> (fato).",
        exemplos: v(`
          Avant, je dansais beaucoup. | a-vã, jö dã-sé bô-ku | Antes, eu dançava muito.
          Il faisait beau. | il fö-zé bô | O tempo estava bonito.`),
        treino: [q("Quand j'___ petite, j'aimais lire.", ["étais", "ai été", "suis"], "Estado no passado: imparfait."), q("Hier, elle ___ un accident.", ["a eu", "avait", "a"], "Fato pontual: passé composé."), q("Tous les étés, nous ___ à la mer.", ["allions", "sommes allées", "allons"], "Hábito no passado: imparfait."), q("Je dormais quand le téléphone ___.", ["a sonné", "sonnait", "sonne"], "O fato que interrompe vai no passé composé."), q("“Ils parlaient” soa como:", ["il parlait", "ils parlent", "ils parleront"], "-ait e -aient têm o mesmo som.")] },
      texto: { nome: "Le jardin de ma grand-mère", sobre: "Uma lembrança de infância", linhas: [
        ["", "Quand j'étais petite, je passais l'été chez ma grand-mère.", "kã jê-té pö-tit, jö pa-sé lê-tê chê ma grã-mér", "Quando eu era pequena, passava o verão na casa da minha avó."],
        ["", "Elle avait un grand jardin plein de roses.", "é-la-vé ẽ grã jar-dẽ plẽ dö rôz", "Ela tinha um jardim grande, cheio de rosas."],
        ["", "Tous les matins, nous arrosions les fleurs ensemble.", "tu lê ma-tẽ, nu-za-rô-zi-õ lê flör ã-sãbl", "Todas as manhãs, regávamos as flores juntas."],
        ["", "Un jour, un papillon s'est posé sur ma main.", "ẽ jur, ẽ pa-pi-iõ sé pô-zê sür ma mẽ", "Um dia, uma borboleta pousou na minha mão."],
        ["", "J'ai arrêté de respirer pour ne pas lui faire peur.", "jê a-rê-tê dö rés-pi-rê pur nö pa lüi fér pör", "Parei de respirar para não assustá-la."],
        ["", "C'est mon plus beau souvenir d'enfance.", "sé mõ plü bô suv-nir dã-fãs", "É a minha lembrança mais bonita da infância."]],
        perguntas: [q("O que elas faziam toda manhã?", ["Regavam as flores", "Colhiam rosas", "Iam ao mar"], "Nous arrosions les fleurs."), q("Por que ela parou de respirar?", ["Para não assustar a borboleta", "Por medo", "Por causa do frio"], "Pour ne pas lui faire peur.")] } },

    { nome: "Planos e opiniões", sobre: "Falar de estudos, projetos e do que você pensa",
      palavras: v(`
        avoir besoin de | a-vuár bö-zuẽ dö | precisar de
        une bourse d'études | ün burs dê-tüd | uma bolsa de estudos
        une lettre de motivation | ün létr dö mô-ti-va-siõ | uma carta de motivação | Carte é cartão ou mapa.
        une étape | ü-nê-tap | uma etapa, um passo
        tenir un plan | tö-nir ẽ plã | cumprir um plano
        développer | dê-vö-ló-pê | desenvolver
        avoir honte | a-vuár õt | ter vergonha
        à mon avis | a mõ-na-vi | na minha opinião
        pourtant | pur-tã | no entanto
        si ça ne te dérange pas | si sa nö tö dê-rãj pa | se não te incomodar`),
      frases: [
        f("J'ai besoin d'une certification.", "jê bö-zuẽ dün sér-ti-fi-ka-siõ", "Preciso de uma certificação.", "besoin", ["envie", "honte"]),
        f("Je pense que c'est une bonne idée.", "jö pãs kö sé-tün bó-ni-dê", "Acho que é uma boa ideia.", "que", ["qui", "de"]),
        f("À mon avis, il faut essayer.", "a mõ-na-vi, il fô-tê-sê-iê", "Na minha opinião, é preciso tentar.", "avis", ["idée", "étape"]),
        f("J'ai un peu honte de demander.", "jê ẽ pö õt dö dö-mã-dê", "Tenho um pouco de vergonha de pedir.", "honte", ["besoin", "peu"]),
        f("Je voudrais étudier en France parce que j'aime la langue.", "jö vu-dré ê-tü-di-ê ã frãs pars kö jém la lãg", "Gostaria de estudar na França porque gosto da língua.", "parce", ["pourtant", "alors"]),
        f("C'est difficile, pourtant je continue.", "sé di-fi-sil, pur-tã jö kõ-ti-nü", "É difícil; no entanto, continuo.", "pourtant", ["parce", "avant"]),
        f("Tu peux m'aider, si ça ne te dérange pas ?", "tü pö mê-dê, si sa nö tö dê-rãj pa", "Você pode me ajudar, se não te incomodar?", "peux", ["peut", "veux"]),
      ],
      gramatica: { nome: "Opinar, querer e ligar ideias",
        texto: ["Para opinar: <b>je pense que</b>, <b>je trouve que</b>, <b>à mon avis</b>. O que nunca some: “acho bom” vira je trouve que c'est bien.", "Depois de avoir envie de, avoir besoin de e il faut, o verbo fica no infinitivo: j'ai besoin de dormir, il faut partir."],
        cab: ["Para", "Use", "Em português"],
        linhas: [["dar a causa", "parce que", "porque"], ["concluir", "alors, donc", "então, portanto"], ["opor", "mais, pourtant", "mas, no entanto"], ["ordenar", "d'abord, ensuite, enfin", "primeiro, depois, por fim"], ["suavizar", "je voudrais, j'aimerais", "eu gostaria"]],
        cuidado: "<b>Pourquoi</b> é só a pergunta; a resposta é <b>parce que</b>. Antes de vogal, que vira qu': parce qu'elle vient.",
        exemplos: v(`
          Je trouve que tu parles bien. | jö truv kö tü parl biẽ | Acho que você fala bem.
          J'aimerais voyager plus. | jê-mö-ré vuá-ia-jê plüs | Eu gostaria de viajar mais.`),
        treino: [q("Je pense ___ tu as raison.", ["que", "de", "qui"], "Penser que, sempre com que."), q("J'ai besoin ___ dormir.", ["de", "que", "à"], "Avoir besoin de + infinitivo."), q("— Pourquoi ? — ___ je suis fatiguée.", ["Parce que", "Pourquoi", "Pourtant"], "A resposta é parce que."), q("Je ___ réserver une table.", ["voudrais", "veux que", "voulais de"], "Je voudrais + infinitivo, educado."), q("Il pleut, ___ je sors.", ["pourtant", "parce que", "d'abord"], "Oposição: pourtant.")] },
      texto: { nome: "Un nouveau projet", sobre: "Duas amigas conversam sobre estudar fora", linhas: [
        ["Claire", "Alors, tu as un nouveau projet ?", "a-lór, tü a ẽ nu-vô prô-jé", "E aí, você tem um projeto novo?"],
        ["Ana", "Oui, j'aimerais étudier en France l'année prochaine.", "ui, jê-mö-ré ê-tü-di-ê ã frãs la-nê prô-chén", "Sim, eu gostaria de estudar na França no ano que vem."],
        ["Claire", "C'est génial ! De quoi as-tu besoin ?", "sé jê-ni-al, dö kuá a-tü bö-zuẽ", "Que ótimo! Do que você precisa?"],
        ["Ana", "D'abord, d'une certification. Ensuite, d'une bourse d'études.", "da-bór, dün sér-ti-fi-ka-siõ, ã-süit, dün burs dê-tüd", "Primeiro, de uma certificação. Depois, de uma bolsa de estudos."],
        ["Claire", "À mon avis, tu vas réussir.", "a mõ-na-vi, tü va rê-ü-sir", "Na minha opinião, você vai conseguir."],
        ["Ana", "J'ai un peu peur, pourtant j'ai très envie d'essayer.", "jê ẽ pö pör, pur-tã jê tré-zã-vi dê-sê-iê", "Tenho um pouco de medo, mas estou com muita vontade de tentar."],
        ["Claire", "Une étape après l'autre. Je peux relire ta lettre, si tu veux.", "ü-nê-tap a-pré lôtr, jö pö rö-lir ta létr, si tü vö", "Um passo de cada vez. Posso reler a sua carta, se quiser."]],
        perguntas: [q("Do que Ana precisa primeiro?", ["De uma certificação", "De uma bolsa", "De uma casa"], "D'abord, d'une certification."), q("O que Claire oferece?", ["Reler a carta", "Dar aulas", "Viajar junto"], "Je peux relire ta lettre.")] } },
  ],

  // Além das palavras das unidades, que entram no glossário sozinhas
  glossario: [
    { nome: "Verbos essenciais", palavras: v(`
      être | étr | ser, estar
      avoir | a-vuár | ter
      faire | fér | fazer
      aller | a-lê | ir
      venir | vö-nir | vir
      vouloir | vu-luár | querer
      pouvoir | pu-vuár | poder
      devoir | dö-vuár | dever, ter que
      savoir | sa-vuár | saber
      dire | dir | dizer
      voir | vuár | ver
      comprendre | kõ-prãdr | entender
      travailler | tra-va-iê | trabalhar
      étudier | ê-tü-di-ê | estudar
      aimer | ê-mê | gostar, amar
      penser | pã-sê | pensar
      raisonner | ré-zó-nê | raciocinar
      prouver | pru-vê | comprovar`) },
    { nome: "Dia a dia", palavras: v(`
      je | jö | eu
      tu | tü | você (íntimo)
      vous | vu | você (formal), vocês
      et | ê | e
      mais | mé | mas
      parce que | pars kö | porque
      où | u | onde
      quand | kã | quando
      comment | kó-mã | como
      qui | ki | quem
      quoi | kuá | o quê
      combien | kõ-biẽ | quanto
      aujourd'hui | ô-jur-düi | hoje
      demain | dö-mẽ | amanhã
      maintenant | mẽt-nã | agora
      toujours | tu-jur | sempre
      jamais | ja-mé | nunca
      très | tré | muito (intensidade)
      bien | biẽ | bem
      la maison | la mê-zõ | a casa
      le travail | lö tra-vai | o trabalho
      le jour | lö jur | o dia
      le temps | lö tã | o tempo
      l'argent | lar-jã | o dinheiro
      une personne | ün pér-són | uma pessoa`) },
    { nome: "Frases de sobrevivência", palavras: v(`
      salut | sa-lü | oi, tchau
      merci | mér-si | obrigada
      s'il vous plaît | sil vu plé | por favor
      pardon | par-dõ | desculpe
      je ne comprends pas | jö nö kõ-prã pa | não entendo
      comment dit-on ? | kó-mã di-tõ | como se diz?
      plus lentement | plü lãt-mã | mais devagar
      vous pouvez répéter ? | vu pu-vê rê-pê-tê | pode repetir?`) },
    { nome: "Estudos e documentos", palavras: v(`
      faire partie de | fér par-ti dö | fazer parte de
      une traduction assermentée | ün tra-dük-siõ a-sér-mã-tê | uma tradução juramentada
      une lettre de recommandation | ün létr dö rö-kó-mã-da-siõ | uma carta de recomendação
      justifier de | jüs-ti-fi-ê dö | comprovar (nível, experiência)
      un processus | ẽ prô-sé-süs | um processo (etapas) | Procès é processo judicial.
      un glossaire | ẽ gló-sér | um glossário`) },
  ],
  // presente, passé composé, imparfait, futur proche; no feminino
  verbos: { cab: ["Verbo", "Presente", "Aconteceu", "Era, costumava", "Vou"], linhas: [
    ["être", "je suis", "j'ai été", "j'étais", "je vais être"], ["avoir", "j'ai", "j'ai eu", "j'avais", "je vais avoir"], ["faire", "je fais", "j'ai fait", "je faisais", "je vais faire"], ["aller", "je vais", "je suis allée", "j'allais", "je vais aller"], ["venir", "je viens", "je suis venue", "je venais", "je vais venir"], ["parler", "je parle", "j'ai parlé", "je parlais", "je vais parler"], ["étudier", "j'étudie", "j'ai étudié", "j'étudiais", "je vais étudier"], ["vouloir", "je veux", "j'ai voulu", "je voulais", "je vais vouloir"], ["pouvoir", "je peux", "j'ai pu", "je pouvais", "je vais pouvoir"], ["devoir", "je dois", "j'ai dû", "je devais", "je vais devoir"], ["dire", "je dis", "j'ai dit", "je disais", "je vais dire"], ["voir", "je vois", "j'ai vu", "je voyais", "je vais voir"], ["comprendre", "je comprends", "j'ai compris", "je comprenais", "je vais comprendre"], ["se sentir", "je me sens", "je me suis sentie", "je me sentais", "je vais me sentir"]] },
};
