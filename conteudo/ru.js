// Conteúdo do russo. Só dados: nenhuma lógica aqui.
// Base: tabela de sons do escopo do projeto.
// soa = som curto (aparece nas opções, precisa ser único) · dica = descrição em português
// a sílaba tônica vai em maiúsculas em "le" · parece = letra latina que engana e o som errado
// semSom = fica fora do treino de ouvir (o nome da letra não ensina o som)
const L = (letra, soa, dica, palavra, le, pt, extra = {}) => ({ id: letra.toLowerCase(), letra, soa, dica, palavra, le, pt, ...extra });

export default {
  id: "ru",
  nome: "Russo",
  lang: "ru",
  flor: "camomila",
  letras: [
    L("А", "a", "“a” de pato.", "арбуз", "ar-BÚS", "melancia"),
    L("Б", "b", "“b” de bola.", "банан", "ba-NÁN", "banana"),
    L("В", "v", "Parece B, mas é o “v” de vaca.", "вода", "va-DÁ", "água", { parece: ["B", "b"] }),
    L("Г", "g", "“g” de gato, nunca “j”.", "гора", "ga-RÁ", "montanha"),
    L("Д", "d", "“d” de dado.", "дом", "DÓM", "casa"),
    L("Е", "ié", "“ie” de dieta, mais rápido.", "ель", "IÉL'", "abeto, o pinheiro de Natal na floresta"),
    L("Ё", "ió", "“io” de ioiô. É sempre a sílaba forte.", "ёлка", "IÓL-ka", "árvore de Natal"),
    L("Ж", "j", "“j” de já, mais grave.", "жук", "JÚK", "besouro"),
    L("З", "z", "“z” de zebra.", "зуб", "ZÚP", "dente", { nota: "No fim da palavra, o б soa como “p”." }),
    L("И", "i", "“i” de ilha.", "игра", "i-GRÁ", "jogo"),
    L("Й", "i curto", "O “i” final de pai.", "йод", "IÓT", "iodo", { semSom: true, nota: "No fim da palavra, o д soa como “t”. O áudio da letra diz o nome dela: “i curto”." }),
    L("К", "k", "“c” de casa.", "кот", "KÓT", "gato"),
    L("Л", "l", "“l” de lata. Nunca vira “u” no fim.", "лампа", "LÁM-pa", "lâmpada, luminária"),
    L("М", "m", "“m” de mala. Feche a boca no fim da palavra.", "мама", "MÁ-ma", "mamãe"),
    L("Н", "n", "Parece H, mas é o “n” de nada.", "нос", "NÓS", "nariz", { parece: ["H", "h mudo"] }),
    L("О", "ó", "Na sílaba forte, “ó”. Fora dela, quase “a”.", "окно", "ak-NÓ", "janela", { nota: "Aqui aparecem os dois: o primeiro o soa “a”, o último soa “ó”." }),
    L("П", "p", "“p” de pato.", "папа", "PÁ-pa", "papai"),
    L("Р", "r", "Parece P, mas é o “r” de caro, vibrado.", "рыба", "RÝ-ba", "peixe", { parece: ["P", "p"] }),
    L("С", "s", "Parece C, mas é o “s” de sapo.", "сок", "SÓK", "suco", { parece: ["C", "k"] }),
    L("Т", "t", "“t” de tatu.", "торт", "TÓRT", "bolo"),
    L("У", "u", "Parece Y, mas é o “u” de uva.", "утка", "ÚT-ka", "pato", { parece: ["Y", "i"] }),
    L("Ф", "f", "“f” de faca.", "флаг", "FLÁK", "bandeira", { nota: "No fim da palavra, o г soa como “k”." }),
    L("Х", "rr", "Parece X, mas é o “rr” raspado de carro.", "хлеб", "RRLIÉP", "pão", { parece: ["X", "x"] }),
    L("Ц", "ts", "“zz” de pizza.", "цирк", "TSÝRK", "circo", { nota: "Depois de ц, o и soa como ы." }),
    L("Ч", "tch", "“tch” de tchau.", "чай", "TCHÁI", "chá"),
    L("Ш", "ch", "“x” de xícara, mais grave.", "шапка", "CHÁP-ka", "gorro"),
    L("Щ", "xi longo", "“x” suave e comprido, sorrindo.", "щука", "XIÚ-ka", "lúcio, um peixe de rio"),
    L("Ъ", "sem som: separa", "Não tem som. Separa a consoante da vogal seguinte.", "объект", "ab-IÉKT", "objeto", { semSom: true, nota: "O áudio da letra diz o nome dela: “sinal duro”." }),
    L("Ы", "entre i e u", "Diga “i” com a língua puxada para trás.", "сыр", "SÝR", "queijo", { nota: "Nenhuma palavra russa comum começa com ы. Na leitura, ela aparece como “y”." }),
    L("Ь", "sem som: amacia", "Não tem som. Amacia a consoante anterior.", "соль", "SÓL'", "sal", { semSom: true, nota: "O áudio da letra diz o nome dela: “sinal suave”. Na leitura, ela aparece como apóstrofo." }),
    L("Э", "é", "“é” de época.", "эхо", "É-rra", "eco"),
    L("Ю", "iu", "“iu”, numa sílaba só.", "юбка", "IÚP-ka", "saia"),
    L("Я", "iá", "“ia” de iate.", "яблоко", "IÁ-bla-ka", "maçã"),
  ],
  // ordem de aprendizado: do que você já reconhece ao que é novo
  grupos: [
    { nome: "Quase iguais às nossas", letras: "акмот" },
    { nome: "Falsos amigos", letras: "внрсух" },
    { nome: "Desenho novo, som conhecido", letras: "бгдзлпф" },
    { nome: "Vogais e o i curto", letras: "еёиыэюяй" },
    { nome: "Sons chiados", letras: "жцчшщ" },
    { nome: "Sinais sem som", letras: "ъь" },
  ],
};
