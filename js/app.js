const EXTRA = [
  {
    word: "yearning",
    translation: "anseio",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes yearning arrives when we least expect it.",
        pt: "Às vezes, anseio chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much yearning mattered to me.",
        pt: "Eu não percebia o quanto anseio importava para mim.",
      },
      {
        en: "What does yearning look like in real life?",
        pt: "Como seria anseio na vida real?",
      },
    ],
    quote: [
      "I am no bird; and no net ensnares me.",
      "Não sou pássaro algum; e nenhuma rede me prende.",
      "Jane Eyre",
      "Charlotte Brontë",
    ],
  },
  {
    word: "solace",
    translation: "consolo",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to solace than meets the eye.",
        pt: "Há mais em consolo do que aparenta.",
      },
      {
        en: "Making space for solace isn't always easy.",
        pt: "Abrir espaço para consolo nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of solace in my life.",
        pt: "Tenho refletido sobre o papel de consolo na minha vida.",
      },
    ],
    quote: [
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      "É uma verdade universalmente reconhecida que um homem solteiro, dono de uma boa fortuna, deve estar à procura de uma esposa.",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "bittersweet",
    translation: "agridoce",
    kind: "adjetivo",
    examples: [
      {
        en: "I wasn't prepared for something so bittersweet.",
        pt: "Não estava preparada para algo tão agridoce.",
      },
      {
        en: "He seemed bittersweet, even after everything.",
        pt: "Ele parecia agridoce, mesmo depois de tudo.",
      },
      {
        en: "I find that kind of attitude rather bittersweet.",
        pt: "Acho esse tipo de atitude bastante agridoce.",
      },
    ],
    quote: [
      "We are all in the gutter, but some of us are looking at the stars.",
      "Estamos todos na sarjeta, mas alguns de nós estão olhando para as estrelas.",
      "Lady Windermere’s Fan",
      "Oscar Wilde",
    ],
  },
  {
    word: "serendipity",
    translation: "feliz acaso",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much serendipity mattered to me.",
        pt: "Eu não percebia o quanto feliz acaso importava para mim.",
      },
      {
        en: "I've been reflecting on the role of serendipity in my life.",
        pt: "Tenho refletido sobre o papel de feliz acaso na minha vida.",
      },
      {
        en: "The conversation brought up the subject of serendipity.",
        pt: "A conversa trouxe à tona o tema de feliz acaso.",
      },
    ],
    quote: [
      "Whatever our souls are made of, his and mine are the same.",
      "Seja do que for que nossas almas sejam feitas, a dele e a minha são iguais.",
      "Wuthering Heights",
      "Emily Brontë",
    ],
  },
  {
    word: "ephemeral",
    translation: "efêmero",
    kind: "adjetivo",
    examples: [
      {
        en: "There's something undeniably ephemeral about this place.",
        pt: "Há algo inegavelmente efêmero neste lugar.",
      },
      {
        en: "I find that kind of attitude rather ephemeral.",
        pt: "Acho esse tipo de atitude bastante efêmero.",
      },
      {
        en: "She gave me a ephemeral look.",
        pt: "Ela me lançou um olhar efêmero.",
      },
    ],
    quote: [
      "There is no charm equal to tenderness of heart.",
      "Não há encanto igual à ternura do coração.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "unravel",
    translation: "desvendar",
    kind: "substantivo",
    examples: [
      {
        en: "What does unravel look like in real life?",
        pt: "Como seria desvendar na vida real?",
      },
      {
        en: "The conversation brought up the subject of unravel.",
        pt: "A conversa trouxe à tona o tema de desvendar.",
      },
      {
        en: "Could unravel be exactly what this situation needs?",
        pt: "Será que desvendar é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "It was the best of times, it was the worst of times.",
      "Foi o melhor dos tempos, foi o pior dos tempos.",
      "A Tale of Two Cities",
      "Charles Dickens",
    ],
  },
  {
    word: "reckon with",
    translation: "lidar com",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of reckon with in my life.",
        pt: "Tenho refletido sobre o papel de lidar com na minha vida.",
      },
      {
        en: "It's worth questioning what reckon with means to us.",
        pt: "Vale questionar o que lidar com significa para nós.",
      },
      {
        en: "I never thought reckon with would teach me so much.",
        pt: "Nunca pensei que lidar com me ensinaria tanto.",
      },
    ],
    quote: [
      "I am not afraid of storms, for I am learning how to sail my ship.",
      "Não tenho medo de tempestades, pois estou aprendendo a conduzir meu navio.",
      "Little Women",
      "Louisa May Alcott",
    ],
  },
  {
    word: "linger",
    translation: "permanecer",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover linger in unexpected places.",
        pt: "Muitas vezes descobrimos permanecer em lugares inesperados.",
      },
      {
        en: "Could linger be exactly what this situation needs?",
        pt: "Será que permanecer é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes linger arrives when we least expect it.",
        pt: "Às vezes, permanecer chega quando menos esperamos.",
      },
    ],
    quote: [
      "There is nothing like staying at home for real comfort.",
      "Não há nada como ficar em casa para sentir verdadeiro conforto.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "cherish",
    translation: "guardar com carinho",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of cherish.",
        pt: "A conversa trouxe à tona o tema de guardar com carinho.",
      },
      {
        en: "I never thought cherish would teach me so much.",
        pt: "Nunca pensei que guardar com carinho me ensinaria tanto.",
      },
      {
        en: "There is more to cherish than meets the eye.",
        pt: "Há mais em guardar com carinho do que aparenta.",
      },
    ],
    quote: [
      "The only way to get rid of a temptation is to yield to it.",
      "A única maneira de se livrar de uma tentação é ceder a ela.",
      "The Picture of Dorian Gray",
      "Oscar Wilde",
    ],
  },
  {
    word: "overwhelm",
    translation: "sobrecarregar",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what overwhelm means to us.",
        pt: "Vale questionar o que sobrecarregar significa para nós.",
      },
      {
        en: "Sometimes overwhelm arrives when we least expect it.",
        pt: "Às vezes, sobrecarregar chega quando menos esperamos.",
      },
      {
        en: "A little overwhelm can change the way we see things.",
        pt: "Um pouco de sobrecarregar pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "Beware; for I am fearless, and therefore powerful.",
      "Cuidado, pois não tenho medo e, portanto, sou poderoso.",
      "Frankenstein",
      "Mary Shelley",
    ],
  },
  {
    word: "undermine",
    translation: "minar",
    kind: "substantivo",
    examples: [
      {
        en: "Could undermine be exactly what this situation needs?",
        pt: "Será que minar é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to undermine than meets the eye.",
        pt: "Há mais em minar do que aparenta.",
      },
      {
        en: "I didn't realize how much undermine mattered to me.",
        pt: "Eu não percebia o quanto minar importava para mim.",
      },
    ],
    quote: [
      "There is no enjoyment like reading!",
      "Não há prazer como a leitura!",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "underestimate",
    translation: "subestimar",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought underestimate would teach me so much.",
        pt: "Nunca pensei que subestimar me ensinaria tanto.",
      },
      {
        en: "A little underestimate can change the way we see things.",
        pt: "Um pouco de subestimar pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for underestimate isn't always easy.",
        pt: "Abrir espaço para subestimar nem sempre é fácil.",
      },
    ],
    quote: [
      "I have been bent and broken, but — I hope — into a better shape.",
      "Fui dobrado e quebrado, mas espero que em uma forma melhor.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "overlook",
    translation: "deixar passar",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes overlook arrives when we least expect it.",
        pt: "Às vezes, deixar passar chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much overlook mattered to me.",
        pt: "Eu não percebia o quanto deixar passar importava para mim.",
      },
      {
        en: "What does overlook look like in real life?",
        pt: "Como seria deixar passar na vida real?",
      },
    ],
    quote: [
      "There are darknesses in life and there are lights.",
      "Existem escuridões na vida e também existem luzes.",
      "Dracula",
      "Bram Stoker",
    ],
  },
  {
    word: "withdraw",
    translation: "recolher-se",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to withdraw than meets the eye.",
        pt: "Há mais em recolher-se do que aparenta.",
      },
      {
        en: "Making space for withdraw isn't always easy.",
        pt: "Abrir espaço para recolher-se nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of withdraw in my life.",
        pt: "Tenho refletido sobre o papel de recolher-se na minha vida.",
      },
    ],
    quote: [
      "We are such stuff as dreams are made on.",
      "Somos feitos da mesma matéria dos sonhos.",
      "The Tempest",
      "William Shakespeare",
    ],
  },
  {
    word: "outgrow",
    translation: "superar uma fase",
    kind: "substantivo",
    examples: [
      {
        en: "A little outgrow can change the way we see things.",
        pt: "Um pouco de superar uma fase pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does outgrow look like in real life?",
        pt: "Como seria superar uma fase na vida real?",
      },
      {
        en: "We often discover outgrow in unexpected places.",
        pt: "Muitas vezes descobrimos superar uma fase em lugares inesperados.",
      },
    ],
    quote: [
      "To be, or not to be: that is the question.",
      "Ser ou não ser: eis a questão.",
      "Hamlet",
      "William Shakespeare",
    ],
  },
  {
    word: "withstand",
    translation: "suportar",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much withstand mattered to me.",
        pt: "Eu não percebia o quanto suportar importava para mim.",
      },
      {
        en: "I've been reflecting on the role of withstand in my life.",
        pt: "Tenho refletido sobre o papel de suportar na minha vida.",
      },
      {
        en: "The conversation brought up the subject of withstand.",
        pt: "A conversa trouxe à tona o tema de suportar.",
      },
    ],
    quote: [
      "All the world’s a stage.",
      "O mundo inteiro é um palco.",
      "As You Like It",
      "William Shakespeare",
    ],
  },
  {
    word: "reclaim",
    translation: "retomar",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for reclaim isn't always easy.",
        pt: "Abrir espaço para retomar nem sempre é fácil.",
      },
      {
        en: "We often discover reclaim in unexpected places.",
        pt: "Muitas vezes descobrimos retomar em lugares inesperados.",
      },
      {
        en: "It's worth questioning what reclaim means to us.",
        pt: "Vale questionar o que retomar significa para nós.",
      },
    ],
    quote: [
      "The course of true love never did run smooth.",
      "O caminho do amor verdadeiro nunca foi tranquilo.",
      "A Midsummer Night’s Dream",
      "William Shakespeare",
    ],
  },
  {
    word: "unlearn",
    translation: "desaprender",
    kind: "substantivo",
    examples: [
      {
        en: "What does unlearn look like in real life?",
        pt: "Como seria desaprender na vida real?",
      },
      {
        en: "The conversation brought up the subject of unlearn.",
        pt: "A conversa trouxe à tona o tema de desaprender.",
      },
      {
        en: "Could unlearn be exactly what this situation needs?",
        pt: "Será que desaprender é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "It is never too late to be wise.",
      "Nunca é tarde para ser sábio.",
      "Robinson Crusoe",
      "Daniel Defoe",
    ],
  },
  {
    word: "unburden",
    translation: "aliviar-se",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of unburden in my life.",
        pt: "Tenho refletido sobre o papel de aliviar-se na minha vida.",
      },
      {
        en: "It's worth questioning what unburden means to us.",
        pt: "Vale questionar o que aliviar-se significa para nós.",
      },
      {
        en: "I never thought unburden would teach me so much.",
        pt: "Nunca pensei que aliviar-se me ensinaria tanto.",
      },
    ],
    quote: [
      "We need never be ashamed of our tears.",
      "Nunca precisamos ter vergonha de nossas lágrimas.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "unfold",
    translation: "desdobrar-se",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover unfold in unexpected places.",
        pt: "Muitas vezes descobrimos desdobrar-se em lugares inesperados.",
      },
      {
        en: "Could unfold be exactly what this situation needs?",
        pt: "Será que desdobrar-se é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes unfold arrives when we least expect it.",
        pt: "Às vezes, desdobrar-se chega quando menos esperamos.",
      },
    ],
    quote: [
      "The sun himself is weak when he first rises, and gathers strength and courage as the day gets on.",
      "O próprio sol é fraco quando nasce e ganha força e coragem conforme o dia avança.",
      "The Old Curiosity Shop",
      "Charles Dickens",
    ],
  },
  {
    word: "unspoken",
    translation: "não dito",
    kind: "adjetivo",
    examples: [
      {
        en: "There's something undeniably unspoken about this place.",
        pt: "Há algo inegavelmente não dito neste lugar.",
      },
      {
        en: "I find that kind of attitude rather unspoken.",
        pt: "Acho esse tipo de atitude bastante não dito.",
      },
      {
        en: "She gave me a unspoken look.",
        pt: "Ela me lançou um olhar não dito.",
      },
    ],
    quote: [
      "I am no bird; and no net ensnares me.",
      "Não sou pássaro algum; e nenhuma rede me prende.",
      "Jane Eyre",
      "Charlotte Brontë",
    ],
  },
  {
    word: "unsettling",
    translation: "perturbador",
    kind: "adjetivo",
    examples: [
      {
        en: "He seemed unsettling, even after everything.",
        pt: "Ele parecia perturbador, mesmo depois de tudo.",
      },
      {
        en: "The whole experience felt surprisingly unsettling.",
        pt: "Toda a experiência pareceu surpreendentemente perturbador.",
      },
      {
        en: "I wasn't prepared for something so unsettling.",
        pt: "Não estava preparada para algo tão perturbador.",
      },
    ],
    quote: [
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      "É uma verdade universalmente reconhecida que um homem solteiro, dono de uma boa fortuna, deve estar à procura de uma esposa.",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "unwavering",
    translation: "inabalável",
    kind: "adjetivo",
    examples: [
      {
        en: "The story has a distinctly unwavering atmosphere.",
        pt: "A história tem uma atmosfera claramente inabalável.",
      },
      {
        en: "She gave me a unwavering look.",
        pt: "Ela me lançou um olhar inabalável.",
      },
      {
        en: "The ending was more unwavering than I expected.",
        pt: "O final foi mais inabalável do que eu esperava.",
      },
    ],
    quote: [
      "We are all in the gutter, but some of us are looking at the stars.",
      "Estamos todos na sarjeta, mas alguns de nós estão olhando para as estrelas.",
      "Lady Windermere’s Fan",
      "Oscar Wilde",
    ],
  },
  {
    word: "reluctant",
    translation: "relutante",
    kind: "adjetivo",
    examples: [
      {
        en: "I find that kind of attitude rather reluctant.",
        pt: "Acho esse tipo de atitude bastante relutante.",
      },
      {
        en: "I wasn't prepared for something so reluctant.",
        pt: "Não estava preparada para algo tão relutante.",
      },
      {
        en: "There's something undeniably reluctant about this place.",
        pt: "Há algo inegavelmente relutante neste lugar.",
      },
    ],
    quote: [
      "Whatever our souls are made of, his and mine are the same.",
      "Seja do que for que nossas almas sejam feitas, a dele e a minha são iguais.",
      "Wuthering Heights",
      "Emily Brontë",
    ],
  },
  {
    word: "relentless",
    translation: "implacável",
    kind: "adjetivo",
    examples: [
      {
        en: "The whole experience felt surprisingly relentless.",
        pt: "Toda a experiência pareceu surpreendentemente implacável.",
      },
      {
        en: "The ending was more relentless than I expected.",
        pt: "O final foi mais implacável do que eu esperava.",
      },
      {
        en: "He seemed relentless, even after everything.",
        pt: "Ele parecia implacável, mesmo depois de tudo.",
      },
    ],
    quote: [
      "There is no charm equal to tenderness of heart.",
      "Não há encanto igual à ternura do coração.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "resilient",
    translation: "resiliente",
    kind: "adjetivo",
    examples: [
      {
        en: "She gave me a resilient look.",
        pt: "Ela me lançou um olhar resiliente.",
      },
      {
        en: "There's something undeniably resilient about this place.",
        pt: "Há algo inegavelmente resiliente neste lugar.",
      },
      {
        en: "The story has a distinctly resilient atmosphere.",
        pt: "A história tem uma atmosfera claramente resiliente.",
      },
    ],
    quote: [
      "It was the best of times, it was the worst of times.",
      "Foi o melhor dos tempos, foi o pior dos tempos.",
      "A Tale of Two Cities",
      "Charles Dickens",
    ],
  },
  {
    word: "vivid",
    translation: "vívido",
    kind: "adjetivo",
    examples: [
      {
        en: "I wasn't prepared for something so vivid.",
        pt: "Não estava preparada para algo tão vívido.",
      },
      {
        en: "He seemed vivid, even after everything.",
        pt: "Ele parecia vívido, mesmo depois de tudo.",
      },
      {
        en: "I find that kind of attitude rather vivid.",
        pt: "Acho esse tipo de atitude bastante vívido.",
      },
    ],
    quote: [
      "I am not afraid of storms, for I am learning how to sail my ship.",
      "Não tenho medo de tempestades, pois estou aprendendo a conduzir meu navio.",
      "Little Women",
      "Louisa May Alcott",
    ],
  },
  {
    word: "vulnerable",
    translation: "vulnerável",
    kind: "adjetivo",
    examples: [
      {
        en: "The ending was more vulnerable than I expected.",
        pt: "O final foi mais vulnerável do que eu esperava.",
      },
      {
        en: "The story has a distinctly vulnerable atmosphere.",
        pt: "A história tem uma atmosfera claramente vulnerável.",
      },
      {
        en: "The whole experience felt surprisingly vulnerable.",
        pt: "Toda a experiência pareceu surpreendentemente vulnerável.",
      },
    ],
    quote: [
      "There is nothing like staying at home for real comfort.",
      "Não há nada como ficar em casa para sentir verdadeiro conforto.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "worthwhile",
    translation: "que vale a pena",
    kind: "adjetivo",
    examples: [
      {
        en: "There's something undeniably worthwhile about this place.",
        pt: "Há algo inegavelmente que vale a pena neste lugar.",
      },
      {
        en: "I find that kind of attitude rather worthwhile.",
        pt: "Acho esse tipo de atitude bastante que vale a pena.",
      },
      {
        en: "She gave me a worthwhile look.",
        pt: "Ela me lançou um olhar que vale a pena.",
      },
    ],
    quote: [
      "The only way to get rid of a temptation is to yield to it.",
      "A única maneira de se livrar de uma tentação é ceder a ela.",
      "The Picture of Dorian Gray",
      "Oscar Wilde",
    ],
  },
  {
    word: "fleeting",
    translation: "passageiro",
    kind: "adjetivo",
    examples: [
      {
        en: "He seemed fleeting, even after everything.",
        pt: "Ele parecia passageiro, mesmo depois de tudo.",
      },
      {
        en: "The whole experience felt surprisingly fleeting.",
        pt: "Toda a experiência pareceu surpreendentemente passageiro.",
      },
      {
        en: "I wasn't prepared for something so fleeting.",
        pt: "Não estava preparada para algo tão passageiro.",
      },
    ],
    quote: [
      "Beware; for I am fearless, and therefore powerful.",
      "Cuidado, pois não tenho medo e, portanto, sou poderoso.",
      "Frankenstein",
      "Mary Shelley",
    ],
  },
  {
    word: "restless",
    translation: "inquieto",
    kind: "adjetivo",
    examples: [
      {
        en: "The story has a distinctly restless atmosphere.",
        pt: "A história tem uma atmosfera claramente inquieto.",
      },
      {
        en: "She gave me a restless look.",
        pt: "Ela me lançou um olhar inquieto.",
      },
      {
        en: "The ending was more restless than I expected.",
        pt: "O final foi mais inquieto do que eu esperava.",
      },
    ],
    quote: [
      "There is no enjoyment like reading!",
      "Não há prazer como a leitura!",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "thoughtful",
    translation: "atencioso",
    kind: "adjetivo",
    examples: [
      {
        en: "I find that kind of attitude rather thoughtful.",
        pt: "Acho esse tipo de atitude bastante atencioso.",
      },
      {
        en: "I wasn't prepared for something so thoughtful.",
        pt: "Não estava preparada para algo tão atencioso.",
      },
      {
        en: "There's something undeniably thoughtful about this place.",
        pt: "Há algo inegavelmente atencioso neste lugar.",
      },
    ],
    quote: [
      "I have been bent and broken, but — I hope — into a better shape.",
      "Fui dobrado e quebrado, mas espero que em uma forma melhor.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "witty",
    translation: "espirituoso",
    kind: "adjetivo",
    examples: [
      {
        en: "The whole experience felt surprisingly witty.",
        pt: "Toda a experiência pareceu surpreendentemente espirituoso.",
      },
      {
        en: "The ending was more witty than I expected.",
        pt: "O final foi mais espirituoso do que eu esperava.",
      },
      {
        en: "He seemed witty, even after everything.",
        pt: "Ele parecia espirituoso, mesmo depois de tudo.",
      },
    ],
    quote: [
      "There are darknesses in life and there are lights.",
      "Existem escuridões na vida e também existem luzes.",
      "Dracula",
      "Bram Stoker",
    ],
  },
  {
    word: "genuine",
    translation: "genuíno",
    kind: "adjetivo",
    examples: [
      {
        en: "She gave me a genuine look.",
        pt: "Ela me lançou um olhar genuíno.",
      },
      {
        en: "There's something undeniably genuine about this place.",
        pt: "Há algo inegavelmente genuíno neste lugar.",
      },
      {
        en: "The story has a distinctly genuine atmosphere.",
        pt: "A história tem uma atmosfera claramente genuíno.",
      },
    ],
    quote: [
      "We are such stuff as dreams are made on.",
      "Somos feitos da mesma matéria dos sonhos.",
      "The Tempest",
      "William Shakespeare",
    ],
  },
  {
    word: "mindful",
    translation: "consciente",
    kind: "adjetivo",
    examples: [
      {
        en: "I wasn't prepared for something so mindful.",
        pt: "Não estava preparada para algo tão consciente.",
      },
      {
        en: "He seemed mindful, even after everything.",
        pt: "Ele parecia consciente, mesmo depois de tudo.",
      },
      {
        en: "I find that kind of attitude rather mindful.",
        pt: "Acho esse tipo de atitude bastante consciente.",
      },
    ],
    quote: [
      "To be, or not to be: that is the question.",
      "Ser ou não ser: eis a questão.",
      "Hamlet",
      "William Shakespeare",
    ],
  },
  {
    word: "graceful",
    translation: "gracioso",
    kind: "adjetivo",
    examples: [
      {
        en: "The ending was more graceful than I expected.",
        pt: "O final foi mais gracioso do que eu esperava.",
      },
      {
        en: "The story has a distinctly graceful atmosphere.",
        pt: "A história tem uma atmosfera claramente gracioso.",
      },
      {
        en: "The whole experience felt surprisingly graceful.",
        pt: "Toda a experiência pareceu surpreendentemente gracioso.",
      },
    ],
    quote: [
      "All the world’s a stage.",
      "O mundo inteiro é um palco.",
      "As You Like It",
      "William Shakespeare",
    ],
  },
  {
    word: "fearless",
    translation: "destemido",
    kind: "adjetivo",
    examples: [
      {
        en: "There's something undeniably fearless about this place.",
        pt: "Há algo inegavelmente destemido neste lugar.",
      },
      {
        en: "I find that kind of attitude rather fearless.",
        pt: "Acho esse tipo de atitude bastante destemido.",
      },
      {
        en: "She gave me a fearless look.",
        pt: "Ela me lançou um olhar destemido.",
      },
    ],
    quote: [
      "The course of true love never did run smooth.",
      "O caminho do amor verdadeiro nunca foi tranquilo.",
      "A Midsummer Night’s Dream",
      "William Shakespeare",
    ],
  },
  {
    word: "stubborn",
    translation: "teimoso",
    kind: "adjetivo",
    examples: [
      {
        en: "He seemed stubborn, even after everything.",
        pt: "Ele parecia teimoso, mesmo depois de tudo.",
      },
      {
        en: "The whole experience felt surprisingly stubborn.",
        pt: "Toda a experiência pareceu surpreendentemente teimoso.",
      },
      {
        en: "I wasn't prepared for something so stubborn.",
        pt: "Não estava preparada para algo tão teimoso.",
      },
    ],
    quote: [
      "It is never too late to be wise.",
      "Nunca é tarde para ser sábio.",
      "Robinson Crusoe",
      "Daniel Defoe",
    ],
  },
  {
    word: "steadfast",
    translation: "firme",
    kind: "adjetivo",
    examples: [
      {
        en: "The story has a distinctly steadfast atmosphere.",
        pt: "A história tem uma atmosfera claramente firme.",
      },
      {
        en: "She gave me a steadfast look.",
        pt: "Ela me lançou um olhar firme.",
      },
      {
        en: "The ending was more steadfast than I expected.",
        pt: "O final foi mais firme do que eu esperava.",
      },
    ],
    quote: [
      "We need never be ashamed of our tears.",
      "Nunca precisamos ter vergonha de nossas lágrimas.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "resourceful",
    translation: "engenhoso",
    kind: "adjetivo",
    examples: [
      {
        en: "I find that kind of attitude rather resourceful.",
        pt: "Acho esse tipo de atitude bastante engenhoso.",
      },
      {
        en: "I wasn't prepared for something so resourceful.",
        pt: "Não estava preparada para algo tão engenhoso.",
      },
      {
        en: "There's something undeniably resourceful about this place.",
        pt: "Há algo inegavelmente engenhoso neste lugar.",
      },
    ],
    quote: [
      "The sun himself is weak when he first rises, and gathers strength and courage as the day gets on.",
      "O próprio sol é fraco quando nasce e ganha força e coragem conforme o dia avança.",
      "The Old Curiosity Shop",
      "Charles Dickens",
    ],
  },
  {
    word: "accountable",
    translation: "responsável",
    kind: "adjetivo",
    examples: [
      {
        en: "The whole experience felt surprisingly accountable.",
        pt: "Toda a experiência pareceu surpreendentemente responsável.",
      },
      {
        en: "The ending was more accountable than I expected.",
        pt: "O final foi mais responsável do que eu esperava.",
      },
      {
        en: "He seemed accountable, even after everything.",
        pt: "Ele parecia responsável, mesmo depois de tudo.",
      },
    ],
    quote: [
      "I am no bird; and no net ensnares me.",
      "Não sou pássaro algum; e nenhuma rede me prende.",
      "Jane Eyre",
      "Charlotte Brontë",
    ],
  },
  {
    word: "assertive",
    translation: "assertivo",
    kind: "adjetivo",
    examples: [
      {
        en: "She gave me a assertive look.",
        pt: "Ela me lançou um olhar assertivo.",
      },
      {
        en: "There's something undeniably assertive about this place.",
        pt: "Há algo inegavelmente assertivo neste lugar.",
      },
      {
        en: "The story has a distinctly assertive atmosphere.",
        pt: "A história tem uma atmosfera claramente assertivo.",
      },
    ],
    quote: [
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      "É uma verdade universalmente reconhecida que um homem solteiro, dono de uma boa fortuna, deve estar à procura de uma esposa.",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "grounded",
    translation: "centrado",
    kind: "adjetivo",
    examples: [
      {
        en: "I wasn't prepared for something so grounded.",
        pt: "Não estava preparada para algo tão centrado.",
      },
      {
        en: "He seemed grounded, even after everything.",
        pt: "Ele parecia centrado, mesmo depois de tudo.",
      },
      {
        en: "I find that kind of attitude rather grounded.",
        pt: "Acho esse tipo de atitude bastante centrado.",
      },
    ],
    quote: [
      "We are all in the gutter, but some of us are looking at the stars.",
      "Estamos todos na sarjeta, mas alguns de nós estão olhando para as estrelas.",
      "Lady Windermere’s Fan",
      "Oscar Wilde",
    ],
  },
  {
    word: "fulfilled",
    translation: "realizado",
    kind: "adjetivo",
    examples: [
      {
        en: "The ending was more fulfilled than I expected.",
        pt: "O final foi mais realizado do que eu esperava.",
      },
      {
        en: "The story has a distinctly fulfilled atmosphere.",
        pt: "A história tem uma atmosfera claramente realizado.",
      },
      {
        en: "The whole experience felt surprisingly fulfilled.",
        pt: "Toda a experiência pareceu surpreendentemente realizado.",
      },
    ],
    quote: [
      "Whatever our souls are made of, his and mine are the same.",
      "Seja do que for que nossas almas sejam feitas, a dele e a minha são iguais.",
      "Wuthering Heights",
      "Emily Brontë",
    ],
  },
  {
    word: "hopeful",
    translation: "esperançoso",
    kind: "adjetivo",
    examples: [
      {
        en: "There's something undeniably hopeful about this place.",
        pt: "Há algo inegavelmente esperançoso neste lugar.",
      },
      {
        en: "I find that kind of attitude rather hopeful.",
        pt: "Acho esse tipo de atitude bastante esperançoso.",
      },
      {
        en: "She gave me a hopeful look.",
        pt: "Ela me lançou um olhar esperançoso.",
      },
    ],
    quote: [
      "There is no charm equal to tenderness of heart.",
      "Não há encanto igual à ternura do coração.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "grateful",
    translation: "grato",
    kind: "adjetivo",
    examples: [
      {
        en: "He seemed grateful, even after everything.",
        pt: "Ele parecia grato, mesmo depois de tudo.",
      },
      {
        en: "The whole experience felt surprisingly grateful.",
        pt: "Toda a experiência pareceu surpreendentemente grato.",
      },
      {
        en: "I wasn't prepared for something so grateful.",
        pt: "Não estava preparada para algo tão grato.",
      },
    ],
    quote: [
      "It was the best of times, it was the worst of times.",
      "Foi o melhor dos tempos, foi o pior dos tempos.",
      "A Tale of Two Cities",
      "Charles Dickens",
    ],
  },
  {
    word: "exhausted",
    translation: "exausto",
    kind: "adjetivo",
    examples: [
      {
        en: "The story has a distinctly exhausted atmosphere.",
        pt: "A história tem uma atmosfera claramente exausto.",
      },
      {
        en: "She gave me a exhausted look.",
        pt: "Ela me lançou um olhar exausto.",
      },
      {
        en: "The ending was more exhausted than I expected.",
        pt: "O final foi mais exausto do que eu esperava.",
      },
    ],
    quote: [
      "I am not afraid of storms, for I am learning how to sail my ship.",
      "Não tenho medo de tempestades, pois estou aprendendo a conduzir meu navio.",
      "Little Women",
      "Louisa May Alcott",
    ],
  },
  {
    word: "overlooked",
    translation: "ignorado",
    kind: "adjetivo",
    examples: [
      {
        en: "I find that kind of attitude rather overlooked.",
        pt: "Acho esse tipo de atitude bastante ignorado.",
      },
      {
        en: "I wasn't prepared for something so overlooked.",
        pt: "Não estava preparada para algo tão ignorado.",
      },
      {
        en: "There's something undeniably overlooked about this place.",
        pt: "Há algo inegavelmente ignorado neste lugar.",
      },
    ],
    quote: [
      "There is nothing like staying at home for real comfort.",
      "Não há nada como ficar em casa para sentir verdadeiro conforto.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "underwhelmed",
    translation: "pouco impressionado",
    kind: "adjetivo",
    examples: [
      {
        en: "The whole experience felt surprisingly underwhelmed.",
        pt: "Toda a experiência pareceu surpreendentemente pouco impressionado.",
      },
      {
        en: "The ending was more underwhelmed than I expected.",
        pt: "O final foi mais pouco impressionado do que eu esperava.",
      },
      {
        en: "He seemed underwhelmed, even after everything.",
        pt: "Ele parecia pouco impressionado, mesmo depois de tudo.",
      },
    ],
    quote: [
      "The only way to get rid of a temptation is to yield to it.",
      "A única maneira de se livrar de uma tentação é ceder a ela.",
      "The Picture of Dorian Gray",
      "Oscar Wilde",
    ],
  },
  {
    word: "disheartened",
    translation: "desanimado",
    kind: "adjetivo",
    examples: [
      {
        en: "She gave me a disheartened look.",
        pt: "Ela me lançou um olhar desanimado.",
      },
      {
        en: "There's something undeniably disheartened about this place.",
        pt: "Há algo inegavelmente desanimado neste lugar.",
      },
      {
        en: "The story has a distinctly disheartened atmosphere.",
        pt: "A história tem uma atmosfera claramente desanimado.",
      },
    ],
    quote: [
      "Beware; for I am fearless, and therefore powerful.",
      "Cuidado, pois não tenho medo e, portanto, sou poderoso.",
      "Frankenstein",
      "Mary Shelley",
    ],
  },
  {
    word: "homesick",
    translation: "com saudade de casa",
    kind: "adjetivo",
    examples: [
      {
        en: "I wasn't prepared for something so homesick.",
        pt: "Não estava preparada para algo tão com saudade de casa.",
      },
      {
        en: "He seemed homesick, even after everything.",
        pt: "Ele parecia com saudade de casa, mesmo depois de tudo.",
      },
      {
        en: "I find that kind of attitude rather homesick.",
        pt: "Acho esse tipo de atitude bastante com saudade de casa.",
      },
    ],
    quote: [
      "There is no enjoyment like reading!",
      "Não há prazer como a leitura!",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "heartbroken",
    translation: "de coração partido",
    kind: "adjetivo",
    examples: [
      {
        en: "The ending was more heartbroken than I expected.",
        pt: "O final foi mais de coração partido do que eu esperava.",
      },
      {
        en: "The story has a distinctly heartbroken atmosphere.",
        pt: "A história tem uma atmosfera claramente de coração partido.",
      },
      {
        en: "The whole experience felt surprisingly heartbroken.",
        pt: "Toda a experiência pareceu surpreendentemente de coração partido.",
      },
    ],
    quote: [
      "I have been bent and broken, but — I hope — into a better shape.",
      "Fui dobrado e quebrado, mas espero que em uma forma melhor.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "self-doubt",
    translation: "insegurança",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for self-doubt isn't always easy.",
        pt: "Abrir espaço para insegurança nem sempre é fácil.",
      },
      {
        en: "We often discover self-doubt in unexpected places.",
        pt: "Muitas vezes descobrimos insegurança em lugares inesperados.",
      },
      {
        en: "It's worth questioning what self-doubt means to us.",
        pt: "Vale questionar o que insegurança significa para nós.",
      },
    ],
    quote: [
      "There are darknesses in life and there are lights.",
      "Existem escuridões na vida e também existem luzes.",
      "Dracula",
      "Bram Stoker",
    ],
  },
  {
    word: "self-worth",
    translation: "valor próprio",
    kind: "substantivo",
    examples: [
      {
        en: "What does self-worth look like in real life?",
        pt: "Como seria valor próprio na vida real?",
      },
      {
        en: "The conversation brought up the subject of self-worth.",
        pt: "A conversa trouxe à tona o tema de valor próprio.",
      },
      {
        en: "Could self-worth be exactly what this situation needs?",
        pt: "Será que valor próprio é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "We are such stuff as dreams are made on.",
      "Somos feitos da mesma matéria dos sonhos.",
      "The Tempest",
      "William Shakespeare",
    ],
  },
  {
    word: "self-awareness",
    translation: "autoconhecimento",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of self-awareness in my life.",
        pt: "Tenho refletido sobre o papel de autoconhecimento na minha vida.",
      },
      {
        en: "It's worth questioning what self-awareness means to us.",
        pt: "Vale questionar o que autoconhecimento significa para nós.",
      },
      {
        en: "I never thought self-awareness would teach me so much.",
        pt: "Nunca pensei que autoconhecimento me ensinaria tanto.",
      },
    ],
    quote: [
      "To be, or not to be: that is the question.",
      "Ser ou não ser: eis a questão.",
      "Hamlet",
      "William Shakespeare",
    ],
  },
  {
    word: "self-compassion",
    translation: "autocompaixão",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover self-compassion in unexpected places.",
        pt: "Muitas vezes descobrimos autocompaixão em lugares inesperados.",
      },
      {
        en: "Could self-compassion be exactly what this situation needs?",
        pt: "Será que autocompaixão é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes self-compassion arrives when we least expect it.",
        pt: "Às vezes, autocompaixão chega quando menos esperamos.",
      },
    ],
    quote: [
      "All the world’s a stage.",
      "O mundo inteiro é um palco.",
      "As You Like It",
      "William Shakespeare",
    ],
  },
  {
    word: "inner peace",
    translation: "paz interior",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of inner peace.",
        pt: "A conversa trouxe à tona o tema de paz interior.",
      },
      {
        en: "I never thought inner peace would teach me so much.",
        pt: "Nunca pensei que paz interior me ensinaria tanto.",
      },
      {
        en: "There is more to inner peace than meets the eye.",
        pt: "Há mais em paz interior do que aparenta.",
      },
    ],
    quote: [
      "The course of true love never did run smooth.",
      "O caminho do amor verdadeiro nunca foi tranquilo.",
      "A Midsummer Night’s Dream",
      "William Shakespeare",
    ],
  },
  {
    word: "second chance",
    translation: "segunda chance",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what second chance means to us.",
        pt: "Vale questionar o que segunda chance significa para nós.",
      },
      {
        en: "Sometimes second chance arrives when we least expect it.",
        pt: "Às vezes, segunda chance chega quando menos esperamos.",
      },
      {
        en: "A little second chance can change the way we see things.",
        pt: "Um pouco de segunda chance pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "It is never too late to be wise.",
      "Nunca é tarde para ser sábio.",
      "Robinson Crusoe",
      "Daniel Defoe",
    ],
  },
  {
    word: "leap of faith",
    translation: "salto de fé",
    kind: "substantivo",
    examples: [
      {
        en: "Could leap of faith be exactly what this situation needs?",
        pt: "Será que salto de fé é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to leap of faith than meets the eye.",
        pt: "Há mais em salto de fé do que aparenta.",
      },
      {
        en: "I didn't realize how much leap of faith mattered to me.",
        pt: "Eu não percebia o quanto salto de fé importava para mim.",
      },
    ],
    quote: [
      "We need never be ashamed of our tears.",
      "Nunca precisamos ter vergonha de nossas lágrimas.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "comfort zone",
    translation: "zona de conforto",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought comfort zone would teach me so much.",
        pt: "Nunca pensei que zona de conforto me ensinaria tanto.",
      },
      {
        en: "A little comfort zone can change the way we see things.",
        pt: "Um pouco de zona de conforto pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for comfort zone isn't always easy.",
        pt: "Abrir espaço para zona de conforto nem sempre é fácil.",
      },
    ],
    quote: [
      "The sun himself is weak when he first rises, and gathers strength and courage as the day gets on.",
      "O próprio sol é fraco quando nasce e ganha força e coragem conforme o dia avança.",
      "The Old Curiosity Shop",
      "Charles Dickens",
    ],
  },
  {
    word: "turning point",
    translation: "ponto de virada",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes turning point arrives when we least expect it.",
        pt: "Às vezes, ponto de virada chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much turning point mattered to me.",
        pt: "Eu não percebia o quanto ponto de virada importava para mim.",
      },
      {
        en: "What does turning point look like in real life?",
        pt: "Como seria ponto de virada na vida real?",
      },
    ],
    quote: [
      "I am no bird; and no net ensnares me.",
      "Não sou pássaro algum; e nenhuma rede me prende.",
      "Jane Eyre",
      "Charlotte Brontë",
    ],
  },
  {
    word: "fresh start",
    translation: "recomeço",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to fresh start than meets the eye.",
        pt: "Há mais em recomeço do que aparenta.",
      },
      {
        en: "Making space for fresh start isn't always easy.",
        pt: "Abrir espaço para recomeço nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of fresh start in my life.",
        pt: "Tenho refletido sobre o papel de recomeço na minha vida.",
      },
    ],
    quote: [
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      "É uma verdade universalmente reconhecida que um homem solteiro, dono de uma boa fortuna, deve estar à procura de uma esposa.",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "setback",
    translation: "contratempo",
    kind: "substantivo",
    examples: [
      {
        en: "A little setback can change the way we see things.",
        pt: "Um pouco de contratempo pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does setback look like in real life?",
        pt: "Como seria contratempo na vida real?",
      },
      {
        en: "We often discover setback in unexpected places.",
        pt: "Muitas vezes descobrimos contratempo em lugares inesperados.",
      },
    ],
    quote: [
      "We are all in the gutter, but some of us are looking at the stars.",
      "Estamos todos na sarjeta, mas alguns de nós estão olhando para as estrelas.",
      "Lady Windermere’s Fan",
      "Oscar Wilde",
    ],
  },
  {
    word: "breakthrough",
    translation: "grande avanço",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much breakthrough mattered to me.",
        pt: "Eu não percebia o quanto grande avanço importava para mim.",
      },
      {
        en: "I've been reflecting on the role of breakthrough in my life.",
        pt: "Tenho refletido sobre o papel de grande avanço na minha vida.",
      },
      {
        en: "The conversation brought up the subject of breakthrough.",
        pt: "A conversa trouxe à tona o tema de grande avanço.",
      },
    ],
    quote: [
      "Whatever our souls are made of, his and mine are the same.",
      "Seja do que for que nossas almas sejam feitas, a dele e a minha são iguais.",
      "Wuthering Heights",
      "Emily Brontë",
    ],
  },
  {
    word: "silver lining",
    translation: "lado positivo",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for silver lining isn't always easy.",
        pt: "Abrir espaço para lado positivo nem sempre é fácil.",
      },
      {
        en: "We often discover silver lining in unexpected places.",
        pt: "Muitas vezes descobrimos lado positivo em lugares inesperados.",
      },
      {
        en: "It's worth questioning what silver lining means to us.",
        pt: "Vale questionar o que lado positivo significa para nós.",
      },
    ],
    quote: [
      "There is no charm equal to tenderness of heart.",
      "Não há encanto igual à ternura do coração.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "peace of mind",
    translation: "tranquilidade",
    kind: "substantivo",
    examples: [
      {
        en: "What does peace of mind look like in real life?",
        pt: "Como seria tranquilidade na vida real?",
      },
      {
        en: "The conversation brought up the subject of peace of mind.",
        pt: "A conversa trouxe à tona o tema de tranquilidade.",
      },
      {
        en: "Could peace of mind be exactly what this situation needs?",
        pt: "Será que tranquilidade é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "It was the best of times, it was the worst of times.",
      "Foi o melhor dos tempos, foi o pior dos tempos.",
      "A Tale of Two Cities",
      "Charles Dickens",
    ],
  },
  {
    word: "daydream",
    translation: "devaneio",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of daydream in my life.",
        pt: "Tenho refletido sobre o papel de devaneio na minha vida.",
      },
      {
        en: "It's worth questioning what daydream means to us.",
        pt: "Vale questionar o que devaneio significa para nós.",
      },
      {
        en: "I never thought daydream would teach me so much.",
        pt: "Nunca pensei que devaneio me ensinaria tanto.",
      },
    ],
    quote: [
      "I am not afraid of storms, for I am learning how to sail my ship.",
      "Não tenho medo de tempestades, pois estou aprendendo a conduzir meu navio.",
      "Little Women",
      "Louisa May Alcott",
    ],
  },
  {
    word: "milestone",
    translation: "marco",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover milestone in unexpected places.",
        pt: "Muitas vezes descobrimos marco em lugares inesperados.",
      },
      {
        en: "Could milestone be exactly what this situation needs?",
        pt: "Será que marco é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes milestone arrives when we least expect it.",
        pt: "Às vezes, marco chega quando menos esperamos.",
      },
    ],
    quote: [
      "There is nothing like staying at home for real comfort.",
      "Não há nada como ficar em casa para sentir verdadeiro conforto.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "keepsake",
    translation: "lembrança afetiva",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of keepsake.",
        pt: "A conversa trouxe à tona o tema de lembrança afetiva.",
      },
      {
        en: "I never thought keepsake would teach me so much.",
        pt: "Nunca pensei que lembrança afetiva me ensinaria tanto.",
      },
      {
        en: "There is more to keepsake than meets the eye.",
        pt: "Há mais em lembrança afetiva do que aparenta.",
      },
    ],
    quote: [
      "The only way to get rid of a temptation is to yield to it.",
      "A única maneira de se livrar de uma tentação é ceder a ela.",
      "The Picture of Dorian Gray",
      "Oscar Wilde",
    ],
  },
  {
    word: "getaway",
    translation: "escapada",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what getaway means to us.",
        pt: "Vale questionar o que escapada significa para nós.",
      },
      {
        en: "Sometimes getaway arrives when we least expect it.",
        pt: "Às vezes, escapada chega quando menos esperamos.",
      },
      {
        en: "A little getaway can change the way we see things.",
        pt: "Um pouco de escapada pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "Beware; for I am fearless, and therefore powerful.",
      "Cuidado, pois não tenho medo e, portanto, sou poderoso.",
      "Frankenstein",
      "Mary Shelley",
    ],
  },
  {
    word: "unwind",
    translation: "relaxar",
    kind: "substantivo",
    examples: [
      {
        en: "Could unwind be exactly what this situation needs?",
        pt: "Será que relaxar é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to unwind than meets the eye.",
        pt: "Há mais em relaxar do que aparenta.",
      },
      {
        en: "I didn't realize how much unwind mattered to me.",
        pt: "Eu não percebia o quanto relaxar importava para mim.",
      },
    ],
    quote: [
      "There is no enjoyment like reading!",
      "Não há prazer como a leitura!",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "overthink",
    translation: "pensar demais",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought overthink would teach me so much.",
        pt: "Nunca pensei que pensar demais me ensinaria tanto.",
      },
      {
        en: "A little overthink can change the way we see things.",
        pt: "Um pouco de pensar demais pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for overthink isn't always easy.",
        pt: "Abrir espaço para pensar demais nem sempre é fácil.",
      },
    ],
    quote: [
      "I have been bent and broken, but — I hope — into a better shape.",
      "Fui dobrado e quebrado, mas espero que em uma forma melhor.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "let go",
    translation: "deixar ir",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes let go arrives when we least expect it.",
        pt: "Às vezes, deixar ir chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much let go mattered to me.",
        pt: "Eu não percebia o quanto deixar ir importava para mim.",
      },
      {
        en: "What does let go look like in real life?",
        pt: "Como seria deixar ir na vida real?",
      },
    ],
    quote: [
      "There are darknesses in life and there are lights.",
      "Existem escuridões na vida e também existem luzes.",
      "Dracula",
      "Bram Stoker",
    ],
  },
  {
    word: "stand up for",
    translation: "defender",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to stand up for than meets the eye.",
        pt: "Há mais em defender do que aparenta.",
      },
      {
        en: "Making space for stand up for isn't always easy.",
        pt: "Abrir espaço para defender nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of stand up for in my life.",
        pt: "Tenho refletido sobre o papel de defender na minha vida.",
      },
    ],
    quote: [
      "We are such stuff as dreams are made on.",
      "Somos feitos da mesma matéria dos sonhos.",
      "The Tempest",
      "William Shakespeare",
    ],
  },
  {
    word: "show up",
    translation: "estar presente",
    kind: "substantivo",
    examples: [
      {
        en: "A little show up can change the way we see things.",
        pt: "Um pouco de estar presente pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does show up look like in real life?",
        pt: "Como seria estar presente na vida real?",
      },
      {
        en: "We often discover show up in unexpected places.",
        pt: "Muitas vezes descobrimos estar presente em lugares inesperados.",
      },
    ],
    quote: [
      "To be, or not to be: that is the question.",
      "Ser ou não ser: eis a questão.",
      "Hamlet",
      "William Shakespeare",
    ],
  },
  {
    word: "figure out",
    translation: "descobrir",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much figure out mattered to me.",
        pt: "Eu não percebia o quanto descobrir importava para mim.",
      },
      {
        en: "I've been reflecting on the role of figure out in my life.",
        pt: "Tenho refletido sobre o papel de descobrir na minha vida.",
      },
      {
        en: "The conversation brought up the subject of figure out.",
        pt: "A conversa trouxe à tona o tema de descobrir.",
      },
    ],
    quote: [
      "All the world’s a stage.",
      "O mundo inteiro é um palco.",
      "As You Like It",
      "William Shakespeare",
    ],
  },
  {
    word: "look forward to",
    translation: "aguardar ansiosamente",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for look forward to isn't always easy.",
        pt: "Abrir espaço para aguardar ansiosamente nem sempre é fácil.",
      },
      {
        en: "We often discover look forward to in unexpected places.",
        pt: "Muitas vezes descobrimos aguardar ansiosamente em lugares inesperados.",
      },
      {
        en: "It's worth questioning what look forward to means to us.",
        pt: "Vale questionar o que aguardar ansiosamente significa para nós.",
      },
    ],
    quote: [
      "The course of true love never did run smooth.",
      "O caminho do amor verdadeiro nunca foi tranquilo.",
      "A Midsummer Night’s Dream",
      "William Shakespeare",
    ],
  },
  {
    word: "slow down",
    translation: "desacelerar",
    kind: "substantivo",
    examples: [
      {
        en: "What does slow down look like in real life?",
        pt: "Como seria desacelerar na vida real?",
      },
      {
        en: "The conversation brought up the subject of slow down.",
        pt: "A conversa trouxe à tona o tema de desacelerar.",
      },
      {
        en: "Could slow down be exactly what this situation needs?",
        pt: "Será que desacelerar é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "It is never too late to be wise.",
      "Nunca é tarde para ser sábio.",
      "Robinson Crusoe",
      "Daniel Defoe",
    ],
  },
  {
    word: "move on",
    translation: "seguir em frente",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of move on in my life.",
        pt: "Tenho refletido sobre o papel de seguir em frente na minha vida.",
      },
      {
        en: "It's worth questioning what move on means to us.",
        pt: "Vale questionar o que seguir em frente significa para nós.",
      },
      {
        en: "I never thought move on would teach me so much.",
        pt: "Nunca pensei que seguir em frente me ensinaria tanto.",
      },
    ],
    quote: [
      "We need never be ashamed of our tears.",
      "Nunca precisamos ter vergonha de nossas lágrimas.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "start over",
    translation: "recomeçar",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover start over in unexpected places.",
        pt: "Muitas vezes descobrimos recomeçar em lugares inesperados.",
      },
      {
        en: "Could start over be exactly what this situation needs?",
        pt: "Será que recomeçar é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes start over arrives when we least expect it.",
        pt: "Às vezes, recomeçar chega quando menos esperamos.",
      },
    ],
    quote: [
      "The sun himself is weak when he first rises, and gathers strength and courage as the day gets on.",
      "O próprio sol é fraco quando nasce e ganha força e coragem conforme o dia avança.",
      "The Old Curiosity Shop",
      "Charles Dickens",
    ],
  },
  {
    word: "make time",
    translation: "arrumar tempo",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of make time.",
        pt: "A conversa trouxe à tona o tema de arrumar tempo.",
      },
      {
        en: "I never thought make time would teach me so much.",
        pt: "Nunca pensei que arrumar tempo me ensinaria tanto.",
      },
      {
        en: "There is more to make time than meets the eye.",
        pt: "Há mais em arrumar tempo do que aparenta.",
      },
    ],
    quote: [
      "I am no bird; and no net ensnares me.",
      "Não sou pássaro algum; e nenhuma rede me prende.",
      "Jane Eyre",
      "Charlotte Brontë",
    ],
  },
  {
    word: "reach out",
    translation: "procurar alguém",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what reach out means to us.",
        pt: "Vale questionar o que procurar alguém significa para nós.",
      },
      {
        en: "Sometimes reach out arrives when we least expect it.",
        pt: "Às vezes, procurar alguém chega quando menos esperamos.",
      },
      {
        en: "A little reach out can change the way we see things.",
        pt: "Um pouco de procurar alguém pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      "É uma verdade universalmente reconhecida que um homem solteiro, dono de uma boa fortuna, deve estar à procura de uma esposa.",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "step back",
    translation: "dar um passo atrás",
    kind: "substantivo",
    examples: [
      {
        en: "Could step back be exactly what this situation needs?",
        pt: "Será que dar um passo atrás é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to step back than meets the eye.",
        pt: "Há mais em dar um passo atrás do que aparenta.",
      },
      {
        en: "I didn't realize how much step back mattered to me.",
        pt: "Eu não percebia o quanto dar um passo atrás importava para mim.",
      },
    ],
    quote: [
      "We are all in the gutter, but some of us are looking at the stars.",
      "Estamos todos na sarjeta, mas alguns de nós estão olhando para as estrelas.",
      "Lady Windermere’s Fan",
      "Oscar Wilde",
    ],
  },
  {
    word: "hold on",
    translation: "aguentar",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought hold on would teach me so much.",
        pt: "Nunca pensei que aguentar me ensinaria tanto.",
      },
      {
        en: "A little hold on can change the way we see things.",
        pt: "Um pouco de aguentar pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for hold on isn't always easy.",
        pt: "Abrir espaço para aguentar nem sempre é fácil.",
      },
    ],
    quote: [
      "Whatever our souls are made of, his and mine are the same.",
      "Seja do que for que nossas almas sejam feitas, a dele e a minha são iguais.",
      "Wuthering Heights",
      "Emily Brontë",
    ],
  },
  {
    word: "open up",
    translation: "abrir-se",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes open up arrives when we least expect it.",
        pt: "Às vezes, abrir-se chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much open up mattered to me.",
        pt: "Eu não percebia o quanto abrir-se importava para mim.",
      },
      {
        en: "What does open up look like in real life?",
        pt: "Como seria abrir-se na vida real?",
      },
    ],
    quote: [
      "There is no charm equal to tenderness of heart.",
      "Não há encanto igual à ternura do coração.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "give in",
    translation: "ceder",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to give in than meets the eye.",
        pt: "Há mais em ceder do que aparenta.",
      },
      {
        en: "Making space for give in isn't always easy.",
        pt: "Abrir espaço para ceder nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of give in in my life.",
        pt: "Tenho refletido sobre o papel de ceder na minha vida.",
      },
    ],
    quote: [
      "It was the best of times, it was the worst of times.",
      "Foi o melhor dos tempos, foi o pior dos tempos.",
      "A Tale of Two Cities",
      "Charles Dickens",
    ],
  },
  {
    word: "give up",
    translation: "desistir",
    kind: "substantivo",
    examples: [
      {
        en: "A little give up can change the way we see things.",
        pt: "Um pouco de desistir pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does give up look like in real life?",
        pt: "Como seria desistir na vida real?",
      },
      {
        en: "We often discover give up in unexpected places.",
        pt: "Muitas vezes descobrimos desistir em lugares inesperados.",
      },
    ],
    quote: [
      "I am not afraid of storms, for I am learning how to sail my ship.",
      "Não tenho medo de tempestades, pois estou aprendendo a conduzir meu navio.",
      "Little Women",
      "Louisa May Alcott",
    ],
  },
  {
    word: "give yourself grace",
    translation: "pegar leve consigo",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much give yourself grace mattered to me.",
        pt: "Eu não percebia o quanto pegar leve consigo importava para mim.",
      },
      {
        en: "I've been reflecting on the role of give yourself grace in my life.",
        pt: "Tenho refletido sobre o papel de pegar leve consigo na minha vida.",
      },
      {
        en: "The conversation brought up the subject of give yourself grace.",
        pt: "A conversa trouxe à tona o tema de pegar leve consigo.",
      },
    ],
    quote: [
      "There is nothing like staying at home for real comfort.",
      "Não há nada como ficar em casa para sentir verdadeiro conforto.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "draw the line",
    translation: "impor um limite",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for draw the line isn't always easy.",
        pt: "Abrir espaço para impor um limite nem sempre é fácil.",
      },
      {
        en: "We often discover draw the line in unexpected places.",
        pt: "Muitas vezes descobrimos impor um limite em lugares inesperados.",
      },
      {
        en: "It's worth questioning what draw the line means to us.",
        pt: "Vale questionar o que impor um limite significa para nós.",
      },
    ],
    quote: [
      "The only way to get rid of a temptation is to yield to it.",
      "A única maneira de se livrar de uma tentação é ceder a ela.",
      "The Picture of Dorian Gray",
      "Oscar Wilde",
    ],
  },
  {
    word: "come to terms with",
    translation: "aceitar",
    kind: "substantivo",
    examples: [
      {
        en: "What does come to terms with look like in real life?",
        pt: "Como seria aceitar na vida real?",
      },
      {
        en: "The conversation brought up the subject of come to terms with.",
        pt: "A conversa trouxe à tona o tema de aceitar.",
      },
      {
        en: "Could come to terms with be exactly what this situation needs?",
        pt: "Será que aceitar é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "Beware; for I am fearless, and therefore powerful.",
      "Cuidado, pois não tenho medo e, portanto, sou poderoso.",
      "Frankenstein",
      "Mary Shelley",
    ],
  },
  {
    word: "make up for",
    translation: "compensar",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of make up for in my life.",
        pt: "Tenho refletido sobre o papel de compensar na minha vida.",
      },
      {
        en: "It's worth questioning what make up for means to us.",
        pt: "Vale questionar o que compensar significa para nós.",
      },
      {
        en: "I never thought make up for would teach me so much.",
        pt: "Nunca pensei que compensar me ensinaria tanto.",
      },
    ],
    quote: [
      "There is no enjoyment like reading!",
      "Não há prazer como a leitura!",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "look back on",
    translation: "relembrar",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover look back on in unexpected places.",
        pt: "Muitas vezes descobrimos relembrar em lugares inesperados.",
      },
      {
        en: "Could look back on be exactly what this situation needs?",
        pt: "Será que relembrar é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes look back on arrives when we least expect it.",
        pt: "Às vezes, relembrar chega quando menos esperamos.",
      },
    ],
    quote: [
      "I have been bent and broken, but — I hope — into a better shape.",
      "Fui dobrado e quebrado, mas espero que em uma forma melhor.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "live up to",
    translation: "corresponder a",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of live up to.",
        pt: "A conversa trouxe à tona o tema de corresponder a.",
      },
      {
        en: "I never thought live up to would teach me so much.",
        pt: "Nunca pensei que corresponder a me ensinaria tanto.",
      },
      {
        en: "There is more to live up to than meets the eye.",
        pt: "Há mais em corresponder a do que aparenta.",
      },
    ],
    quote: [
      "There are darknesses in life and there are lights.",
      "Existem escuridões na vida e também existem luzes.",
      "Dracula",
      "Bram Stoker",
    ],
  },
  {
    word: "put off",
    translation: "adiar",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what put off means to us.",
        pt: "Vale questionar o que adiar significa para nós.",
      },
      {
        en: "Sometimes put off arrives when we least expect it.",
        pt: "Às vezes, adiar chega quando menos esperamos.",
      },
      {
        en: "A little put off can change the way we see things.",
        pt: "Um pouco de adiar pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "We are such stuff as dreams are made on.",
      "Somos feitos da mesma matéria dos sonhos.",
      "The Tempest",
      "William Shakespeare",
    ],
  },
  {
    word: "run out of",
    translation: "ficar sem",
    kind: "substantivo",
    examples: [
      {
        en: "Could run out of be exactly what this situation needs?",
        pt: "Será que ficar sem é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to run out of than meets the eye.",
        pt: "Há mais em ficar sem do que aparenta.",
      },
      {
        en: "I didn't realize how much run out of mattered to me.",
        pt: "Eu não percebia o quanto ficar sem importava para mim.",
      },
    ],
    quote: [
      "To be, or not to be: that is the question.",
      "Ser ou não ser: eis a questão.",
      "Hamlet",
      "William Shakespeare",
    ],
  },
  {
    word: "make ends meet",
    translation: "fazer o dinheiro dar",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought make ends meet would teach me so much.",
        pt: "Nunca pensei que fazer o dinheiro dar me ensinaria tanto.",
      },
      {
        en: "A little make ends meet can change the way we see things.",
        pt: "Um pouco de fazer o dinheiro dar pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for make ends meet isn't always easy.",
        pt: "Abrir espaço para fazer o dinheiro dar nem sempre é fácil.",
      },
    ],
    quote: [
      "All the world’s a stage.",
      "O mundo inteiro é um palco.",
      "As You Like It",
      "William Shakespeare",
    ],
  },
  {
    word: "break even",
    translation: "empatar",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes break even arrives when we least expect it.",
        pt: "Às vezes, empatar chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much break even mattered to me.",
        pt: "Eu não percebia o quanto empatar importava para mim.",
      },
      {
        en: "What does break even look like in real life?",
        pt: "Como seria empatar na vida real?",
      },
    ],
    quote: [
      "The course of true love never did run smooth.",
      "O caminho do amor verdadeiro nunca foi tranquilo.",
      "A Midsummer Night’s Dream",
      "William Shakespeare",
    ],
  },
  {
    word: "burn out",
    translation: "esgotar-se",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to burn out than meets the eye.",
        pt: "Há mais em esgotar-se do que aparenta.",
      },
      {
        en: "Making space for burn out isn't always easy.",
        pt: "Abrir espaço para esgotar-se nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of burn out in my life.",
        pt: "Tenho refletido sobre o papel de esgotar-se na minha vida.",
      },
    ],
    quote: [
      "It is never too late to be wise.",
      "Nunca é tarde para ser sábio.",
      "Robinson Crusoe",
      "Daniel Defoe",
    ],
  },
  {
    word: "bounce back",
    translation: "recuperar-se",
    kind: "substantivo",
    examples: [
      {
        en: "A little bounce back can change the way we see things.",
        pt: "Um pouco de recuperar-se pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does bounce back look like in real life?",
        pt: "Como seria recuperar-se na vida real?",
      },
      {
        en: "We often discover bounce back in unexpected places.",
        pt: "Muitas vezes descobrimos recuperar-se em lugares inesperados.",
      },
    ],
    quote: [
      "We need never be ashamed of our tears.",
      "Nunca precisamos ter vergonha de nossas lágrimas.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "fall apart",
    translation: "desmoronar",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much fall apart mattered to me.",
        pt: "Eu não percebia o quanto desmoronar importava para mim.",
      },
      {
        en: "I've been reflecting on the role of fall apart in my life.",
        pt: "Tenho refletido sobre o papel de desmoronar na minha vida.",
      },
      {
        en: "The conversation brought up the subject of fall apart.",
        pt: "A conversa trouxe à tona o tema de desmoronar.",
      },
    ],
    quote: [
      "The sun himself is weak when he first rises, and gathers strength and courage as the day gets on.",
      "O próprio sol é fraco quando nasce e ganha força e coragem conforme o dia avança.",
      "The Old Curiosity Shop",
      "Charles Dickens",
    ],
  },
  {
    word: "fall through",
    translation: "não se concretizar",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for fall through isn't always easy.",
        pt: "Abrir espaço para não se concretizar nem sempre é fácil.",
      },
      {
        en: "We often discover fall through in unexpected places.",
        pt: "Muitas vezes descobrimos não se concretizar em lugares inesperados.",
      },
      {
        en: "It's worth questioning what fall through means to us.",
        pt: "Vale questionar o que não se concretizar significa para nós.",
      },
    ],
    quote: [
      "I am no bird; and no net ensnares me.",
      "Não sou pássaro algum; e nenhuma rede me prende.",
      "Jane Eyre",
      "Charlotte Brontë",
    ],
  },
  {
    word: "turn out",
    translation: "acabar sendo",
    kind: "substantivo",
    examples: [
      {
        en: "What does turn out look like in real life?",
        pt: "Como seria acabar sendo na vida real?",
      },
      {
        en: "The conversation brought up the subject of turn out.",
        pt: "A conversa trouxe à tona o tema de acabar sendo.",
      },
      {
        en: "Could turn out be exactly what this situation needs?",
        pt: "Será que acabar sendo é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      "É uma verdade universalmente reconhecida que um homem solteiro, dono de uma boa fortuna, deve estar à procura de uma esposa.",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "work out",
    translation: "dar certo",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of work out in my life.",
        pt: "Tenho refletido sobre o papel de dar certo na minha vida.",
      },
      {
        en: "It's worth questioning what work out means to us.",
        pt: "Vale questionar o que dar certo significa para nós.",
      },
      {
        en: "I never thought work out would teach me so much.",
        pt: "Nunca pensei que dar certo me ensinaria tanto.",
      },
    ],
    quote: [
      "We are all in the gutter, but some of us are looking at the stars.",
      "Estamos todos na sarjeta, mas alguns de nós estão olhando para as estrelas.",
      "Lady Windermere’s Fan",
      "Oscar Wilde",
    ],
  },
  {
    word: "sort out",
    translation: "resolver",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover sort out in unexpected places.",
        pt: "Muitas vezes descobrimos resolver em lugares inesperados.",
      },
      {
        en: "Could sort out be exactly what this situation needs?",
        pt: "Será que resolver é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes sort out arrives when we least expect it.",
        pt: "Às vezes, resolver chega quando menos esperamos.",
      },
    ],
    quote: [
      "Whatever our souls are made of, his and mine are the same.",
      "Seja do que for que nossas almas sejam feitas, a dele e a minha são iguais.",
      "Wuthering Heights",
      "Emily Brontë",
    ],
  },
  {
    word: "carry on",
    translation: "continuar",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of carry on.",
        pt: "A conversa trouxe à tona o tema de continuar.",
      },
      {
        en: "I never thought carry on would teach me so much.",
        pt: "Nunca pensei que continuar me ensinaria tanto.",
      },
      {
        en: "There is more to carry on than meets the eye.",
        pt: "Há mais em continuar do que aparenta.",
      },
    ],
    quote: [
      "There is no charm equal to tenderness of heart.",
      "Não há encanto igual à ternura do coração.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "set aside",
    translation: "reservar",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what set aside means to us.",
        pt: "Vale questionar o que reservar significa para nós.",
      },
      {
        en: "Sometimes set aside arrives when we least expect it.",
        pt: "Às vezes, reservar chega quando menos esperamos.",
      },
      {
        en: "A little set aside can change the way we see things.",
        pt: "Um pouco de reservar pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "It was the best of times, it was the worst of times.",
      "Foi o melhor dos tempos, foi o pior dos tempos.",
      "A Tale of Two Cities",
      "Charles Dickens",
    ],
  },
  {
    word: "take on",
    translation: "assumir",
    kind: "substantivo",
    examples: [
      {
        en: "Could take on be exactly what this situation needs?",
        pt: "Será que assumir é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to take on than meets the eye.",
        pt: "Há mais em assumir do que aparenta.",
      },
      {
        en: "I didn't realize how much take on mattered to me.",
        pt: "Eu não percebia o quanto assumir importava para mim.",
      },
    ],
    quote: [
      "I am not afraid of storms, for I am learning how to sail my ship.",
      "Não tenho medo de tempestades, pois estou aprendendo a conduzir meu navio.",
      "Little Women",
      "Louisa May Alcott",
    ],
  },
  {
    word: "take in",
    translation: "assimilar",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought take in would teach me so much.",
        pt: "Nunca pensei que assimilar me ensinaria tanto.",
      },
      {
        en: "A little take in can change the way we see things.",
        pt: "Um pouco de assimilar pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for take in isn't always easy.",
        pt: "Abrir espaço para assimilar nem sempre é fácil.",
      },
    ],
    quote: [
      "There is nothing like staying at home for real comfort.",
      "Não há nada como ficar em casa para sentir verdadeiro conforto.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "take for granted",
    translation: "não dar valor",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes take for granted arrives when we least expect it.",
        pt: "Às vezes, não dar valor chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much take for granted mattered to me.",
        pt: "Eu não percebia o quanto não dar valor importava para mim.",
      },
      {
        en: "What does take for granted look like in real life?",
        pt: "Como seria não dar valor na vida real?",
      },
    ],
    quote: [
      "The only way to get rid of a temptation is to yield to it.",
      "A única maneira de se livrar de uma tentação é ceder a ela.",
      "The Picture of Dorian Gray",
      "Oscar Wilde",
    ],
  },
  {
    word: "make sense of",
    translation: "compreender",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to make sense of than meets the eye.",
        pt: "Há mais em compreender do que aparenta.",
      },
      {
        en: "Making space for make sense of isn't always easy.",
        pt: "Abrir espaço para compreender nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of make sense of in my life.",
        pt: "Tenho refletido sobre o papel de compreender na minha vida.",
      },
    ],
    quote: [
      "Beware; for I am fearless, and therefore powerful.",
      "Cuidado, pois não tenho medo e, portanto, sou poderoso.",
      "Frankenstein",
      "Mary Shelley",
    ],
  },
  {
    word: "keep up with",
    translation: "acompanhar",
    kind: "substantivo",
    examples: [
      {
        en: "A little keep up with can change the way we see things.",
        pt: "Um pouco de acompanhar pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does keep up with look like in real life?",
        pt: "Como seria acompanhar na vida real?",
      },
      {
        en: "We often discover keep up with in unexpected places.",
        pt: "Muitas vezes descobrimos acompanhar em lugares inesperados.",
      },
    ],
    quote: [
      "There is no enjoyment like reading!",
      "Não há prazer como a leitura!",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "stand out",
    translation: "destacar-se",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much stand out mattered to me.",
        pt: "Eu não percebia o quanto destacar-se importava para mim.",
      },
      {
        en: "I've been reflecting on the role of stand out in my life.",
        pt: "Tenho refletido sobre o papel de destacar-se na minha vida.",
      },
      {
        en: "The conversation brought up the subject of stand out.",
        pt: "A conversa trouxe à tona o tema de destacar-se.",
      },
    ],
    quote: [
      "I have been bent and broken, but — I hope — into a better shape.",
      "Fui dobrado e quebrado, mas espero que em uma forma melhor.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "blend in",
    translation: "passar despercebido",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for blend in isn't always easy.",
        pt: "Abrir espaço para passar despercebido nem sempre é fácil.",
      },
      {
        en: "We often discover blend in in unexpected places.",
        pt: "Muitas vezes descobrimos passar despercebido em lugares inesperados.",
      },
      {
        en: "It's worth questioning what blend in means to us.",
        pt: "Vale questionar o que passar despercebido significa para nós.",
      },
    ],
    quote: [
      "There are darknesses in life and there are lights.",
      "Existem escuridões na vida e também existem luzes.",
      "Dracula",
      "Bram Stoker",
    ],
  },
  {
    word: "settle for",
    translation: "contentar-se com",
    kind: "substantivo",
    examples: [
      {
        en: "What does settle for look like in real life?",
        pt: "Como seria contentar-se com na vida real?",
      },
      {
        en: "The conversation brought up the subject of settle for.",
        pt: "A conversa trouxe à tona o tema de contentar-se com.",
      },
      {
        en: "Could settle for be exactly what this situation needs?",
        pt: "Será que contentar-se com é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "We are such stuff as dreams are made on.",
      "Somos feitos da mesma matéria dos sonhos.",
      "The Tempest",
      "William Shakespeare",
    ],
  },
  {
    word: "strive for",
    translation: "buscar",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of strive for in my life.",
        pt: "Tenho refletido sobre o papel de buscar na minha vida.",
      },
      {
        en: "It's worth questioning what strive for means to us.",
        pt: "Vale questionar o que buscar significa para nós.",
      },
      {
        en: "I never thought strive for would teach me so much.",
        pt: "Nunca pensei que buscar me ensinaria tanto.",
      },
    ],
    quote: [
      "To be, or not to be: that is the question.",
      "Ser ou não ser: eis a questão.",
      "Hamlet",
      "William Shakespeare",
    ],
  },
  {
    word: "long for",
    translation: "ansiar por",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover long for in unexpected places.",
        pt: "Muitas vezes descobrimos ansiar por em lugares inesperados.",
      },
      {
        en: "Could long for be exactly what this situation needs?",
        pt: "Será que ansiar por é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes long for arrives when we least expect it.",
        pt: "Às vezes, ansiar por chega quando menos esperamos.",
      },
    ],
    quote: [
      "All the world’s a stage.",
      "O mundo inteiro é um palco.",
      "As You Like It",
      "William Shakespeare",
    ],
  },
  {
    word: "dwell on",
    translation: "ficar remoendo",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of dwell on.",
        pt: "A conversa trouxe à tona o tema de ficar remoendo.",
      },
      {
        en: "I never thought dwell on would teach me so much.",
        pt: "Nunca pensei que ficar remoendo me ensinaria tanto.",
      },
      {
        en: "There is more to dwell on than meets the eye.",
        pt: "Há mais em ficar remoendo do que aparenta.",
      },
    ],
    quote: [
      "The course of true love never did run smooth.",
      "O caminho do amor verdadeiro nunca foi tranquilo.",
      "A Midsummer Night’s Dream",
      "William Shakespeare",
    ],
  },
  {
    word: "cope with",
    translation: "lidar com",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what cope with means to us.",
        pt: "Vale questionar o que lidar com significa para nós.",
      },
      {
        en: "Sometimes cope with arrives when we least expect it.",
        pt: "Às vezes, lidar com chega quando menos esperamos.",
      },
      {
        en: "A little cope with can change the way we see things.",
        pt: "Um pouco de lidar com pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "It is never too late to be wise.",
      "Nunca é tarde para ser sábio.",
      "Robinson Crusoe",
      "Daniel Defoe",
    ],
  },
  {
    word: "break free",
    translation: "libertar-se",
    kind: "substantivo",
    examples: [
      {
        en: "Could break free be exactly what this situation needs?",
        pt: "Será que libertar-se é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to break free than meets the eye.",
        pt: "Há mais em libertar-se do que aparenta.",
      },
      {
        en: "I didn't realize how much break free mattered to me.",
        pt: "Eu não percebia o quanto libertar-se importava para mim.",
      },
    ],
    quote: [
      "We need never be ashamed of our tears.",
      "Nunca precisamos ter vergonha de nossas lágrimas.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "hold back",
    translation: "conter-se",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought hold back would teach me so much.",
        pt: "Nunca pensei que conter-se me ensinaria tanto.",
      },
      {
        en: "A little hold back can change the way we see things.",
        pt: "Um pouco de conter-se pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for hold back isn't always easy.",
        pt: "Abrir espaço para conter-se nem sempre é fácil.",
      },
    ],
    quote: [
      "The sun himself is weak when he first rises, and gathers strength and courage as the day gets on.",
      "O próprio sol é fraco quando nasce e ganha força e coragem conforme o dia avança.",
      "The Old Curiosity Shop",
      "Charles Dickens",
    ],
  },
  {
    word: "open-minded",
    translation: "de mente aberta",
    kind: "adjetivo",
    examples: [
      {
        en: "The whole experience felt surprisingly open-minded.",
        pt: "Toda a experiência pareceu surpreendentemente de mente aberta.",
      },
      {
        en: "The ending was more open-minded than I expected.",
        pt: "O final foi mais de mente aberta do que eu esperava.",
      },
      {
        en: "He seemed open-minded, even after everything.",
        pt: "Ele parecia de mente aberta, mesmo depois de tudo.",
      },
    ],
    quote: [
      "I am no bird; and no net ensnares me.",
      "Não sou pássaro algum; e nenhuma rede me prende.",
      "Jane Eyre",
      "Charlotte Brontë",
    ],
  },
  {
    word: "down-to-earth",
    translation: "pé no chão",
    kind: "adjetivo",
    examples: [
      {
        en: "She gave me a down-to-earth look.",
        pt: "Ela me lançou um olhar pé no chão.",
      },
      {
        en: "There's something undeniably down-to-earth about this place.",
        pt: "Há algo inegavelmente pé no chão neste lugar.",
      },
      {
        en: "The story has a distinctly down-to-earth atmosphere.",
        pt: "A história tem uma atmosfera claramente pé no chão.",
      },
    ],
    quote: [
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      "É uma verdade universalmente reconhecida que um homem solteiro, dono de uma boa fortuna, deve estar à procura de uma esposa.",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "short-lived",
    translation: "de curta duração",
    kind: "adjetivo",
    examples: [
      {
        en: "I wasn't prepared for something so short-lived.",
        pt: "Não estava preparada para algo tão de curta duração.",
      },
      {
        en: "He seemed short-lived, even after everything.",
        pt: "Ele parecia de curta duração, mesmo depois de tudo.",
      },
      {
        en: "I find that kind of attitude rather short-lived.",
        pt: "Acho esse tipo de atitude bastante de curta duração.",
      },
    ],
    quote: [
      "We are all in the gutter, but some of us are looking at the stars.",
      "Estamos todos na sarjeta, mas alguns de nós estão olhando para as estrelas.",
      "Lady Windermere’s Fan",
      "Oscar Wilde",
    ],
  },
  {
    word: "hard-won",
    translation: "conquistado com esforço",
    kind: "adjetivo",
    examples: [
      {
        en: "The ending was more hard-won than I expected.",
        pt: "O final foi mais conquistado com esforço do que eu esperava.",
      },
      {
        en: "The story has a distinctly hard-won atmosphere.",
        pt: "A história tem uma atmosfera claramente conquistado com esforço.",
      },
      {
        en: "The whole experience felt surprisingly hard-won.",
        pt: "Toda a experiência pareceu surpreendentemente conquistado com esforço.",
      },
    ],
    quote: [
      "Whatever our souls are made of, his and mine are the same.",
      "Seja do que for que nossas almas sejam feitas, a dele e a minha são iguais.",
      "Wuthering Heights",
      "Emily Brontë",
    ],
  },
  {
    word: "eye-opening",
    translation: "revelador",
    kind: "adjetivo",
    examples: [
      {
        en: "There's something undeniably eye-opening about this place.",
        pt: "Há algo inegavelmente revelador neste lugar.",
      },
      {
        en: "I find that kind of attitude rather eye-opening.",
        pt: "Acho esse tipo de atitude bastante revelador.",
      },
      {
        en: "She gave me a eye-opening look.",
        pt: "Ela me lançou um olhar revelador.",
      },
    ],
    quote: [
      "There is no charm equal to tenderness of heart.",
      "Não há encanto igual à ternura do coração.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "far-fetched",
    translation: "pouco plausível",
    kind: "adjetivo",
    examples: [
      {
        en: "He seemed far-fetched, even after everything.",
        pt: "Ele parecia pouco plausível, mesmo depois de tudo.",
      },
      {
        en: "The whole experience felt surprisingly far-fetched.",
        pt: "Toda a experiência pareceu surpreendentemente pouco plausível.",
      },
      {
        en: "I wasn't prepared for something so far-fetched.",
        pt: "Não estava preparada para algo tão pouco plausível.",
      },
    ],
    quote: [
      "It was the best of times, it was the worst of times.",
      "Foi o melhor dos tempos, foi o pior dos tempos.",
      "A Tale of Two Cities",
      "Charles Dickens",
    ],
  },
  {
    word: "well-rounded",
    translation: "versátil",
    kind: "adjetivo",
    examples: [
      {
        en: "The story has a distinctly well-rounded atmosphere.",
        pt: "A história tem uma atmosfera claramente versátil.",
      },
      {
        en: "She gave me a well-rounded look.",
        pt: "Ela me lançou um olhar versátil.",
      },
      {
        en: "The ending was more well-rounded than I expected.",
        pt: "O final foi mais versátil do que eu esperava.",
      },
    ],
    quote: [
      "I am not afraid of storms, for I am learning how to sail my ship.",
      "Não tenho medo de tempestades, pois estou aprendendo a conduzir meu navio.",
      "Little Women",
      "Louisa May Alcott",
    ],
  },
  {
    word: "self-conscious",
    translation: "inseguro",
    kind: "adjetivo",
    examples: [
      {
        en: "I find that kind of attitude rather self-conscious.",
        pt: "Acho esse tipo de atitude bastante inseguro.",
      },
      {
        en: "I wasn't prepared for something so self-conscious.",
        pt: "Não estava preparada para algo tão inseguro.",
      },
      {
        en: "There's something undeniably self-conscious about this place.",
        pt: "Há algo inegavelmente inseguro neste lugar.",
      },
    ],
    quote: [
      "There is nothing like staying at home for real comfort.",
      "Não há nada como ficar em casa para sentir verdadeiro conforto.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "thick-skinned",
    translation: "casca-grossa",
    kind: "adjetivo",
    examples: [
      {
        en: "The whole experience felt surprisingly thick-skinned.",
        pt: "Toda a experiência pareceu surpreendentemente casca-grossa.",
      },
      {
        en: "The ending was more thick-skinned than I expected.",
        pt: "O final foi mais casca-grossa do que eu esperava.",
      },
      {
        en: "He seemed thick-skinned, even after everything.",
        pt: "Ele parecia casca-grossa, mesmo depois de tudo.",
      },
    ],
    quote: [
      "The only way to get rid of a temptation is to yield to it.",
      "A única maneira de se livrar de uma tentação é ceder a ela.",
      "The Picture of Dorian Gray",
      "Oscar Wilde",
    ],
  },
  {
    word: "soft-spoken",
    translation: "de fala mansa",
    kind: "adjetivo",
    examples: [
      {
        en: "She gave me a soft-spoken look.",
        pt: "Ela me lançou um olhar de fala mansa.",
      },
      {
        en: "There's something undeniably soft-spoken about this place.",
        pt: "Há algo inegavelmente de fala mansa neste lugar.",
      },
      {
        en: "The story has a distinctly soft-spoken atmosphere.",
        pt: "A história tem uma atmosfera claramente de fala mansa.",
      },
    ],
    quote: [
      "Beware; for I am fearless, and therefore powerful.",
      "Cuidado, pois não tenho medo e, portanto, sou poderoso.",
      "Frankenstein",
      "Mary Shelley",
    ],
  },
  {
    word: "strong-willed",
    translation: "de vontade forte",
    kind: "adjetivo",
    examples: [
      {
        en: "I wasn't prepared for something so strong-willed.",
        pt: "Não estava preparada para algo tão de vontade forte.",
      },
      {
        en: "He seemed strong-willed, even after everything.",
        pt: "Ele parecia de vontade forte, mesmo depois de tudo.",
      },
      {
        en: "I find that kind of attitude rather strong-willed.",
        pt: "Acho esse tipo de atitude bastante de vontade forte.",
      },
    ],
    quote: [
      "There is no enjoyment like reading!",
      "Não há prazer como a leitura!",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "level-headed",
    translation: "sensato",
    kind: "adjetivo",
    examples: [
      {
        en: "The ending was more level-headed than I expected.",
        pt: "O final foi mais sensato do que eu esperava.",
      },
      {
        en: "The story has a distinctly level-headed atmosphere.",
        pt: "A história tem uma atmosfera claramente sensato.",
      },
      {
        en: "The whole experience felt surprisingly level-headed.",
        pt: "Toda a experiência pareceu surpreendentemente sensato.",
      },
    ],
    quote: [
      "I have been bent and broken, but — I hope — into a better shape.",
      "Fui dobrado e quebrado, mas espero que em uma forma melhor.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "quick-witted",
    translation: "de raciocínio rápido",
    kind: "adjetivo",
    examples: [
      {
        en: "There's something undeniably quick-witted about this place.",
        pt: "Há algo inegavelmente de raciocínio rápido neste lugar.",
      },
      {
        en: "I find that kind of attitude rather quick-witted.",
        pt: "Acho esse tipo de atitude bastante de raciocínio rápido.",
      },
      {
        en: "She gave me a quick-witted look.",
        pt: "Ela me lançou um olhar de raciocínio rápido.",
      },
    ],
    quote: [
      "There are darknesses in life and there are lights.",
      "Existem escuridões na vida e também existem luzes.",
      "Dracula",
      "Bram Stoker",
    ],
  },
  {
    word: "overdue",
    translation: "atrasado",
    kind: "adjetivo",
    examples: [
      {
        en: "He seemed overdue, even after everything.",
        pt: "Ele parecia atrasado, mesmo depois de tudo.",
      },
      {
        en: "The whole experience felt surprisingly overdue.",
        pt: "Toda a experiência pareceu surpreendentemente atrasado.",
      },
      {
        en: "I wasn't prepared for something so overdue.",
        pt: "Não estava preparada para algo tão atrasado.",
      },
    ],
    quote: [
      "We are such stuff as dreams are made on.",
      "Somos feitos da mesma matéria dos sonhos.",
      "The Tempest",
      "William Shakespeare",
    ],
  },
  {
    word: "underestimated",
    translation: "subestimado",
    kind: "adjetivo",
    examples: [
      {
        en: "The story has a distinctly underestimated atmosphere.",
        pt: "A história tem uma atmosfera claramente subestimado.",
      },
      {
        en: "She gave me a underestimated look.",
        pt: "Ela me lançou um olhar subestimado.",
      },
      {
        en: "The ending was more underestimated than I expected.",
        pt: "O final foi mais subestimado do que eu esperava.",
      },
    ],
    quote: [
      "To be, or not to be: that is the question.",
      "Ser ou não ser: eis a questão.",
      "Hamlet",
      "William Shakespeare",
    ],
  },
  {
    word: "underrated",
    translation: "subvalorizado",
    kind: "adjetivo",
    examples: [
      {
        en: "I find that kind of attitude rather underrated.",
        pt: "Acho esse tipo de atitude bastante subvalorizado.",
      },
      {
        en: "I wasn't prepared for something so underrated.",
        pt: "Não estava preparada para algo tão subvalorizado.",
      },
      {
        en: "There's something undeniably underrated about this place.",
        pt: "Há algo inegavelmente subvalorizado neste lugar.",
      },
    ],
    quote: [
      "All the world’s a stage.",
      "O mundo inteiro é um palco.",
      "As You Like It",
      "William Shakespeare",
    ],
  },
  {
    word: "unfulfilled",
    translation: "não realizado",
    kind: "adjetivo",
    examples: [
      {
        en: "The whole experience felt surprisingly unfulfilled.",
        pt: "Toda a experiência pareceu surpreendentemente não realizado.",
      },
      {
        en: "The ending was more unfulfilled than I expected.",
        pt: "O final foi mais não realizado do que eu esperava.",
      },
      {
        en: "He seemed unfulfilled, even after everything.",
        pt: "Ele parecia não realizado, mesmo depois de tudo.",
      },
    ],
    quote: [
      "The course of true love never did run smooth.",
      "O caminho do amor verdadeiro nunca foi tranquilo.",
      "A Midsummer Night’s Dream",
      "William Shakespeare",
    ],
  },
  {
    word: "unfulfilled potential",
    translation: "potencial não realizado",
    kind: "substantivo",
    examples: [
      {
        en: "What does unfulfilled potential look like in real life?",
        pt: "Como seria potencial não realizado na vida real?",
      },
      {
        en: "The conversation brought up the subject of unfulfilled potential.",
        pt: "A conversa trouxe à tona o tema de potencial não realizado.",
      },
      {
        en: "Could unfulfilled potential be exactly what this situation needs?",
        pt: "Será que potencial não realizado é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "It is never too late to be wise.",
      "Nunca é tarde para ser sábio.",
      "Robinson Crusoe",
      "Daniel Defoe",
    ],
  },
  {
    word: "unconditional",
    translation: "incondicional",
    kind: "adjetivo",
    examples: [
      {
        en: "I wasn't prepared for something so unconditional.",
        pt: "Não estava preparada para algo tão incondicional.",
      },
      {
        en: "He seemed unconditional, even after everything.",
        pt: "Ele parecia incondicional, mesmo depois de tudo.",
      },
      {
        en: "I find that kind of attitude rather unconditional.",
        pt: "Acho esse tipo de atitude bastante incondicional.",
      },
    ],
    quote: [
      "We need never be ashamed of our tears.",
      "Nunca precisamos ter vergonha de nossas lágrimas.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "unfamiliar",
    translation: "desconhecido",
    kind: "adjetivo",
    examples: [
      {
        en: "The ending was more unfamiliar than I expected.",
        pt: "O final foi mais desconhecido do que eu esperava.",
      },
      {
        en: "The story has a distinctly unfamiliar atmosphere.",
        pt: "A história tem uma atmosfera claramente desconhecido.",
      },
      {
        en: "The whole experience felt surprisingly unfamiliar.",
        pt: "Toda a experiência pareceu surpreendentemente desconhecido.",
      },
    ],
    quote: [
      "The sun himself is weak when he first rises, and gathers strength and courage as the day gets on.",
      "O próprio sol é fraco quando nasce e ganha força e coragem conforme o dia avança.",
      "The Old Curiosity Shop",
      "Charles Dickens",
    ],
  },
  {
    word: "uncomfortable",
    translation: "desconfortável",
    kind: "adjetivo",
    examples: [
      {
        en: "There's something undeniably uncomfortable about this place.",
        pt: "Há algo inegavelmente desconfortável neste lugar.",
      },
      {
        en: "I find that kind of attitude rather uncomfortable.",
        pt: "Acho esse tipo de atitude bastante desconfortável.",
      },
      {
        en: "She gave me a uncomfortable look.",
        pt: "Ela me lançou um olhar desconfortável.",
      },
    ],
    quote: [
      "I am no bird; and no net ensnares me.",
      "Não sou pássaro algum; e nenhuma rede me prende.",
      "Jane Eyre",
      "Charlotte Brontë",
    ],
  },
  {
    word: "unpredictable",
    translation: "imprevisível",
    kind: "adjetivo",
    examples: [
      {
        en: "He seemed unpredictable, even after everything.",
        pt: "Ele parecia imprevisível, mesmo depois de tudo.",
      },
      {
        en: "The whole experience felt surprisingly unpredictable.",
        pt: "Toda a experiência pareceu surpreendentemente imprevisível.",
      },
      {
        en: "I wasn't prepared for something so unpredictable.",
        pt: "Não estava preparada para algo tão imprevisível.",
      },
    ],
    quote: [
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      "É uma verdade universalmente reconhecida que um homem solteiro, dono de uma boa fortuna, deve estar à procura de uma esposa.",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "unforgettable",
    translation: "inesquecível",
    kind: "adjetivo",
    examples: [
      {
        en: "The story has a distinctly unforgettable atmosphere.",
        pt: "A história tem uma atmosfera claramente inesquecível.",
      },
      {
        en: "She gave me a unforgettable look.",
        pt: "Ela me lançou um olhar inesquecível.",
      },
      {
        en: "The ending was more unforgettable than I expected.",
        pt: "O final foi mais inesquecível do que eu esperava.",
      },
    ],
    quote: [
      "We are all in the gutter, but some of us are looking at the stars.",
      "Estamos todos na sarjeta, mas alguns de nós estão olhando para as estrelas.",
      "Lady Windermere’s Fan",
      "Oscar Wilde",
    ],
  },
  {
    word: "irreplaceable",
    translation: "insubstituível",
    kind: "adjetivo",
    examples: [
      {
        en: "I find that kind of attitude rather irreplaceable.",
        pt: "Acho esse tipo de atitude bastante insubstituível.",
      },
      {
        en: "I wasn't prepared for something so irreplaceable.",
        pt: "Não estava preparada para algo tão insubstituível.",
      },
      {
        en: "There's something undeniably irreplaceable about this place.",
        pt: "Há algo inegavelmente insubstituível neste lugar.",
      },
    ],
    quote: [
      "Whatever our souls are made of, his and mine are the same.",
      "Seja do que for que nossas almas sejam feitas, a dele e a minha são iguais.",
      "Wuthering Heights",
      "Emily Brontë",
    ],
  },
  {
    word: "inconvenient",
    translation: "inconveniente",
    kind: "adjetivo",
    examples: [
      {
        en: "The whole experience felt surprisingly inconvenient.",
        pt: "Toda a experiência pareceu surpreendentemente inconveniente.",
      },
      {
        en: "The ending was more inconvenient than I expected.",
        pt: "O final foi mais inconveniente do que eu esperava.",
      },
      {
        en: "He seemed inconvenient, even after everything.",
        pt: "Ele parecia inconveniente, mesmo depois de tudo.",
      },
    ],
    quote: [
      "There is no charm equal to tenderness of heart.",
      "Não há encanto igual à ternura do coração.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "invaluable",
    translation: "inestimável",
    kind: "adjetivo",
    examples: [
      {
        en: "She gave me a invaluable look.",
        pt: "Ela me lançou um olhar inestimável.",
      },
      {
        en: "There's something undeniably invaluable about this place.",
        pt: "Há algo inegavelmente inestimável neste lugar.",
      },
      {
        en: "The story has a distinctly invaluable atmosphere.",
        pt: "A história tem uma atmosfera claramente inestimável.",
      },
    ],
    quote: [
      "It was the best of times, it was the worst of times.",
      "Foi o melhor dos tempos, foi o pior dos tempos.",
      "A Tale of Two Cities",
      "Charles Dickens",
    ],
  },
  {
    word: "intimidating",
    translation: "intimidador",
    kind: "adjetivo",
    examples: [
      {
        en: "I wasn't prepared for something so intimidating.",
        pt: "Não estava preparada para algo tão intimidador.",
      },
      {
        en: "He seemed intimidating, even after everything.",
        pt: "Ele parecia intimidador, mesmo depois de tudo.",
      },
      {
        en: "I find that kind of attitude rather intimidating.",
        pt: "Acho esse tipo de atitude bastante intimidador.",
      },
    ],
    quote: [
      "I am not afraid of storms, for I am learning how to sail my ship.",
      "Não tenho medo de tempestades, pois estou aprendendo a conduzir meu navio.",
      "Little Women",
      "Louisa May Alcott",
    ],
  },
  {
    word: "introspective",
    translation: "introspectivo",
    kind: "adjetivo",
    examples: [
      {
        en: "The ending was more introspective than I expected.",
        pt: "O final foi mais introspectivo do que eu esperava.",
      },
      {
        en: "The story has a distinctly introspective atmosphere.",
        pt: "A história tem uma atmosfera claramente introspectivo.",
      },
      {
        en: "The whole experience felt surprisingly introspective.",
        pt: "Toda a experiência pareceu surpreendentemente introspectivo.",
      },
    ],
    quote: [
      "There is nothing like staying at home for real comfort.",
      "Não há nada como ficar em casa para sentir verdadeiro conforto.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "insightful",
    translation: "perspicaz",
    kind: "adjetivo",
    examples: [
      {
        en: "There's something undeniably insightful about this place.",
        pt: "Há algo inegavelmente perspicaz neste lugar.",
      },
      {
        en: "I find that kind of attitude rather insightful.",
        pt: "Acho esse tipo de atitude bastante perspicaz.",
      },
      {
        en: "She gave me a insightful look.",
        pt: "Ela me lançou um olhar perspicaz.",
      },
    ],
    quote: [
      "The only way to get rid of a temptation is to yield to it.",
      "A única maneira de se livrar de uma tentação é ceder a ela.",
      "The Picture of Dorian Gray",
      "Oscar Wilde",
    ],
  },
  {
    word: "perceptive",
    translation: "perceptivo",
    kind: "adjetivo",
    examples: [
      {
        en: "He seemed perceptive, even after everything.",
        pt: "Ele parecia perceptivo, mesmo depois de tudo.",
      },
      {
        en: "The whole experience felt surprisingly perceptive.",
        pt: "Toda a experiência pareceu surpreendentemente perceptivo.",
      },
      {
        en: "I wasn't prepared for something so perceptive.",
        pt: "Não estava preparada para algo tão perceptivo.",
      },
    ],
    quote: [
      "Beware; for I am fearless, and therefore powerful.",
      "Cuidado, pois não tenho medo e, portanto, sou poderoso.",
      "Frankenstein",
      "Mary Shelley",
    ],
  },
  {
    word: "compelling",
    translation: "envolvente",
    kind: "adjetivo",
    examples: [
      {
        en: "The story has a distinctly compelling atmosphere.",
        pt: "A história tem uma atmosfera claramente envolvente.",
      },
      {
        en: "She gave me a compelling look.",
        pt: "Ela me lançou um olhar envolvente.",
      },
      {
        en: "The ending was more compelling than I expected.",
        pt: "O final foi mais envolvente do que eu esperava.",
      },
    ],
    quote: [
      "There is no enjoyment like reading!",
      "Não há prazer como a leitura!",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "captivating",
    translation: "cativante",
    kind: "adjetivo",
    examples: [
      {
        en: "I find that kind of attitude rather captivating.",
        pt: "Acho esse tipo de atitude bastante cativante.",
      },
      {
        en: "I wasn't prepared for something so captivating.",
        pt: "Não estava preparada para algo tão cativante.",
      },
      {
        en: "There's something undeniably captivating about this place.",
        pt: "Há algo inegavelmente cativante neste lugar.",
      },
    ],
    quote: [
      "I have been bent and broken, but — I hope — into a better shape.",
      "Fui dobrado e quebrado, mas espero que em uma forma melhor.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "enchanting",
    translation: "encantador",
    kind: "adjetivo",
    examples: [
      {
        en: "The whole experience felt surprisingly enchanting.",
        pt: "Toda a experiência pareceu surpreendentemente encantador.",
      },
      {
        en: "The ending was more enchanting than I expected.",
        pt: "O final foi mais encantador do que eu esperava.",
      },
      {
        en: "He seemed enchanting, even after everything.",
        pt: "Ele parecia encantador, mesmo depois de tudo.",
      },
    ],
    quote: [
      "There are darknesses in life and there are lights.",
      "Existem escuridões na vida e também existem luzes.",
      "Dracula",
      "Bram Stoker",
    ],
  },
  {
    word: "haunting",
    translation: "que não sai da mente",
    kind: "adjetivo",
    examples: [
      {
        en: "She gave me a haunting look.",
        pt: "Ela me lançou um olhar que não sai da mente.",
      },
      {
        en: "There's something undeniably haunting about this place.",
        pt: "Há algo inegavelmente que não sai da mente neste lugar.",
      },
      {
        en: "The story has a distinctly haunting atmosphere.",
        pt: "A história tem uma atmosfera claramente que não sai da mente.",
      },
    ],
    quote: [
      "We are such stuff as dreams are made on.",
      "Somos feitos da mesma matéria dos sonhos.",
      "The Tempest",
      "William Shakespeare",
    ],
  },
  {
    word: "melancholy",
    translation: "melancolia",
    kind: "substantivo",
    examples: [
      {
        en: "Could melancholy be exactly what this situation needs?",
        pt: "Será que melancolia é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to melancholy than meets the eye.",
        pt: "Há mais em melancolia do que aparenta.",
      },
      {
        en: "I didn't realize how much melancholy mattered to me.",
        pt: "Eu não percebia o quanto melancolia importava para mim.",
      },
    ],
    quote: [
      "To be, or not to be: that is the question.",
      "Ser ou não ser: eis a questão.",
      "Hamlet",
      "William Shakespeare",
    ],
  },
  {
    word: "nostalgic",
    translation: "nostálgico",
    kind: "adjetivo",
    examples: [
      {
        en: "The ending was more nostalgic than I expected.",
        pt: "O final foi mais nostálgico do que eu esperava.",
      },
      {
        en: "The story has a distinctly nostalgic atmosphere.",
        pt: "A história tem uma atmosfera claramente nostálgico.",
      },
      {
        en: "The whole experience felt surprisingly nostalgic.",
        pt: "Toda a experiência pareceu surpreendentemente nostálgico.",
      },
    ],
    quote: [
      "All the world’s a stage.",
      "O mundo inteiro é um palco.",
      "As You Like It",
      "William Shakespeare",
    ],
  },
  {
    word: "wistful",
    translation: "saudoso",
    kind: "adjetivo",
    examples: [
      {
        en: "There's something undeniably wistful about this place.",
        pt: "Há algo inegavelmente saudoso neste lugar.",
      },
      {
        en: "I find that kind of attitude rather wistful.",
        pt: "Acho esse tipo de atitude bastante saudoso.",
      },
      {
        en: "She gave me a wistful look.",
        pt: "Ela me lançou um olhar saudoso.",
      },
    ],
    quote: [
      "The course of true love never did run smooth.",
      "O caminho do amor verdadeiro nunca foi tranquilo.",
      "A Midsummer Night’s Dream",
      "William Shakespeare",
    ],
  },
  {
    word: "whimsical",
    translation: "fantasioso",
    kind: "adjetivo",
    examples: [
      {
        en: "He seemed whimsical, even after everything.",
        pt: "Ele parecia fantasioso, mesmo depois de tudo.",
      },
      {
        en: "The whole experience felt surprisingly whimsical.",
        pt: "Toda a experiência pareceu surpreendentemente fantasioso.",
      },
      {
        en: "I wasn't prepared for something so whimsical.",
        pt: "Não estava preparada para algo tão fantasioso.",
      },
    ],
    quote: [
      "It is never too late to be wise.",
      "Nunca é tarde para ser sábio.",
      "Robinson Crusoe",
      "Daniel Defoe",
    ],
  },
  {
    word: "poignant",
    translation: "comovente",
    kind: "adjetivo",
    examples: [
      {
        en: "The story has a distinctly poignant atmosphere.",
        pt: "A história tem uma atmosfera claramente comovente.",
      },
      {
        en: "She gave me a poignant look.",
        pt: "Ela me lançou um olhar comovente.",
      },
      {
        en: "The ending was more poignant than I expected.",
        pt: "O final foi mais comovente do que eu esperava.",
      },
    ],
    quote: [
      "We need never be ashamed of our tears.",
      "Nunca precisamos ter vergonha de nossas lágrimas.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "profound",
    translation: "profundo",
    kind: "adjetivo",
    examples: [
      {
        en: "I find that kind of attitude rather profound.",
        pt: "Acho esse tipo de atitude bastante profundo.",
      },
      {
        en: "I wasn't prepared for something so profound.",
        pt: "Não estava preparada para algo tão profundo.",
      },
      {
        en: "There's something undeniably profound about this place.",
        pt: "Há algo inegavelmente profundo neste lugar.",
      },
    ],
    quote: [
      "The sun himself is weak when he first rises, and gathers strength and courage as the day gets on.",
      "O próprio sol é fraco quando nasce e ganha força e coragem conforme o dia avança.",
      "The Old Curiosity Shop",
      "Charles Dickens",
    ],
  },
  {
    word: "subtle",
    translation: "sutil",
    kind: "adjetivo",
    examples: [
      {
        en: "The whole experience felt surprisingly subtle.",
        pt: "Toda a experiência pareceu surpreendentemente sutil.",
      },
      {
        en: "The ending was more subtle than I expected.",
        pt: "O final foi mais sutil do que eu esperava.",
      },
      {
        en: "He seemed subtle, even after everything.",
        pt: "Ele parecia sutil, mesmo depois de tudo.",
      },
    ],
    quote: [
      "I am no bird; and no net ensnares me.",
      "Não sou pássaro algum; e nenhuma rede me prende.",
      "Jane Eyre",
      "Charlotte Brontë",
    ],
  },
  {
    word: "intricate",
    translation: "intricado",
    kind: "adjetivo",
    examples: [
      {
        en: "She gave me a intricate look.",
        pt: "Ela me lançou um olhar intricado.",
      },
      {
        en: "There's something undeniably intricate about this place.",
        pt: "Há algo inegavelmente intricado neste lugar.",
      },
      {
        en: "The story has a distinctly intricate atmosphere.",
        pt: "A história tem uma atmosfera claramente intricado.",
      },
    ],
    quote: [
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      "É uma verdade universalmente reconhecida que um homem solteiro, dono de uma boa fortuna, deve estar à procura de uma esposa.",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "enigmatic",
    translation: "enigmático",
    kind: "adjetivo",
    examples: [
      {
        en: "I wasn't prepared for something so enigmatic.",
        pt: "Não estava preparada para algo tão enigmático.",
      },
      {
        en: "He seemed enigmatic, even after everything.",
        pt: "Ele parecia enigmático, mesmo depois de tudo.",
      },
      {
        en: "I find that kind of attitude rather enigmatic.",
        pt: "Acho esse tipo de atitude bastante enigmático.",
      },
    ],
    quote: [
      "We are all in the gutter, but some of us are looking at the stars.",
      "Estamos todos na sarjeta, mas alguns de nós estão olhando para as estrelas.",
      "Lady Windermere’s Fan",
      "Oscar Wilde",
    ],
  },
  {
    word: "alluring",
    translation: "sedutor",
    kind: "adjetivo",
    examples: [
      {
        en: "The ending was more alluring than I expected.",
        pt: "O final foi mais sedutor do que eu esperava.",
      },
      {
        en: "The story has a distinctly alluring atmosphere.",
        pt: "A história tem uma atmosfera claramente sedutor.",
      },
      {
        en: "The whole experience felt surprisingly alluring.",
        pt: "Toda a experiência pareceu surpreendentemente sedutor.",
      },
    ],
    quote: [
      "Whatever our souls are made of, his and mine are the same.",
      "Seja do que for que nossas almas sejam feitas, a dele e a minha são iguais.",
      "Wuthering Heights",
      "Emily Brontë",
    ],
  },
  {
    word: "bewildered",
    translation: "confuso",
    kind: "adjetivo",
    examples: [
      {
        en: "There's something undeniably bewildered about this place.",
        pt: "Há algo inegavelmente confuso neste lugar.",
      },
      {
        en: "I find that kind of attitude rather bewildered.",
        pt: "Acho esse tipo de atitude bastante confuso.",
      },
      {
        en: "She gave me a bewildered look.",
        pt: "Ela me lançou um olhar confuso.",
      },
    ],
    quote: [
      "There is no charm equal to tenderness of heart.",
      "Não há encanto igual à ternura do coração.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "bewildering",
    translation: "desconcertante",
    kind: "adjetivo",
    examples: [
      {
        en: "He seemed bewildering, even after everything.",
        pt: "Ele parecia desconcertante, mesmo depois de tudo.",
      },
      {
        en: "The whole experience felt surprisingly bewildering.",
        pt: "Toda a experiência pareceu surpreendentemente desconcertante.",
      },
      {
        en: "I wasn't prepared for something so bewildering.",
        pt: "Não estava preparada para algo tão desconcertante.",
      },
    ],
    quote: [
      "It was the best of times, it was the worst of times.",
      "Foi o melhor dos tempos, foi o pior dos tempos.",
      "A Tale of Two Cities",
      "Charles Dickens",
    ],
  },
  {
    word: "daunting",
    translation: "assustador",
    kind: "adjetivo",
    examples: [
      {
        en: "The story has a distinctly daunting atmosphere.",
        pt: "A história tem uma atmosfera claramente assustador.",
      },
      {
        en: "She gave me a daunting look.",
        pt: "Ela me lançou um olhar assustador.",
      },
      {
        en: "The ending was more daunting than I expected.",
        pt: "O final foi mais assustador do que eu esperava.",
      },
    ],
    quote: [
      "I am not afraid of storms, for I am learning how to sail my ship.",
      "Não tenho medo de tempestades, pois estou aprendendo a conduzir meu navio.",
      "Little Women",
      "Louisa May Alcott",
    ],
  },
  {
    word: "dread",
    translation: "apreensão",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought dread would teach me so much.",
        pt: "Nunca pensei que apreensão me ensinaria tanto.",
      },
      {
        en: "A little dread can change the way we see things.",
        pt: "Um pouco de apreensão pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for dread isn't always easy.",
        pt: "Abrir espaço para apreensão nem sempre é fácil.",
      },
    ],
    quote: [
      "There is nothing like staying at home for real comfort.",
      "Não há nada como ficar em casa para sentir verdadeiro conforto.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "dreadful",
    translation: "terrível",
    kind: "adjetivo",
    examples: [
      {
        en: "The whole experience felt surprisingly dreadful.",
        pt: "Toda a experiência pareceu surpreendentemente terrível.",
      },
      {
        en: "The ending was more dreadful than I expected.",
        pt: "O final foi mais terrível do que eu esperava.",
      },
      {
        en: "He seemed dreadful, even after everything.",
        pt: "Ele parecia terrível, mesmo depois de tudo.",
      },
    ],
    quote: [
      "The only way to get rid of a temptation is to yield to it.",
      "A única maneira de se livrar de uma tentação é ceder a ela.",
      "The Picture of Dorian Gray",
      "Oscar Wilde",
    ],
  },
  {
    word: "uneasy",
    translation: "apreensivo",
    kind: "adjetivo",
    examples: [
      {
        en: "She gave me a uneasy look.",
        pt: "Ela me lançou um olhar apreensivo.",
      },
      {
        en: "There's something undeniably uneasy about this place.",
        pt: "Há algo inegavelmente apreensivo neste lugar.",
      },
      {
        en: "The story has a distinctly uneasy atmosphere.",
        pt: "A história tem uma atmosfera claramente apreensivo.",
      },
    ],
    quote: [
      "Beware; for I am fearless, and therefore powerful.",
      "Cuidado, pois não tenho medo e, portanto, sou poderoso.",
      "Frankenstein",
      "Mary Shelley",
    ],
  },
  {
    word: "disillusioned",
    translation: "desiludido",
    kind: "adjetivo",
    examples: [
      {
        en: "I wasn't prepared for something so disillusioned.",
        pt: "Não estava preparada para algo tão desiludido.",
      },
      {
        en: "He seemed disillusioned, even after everything.",
        pt: "Ele parecia desiludido, mesmo depois de tudo.",
      },
      {
        en: "I find that kind of attitude rather disillusioned.",
        pt: "Acho esse tipo de atitude bastante desiludido.",
      },
    ],
    quote: [
      "There is no enjoyment like reading!",
      "Não há prazer como a leitura!",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "disenchanted",
    translation: "desencantado",
    kind: "adjetivo",
    examples: [
      {
        en: "The ending was more disenchanted than I expected.",
        pt: "O final foi mais desencantado do que eu esperava.",
      },
      {
        en: "The story has a distinctly disenchanted atmosphere.",
        pt: "A história tem uma atmosfera claramente desencantado.",
      },
      {
        en: "The whole experience felt surprisingly disenchanted.",
        pt: "Toda a experiência pareceu surpreendentemente desencantado.",
      },
    ],
    quote: [
      "I have been bent and broken, but — I hope — into a better shape.",
      "Fui dobrado e quebrado, mas espero que em uma forma melhor.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "resentment",
    translation: "ressentimento",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for resentment isn't always easy.",
        pt: "Abrir espaço para ressentimento nem sempre é fácil.",
      },
      {
        en: "We often discover resentment in unexpected places.",
        pt: "Muitas vezes descobrimos ressentimento em lugares inesperados.",
      },
      {
        en: "It's worth questioning what resentment means to us.",
        pt: "Vale questionar o que ressentimento significa para nós.",
      },
    ],
    quote: [
      "There are darknesses in life and there are lights.",
      "Existem escuridões na vida e também existem luzes.",
      "Dracula",
      "Bram Stoker",
    ],
  },
  {
    word: "bitterness",
    translation: "amargura",
    kind: "substantivo",
    examples: [
      {
        en: "What does bitterness look like in real life?",
        pt: "Como seria amargura na vida real?",
      },
      {
        en: "The conversation brought up the subject of bitterness.",
        pt: "A conversa trouxe à tona o tema de amargura.",
      },
      {
        en: "Could bitterness be exactly what this situation needs?",
        pt: "Será que amargura é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "We are such stuff as dreams are made on.",
      "Somos feitos da mesma matéria dos sonhos.",
      "The Tempest",
      "William Shakespeare",
    ],
  },
  {
    word: "envy",
    translation: "inveja",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of envy in my life.",
        pt: "Tenho refletido sobre o papel de inveja na minha vida.",
      },
      {
        en: "It's worth questioning what envy means to us.",
        pt: "Vale questionar o que inveja significa para nós.",
      },
      {
        en: "I never thought envy would teach me so much.",
        pt: "Nunca pensei que inveja me ensinaria tanto.",
      },
    ],
    quote: [
      "To be, or not to be: that is the question.",
      "Ser ou não ser: eis a questão.",
      "Hamlet",
      "William Shakespeare",
    ],
  },
  {
    word: "jealousy",
    translation: "ciúme",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover jealousy in unexpected places.",
        pt: "Muitas vezes descobrimos ciúme em lugares inesperados.",
      },
      {
        en: "Could jealousy be exactly what this situation needs?",
        pt: "Será que ciúme é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes jealousy arrives when we least expect it.",
        pt: "Às vezes, ciúme chega quando menos esperamos.",
      },
    ],
    quote: [
      "All the world’s a stage.",
      "O mundo inteiro é um palco.",
      "As You Like It",
      "William Shakespeare",
    ],
  },
  {
    word: "longing",
    translation: "saudade",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of longing.",
        pt: "A conversa trouxe à tona o tema de saudade.",
      },
      {
        en: "I never thought longing would teach me so much.",
        pt: "Nunca pensei que saudade me ensinaria tanto.",
      },
      {
        en: "There is more to longing than meets the eye.",
        pt: "Há mais em saudade do que aparenta.",
      },
    ],
    quote: [
      "The course of true love never did run smooth.",
      "O caminho do amor verdadeiro nunca foi tranquilo.",
      "A Midsummer Night’s Dream",
      "William Shakespeare",
    ],
  },
  {
    word: "grief",
    translation: "luto",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what grief means to us.",
        pt: "Vale questionar o que luto significa para nós.",
      },
      {
        en: "Sometimes grief arrives when we least expect it.",
        pt: "Às vezes, luto chega quando menos esperamos.",
      },
      {
        en: "A little grief can change the way we see things.",
        pt: "Um pouco de luto pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "It is never too late to be wise.",
      "Nunca é tarde para ser sábio.",
      "Robinson Crusoe",
      "Daniel Defoe",
    ],
  },
  {
    word: "regret",
    translation: "arrependimento",
    kind: "substantivo",
    examples: [
      {
        en: "Could regret be exactly what this situation needs?",
        pt: "Será que arrependimento é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to regret than meets the eye.",
        pt: "Há mais em arrependimento do que aparenta.",
      },
      {
        en: "I didn't realize how much regret mattered to me.",
        pt: "Eu não percebia o quanto arrependimento importava para mim.",
      },
    ],
    quote: [
      "We need never be ashamed of our tears.",
      "Nunca precisamos ter vergonha de nossas lágrimas.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "remorse",
    translation: "remorso",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought remorse would teach me so much.",
        pt: "Nunca pensei que remorso me ensinaria tanto.",
      },
      {
        en: "A little remorse can change the way we see things.",
        pt: "Um pouco de remorso pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for remorse isn't always easy.",
        pt: "Abrir espaço para remorso nem sempre é fácil.",
      },
    ],
    quote: [
      "The sun himself is weak when he first rises, and gathers strength and courage as the day gets on.",
      "O próprio sol é fraco quando nasce e ganha força e coragem conforme o dia avança.",
      "The Old Curiosity Shop",
      "Charles Dickens",
    ],
  },
  {
    word: "guilt",
    translation: "culpa",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes guilt arrives when we least expect it.",
        pt: "Às vezes, culpa chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much guilt mattered to me.",
        pt: "Eu não percebia o quanto culpa importava para mim.",
      },
      {
        en: "What does guilt look like in real life?",
        pt: "Como seria culpa na vida real?",
      },
    ],
    quote: [
      "I am no bird; and no net ensnares me.",
      "Não sou pássaro algum; e nenhuma rede me prende.",
      "Jane Eyre",
      "Charlotte Brontë",
    ],
  },
  {
    word: "shame",
    translation: "vergonha",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to shame than meets the eye.",
        pt: "Há mais em vergonha do que aparenta.",
      },
      {
        en: "Making space for shame isn't always easy.",
        pt: "Abrir espaço para vergonha nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of shame in my life.",
        pt: "Tenho refletido sobre o papel de vergonha na minha vida.",
      },
    ],
    quote: [
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      "É uma verdade universalmente reconhecida que um homem solteiro, dono de uma boa fortuna, deve estar à procura de uma esposa.",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "relief",
    translation: "alívio",
    kind: "substantivo",
    examples: [
      {
        en: "A little relief can change the way we see things.",
        pt: "Um pouco de alívio pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does relief look like in real life?",
        pt: "Como seria alívio na vida real?",
      },
      {
        en: "We often discover relief in unexpected places.",
        pt: "Muitas vezes descobrimos alívio em lugares inesperados.",
      },
    ],
    quote: [
      "We are all in the gutter, but some of us are looking at the stars.",
      "Estamos todos na sarjeta, mas alguns de nós estão olhando para as estrelas.",
      "Lady Windermere’s Fan",
      "Oscar Wilde",
    ],
  },
  {
    word: "reluctance",
    translation: "relutância",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much reluctance mattered to me.",
        pt: "Eu não percebia o quanto relutância importava para mim.",
      },
      {
        en: "I've been reflecting on the role of reluctance in my life.",
        pt: "Tenho refletido sobre o papel de relutância na minha vida.",
      },
      {
        en: "The conversation brought up the subject of reluctance.",
        pt: "A conversa trouxe à tona o tema de relutância.",
      },
    ],
    quote: [
      "Whatever our souls are made of, his and mine are the same.",
      "Seja do que for que nossas almas sejam feitas, a dele e a minha são iguais.",
      "Wuthering Heights",
      "Emily Brontë",
    ],
  },
  {
    word: "hesitation",
    translation: "hesitação",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for hesitation isn't always easy.",
        pt: "Abrir espaço para hesitação nem sempre é fácil.",
      },
      {
        en: "We often discover hesitation in unexpected places.",
        pt: "Muitas vezes descobrimos hesitação em lugares inesperados.",
      },
      {
        en: "It's worth questioning what hesitation means to us.",
        pt: "Vale questionar o que hesitação significa para nós.",
      },
    ],
    quote: [
      "There is no charm equal to tenderness of heart.",
      "Não há encanto igual à ternura do coração.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "uncertainty",
    translation: "incerteza",
    kind: "substantivo",
    examples: [
      {
        en: "What does uncertainty look like in real life?",
        pt: "Como seria incerteza na vida real?",
      },
      {
        en: "The conversation brought up the subject of uncertainty.",
        pt: "A conversa trouxe à tona o tema de incerteza.",
      },
      {
        en: "Could uncertainty be exactly what this situation needs?",
        pt: "Será que incerteza é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "It was the best of times, it was the worst of times.",
      "Foi o melhor dos tempos, foi o pior dos tempos.",
      "A Tale of Two Cities",
      "Charles Dickens",
    ],
  },
  {
    word: "ambiguity",
    translation: "ambiguidade",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of ambiguity in my life.",
        pt: "Tenho refletido sobre o papel de ambiguidade na minha vida.",
      },
      {
        en: "It's worth questioning what ambiguity means to us.",
        pt: "Vale questionar o que ambiguidade significa para nós.",
      },
      {
        en: "I never thought ambiguity would teach me so much.",
        pt: "Nunca pensei que ambiguidade me ensinaria tanto.",
      },
    ],
    quote: [
      "I am not afraid of storms, for I am learning how to sail my ship.",
      "Não tenho medo de tempestades, pois estou aprendendo a conduzir meu navio.",
      "Little Women",
      "Louisa May Alcott",
    ],
  },
  {
    word: "vulnerability",
    translation: "vulnerabilidade",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover vulnerability in unexpected places.",
        pt: "Muitas vezes descobrimos vulnerabilidade em lugares inesperados.",
      },
      {
        en: "Could vulnerability be exactly what this situation needs?",
        pt: "Será que vulnerabilidade é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes vulnerability arrives when we least expect it.",
        pt: "Às vezes, vulnerabilidade chega quando menos esperamos.",
      },
    ],
    quote: [
      "There is nothing like staying at home for real comfort.",
      "Não há nada como ficar em casa para sentir verdadeiro conforto.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "resilience",
    translation: "resiliência",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of resilience.",
        pt: "A conversa trouxe à tona o tema de resiliência.",
      },
      {
        en: "I never thought resilience would teach me so much.",
        pt: "Nunca pensei que resiliência me ensinaria tanto.",
      },
      {
        en: "There is more to resilience than meets the eye.",
        pt: "Há mais em resiliência do que aparenta.",
      },
    ],
    quote: [
      "The only way to get rid of a temptation is to yield to it.",
      "A única maneira de se livrar de uma tentação é ceder a ela.",
      "The Picture of Dorian Gray",
      "Oscar Wilde",
    ],
  },
  {
    word: "perseverance",
    translation: "perseverança",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what perseverance means to us.",
        pt: "Vale questionar o que perseverança significa para nós.",
      },
      {
        en: "Sometimes perseverance arrives when we least expect it.",
        pt: "Às vezes, perseverança chega quando menos esperamos.",
      },
      {
        en: "A little perseverance can change the way we see things.",
        pt: "Um pouco de perseverança pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "Beware; for I am fearless, and therefore powerful.",
      "Cuidado, pois não tenho medo e, portanto, sou poderoso.",
      "Frankenstein",
      "Mary Shelley",
    ],
  },
  {
    word: "endurance",
    translation: "resistência",
    kind: "substantivo",
    examples: [
      {
        en: "Could endurance be exactly what this situation needs?",
        pt: "Será que resistência é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to endurance than meets the eye.",
        pt: "Há mais em resistência do que aparenta.",
      },
      {
        en: "I didn't realize how much endurance mattered to me.",
        pt: "Eu não percebia o quanto resistência importava para mim.",
      },
    ],
    quote: [
      "There is no enjoyment like reading!",
      "Não há prazer como a leitura!",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "fortitude",
    translation: "fortaleza",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought fortitude would teach me so much.",
        pt: "Nunca pensei que fortaleza me ensinaria tanto.",
      },
      {
        en: "A little fortitude can change the way we see things.",
        pt: "Um pouco de fortaleza pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for fortitude isn't always easy.",
        pt: "Abrir espaço para fortaleza nem sempre é fácil.",
      },
    ],
    quote: [
      "I have been bent and broken, but — I hope — into a better shape.",
      "Fui dobrado e quebrado, mas espero que em uma forma melhor.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "compassion",
    translation: "compaixão",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes compassion arrives when we least expect it.",
        pt: "Às vezes, compaixão chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much compassion mattered to me.",
        pt: "Eu não percebia o quanto compaixão importava para mim.",
      },
      {
        en: "What does compassion look like in real life?",
        pt: "Como seria compaixão na vida real?",
      },
    ],
    quote: [
      "There are darknesses in life and there are lights.",
      "Existem escuridões na vida e também existem luzes.",
      "Dracula",
      "Bram Stoker",
    ],
  },
  {
    word: "empathy",
    translation: "empatia",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to empathy than meets the eye.",
        pt: "Há mais em empatia do que aparenta.",
      },
      {
        en: "Making space for empathy isn't always easy.",
        pt: "Abrir espaço para empatia nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of empathy in my life.",
        pt: "Tenho refletido sobre o papel de empatia na minha vida.",
      },
    ],
    quote: [
      "We are such stuff as dreams are made on.",
      "Somos feitos da mesma matéria dos sonhos.",
      "The Tempest",
      "William Shakespeare",
    ],
  },
  {
    word: "kindness",
    translation: "gentileza",
    kind: "substantivo",
    examples: [
      {
        en: "A little kindness can change the way we see things.",
        pt: "Um pouco de gentileza pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does kindness look like in real life?",
        pt: "Como seria gentileza na vida real?",
      },
      {
        en: "We often discover kindness in unexpected places.",
        pt: "Muitas vezes descobrimos gentileza em lugares inesperados.",
      },
    ],
    quote: [
      "To be, or not to be: that is the question.",
      "Ser ou não ser: eis a questão.",
      "Hamlet",
      "William Shakespeare",
    ],
  },
  {
    word: "gratitude",
    translation: "gratidão",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much gratitude mattered to me.",
        pt: "Eu não percebia o quanto gratidão importava para mim.",
      },
      {
        en: "I've been reflecting on the role of gratitude in my life.",
        pt: "Tenho refletido sobre o papel de gratidão na minha vida.",
      },
      {
        en: "The conversation brought up the subject of gratitude.",
        pt: "A conversa trouxe à tona o tema de gratidão.",
      },
    ],
    quote: [
      "All the world’s a stage.",
      "O mundo inteiro é um palco.",
      "As You Like It",
      "William Shakespeare",
    ],
  },
  {
    word: "forgiveness",
    translation: "perdão",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for forgiveness isn't always easy.",
        pt: "Abrir espaço para perdão nem sempre é fácil.",
      },
      {
        en: "We often discover forgiveness in unexpected places.",
        pt: "Muitas vezes descobrimos perdão em lugares inesperados.",
      },
      {
        en: "It's worth questioning what forgiveness means to us.",
        pt: "Vale questionar o que perdão significa para nós.",
      },
    ],
    quote: [
      "The course of true love never did run smooth.",
      "O caminho do amor verdadeiro nunca foi tranquilo.",
      "A Midsummer Night’s Dream",
      "William Shakespeare",
    ],
  },
  {
    word: "acceptance",
    translation: "aceitação",
    kind: "substantivo",
    examples: [
      {
        en: "What does acceptance look like in real life?",
        pt: "Como seria aceitação na vida real?",
      },
      {
        en: "The conversation brought up the subject of acceptance.",
        pt: "A conversa trouxe à tona o tema de aceitação.",
      },
      {
        en: "Could acceptance be exactly what this situation needs?",
        pt: "Será que aceitação é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "It is never too late to be wise.",
      "Nunca é tarde para ser sábio.",
      "Robinson Crusoe",
      "Daniel Defoe",
    ],
  },
  {
    word: "belonging",
    translation: "pertencimento",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of belonging in my life.",
        pt: "Tenho refletido sobre o papel de pertencimento na minha vida.",
      },
      {
        en: "It's worth questioning what belonging means to us.",
        pt: "Vale questionar o que pertencimento significa para nós.",
      },
      {
        en: "I never thought belonging would teach me so much.",
        pt: "Nunca pensei que pertencimento me ensinaria tanto.",
      },
    ],
    quote: [
      "We need never be ashamed of our tears.",
      "Nunca precisamos ter vergonha de nossas lágrimas.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "detachment",
    translation: "desapego",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover detachment in unexpected places.",
        pt: "Muitas vezes descobrimos desapego em lugares inesperados.",
      },
      {
        en: "Could detachment be exactly what this situation needs?",
        pt: "Será que desapego é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes detachment arrives when we least expect it.",
        pt: "Às vezes, desapego chega quando menos esperamos.",
      },
    ],
    quote: [
      "The sun himself is weak when he first rises, and gathers strength and courage as the day gets on.",
      "O próprio sol é fraco quando nasce e ganha força e coragem conforme o dia avança.",
      "The Old Curiosity Shop",
      "Charles Dickens",
    ],
  },
  {
    word: "discernment",
    translation: "discernimento",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of discernment.",
        pt: "A conversa trouxe à tona o tema de discernimento.",
      },
      {
        en: "I never thought discernment would teach me so much.",
        pt: "Nunca pensei que discernimento me ensinaria tanto.",
      },
      {
        en: "There is more to discernment than meets the eye.",
        pt: "Há mais em discernimento do que aparenta.",
      },
    ],
    quote: [
      "I am no bird; and no net ensnares me.",
      "Não sou pássaro algum; e nenhuma rede me prende.",
      "Jane Eyre",
      "Charlotte Brontë",
    ],
  },
  {
    word: "mindfulness",
    translation: "atenção plena",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what mindfulness means to us.",
        pt: "Vale questionar o que atenção plena significa para nós.",
      },
      {
        en: "Sometimes mindfulness arrives when we least expect it.",
        pt: "Às vezes, atenção plena chega quando menos esperamos.",
      },
      {
        en: "A little mindfulness can change the way we see things.",
        pt: "Um pouco de atenção plena pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      "É uma verdade universalmente reconhecida que um homem solteiro, dono de uma boa fortuna, deve estar à procura de uma esposa.",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "awareness",
    translation: "consciência",
    kind: "substantivo",
    examples: [
      {
        en: "Could awareness be exactly what this situation needs?",
        pt: "Será que consciência é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to awareness than meets the eye.",
        pt: "Há mais em consciência do que aparenta.",
      },
      {
        en: "I didn't realize how much awareness mattered to me.",
        pt: "Eu não percebia o quanto consciência importava para mim.",
      },
    ],
    quote: [
      "We are all in the gutter, but some of us are looking at the stars.",
      "Estamos todos na sarjeta, mas alguns de nós estão olhando para as estrelas.",
      "Lady Windermere’s Fan",
      "Oscar Wilde",
    ],
  },
  {
    word: "acknowledgment",
    translation: "reconhecimento",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought acknowledgment would teach me so much.",
        pt: "Nunca pensei que reconhecimento me ensinaria tanto.",
      },
      {
        en: "A little acknowledgment can change the way we see things.",
        pt: "Um pouco de reconhecimento pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for acknowledgment isn't always easy.",
        pt: "Abrir espaço para reconhecimento nem sempre é fácil.",
      },
    ],
    quote: [
      "Whatever our souls are made of, his and mine are the same.",
      "Seja do que for que nossas almas sejam feitas, a dele e a minha são iguais.",
      "Wuthering Heights",
      "Emily Brontë",
    ],
  },
  {
    word: "accountability",
    translation: "responsabilização",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes accountability arrives when we least expect it.",
        pt: "Às vezes, responsabilização chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much accountability mattered to me.",
        pt: "Eu não percebia o quanto responsabilização importava para mim.",
      },
      {
        en: "What does accountability look like in real life?",
        pt: "Como seria responsabilização na vida real?",
      },
    ],
    quote: [
      "There is no charm equal to tenderness of heart.",
      "Não há encanto igual à ternura do coração.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "authenticity",
    translation: "autenticidade",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to authenticity than meets the eye.",
        pt: "Há mais em autenticidade do que aparenta.",
      },
      {
        en: "Making space for authenticity isn't always easy.",
        pt: "Abrir espaço para autenticidade nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of authenticity in my life.",
        pt: "Tenho refletido sobre o papel de autenticidade na minha vida.",
      },
    ],
    quote: [
      "It was the best of times, it was the worst of times.",
      "Foi o melhor dos tempos, foi o pior dos tempos.",
      "A Tale of Two Cities",
      "Charles Dickens",
    ],
  },
  {
    word: "integrity",
    translation: "integridade",
    kind: "substantivo",
    examples: [
      {
        en: "A little integrity can change the way we see things.",
        pt: "Um pouco de integridade pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does integrity look like in real life?",
        pt: "Como seria integridade na vida real?",
      },
      {
        en: "We often discover integrity in unexpected places.",
        pt: "Muitas vezes descobrimos integridade em lugares inesperados.",
      },
    ],
    quote: [
      "I am not afraid of storms, for I am learning how to sail my ship.",
      "Não tenho medo de tempestades, pois estou aprendendo a conduzir meu navio.",
      "Little Women",
      "Louisa May Alcott",
    ],
  },
  {
    word: "humility",
    translation: "humildade",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much humility mattered to me.",
        pt: "Eu não percebia o quanto humildade importava para mim.",
      },
      {
        en: "I've been reflecting on the role of humility in my life.",
        pt: "Tenho refletido sobre o papel de humildade na minha vida.",
      },
      {
        en: "The conversation brought up the subject of humility.",
        pt: "A conversa trouxe à tona o tema de humildade.",
      },
    ],
    quote: [
      "There is nothing like staying at home for real comfort.",
      "Não há nada como ficar em casa para sentir verdadeiro conforto.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "generosity",
    translation: "generosidade",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for generosity isn't always easy.",
        pt: "Abrir espaço para generosidade nem sempre é fácil.",
      },
      {
        en: "We often discover generosity in unexpected places.",
        pt: "Muitas vezes descobrimos generosidade em lugares inesperados.",
      },
      {
        en: "It's worth questioning what generosity means to us.",
        pt: "Vale questionar o que generosidade significa para nós.",
      },
    ],
    quote: [
      "The only way to get rid of a temptation is to yield to it.",
      "A única maneira de se livrar de uma tentação é ceder a ela.",
      "The Picture of Dorian Gray",
      "Oscar Wilde",
    ],
  },
  {
    word: "resourcefulness",
    translation: "engenhosidade",
    kind: "substantivo",
    examples: [
      {
        en: "What does resourcefulness look like in real life?",
        pt: "Como seria engenhosidade na vida real?",
      },
      {
        en: "The conversation brought up the subject of resourcefulness.",
        pt: "A conversa trouxe à tona o tema de engenhosidade.",
      },
      {
        en: "Could resourcefulness be exactly what this situation needs?",
        pt: "Será que engenhosidade é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "Beware; for I am fearless, and therefore powerful.",
      "Cuidado, pois não tenho medo e, portanto, sou poderoso.",
      "Frankenstein",
      "Mary Shelley",
    ],
  },
  {
    word: "determination",
    translation: "determinação",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of determination in my life.",
        pt: "Tenho refletido sobre o papel de determinação na minha vida.",
      },
      {
        en: "It's worth questioning what determination means to us.",
        pt: "Vale questionar o que determinação significa para nós.",
      },
      {
        en: "I never thought determination would teach me so much.",
        pt: "Nunca pensei que determinação me ensinaria tanto.",
      },
    ],
    quote: [
      "There is no enjoyment like reading!",
      "Não há prazer como a leitura!",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "commitment",
    translation: "comprometimento",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover commitment in unexpected places.",
        pt: "Muitas vezes descobrimos comprometimento em lugares inesperados.",
      },
      {
        en: "Could commitment be exactly what this situation needs?",
        pt: "Será que comprometimento é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes commitment arrives when we least expect it.",
        pt: "Às vezes, comprometimento chega quando menos esperamos.",
      },
    ],
    quote: [
      "I have been bent and broken, but — I hope — into a better shape.",
      "Fui dobrado e quebrado, mas espero que em uma forma melhor.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "dedication",
    translation: "dedicação",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of dedication.",
        pt: "A conversa trouxe à tona o tema de dedicação.",
      },
      {
        en: "I never thought dedication would teach me so much.",
        pt: "Nunca pensei que dedicação me ensinaria tanto.",
      },
      {
        en: "There is more to dedication than meets the eye.",
        pt: "Há mais em dedicação do que aparenta.",
      },
    ],
    quote: [
      "There are darknesses in life and there are lights.",
      "Existem escuridões na vida e também existem luzes.",
      "Dracula",
      "Bram Stoker",
    ],
  },
  {
    word: "consistency",
    translation: "consistência",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what consistency means to us.",
        pt: "Vale questionar o que consistência significa para nós.",
      },
      {
        en: "Sometimes consistency arrives when we least expect it.",
        pt: "Às vezes, consistência chega quando menos esperamos.",
      },
      {
        en: "A little consistency can change the way we see things.",
        pt: "Um pouco de consistência pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "We are such stuff as dreams are made on.",
      "Somos feitos da mesma matéria dos sonhos.",
      "The Tempest",
      "William Shakespeare",
    ],
  },
  {
    word: "discipline",
    translation: "disciplina",
    kind: "substantivo",
    examples: [
      {
        en: "Could discipline be exactly what this situation needs?",
        pt: "Será que disciplina é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to discipline than meets the eye.",
        pt: "Há mais em disciplina do que aparenta.",
      },
      {
        en: "I didn't realize how much discipline mattered to me.",
        pt: "Eu não percebia o quanto disciplina importava para mim.",
      },
    ],
    quote: [
      "To be, or not to be: that is the question.",
      "Ser ou não ser: eis a questão.",
      "Hamlet",
      "William Shakespeare",
    ],
  },
  {
    word: "initiative",
    translation: "iniciativa",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought initiative would teach me so much.",
        pt: "Nunca pensei que iniciativa me ensinaria tanto.",
      },
      {
        en: "A little initiative can change the way we see things.",
        pt: "Um pouco de iniciativa pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for initiative isn't always easy.",
        pt: "Abrir espaço para iniciativa nem sempre é fácil.",
      },
    ],
    quote: [
      "All the world’s a stage.",
      "O mundo inteiro é um palco.",
      "As You Like It",
      "William Shakespeare",
    ],
  },
  {
    word: "motivation",
    translation: "motivação",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes motivation arrives when we least expect it.",
        pt: "Às vezes, motivação chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much motivation mattered to me.",
        pt: "Eu não percebia o quanto motivação importava para mim.",
      },
      {
        en: "What does motivation look like in real life?",
        pt: "Como seria motivação na vida real?",
      },
    ],
    quote: [
      "The course of true love never did run smooth.",
      "O caminho do amor verdadeiro nunca foi tranquilo.",
      "A Midsummer Night’s Dream",
      "William Shakespeare",
    ],
  },
  {
    word: "ambition",
    translation: "ambição",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to ambition than meets the eye.",
        pt: "Há mais em ambição do que aparenta.",
      },
      {
        en: "Making space for ambition isn't always easy.",
        pt: "Abrir espaço para ambição nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of ambition in my life.",
        pt: "Tenho refletido sobre o papel de ambição na minha vida.",
      },
    ],
    quote: [
      "It is never too late to be wise.",
      "Nunca é tarde para ser sábio.",
      "Robinson Crusoe",
      "Daniel Defoe",
    ],
  },
  {
    word: "aspiration",
    translation: "aspiração",
    kind: "substantivo",
    examples: [
      {
        en: "A little aspiration can change the way we see things.",
        pt: "Um pouco de aspiração pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does aspiration look like in real life?",
        pt: "Como seria aspiração na vida real?",
      },
      {
        en: "We often discover aspiration in unexpected places.",
        pt: "Muitas vezes descobrimos aspiração em lugares inesperados.",
      },
    ],
    quote: [
      "We need never be ashamed of our tears.",
      "Nunca precisamos ter vergonha de nossas lágrimas.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "fulfillment",
    translation: "realização",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much fulfillment mattered to me.",
        pt: "Eu não percebia o quanto realização importava para mim.",
      },
      {
        en: "I've been reflecting on the role of fulfillment in my life.",
        pt: "Tenho refletido sobre o papel de realização na minha vida.",
      },
      {
        en: "The conversation brought up the subject of fulfillment.",
        pt: "A conversa trouxe à tona o tema de realização.",
      },
    ],
    quote: [
      "The sun himself is weak when he first rises, and gathers strength and courage as the day gets on.",
      "O próprio sol é fraco quando nasce e ganha força e coragem conforme o dia avança.",
      "The Old Curiosity Shop",
      "Charles Dickens",
    ],
  },
  {
    word: "achievement",
    translation: "conquista",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for achievement isn't always easy.",
        pt: "Abrir espaço para conquista nem sempre é fácil.",
      },
      {
        en: "We often discover achievement in unexpected places.",
        pt: "Muitas vezes descobrimos conquista em lugares inesperados.",
      },
      {
        en: "It's worth questioning what achievement means to us.",
        pt: "Vale questionar o que conquista significa para nós.",
      },
    ],
    quote: [
      "I am no bird; and no net ensnares me.",
      "Não sou pássaro algum; e nenhuma rede me prende.",
      "Jane Eyre",
      "Charlotte Brontë",
    ],
  },
  {
    word: "accomplishment",
    translation: "realização",
    kind: "substantivo",
    examples: [
      {
        en: "What does accomplishment look like in real life?",
        pt: "Como seria realização na vida real?",
      },
      {
        en: "The conversation brought up the subject of accomplishment.",
        pt: "A conversa trouxe à tona o tema de realização.",
      },
      {
        en: "Could accomplishment be exactly what this situation needs?",
        pt: "Será que realização é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      "É uma verdade universalmente reconhecida que um homem solteiro, dono de uma boa fortuna, deve estar à procura de uma esposa.",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "obstacle",
    translation: "obstáculo",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of obstacle in my life.",
        pt: "Tenho refletido sobre o papel de obstáculo na minha vida.",
      },
      {
        en: "It's worth questioning what obstacle means to us.",
        pt: "Vale questionar o que obstáculo significa para nós.",
      },
      {
        en: "I never thought obstacle would teach me so much.",
        pt: "Nunca pensei que obstáculo me ensinaria tanto.",
      },
    ],
    quote: [
      "We are all in the gutter, but some of us are looking at the stars.",
      "Estamos todos na sarjeta, mas alguns de nós estão olhando para as estrelas.",
      "Lady Windermere’s Fan",
      "Oscar Wilde",
    ],
  },
  {
    word: "challenge",
    translation: "desafio",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover challenge in unexpected places.",
        pt: "Muitas vezes descobrimos desafio em lugares inesperados.",
      },
      {
        en: "Could challenge be exactly what this situation needs?",
        pt: "Será que desafio é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes challenge arrives when we least expect it.",
        pt: "Às vezes, desafio chega quando menos esperamos.",
      },
    ],
    quote: [
      "Whatever our souls are made of, his and mine are the same.",
      "Seja do que for que nossas almas sejam feitas, a dele e a minha são iguais.",
      "Wuthering Heights",
      "Emily Brontë",
    ],
  },
  {
    word: "opportunity",
    translation: "oportunidade",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of opportunity.",
        pt: "A conversa trouxe à tona o tema de oportunidade.",
      },
      {
        en: "I never thought opportunity would teach me so much.",
        pt: "Nunca pensei que oportunidade me ensinaria tanto.",
      },
      {
        en: "There is more to opportunity than meets the eye.",
        pt: "Há mais em oportunidade do que aparenta.",
      },
    ],
    quote: [
      "There is no charm equal to tenderness of heart.",
      "Não há encanto igual à ternura do coração.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "possibility",
    translation: "possibilidade",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what possibility means to us.",
        pt: "Vale questionar o que possibilidade significa para nós.",
      },
      {
        en: "Sometimes possibility arrives when we least expect it.",
        pt: "Às vezes, possibilidade chega quando menos esperamos.",
      },
      {
        en: "A little possibility can change the way we see things.",
        pt: "Um pouco de possibilidade pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "It was the best of times, it was the worst of times.",
      "Foi o melhor dos tempos, foi o pior dos tempos.",
      "A Tale of Two Cities",
      "Charles Dickens",
    ],
  },
  {
    word: "potential",
    translation: "potencial",
    kind: "substantivo",
    examples: [
      {
        en: "Could potential be exactly what this situation needs?",
        pt: "Será que potencial é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to potential than meets the eye.",
        pt: "Há mais em potencial do que aparenta.",
      },
      {
        en: "I didn't realize how much potential mattered to me.",
        pt: "Eu não percebia o quanto potencial importava para mim.",
      },
    ],
    quote: [
      "I am not afraid of storms, for I am learning how to sail my ship.",
      "Não tenho medo de tempestades, pois estou aprendendo a conduzir meu navio.",
      "Little Women",
      "Louisa May Alcott",
    ],
  },
  {
    word: "strength",
    translation: "força",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought strength would teach me so much.",
        pt: "Nunca pensei que força me ensinaria tanto.",
      },
      {
        en: "A little strength can change the way we see things.",
        pt: "Um pouco de força pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for strength isn't always easy.",
        pt: "Abrir espaço para força nem sempre é fácil.",
      },
    ],
    quote: [
      "There is nothing like staying at home for real comfort.",
      "Não há nada como ficar em casa para sentir verdadeiro conforto.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "weakness",
    translation: "fraqueza",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes weakness arrives when we least expect it.",
        pt: "Às vezes, fraqueza chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much weakness mattered to me.",
        pt: "Eu não percebia o quanto fraqueza importava para mim.",
      },
      {
        en: "What does weakness look like in real life?",
        pt: "Como seria fraqueza na vida real?",
      },
    ],
    quote: [
      "The only way to get rid of a temptation is to yield to it.",
      "A única maneira de se livrar de uma tentação é ceder a ela.",
      "The Picture of Dorian Gray",
      "Oscar Wilde",
    ],
  },
  {
    word: "flaw",
    translation: "falha",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to flaw than meets the eye.",
        pt: "Há mais em falha do que aparenta.",
      },
      {
        en: "Making space for flaw isn't always easy.",
        pt: "Abrir espaço para falha nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of flaw in my life.",
        pt: "Tenho refletido sobre o papel de falha na minha vida.",
      },
    ],
    quote: [
      "Beware; for I am fearless, and therefore powerful.",
      "Cuidado, pois não tenho medo e, portanto, sou poderoso.",
      "Frankenstein",
      "Mary Shelley",
    ],
  },
  {
    word: "shortcoming",
    translation: "limitação",
    kind: "substantivo",
    examples: [
      {
        en: "A little shortcoming can change the way we see things.",
        pt: "Um pouco de limitação pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does shortcoming look like in real life?",
        pt: "Como seria limitação na vida real?",
      },
      {
        en: "We often discover shortcoming in unexpected places.",
        pt: "Muitas vezes descobrimos limitação em lugares inesperados.",
      },
    ],
    quote: [
      "There is no enjoyment like reading!",
      "Não há prazer como a leitura!",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "mistake",
    translation: "erro",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much mistake mattered to me.",
        pt: "Eu não percebia o quanto erro importava para mim.",
      },
      {
        en: "I've been reflecting on the role of mistake in my life.",
        pt: "Tenho refletido sobre o papel de erro na minha vida.",
      },
      {
        en: "The conversation brought up the subject of mistake.",
        pt: "A conversa trouxe à tona o tema de erro.",
      },
    ],
    quote: [
      "I have been bent and broken, but — I hope — into a better shape.",
      "Fui dobrado e quebrado, mas espero que em uma forma melhor.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "failure",
    translation: "fracasso",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for failure isn't always easy.",
        pt: "Abrir espaço para fracasso nem sempre é fácil.",
      },
      {
        en: "We often discover failure in unexpected places.",
        pt: "Muitas vezes descobrimos fracasso em lugares inesperados.",
      },
      {
        en: "It's worth questioning what failure means to us.",
        pt: "Vale questionar o que fracasso significa para nós.",
      },
    ],
    quote: [
      "There are darknesses in life and there are lights.",
      "Existem escuridões na vida e também existem luzes.",
      "Dracula",
      "Bram Stoker",
    ],
  },
  {
    word: "success",
    translation: "sucesso",
    kind: "substantivo",
    examples: [
      {
        en: "What does success look like in real life?",
        pt: "Como seria sucesso na vida real?",
      },
      {
        en: "The conversation brought up the subject of success.",
        pt: "A conversa trouxe à tona o tema de sucesso.",
      },
      {
        en: "Could success be exactly what this situation needs?",
        pt: "Será que sucesso é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "We are such stuff as dreams are made on.",
      "Somos feitos da mesma matéria dos sonhos.",
      "The Tempest",
      "William Shakespeare",
    ],
  },
  {
    word: "growth",
    translation: "crescimento",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of growth in my life.",
        pt: "Tenho refletido sobre o papel de crescimento na minha vida.",
      },
      {
        en: "It's worth questioning what growth means to us.",
        pt: "Vale questionar o que crescimento significa para nós.",
      },
      {
        en: "I never thought growth would teach me so much.",
        pt: "Nunca pensei que crescimento me ensinaria tanto.",
      },
    ],
    quote: [
      "To be, or not to be: that is the question.",
      "Ser ou não ser: eis a questão.",
      "Hamlet",
      "William Shakespeare",
    ],
  },
  {
    word: "healing",
    translation: "cura",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover healing in unexpected places.",
        pt: "Muitas vezes descobrimos cura em lugares inesperados.",
      },
      {
        en: "Could healing be exactly what this situation needs?",
        pt: "Será que cura é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes healing arrives when we least expect it.",
        pt: "Às vezes, cura chega quando menos esperamos.",
      },
    ],
    quote: [
      "All the world’s a stage.",
      "O mundo inteiro é um palco.",
      "As You Like It",
      "William Shakespeare",
    ],
  },
  {
    word: "renewal",
    translation: "renovação",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of renewal.",
        pt: "A conversa trouxe à tona o tema de renovação.",
      },
      {
        en: "I never thought renewal would teach me so much.",
        pt: "Nunca pensei que renovação me ensinaria tanto.",
      },
      {
        en: "There is more to renewal than meets the eye.",
        pt: "Há mais em renovação do que aparenta.",
      },
    ],
    quote: [
      "The course of true love never did run smooth.",
      "O caminho do amor verdadeiro nunca foi tranquilo.",
      "A Midsummer Night’s Dream",
      "William Shakespeare",
    ],
  },
  {
    word: "recovery",
    translation: "recuperação",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what recovery means to us.",
        pt: "Vale questionar o que recuperação significa para nós.",
      },
      {
        en: "Sometimes recovery arrives when we least expect it.",
        pt: "Às vezes, recuperação chega quando menos esperamos.",
      },
      {
        en: "A little recovery can change the way we see things.",
        pt: "Um pouco de recuperação pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "It is never too late to be wise.",
      "Nunca é tarde para ser sábio.",
      "Robinson Crusoe",
      "Daniel Defoe",
    ],
  },
  {
    word: "transformation",
    translation: "transformação",
    kind: "substantivo",
    examples: [
      {
        en: "Could transformation be exactly what this situation needs?",
        pt: "Será que transformação é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to transformation than meets the eye.",
        pt: "Há mais em transformação do que aparenta.",
      },
      {
        en: "I didn't realize how much transformation mattered to me.",
        pt: "Eu não percebia o quanto transformação importava para mim.",
      },
    ],
    quote: [
      "We need never be ashamed of our tears.",
      "Nunca precisamos ter vergonha de nossas lágrimas.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "adaptation",
    translation: "adaptação",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought adaptation would teach me so much.",
        pt: "Nunca pensei que adaptação me ensinaria tanto.",
      },
      {
        en: "A little adaptation can change the way we see things.",
        pt: "Um pouco de adaptação pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for adaptation isn't always easy.",
        pt: "Abrir espaço para adaptação nem sempre é fácil.",
      },
    ],
    quote: [
      "The sun himself is weak when he first rises, and gathers strength and courage as the day gets on.",
      "O próprio sol é fraco quando nasce e ganha força e coragem conforme o dia avança.",
      "The Old Curiosity Shop",
      "Charles Dickens",
    ],
  },
  {
    word: "closure",
    translation: "encerramento",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes closure arrives when we least expect it.",
        pt: "Às vezes, encerramento chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much closure mattered to me.",
        pt: "Eu não percebia o quanto encerramento importava para mim.",
      },
      {
        en: "What does closure look like in real life?",
        pt: "Como seria encerramento na vida real?",
      },
    ],
    quote: [
      "I am no bird; and no net ensnares me.",
      "Não sou pássaro algum; e nenhuma rede me prende.",
      "Jane Eyre",
      "Charlotte Brontë",
    ],
  },
  {
    word: "rebirth",
    translation: "renascimento",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to rebirth than meets the eye.",
        pt: "Há mais em renascimento do que aparenta.",
      },
      {
        en: "Making space for rebirth isn't always easy.",
        pt: "Abrir espaço para renascimento nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of rebirth in my life.",
        pt: "Tenho refletido sobre o papel de renascimento na minha vida.",
      },
    ],
    quote: [
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      "É uma verdade universalmente reconhecida que um homem solteiro, dono de uma boa fortuna, deve estar à procura de uma esposa.",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "awakening",
    translation: "despertar",
    kind: "substantivo",
    examples: [
      {
        en: "A little awakening can change the way we see things.",
        pt: "Um pouco de despertar pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does awakening look like in real life?",
        pt: "Como seria despertar na vida real?",
      },
      {
        en: "We often discover awakening in unexpected places.",
        pt: "Muitas vezes descobrimos despertar em lugares inesperados.",
      },
    ],
    quote: [
      "We are all in the gutter, but some of us are looking at the stars.",
      "Estamos todos na sarjeta, mas alguns de nós estão olhando para as estrelas.",
      "Lady Windermere’s Fan",
      "Oscar Wilde",
    ],
  },
  {
    word: "discovery",
    translation: "descoberta",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much discovery mattered to me.",
        pt: "Eu não percebia o quanto descoberta importava para mim.",
      },
      {
        en: "I've been reflecting on the role of discovery in my life.",
        pt: "Tenho refletido sobre o papel de descoberta na minha vida.",
      },
      {
        en: "The conversation brought up the subject of discovery.",
        pt: "A conversa trouxe à tona o tema de descoberta.",
      },
    ],
    quote: [
      "Whatever our souls are made of, his and mine are the same.",
      "Seja do que for que nossas almas sejam feitas, a dele e a minha são iguais.",
      "Wuthering Heights",
      "Emily Brontë",
    ],
  },
  {
    word: "legacy",
    translation: "legado",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for legacy isn't always easy.",
        pt: "Abrir espaço para legado nem sempre é fácil.",
      },
      {
        en: "We often discover legacy in unexpected places.",
        pt: "Muitas vezes descobrimos legado em lugares inesperados.",
      },
      {
        en: "It's worth questioning what legacy means to us.",
        pt: "Vale questionar o que legado significa para nós.",
      },
    ],
    quote: [
      "There is no charm equal to tenderness of heart.",
      "Não há encanto igual à ternura do coração.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "purpose",
    translation: "propósito",
    kind: "substantivo",
    examples: [
      {
        en: "What does purpose look like in real life?",
        pt: "Como seria propósito na vida real?",
      },
      {
        en: "The conversation brought up the subject of purpose.",
        pt: "A conversa trouxe à tona o tema de propósito.",
      },
      {
        en: "Could purpose be exactly what this situation needs?",
        pt: "Será que propósito é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "It was the best of times, it was the worst of times.",
      "Foi o melhor dos tempos, foi o pior dos tempos.",
      "A Tale of Two Cities",
      "Charles Dickens",
    ],
  },
  {
    word: "meaning",
    translation: "significado",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of meaning in my life.",
        pt: "Tenho refletido sobre o papel de significado na minha vida.",
      },
      {
        en: "It's worth questioning what meaning means to us.",
        pt: "Vale questionar o que significado significa para nós.",
      },
      {
        en: "I never thought meaning would teach me so much.",
        pt: "Nunca pensei que significado me ensinaria tanto.",
      },
    ],
    quote: [
      "I am not afraid of storms, for I am learning how to sail my ship.",
      "Não tenho medo de tempestades, pois estou aprendendo a conduzir meu navio.",
      "Little Women",
      "Louisa May Alcott",
    ],
  },
  {
    word: "intention",
    translation: "intenção",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover intention in unexpected places.",
        pt: "Muitas vezes descobrimos intenção em lugares inesperados.",
      },
      {
        en: "Could intention be exactly what this situation needs?",
        pt: "Será que intenção é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes intention arrives when we least expect it.",
        pt: "Às vezes, intenção chega quando menos esperamos.",
      },
    ],
    quote: [
      "There is nothing like staying at home for real comfort.",
      "Não há nada como ficar em casa para sentir verdadeiro conforto.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "priority",
    translation: "prioridade",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of priority.",
        pt: "A conversa trouxe à tona o tema de prioridade.",
      },
      {
        en: "I never thought priority would teach me so much.",
        pt: "Nunca pensei que prioridade me ensinaria tanto.",
      },
      {
        en: "There is more to priority than meets the eye.",
        pt: "Há mais em prioridade do que aparenta.",
      },
    ],
    quote: [
      "The only way to get rid of a temptation is to yield to it.",
      "A única maneira de se livrar de uma tentação é ceder a ela.",
      "The Picture of Dorian Gray",
      "Oscar Wilde",
    ],
  },
  {
    word: "perspective",
    translation: "perspectiva",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what perspective means to us.",
        pt: "Vale questionar o que perspectiva significa para nós.",
      },
      {
        en: "Sometimes perspective arrives when we least expect it.",
        pt: "Às vezes, perspectiva chega quando menos esperamos.",
      },
      {
        en: "A little perspective can change the way we see things.",
        pt: "Um pouco de perspectiva pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "Beware; for I am fearless, and therefore powerful.",
      "Cuidado, pois não tenho medo e, portanto, sou poderoso.",
      "Frankenstein",
      "Mary Shelley",
    ],
  },
  {
    word: "insight",
    translation: "percepção",
    kind: "substantivo",
    examples: [
      {
        en: "Could insight be exactly what this situation needs?",
        pt: "Será que percepção é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to insight than meets the eye.",
        pt: "Há mais em percepção do que aparenta.",
      },
      {
        en: "I didn't realize how much insight mattered to me.",
        pt: "Eu não percebia o quanto percepção importava para mim.",
      },
    ],
    quote: [
      "There is no enjoyment like reading!",
      "Não há prazer como a leitura!",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "wisdom",
    translation: "sabedoria",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought wisdom would teach me so much.",
        pt: "Nunca pensei que sabedoria me ensinaria tanto.",
      },
      {
        en: "A little wisdom can change the way we see things.",
        pt: "Um pouco de sabedoria pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for wisdom isn't always easy.",
        pt: "Abrir espaço para sabedoria nem sempre é fácil.",
      },
    ],
    quote: [
      "I have been bent and broken, but — I hope — into a better shape.",
      "Fui dobrado e quebrado, mas espero que em uma forma melhor.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "curiosity",
    translation: "curiosidade",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes curiosity arrives when we least expect it.",
        pt: "Às vezes, curiosidade chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much curiosity mattered to me.",
        pt: "Eu não percebia o quanto curiosidade importava para mim.",
      },
      {
        en: "What does curiosity look like in real life?",
        pt: "Como seria curiosidade na vida real?",
      },
    ],
    quote: [
      "There are darknesses in life and there are lights.",
      "Existem escuridões na vida e também existem luzes.",
      "Dracula",
      "Bram Stoker",
    ],
  },
  {
    word: "creativity",
    translation: "criatividade",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to creativity than meets the eye.",
        pt: "Há mais em criatividade do que aparenta.",
      },
      {
        en: "Making space for creativity isn't always easy.",
        pt: "Abrir espaço para criatividade nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of creativity in my life.",
        pt: "Tenho refletido sobre o papel de criatividade na minha vida.",
      },
    ],
    quote: [
      "We are such stuff as dreams are made on.",
      "Somos feitos da mesma matéria dos sonhos.",
      "The Tempest",
      "William Shakespeare",
    ],
  },
  {
    word: "imagination",
    translation: "imaginação",
    kind: "substantivo",
    examples: [
      {
        en: "A little imagination can change the way we see things.",
        pt: "Um pouco de imaginação pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does imagination look like in real life?",
        pt: "Como seria imaginação na vida real?",
      },
      {
        en: "We often discover imagination in unexpected places.",
        pt: "Muitas vezes descobrimos imaginação em lugares inesperados.",
      },
    ],
    quote: [
      "To be, or not to be: that is the question.",
      "Ser ou não ser: eis a questão.",
      "Hamlet",
      "William Shakespeare",
    ],
  },
  {
    word: "wonder",
    translation: "encanto",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much wonder mattered to me.",
        pt: "Eu não percebia o quanto encanto importava para mim.",
      },
      {
        en: "I've been reflecting on the role of wonder in my life.",
        pt: "Tenho refletido sobre o papel de encanto na minha vida.",
      },
      {
        en: "The conversation brought up the subject of wonder.",
        pt: "A conversa trouxe à tona o tema de encanto.",
      },
    ],
    quote: [
      "All the world’s a stage.",
      "O mundo inteiro é um palco.",
      "As You Like It",
      "William Shakespeare",
    ],
  },
  {
    word: "adventure",
    translation: "aventura",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for adventure isn't always easy.",
        pt: "Abrir espaço para aventura nem sempre é fácil.",
      },
      {
        en: "We often discover adventure in unexpected places.",
        pt: "Muitas vezes descobrimos aventura em lugares inesperados.",
      },
      {
        en: "It's worth questioning what adventure means to us.",
        pt: "Vale questionar o que aventura significa para nós.",
      },
    ],
    quote: [
      "The course of true love never did run smooth.",
      "O caminho do amor verdadeiro nunca foi tranquilo.",
      "A Midsummer Night’s Dream",
      "William Shakespeare",
    ],
  },
  {
    word: "exploration",
    translation: "exploração",
    kind: "substantivo",
    examples: [
      {
        en: "What does exploration look like in real life?",
        pt: "Como seria exploração na vida real?",
      },
      {
        en: "The conversation brought up the subject of exploration.",
        pt: "A conversa trouxe à tona o tema de exploração.",
      },
      {
        en: "Could exploration be exactly what this situation needs?",
        pt: "Será que exploração é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "It is never too late to be wise.",
      "Nunca é tarde para ser sábio.",
      "Robinson Crusoe",
      "Daniel Defoe",
    ],
  },
  {
    word: "learning",
    translation: "aprendizado",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of learning in my life.",
        pt: "Tenho refletido sobre o papel de aprendizado na minha vida.",
      },
      {
        en: "It's worth questioning what learning means to us.",
        pt: "Vale questionar o que aprendizado significa para nós.",
      },
      {
        en: "I never thought learning would teach me so much.",
        pt: "Nunca pensei que aprendizado me ensinaria tanto.",
      },
    ],
    quote: [
      "We need never be ashamed of our tears.",
      "Nunca precisamos ter vergonha de nossas lágrimas.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "knowledge",
    translation: "conhecimento",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover knowledge in unexpected places.",
        pt: "Muitas vezes descobrimos conhecimento em lugares inesperados.",
      },
      {
        en: "Could knowledge be exactly what this situation needs?",
        pt: "Será que conhecimento é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes knowledge arrives when we least expect it.",
        pt: "Às vezes, conhecimento chega quando menos esperamos.",
      },
    ],
    quote: [
      "The sun himself is weak when he first rises, and gathers strength and courage as the day gets on.",
      "O próprio sol é fraco quando nasce e ganha força e coragem conforme o dia avança.",
      "The Old Curiosity Shop",
      "Charles Dickens",
    ],
  },
  {
    word: "understanding",
    translation: "compreensão",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of understanding.",
        pt: "A conversa trouxe à tona o tema de compreensão.",
      },
      {
        en: "I never thought understanding would teach me so much.",
        pt: "Nunca pensei que compreensão me ensinaria tanto.",
      },
      {
        en: "There is more to understanding than meets the eye.",
        pt: "Há mais em compreensão do que aparenta.",
      },
    ],
    quote: [
      "I am no bird; and no net ensnares me.",
      "Não sou pássaro algum; e nenhuma rede me prende.",
      "Jane Eyre",
      "Charlotte Brontë",
    ],
  },
  {
    word: "experience",
    translation: "experiência",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what experience means to us.",
        pt: "Vale questionar o que experiência significa para nós.",
      },
      {
        en: "Sometimes experience arrives when we least expect it.",
        pt: "Às vezes, experiência chega quando menos esperamos.",
      },
      {
        en: "A little experience can change the way we see things.",
        pt: "Um pouco de experiência pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      "É uma verdade universalmente reconhecida que um homem solteiro, dono de uma boa fortuna, deve estar à procura de uma esposa.",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "practice",
    translation: "prática",
    kind: "substantivo",
    examples: [
      {
        en: "Could practice be exactly what this situation needs?",
        pt: "Será que prática é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to practice than meets the eye.",
        pt: "Há mais em prática do que aparenta.",
      },
      {
        en: "I didn't realize how much practice mattered to me.",
        pt: "Eu não percebia o quanto prática importava para mim.",
      },
    ],
    quote: [
      "We are all in the gutter, but some of us are looking at the stars.",
      "Estamos todos na sarjeta, mas alguns de nós estão olhando para as estrelas.",
      "Lady Windermere’s Fan",
      "Oscar Wilde",
    ],
  },
  {
    word: "effort",
    translation: "esforço",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought effort would teach me so much.",
        pt: "Nunca pensei que esforço me ensinaria tanto.",
      },
      {
        en: "A little effort can change the way we see things.",
        pt: "Um pouco de esforço pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for effort isn't always easy.",
        pt: "Abrir espaço para esforço nem sempre é fácil.",
      },
    ],
    quote: [
      "Whatever our souls are made of, his and mine are the same.",
      "Seja do que for que nossas almas sejam feitas, a dele e a minha são iguais.",
      "Wuthering Heights",
      "Emily Brontë",
    ],
  },
  {
    word: "progress",
    translation: "progresso",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes progress arrives when we least expect it.",
        pt: "Às vezes, progresso chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much progress mattered to me.",
        pt: "Eu não percebia o quanto progresso importava para mim.",
      },
      {
        en: "What does progress look like in real life?",
        pt: "Como seria progresso na vida real?",
      },
    ],
    quote: [
      "There is no charm equal to tenderness of heart.",
      "Não há encanto igual à ternura do coração.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "habit",
    translation: "hábito",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to habit than meets the eye.",
        pt: "Há mais em hábito do que aparenta.",
      },
      {
        en: "Making space for habit isn't always easy.",
        pt: "Abrir espaço para hábito nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of habit in my life.",
        pt: "Tenho refletido sobre o papel de hábito na minha vida.",
      },
    ],
    quote: [
      "It was the best of times, it was the worst of times.",
      "Foi o melhor dos tempos, foi o pior dos tempos.",
      "A Tale of Two Cities",
      "Charles Dickens",
    ],
  },
  {
    word: "routine",
    translation: "rotina",
    kind: "substantivo",
    examples: [
      {
        en: "A little routine can change the way we see things.",
        pt: "Um pouco de rotina pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does routine look like in real life?",
        pt: "Como seria rotina na vida real?",
      },
      {
        en: "We often discover routine in unexpected places.",
        pt: "Muitas vezes descobrimos rotina em lugares inesperados.",
      },
    ],
    quote: [
      "I am not afraid of storms, for I am learning how to sail my ship.",
      "Não tenho medo de tempestades, pois estou aprendendo a conduzir meu navio.",
      "Little Women",
      "Louisa May Alcott",
    ],
  },
  {
    word: "focus",
    translation: "foco",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much focus mattered to me.",
        pt: "Eu não percebia o quanto foco importava para mim.",
      },
      {
        en: "I've been reflecting on the role of focus in my life.",
        pt: "Tenho refletido sobre o papel de foco na minha vida.",
      },
      {
        en: "The conversation brought up the subject of focus.",
        pt: "A conversa trouxe à tona o tema de foco.",
      },
    ],
    quote: [
      "There is nothing like staying at home for real comfort.",
      "Não há nada como ficar em casa para sentir verdadeiro conforto.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "attention",
    translation: "atenção",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for attention isn't always easy.",
        pt: "Abrir espaço para atenção nem sempre é fácil.",
      },
      {
        en: "We often discover attention in unexpected places.",
        pt: "Muitas vezes descobrimos atenção em lugares inesperados.",
      },
      {
        en: "It's worth questioning what attention means to us.",
        pt: "Vale questionar o que atenção significa para nós.",
      },
    ],
    quote: [
      "The only way to get rid of a temptation is to yield to it.",
      "A única maneira de se livrar de uma tentação é ceder a ela.",
      "The Picture of Dorian Gray",
      "Oscar Wilde",
    ],
  },
  {
    word: "energy",
    translation: "energia",
    kind: "substantivo",
    examples: [
      {
        en: "What does energy look like in real life?",
        pt: "Como seria energia na vida real?",
      },
      {
        en: "The conversation brought up the subject of energy.",
        pt: "A conversa trouxe à tona o tema de energia.",
      },
      {
        en: "Could energy be exactly what this situation needs?",
        pt: "Será que energia é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "Beware; for I am fearless, and therefore powerful.",
      "Cuidado, pois não tenho medo e, portanto, sou poderoso.",
      "Frankenstein",
      "Mary Shelley",
    ],
  },
  {
    word: "balance",
    translation: "equilíbrio",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of balance in my life.",
        pt: "Tenho refletido sobre o papel de equilíbrio na minha vida.",
      },
      {
        en: "It's worth questioning what balance means to us.",
        pt: "Vale questionar o que equilíbrio significa para nós.",
      },
      {
        en: "I never thought balance would teach me so much.",
        pt: "Nunca pensei que equilíbrio me ensinaria tanto.",
      },
    ],
    quote: [
      "There is no enjoyment like reading!",
      "Não há prazer como a leitura!",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "patience",
    translation: "paciência",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover patience in unexpected places.",
        pt: "Muitas vezes descobrimos paciência em lugares inesperados.",
      },
      {
        en: "Could patience be exactly what this situation needs?",
        pt: "Será que paciência é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes patience arrives when we least expect it.",
        pt: "Às vezes, paciência chega quando menos esperamos.",
      },
    ],
    quote: [
      "I have been bent and broken, but — I hope — into a better shape.",
      "Fui dobrado e quebrado, mas espero que em uma forma melhor.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "courage",
    translation: "coragem",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of courage.",
        pt: "A conversa trouxe à tona o tema de coragem.",
      },
      {
        en: "I never thought courage would teach me so much.",
        pt: "Nunca pensei que coragem me ensinaria tanto.",
      },
      {
        en: "There is more to courage than meets the eye.",
        pt: "Há mais em coragem do que aparenta.",
      },
    ],
    quote: [
      "There are darknesses in life and there are lights.",
      "Existem escuridões na vida e também existem luzes.",
      "Dracula",
      "Bram Stoker",
    ],
  },
  {
    word: "confidence",
    translation: "confiança",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what confidence means to us.",
        pt: "Vale questionar o que confiança significa para nós.",
      },
      {
        en: "Sometimes confidence arrives when we least expect it.",
        pt: "Às vezes, confiança chega quando menos esperamos.",
      },
      {
        en: "A little confidence can change the way we see things.",
        pt: "Um pouco de confiança pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "We are such stuff as dreams are made on.",
      "Somos feitos da mesma matéria dos sonhos.",
      "The Tempest",
      "William Shakespeare",
    ],
  },
  {
    word: "trust",
    translation: "confiança",
    kind: "substantivo",
    examples: [
      {
        en: "Could trust be exactly what this situation needs?",
        pt: "Será que confiança é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to trust than meets the eye.",
        pt: "Há mais em confiança do que aparenta.",
      },
      {
        en: "I didn't realize how much trust mattered to me.",
        pt: "Eu não percebia o quanto confiança importava para mim.",
      },
    ],
    quote: [
      "To be, or not to be: that is the question.",
      "Ser ou não ser: eis a questão.",
      "Hamlet",
      "William Shakespeare",
    ],
  },
  {
    word: "faith",
    translation: "fé",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought faith would teach me so much.",
        pt: "Nunca pensei que fé me ensinaria tanto.",
      },
      {
        en: "A little faith can change the way we see things.",
        pt: "Um pouco de fé pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for faith isn't always easy.",
        pt: "Abrir espaço para fé nem sempre é fácil.",
      },
    ],
    quote: [
      "All the world’s a stage.",
      "O mundo inteiro é um palco.",
      "As You Like It",
      "William Shakespeare",
    ],
  },
  {
    word: "hope",
    translation: "esperança",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes hope arrives when we least expect it.",
        pt: "Às vezes, esperança chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much hope mattered to me.",
        pt: "Eu não percebia o quanto esperança importava para mim.",
      },
      {
        en: "What does hope look like in real life?",
        pt: "Como seria esperança na vida real?",
      },
    ],
    quote: [
      "The course of true love never did run smooth.",
      "O caminho do amor verdadeiro nunca foi tranquilo.",
      "A Midsummer Night’s Dream",
      "William Shakespeare",
    ],
  },
  {
    word: "joy",
    translation: "alegria",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to joy than meets the eye.",
        pt: "Há mais em alegria do que aparenta.",
      },
      {
        en: "Making space for joy isn't always easy.",
        pt: "Abrir espaço para alegria nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of joy in my life.",
        pt: "Tenho refletido sobre o papel de alegria na minha vida.",
      },
    ],
    quote: [
      "It is never too late to be wise.",
      "Nunca é tarde para ser sábio.",
      "Robinson Crusoe",
      "Daniel Defoe",
    ],
  },
  {
    word: "peace",
    translation: "paz",
    kind: "substantivo",
    examples: [
      {
        en: "A little peace can change the way we see things.",
        pt: "Um pouco de paz pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does peace look like in real life?",
        pt: "Como seria paz na vida real?",
      },
      {
        en: "We often discover peace in unexpected places.",
        pt: "Muitas vezes descobrimos paz em lugares inesperados.",
      },
    ],
    quote: [
      "We need never be ashamed of our tears.",
      "Nunca precisamos ter vergonha de nossas lágrimas.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "freedom",
    translation: "liberdade",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much freedom mattered to me.",
        pt: "Eu não percebia o quanto liberdade importava para mim.",
      },
      {
        en: "I've been reflecting on the role of freedom in my life.",
        pt: "Tenho refletido sobre o papel de liberdade na minha vida.",
      },
      {
        en: "The conversation brought up the subject of freedom.",
        pt: "A conversa trouxe à tona o tema de liberdade.",
      },
    ],
    quote: [
      "The sun himself is weak when he first rises, and gathers strength and courage as the day gets on.",
      "O próprio sol é fraco quando nasce e ganha força e coragem conforme o dia avança.",
      "The Old Curiosity Shop",
      "Charles Dickens",
    ],
  },
  {
    word: "love",
    translation: "amor",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for love isn't always easy.",
        pt: "Abrir espaço para amor nem sempre é fácil.",
      },
      {
        en: "We often discover love in unexpected places.",
        pt: "Muitas vezes descobrimos amor em lugares inesperados.",
      },
      {
        en: "It's worth questioning what love means to us.",
        pt: "Vale questionar o que amor significa para nós.",
      },
    ],
    quote: [
      "I am no bird; and no net ensnares me.",
      "Não sou pássaro algum; e nenhuma rede me prende.",
      "Jane Eyre",
      "Charlotte Brontë",
    ],
  },
  {
    word: "affection",
    translation: "afeto",
    kind: "substantivo",
    examples: [
      {
        en: "What does affection look like in real life?",
        pt: "Como seria afeto na vida real?",
      },
      {
        en: "The conversation brought up the subject of affection.",
        pt: "A conversa trouxe à tona o tema de afeto.",
      },
      {
        en: "Could affection be exactly what this situation needs?",
        pt: "Será que afeto é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      "É uma verdade universalmente reconhecida que um homem solteiro, dono de uma boa fortuna, deve estar à procura de uma esposa.",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "intimacy",
    translation: "intimidade",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of intimacy in my life.",
        pt: "Tenho refletido sobre o papel de intimidade na minha vida.",
      },
      {
        en: "It's worth questioning what intimacy means to us.",
        pt: "Vale questionar o que intimidade significa para nós.",
      },
      {
        en: "I never thought intimacy would teach me so much.",
        pt: "Nunca pensei que intimidade me ensinaria tanto.",
      },
    ],
    quote: [
      "We are all in the gutter, but some of us are looking at the stars.",
      "Estamos todos na sarjeta, mas alguns de nós estão olhando para as estrelas.",
      "Lady Windermere’s Fan",
      "Oscar Wilde",
    ],
  },
  {
    word: "closeness",
    translation: "proximidade",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover closeness in unexpected places.",
        pt: "Muitas vezes descobrimos proximidade em lugares inesperados.",
      },
      {
        en: "Could closeness be exactly what this situation needs?",
        pt: "Será que proximidade é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes closeness arrives when we least expect it.",
        pt: "Às vezes, proximidade chega quando menos esperamos.",
      },
    ],
    quote: [
      "Whatever our souls are made of, his and mine are the same.",
      "Seja do que for que nossas almas sejam feitas, a dele e a minha são iguais.",
      "Wuthering Heights",
      "Emily Brontë",
    ],
  },
  {
    word: "connection",
    translation: "conexão",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of connection.",
        pt: "A conversa trouxe à tona o tema de conexão.",
      },
      {
        en: "I never thought connection would teach me so much.",
        pt: "Nunca pensei que conexão me ensinaria tanto.",
      },
      {
        en: "There is more to connection than meets the eye.",
        pt: "Há mais em conexão do que aparenta.",
      },
    ],
    quote: [
      "There is no charm equal to tenderness of heart.",
      "Não há encanto igual à ternura do coração.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "friendship",
    translation: "amizade",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what friendship means to us.",
        pt: "Vale questionar o que amizade significa para nós.",
      },
      {
        en: "Sometimes friendship arrives when we least expect it.",
        pt: "Às vezes, amizade chega quando menos esperamos.",
      },
      {
        en: "A little friendship can change the way we see things.",
        pt: "Um pouco de amizade pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "It was the best of times, it was the worst of times.",
      "Foi o melhor dos tempos, foi o pior dos tempos.",
      "A Tale of Two Cities",
      "Charles Dickens",
    ],
  },
  {
    word: "partnership",
    translation: "parceria",
    kind: "substantivo",
    examples: [
      {
        en: "Could partnership be exactly what this situation needs?",
        pt: "Será que parceria é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to partnership than meets the eye.",
        pt: "Há mais em parceria do que aparenta.",
      },
      {
        en: "I didn't realize how much partnership mattered to me.",
        pt: "Eu não percebia o quanto parceria importava para mim.",
      },
    ],
    quote: [
      "I am not afraid of storms, for I am learning how to sail my ship.",
      "Não tenho medo de tempestades, pois estou aprendendo a conduzir meu navio.",
      "Little Women",
      "Louisa May Alcott",
    ],
  },
  {
    word: "relationship",
    translation: "relacionamento",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought relationship would teach me so much.",
        pt: "Nunca pensei que relacionamento me ensinaria tanto.",
      },
      {
        en: "A little relationship can change the way we see things.",
        pt: "Um pouco de relacionamento pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for relationship isn't always easy.",
        pt: "Abrir espaço para relacionamento nem sempre é fácil.",
      },
    ],
    quote: [
      "There is nothing like staying at home for real comfort.",
      "Não há nada como ficar em casa para sentir verdadeiro conforto.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "communication",
    translation: "comunicação",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes communication arrives when we least expect it.",
        pt: "Às vezes, comunicação chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much communication mattered to me.",
        pt: "Eu não percebia o quanto comunicação importava para mim.",
      },
      {
        en: "What does communication look like in real life?",
        pt: "Como seria comunicação na vida real?",
      },
    ],
    quote: [
      "The only way to get rid of a temptation is to yield to it.",
      "A única maneira de se livrar de uma tentação é ceder a ela.",
      "The Picture of Dorian Gray",
      "Oscar Wilde",
    ],
  },
  {
    word: "expression",
    translation: "expressão",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to expression than meets the eye.",
        pt: "Há mais em expressão do que aparenta.",
      },
      {
        en: "Making space for expression isn't always easy.",
        pt: "Abrir espaço para expressão nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of expression in my life.",
        pt: "Tenho refletido sobre o papel de expressão na minha vida.",
      },
    ],
    quote: [
      "Beware; for I am fearless, and therefore powerful.",
      "Cuidado, pois não tenho medo e, portanto, sou poderoso.",
      "Frankenstein",
      "Mary Shelley",
    ],
  },
  {
    word: "conversation",
    translation: "conversa",
    kind: "substantivo",
    examples: [
      {
        en: "A little conversation can change the way we see things.",
        pt: "Um pouco de conversa pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does conversation look like in real life?",
        pt: "Como seria conversa na vida real?",
      },
      {
        en: "We often discover conversation in unexpected places.",
        pt: "Muitas vezes descobrimos conversa em lugares inesperados.",
      },
    ],
    quote: [
      "There is no enjoyment like reading!",
      "Não há prazer como a leitura!",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "feedback",
    translation: "retorno",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much feedback mattered to me.",
        pt: "Eu não percebia o quanto retorno importava para mim.",
      },
      {
        en: "I've been reflecting on the role of feedback in my life.",
        pt: "Tenho refletido sobre o papel de retorno na minha vida.",
      },
      {
        en: "The conversation brought up the subject of feedback.",
        pt: "A conversa trouxe à tona o tema de retorno.",
      },
    ],
    quote: [
      "I have been bent and broken, but — I hope — into a better shape.",
      "Fui dobrado e quebrado, mas espero que em uma forma melhor.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "support",
    translation: "apoio",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for support isn't always easy.",
        pt: "Abrir espaço para apoio nem sempre é fácil.",
      },
      {
        en: "We often discover support in unexpected places.",
        pt: "Muitas vezes descobrimos apoio em lugares inesperados.",
      },
      {
        en: "It's worth questioning what support means to us.",
        pt: "Vale questionar o que apoio significa para nós.",
      },
    ],
    quote: [
      "There are darknesses in life and there are lights.",
      "Existem escuridões na vida e também existem luzes.",
      "Dracula",
      "Bram Stoker",
    ],
  },
  {
    word: "encouragement",
    translation: "incentivo",
    kind: "substantivo",
    examples: [
      {
        en: "What does encouragement look like in real life?",
        pt: "Como seria incentivo na vida real?",
      },
      {
        en: "The conversation brought up the subject of encouragement.",
        pt: "A conversa trouxe à tona o tema de incentivo.",
      },
      {
        en: "Could encouragement be exactly what this situation needs?",
        pt: "Será que incentivo é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "We are such stuff as dreams are made on.",
      "Somos feitos da mesma matéria dos sonhos.",
      "The Tempest",
      "William Shakespeare",
    ],
  },
  {
    word: "recognition",
    translation: "reconhecimento",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of recognition in my life.",
        pt: "Tenho refletido sobre o papel de reconhecimento na minha vida.",
      },
      {
        en: "It's worth questioning what recognition means to us.",
        pt: "Vale questionar o que reconhecimento significa para nós.",
      },
      {
        en: "I never thought recognition would teach me so much.",
        pt: "Nunca pensei que reconhecimento me ensinaria tanto.",
      },
    ],
    quote: [
      "To be, or not to be: that is the question.",
      "Ser ou não ser: eis a questão.",
      "Hamlet",
      "William Shakespeare",
    ],
  },
  {
    word: "respect",
    translation: "respeito",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover respect in unexpected places.",
        pt: "Muitas vezes descobrimos respeito em lugares inesperados.",
      },
      {
        en: "Could respect be exactly what this situation needs?",
        pt: "Será que respeito é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes respect arrives when we least expect it.",
        pt: "Às vezes, respeito chega quando menos esperamos.",
      },
    ],
    quote: [
      "All the world’s a stage.",
      "O mundo inteiro é um palco.",
      "As You Like It",
      "William Shakespeare",
    ],
  },
  {
    word: "loyalty",
    translation: "lealdade",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of loyalty.",
        pt: "A conversa trouxe à tona o tema de lealdade.",
      },
      {
        en: "I never thought loyalty would teach me so much.",
        pt: "Nunca pensei que lealdade me ensinaria tanto.",
      },
      {
        en: "There is more to loyalty than meets the eye.",
        pt: "Há mais em lealdade do que aparenta.",
      },
    ],
    quote: [
      "The course of true love never did run smooth.",
      "O caminho do amor verdadeiro nunca foi tranquilo.",
      "A Midsummer Night’s Dream",
      "William Shakespeare",
    ],
  },
  {
    word: "honesty",
    translation: "honestidade",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what honesty means to us.",
        pt: "Vale questionar o que honestidade significa para nós.",
      },
      {
        en: "Sometimes honesty arrives when we least expect it.",
        pt: "Às vezes, honestidade chega quando menos esperamos.",
      },
      {
        en: "A little honesty can change the way we see things.",
        pt: "Um pouco de honestidade pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "It is never too late to be wise.",
      "Nunca é tarde para ser sábio.",
      "Robinson Crusoe",
      "Daniel Defoe",
    ],
  },
  {
    word: "truth",
    translation: "verdade",
    kind: "substantivo",
    examples: [
      {
        en: "Could truth be exactly what this situation needs?",
        pt: "Será que verdade é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to truth than meets the eye.",
        pt: "Há mais em verdade do que aparenta.",
      },
      {
        en: "I didn't realize how much truth mattered to me.",
        pt: "Eu não percebia o quanto verdade importava para mim.",
      },
    ],
    quote: [
      "We need never be ashamed of our tears.",
      "Nunca precisamos ter vergonha de nossas lágrimas.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "belief",
    translation: "crença",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought belief would teach me so much.",
        pt: "Nunca pensei que crença me ensinaria tanto.",
      },
      {
        en: "A little belief can change the way we see things.",
        pt: "Um pouco de crença pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for belief isn't always easy.",
        pt: "Abrir espaço para crença nem sempre é fácil.",
      },
    ],
    quote: [
      "The sun himself is weak when he first rises, and gathers strength and courage as the day gets on.",
      "O próprio sol é fraco quando nasce e ganha força e coragem conforme o dia avança.",
      "The Old Curiosity Shop",
      "Charles Dickens",
    ],
  },
  {
    word: "value",
    translation: "valor",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes value arrives when we least expect it.",
        pt: "Às vezes, valor chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much value mattered to me.",
        pt: "Eu não percebia o quanto valor importava para mim.",
      },
      {
        en: "What does value look like in real life?",
        pt: "Como seria valor na vida real?",
      },
    ],
    quote: [
      "I am no bird; and no net ensnares me.",
      "Não sou pássaro algum; e nenhuma rede me prende.",
      "Jane Eyre",
      "Charlotte Brontë",
    ],
  },
  {
    word: "principle",
    translation: "princípio",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to principle than meets the eye.",
        pt: "Há mais em princípio do que aparenta.",
      },
      {
        en: "Making space for principle isn't always easy.",
        pt: "Abrir espaço para princípio nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of principle in my life.",
        pt: "Tenho refletido sobre o papel de princípio na minha vida.",
      },
    ],
    quote: [
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      "É uma verdade universalmente reconhecida que um homem solteiro, dono de uma boa fortuna, deve estar à procura de uma esposa.",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "choice",
    translation: "escolha",
    kind: "substantivo",
    examples: [
      {
        en: "A little choice can change the way we see things.",
        pt: "Um pouco de escolha pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does choice look like in real life?",
        pt: "Como seria escolha na vida real?",
      },
      {
        en: "We often discover choice in unexpected places.",
        pt: "Muitas vezes descobrimos escolha em lugares inesperados.",
      },
    ],
    quote: [
      "We are all in the gutter, but some of us are looking at the stars.",
      "Estamos todos na sarjeta, mas alguns de nós estão olhando para as estrelas.",
      "Lady Windermere’s Fan",
      "Oscar Wilde",
    ],
  },
  {
    word: "decision",
    translation: "decisão",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much decision mattered to me.",
        pt: "Eu não percebia o quanto decisão importava para mim.",
      },
      {
        en: "I've been reflecting on the role of decision in my life.",
        pt: "Tenho refletido sobre o papel de decisão na minha vida.",
      },
      {
        en: "The conversation brought up the subject of decision.",
        pt: "A conversa trouxe à tona o tema de decisão.",
      },
    ],
    quote: [
      "Whatever our souls are made of, his and mine are the same.",
      "Seja do que for que nossas almas sejam feitas, a dele e a minha são iguais.",
      "Wuthering Heights",
      "Emily Brontë",
    ],
  },
  {
    word: "plan",
    translation: "plano",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for plan isn't always easy.",
        pt: "Abrir espaço para plano nem sempre é fácil.",
      },
      {
        en: "We often discover plan in unexpected places.",
        pt: "Muitas vezes descobrimos plano em lugares inesperados.",
      },
      {
        en: "It's worth questioning what plan means to us.",
        pt: "Vale questionar o que plano significa para nós.",
      },
    ],
    quote: [
      "There is no charm equal to tenderness of heart.",
      "Não há encanto igual à ternura do coração.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "strategy",
    translation: "estratégia",
    kind: "substantivo",
    examples: [
      {
        en: "What does strategy look like in real life?",
        pt: "Como seria estratégia na vida real?",
      },
      {
        en: "The conversation brought up the subject of strategy.",
        pt: "A conversa trouxe à tona o tema de estratégia.",
      },
      {
        en: "Could strategy be exactly what this situation needs?",
        pt: "Será que estratégia é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "It was the best of times, it was the worst of times.",
      "Foi o melhor dos tempos, foi o pior dos tempos.",
      "A Tale of Two Cities",
      "Charles Dickens",
    ],
  },
  {
    word: "solution",
    translation: "solução",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of solution in my life.",
        pt: "Tenho refletido sobre o papel de solução na minha vida.",
      },
      {
        en: "It's worth questioning what solution means to us.",
        pt: "Vale questionar o que solução significa para nós.",
      },
      {
        en: "I never thought solution would teach me so much.",
        pt: "Nunca pensei que solução me ensinaria tanto.",
      },
    ],
    quote: [
      "I am not afraid of storms, for I am learning how to sail my ship.",
      "Não tenho medo de tempestades, pois estou aprendendo a conduzir meu navio.",
      "Little Women",
      "Louisa May Alcott",
    ],
  },
  {
    word: "problem",
    translation: "problema",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover problem in unexpected places.",
        pt: "Muitas vezes descobrimos problema em lugares inesperados.",
      },
      {
        en: "Could problem be exactly what this situation needs?",
        pt: "Será que problema é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes problem arrives when we least expect it.",
        pt: "Às vezes, problema chega quando menos esperamos.",
      },
    ],
    quote: [
      "There is nothing like staying at home for real comfort.",
      "Não há nada como ficar em casa para sentir verdadeiro conforto.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "question",
    translation: "pergunta",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of question.",
        pt: "A conversa trouxe à tona o tema de pergunta.",
      },
      {
        en: "I never thought question would teach me so much.",
        pt: "Nunca pensei que pergunta me ensinaria tanto.",
      },
      {
        en: "There is more to question than meets the eye.",
        pt: "Há mais em pergunta do que aparenta.",
      },
    ],
    quote: [
      "The only way to get rid of a temptation is to yield to it.",
      "A única maneira de se livrar de uma tentação é ceder a ela.",
      "The Picture of Dorian Gray",
      "Oscar Wilde",
    ],
  },
  {
    word: "answer",
    translation: "resposta",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what answer means to us.",
        pt: "Vale questionar o que resposta significa para nós.",
      },
      {
        en: "Sometimes answer arrives when we least expect it.",
        pt: "Às vezes, resposta chega quando menos esperamos.",
      },
      {
        en: "A little answer can change the way we see things.",
        pt: "Um pouco de resposta pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "Beware; for I am fearless, and therefore powerful.",
      "Cuidado, pois não tenho medo e, portanto, sou poderoso.",
      "Frankenstein",
      "Mary Shelley",
    ],
  },
  {
    word: "idea",
    translation: "ideia",
    kind: "substantivo",
    examples: [
      {
        en: "Could idea be exactly what this situation needs?",
        pt: "Será que ideia é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to idea than meets the eye.",
        pt: "Há mais em ideia do que aparenta.",
      },
      {
        en: "I didn't realize how much idea mattered to me.",
        pt: "Eu não percebia o quanto ideia importava para mim.",
      },
    ],
    quote: [
      "There is no enjoyment like reading!",
      "Não há prazer como a leitura!",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "thought",
    translation: "pensamento",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought thought would teach me so much.",
        pt: "Nunca pensei que pensamento me ensinaria tanto.",
      },
      {
        en: "A little thought can change the way we see things.",
        pt: "Um pouco de pensamento pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for thought isn't always easy.",
        pt: "Abrir espaço para pensamento nem sempre é fácil.",
      },
    ],
    quote: [
      "I have been bent and broken, but — I hope — into a better shape.",
      "Fui dobrado e quebrado, mas espero que em uma forma melhor.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "memory",
    translation: "memória",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes memory arrives when we least expect it.",
        pt: "Às vezes, memória chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much memory mattered to me.",
        pt: "Eu não percebia o quanto memória importava para mim.",
      },
      {
        en: "What does memory look like in real life?",
        pt: "Como seria memória na vida real?",
      },
    ],
    quote: [
      "There are darknesses in life and there are lights.",
      "Existem escuridões na vida e também existem luzes.",
      "Dracula",
      "Bram Stoker",
    ],
  },
  {
    word: "future",
    translation: "futuro",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to future than meets the eye.",
        pt: "Há mais em futuro do que aparenta.",
      },
      {
        en: "Making space for future isn't always easy.",
        pt: "Abrir espaço para futuro nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of future in my life.",
        pt: "Tenho refletido sobre o papel de futuro na minha vida.",
      },
    ],
    quote: [
      "We are such stuff as dreams are made on.",
      "Somos feitos da mesma matéria dos sonhos.",
      "The Tempest",
      "William Shakespeare",
    ],
  },
  {
    word: "past",
    translation: "passado",
    kind: "substantivo",
    examples: [
      {
        en: "A little past can change the way we see things.",
        pt: "Um pouco de passado pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does past look like in real life?",
        pt: "Como seria passado na vida real?",
      },
      {
        en: "We often discover past in unexpected places.",
        pt: "Muitas vezes descobrimos passado em lugares inesperados.",
      },
    ],
    quote: [
      "To be, or not to be: that is the question.",
      "Ser ou não ser: eis a questão.",
      "Hamlet",
      "William Shakespeare",
    ],
  },
  {
    word: "present",
    translation: "presente",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much present mattered to me.",
        pt: "Eu não percebia o quanto presente importava para mim.",
      },
      {
        en: "I've been reflecting on the role of present in my life.",
        pt: "Tenho refletido sobre o papel de presente na minha vida.",
      },
      {
        en: "The conversation brought up the subject of present.",
        pt: "A conversa trouxe à tona o tema de presente.",
      },
    ],
    quote: [
      "All the world’s a stage.",
      "O mundo inteiro é um palco.",
      "As You Like It",
      "William Shakespeare",
    ],
  },
  {
    word: "beginning",
    translation: "começo",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for beginning isn't always easy.",
        pt: "Abrir espaço para começo nem sempre é fácil.",
      },
      {
        en: "We often discover beginning in unexpected places.",
        pt: "Muitas vezes descobrimos começo em lugares inesperados.",
      },
      {
        en: "It's worth questioning what beginning means to us.",
        pt: "Vale questionar o que começo significa para nós.",
      },
    ],
    quote: [
      "The course of true love never did run smooth.",
      "O caminho do amor verdadeiro nunca foi tranquilo.",
      "A Midsummer Night’s Dream",
      "William Shakespeare",
    ],
  },
  {
    word: "ending",
    translation: "fim",
    kind: "substantivo",
    examples: [
      {
        en: "What does ending look like in real life?",
        pt: "Como seria fim na vida real?",
      },
      {
        en: "The conversation brought up the subject of ending.",
        pt: "A conversa trouxe à tona o tema de fim.",
      },
      {
        en: "Could ending be exactly what this situation needs?",
        pt: "Será que fim é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "It is never too late to be wise.",
      "Nunca é tarde para ser sábio.",
      "Robinson Crusoe",
      "Daniel Defoe",
    ],
  },
  {
    word: "time",
    translation: "tempo",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of time in my life.",
        pt: "Tenho refletido sobre o papel de tempo na minha vida.",
      },
      {
        en: "It's worth questioning what time means to us.",
        pt: "Vale questionar o que tempo significa para nós.",
      },
      {
        en: "I never thought time would teach me so much.",
        pt: "Nunca pensei que tempo me ensinaria tanto.",
      },
    ],
    quote: [
      "We need never be ashamed of our tears.",
      "Nunca precisamos ter vergonha de nossas lágrimas.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "moment",
    translation: "momento",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover moment in unexpected places.",
        pt: "Muitas vezes descobrimos momento em lugares inesperados.",
      },
      {
        en: "Could moment be exactly what this situation needs?",
        pt: "Será que momento é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes moment arrives when we least expect it.",
        pt: "Às vezes, momento chega quando menos esperamos.",
      },
    ],
    quote: [
      "The sun himself is weak when he first rises, and gathers strength and courage as the day gets on.",
      "O próprio sol é fraco quando nasce e ganha força e coragem conforme o dia avança.",
      "The Old Curiosity Shop",
      "Charles Dickens",
    ],
  },
  {
    word: "journey",
    translation: "jornada",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of journey.",
        pt: "A conversa trouxe à tona o tema de jornada.",
      },
      {
        en: "I never thought journey would teach me so much.",
        pt: "Nunca pensei que jornada me ensinaria tanto.",
      },
      {
        en: "There is more to journey than meets the eye.",
        pt: "Há mais em jornada do que aparenta.",
      },
    ],
    quote: [
      "I am no bird; and no net ensnares me.",
      "Não sou pássaro algum; e nenhuma rede me prende.",
      "Jane Eyre",
      "Charlotte Brontë",
    ],
  },
  {
    word: "path",
    translation: "caminho",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what path means to us.",
        pt: "Vale questionar o que caminho significa para nós.",
      },
      {
        en: "Sometimes path arrives when we least expect it.",
        pt: "Às vezes, caminho chega quando menos esperamos.",
      },
      {
        en: "A little path can change the way we see things.",
        pt: "Um pouco de caminho pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      "É uma verdade universalmente reconhecida que um homem solteiro, dono de uma boa fortuna, deve estar à procura de uma esposa.",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "lesson",
    translation: "lição",
    kind: "substantivo",
    examples: [
      {
        en: "Could lesson be exactly what this situation needs?",
        pt: "Será que lição é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to lesson than meets the eye.",
        pt: "Há mais em lição do que aparenta.",
      },
      {
        en: "I didn't realize how much lesson mattered to me.",
        pt: "Eu não percebia o quanto lição importava para mim.",
      },
    ],
    quote: [
      "We are all in the gutter, but some of us are looking at the stars.",
      "Estamos todos na sarjeta, mas alguns de nós estão olhando para as estrelas.",
      "Lady Windermere’s Fan",
      "Oscar Wilde",
    ],
  },
  {
    word: "dream",
    translation: "sonho",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought dream would teach me so much.",
        pt: "Nunca pensei que sonho me ensinaria tanto.",
      },
      {
        en: "A little dream can change the way we see things.",
        pt: "Um pouco de sonho pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for dream isn't always easy.",
        pt: "Abrir espaço para sonho nem sempre é fácil.",
      },
    ],
    quote: [
      "Whatever our souls are made of, his and mine are the same.",
      "Seja do que for que nossas almas sejam feitas, a dele e a minha são iguais.",
      "Wuthering Heights",
      "Emily Brontë",
    ],
  },
  {
    word: "goal",
    translation: "meta",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes goal arrives when we least expect it.",
        pt: "Às vezes, meta chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much goal mattered to me.",
        pt: "Eu não percebia o quanto meta importava para mim.",
      },
      {
        en: "What does goal look like in real life?",
        pt: "Como seria meta na vida real?",
      },
    ],
    quote: [
      "There is no charm equal to tenderness of heart.",
      "Não há encanto igual à ternura do coração.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "vision",
    translation: "visão",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to vision than meets the eye.",
        pt: "Há mais em visão do que aparenta.",
      },
      {
        en: "Making space for vision isn't always easy.",
        pt: "Abrir espaço para visão nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of vision in my life.",
        pt: "Tenho refletido sobre o papel de visão na minha vida.",
      },
    ],
    quote: [
      "It was the best of times, it was the worst of times.",
      "Foi o melhor dos tempos, foi o pior dos tempos.",
      "A Tale of Two Cities",
      "Charles Dickens",
    ],
  },
  {
    word: "inspiration",
    translation: "inspiração",
    kind: "substantivo",
    examples: [
      {
        en: "A little inspiration can change the way we see things.",
        pt: "Um pouco de inspiração pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does inspiration look like in real life?",
        pt: "Como seria inspiração na vida real?",
      },
      {
        en: "We often discover inspiration in unexpected places.",
        pt: "Muitas vezes descobrimos inspiração em lugares inesperados.",
      },
    ],
    quote: [
      "I am not afraid of storms, for I am learning how to sail my ship.",
      "Não tenho medo de tempestades, pois estou aprendendo a conduzir meu navio.",
      "Little Women",
      "Louisa May Alcott",
    ],
  },
  {
    word: "passion",
    translation: "paixão",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much passion mattered to me.",
        pt: "Eu não percebia o quanto paixão importava para mim.",
      },
      {
        en: "I've been reflecting on the role of passion in my life.",
        pt: "Tenho refletido sobre o papel de paixão na minha vida.",
      },
      {
        en: "The conversation brought up the subject of passion.",
        pt: "A conversa trouxe à tona o tema de paixão.",
      },
    ],
    quote: [
      "There is nothing like staying at home for real comfort.",
      "Não há nada como ficar em casa para sentir verdadeiro conforto.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "desire",
    translation: "desejo",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for desire isn't always easy.",
        pt: "Abrir espaço para desejo nem sempre é fácil.",
      },
      {
        en: "We often discover desire in unexpected places.",
        pt: "Muitas vezes descobrimos desejo em lugares inesperados.",
      },
      {
        en: "It's worth questioning what desire means to us.",
        pt: "Vale questionar o que desejo significa para nós.",
      },
    ],
    quote: [
      "The only way to get rid of a temptation is to yield to it.",
      "A única maneira de se livrar de uma tentação é ceder a ela.",
      "The Picture of Dorian Gray",
      "Oscar Wilde",
    ],
  },
  {
    word: "need",
    translation: "necessidade",
    kind: "substantivo",
    examples: [
      {
        en: "What does need look like in real life?",
        pt: "Como seria necessidade na vida real?",
      },
      {
        en: "The conversation brought up the subject of need.",
        pt: "A conversa trouxe à tona o tema de necessidade.",
      },
      {
        en: "Could need be exactly what this situation needs?",
        pt: "Será que necessidade é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "Beware; for I am fearless, and therefore powerful.",
      "Cuidado, pois não tenho medo e, portanto, sou poderoso.",
      "Frankenstein",
      "Mary Shelley",
    ],
  },
  {
    word: "preference",
    translation: "preferência",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of preference in my life.",
        pt: "Tenho refletido sobre o papel de preferência na minha vida.",
      },
      {
        en: "It's worth questioning what preference means to us.",
        pt: "Vale questionar o que preferência significa para nós.",
      },
      {
        en: "I never thought preference would teach me so much.",
        pt: "Nunca pensei que preferência me ensinaria tanto.",
      },
    ],
    quote: [
      "There is no enjoyment like reading!",
      "Não há prazer como a leitura!",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "comfort",
    translation: "conforto",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover comfort in unexpected places.",
        pt: "Muitas vezes descobrimos conforto em lugares inesperados.",
      },
      {
        en: "Could comfort be exactly what this situation needs?",
        pt: "Será que conforto é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes comfort arrives when we least expect it.",
        pt: "Às vezes, conforto chega quando menos esperamos.",
      },
    ],
    quote: [
      "I have been bent and broken, but — I hope — into a better shape.",
      "Fui dobrado e quebrado, mas espero que em uma forma melhor.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "safety",
    translation: "segurança",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of safety.",
        pt: "A conversa trouxe à tona o tema de segurança.",
      },
      {
        en: "I never thought safety would teach me so much.",
        pt: "Nunca pensei que segurança me ensinaria tanto.",
      },
      {
        en: "There is more to safety than meets the eye.",
        pt: "Há mais em segurança do que aparenta.",
      },
    ],
    quote: [
      "There are darknesses in life and there are lights.",
      "Existem escuridões na vida e também existem luzes.",
      "Dracula",
      "Bram Stoker",
    ],
  },
  {
    word: "privacy",
    translation: "privacidade",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what privacy means to us.",
        pt: "Vale questionar o que privacidade significa para nós.",
      },
      {
        en: "Sometimes privacy arrives when we least expect it.",
        pt: "Às vezes, privacidade chega quando menos esperamos.",
      },
      {
        en: "A little privacy can change the way we see things.",
        pt: "Um pouco de privacidade pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "We are such stuff as dreams are made on.",
      "Somos feitos da mesma matéria dos sonhos.",
      "The Tempest",
      "William Shakespeare",
    ],
  },
  {
    word: "space",
    translation: "espaço",
    kind: "substantivo",
    examples: [
      {
        en: "Could space be exactly what this situation needs?",
        pt: "Será que espaço é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to space than meets the eye.",
        pt: "Há mais em espaço do que aparenta.",
      },
      {
        en: "I didn't realize how much space mattered to me.",
        pt: "Eu não percebia o quanto espaço importava para mim.",
      },
    ],
    quote: [
      "To be, or not to be: that is the question.",
      "Ser ou não ser: eis a questão.",
      "Hamlet",
      "William Shakespeare",
    ],
  },
  {
    word: "distance",
    translation: "distância",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought distance would teach me so much.",
        pt: "Nunca pensei que distância me ensinaria tanto.",
      },
      {
        en: "A little distance can change the way we see things.",
        pt: "Um pouco de distância pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for distance isn't always easy.",
        pt: "Abrir espaço para distância nem sempre é fácil.",
      },
    ],
    quote: [
      "All the world’s a stage.",
      "O mundo inteiro é um palco.",
      "As You Like It",
      "William Shakespeare",
    ],
  },
  {
    word: "warmth",
    translation: "calor",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes warmth arrives when we least expect it.",
        pt: "Às vezes, calor chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much warmth mattered to me.",
        pt: "Eu não percebia o quanto calor importava para mim.",
      },
      {
        en: "What does warmth look like in real life?",
        pt: "Como seria calor na vida real?",
      },
    ],
    quote: [
      "The course of true love never did run smooth.",
      "O caminho do amor verdadeiro nunca foi tranquilo.",
      "A Midsummer Night’s Dream",
      "William Shakespeare",
    ],
  },
  {
    word: "care",
    translation: "cuidado",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to care than meets the eye.",
        pt: "Há mais em cuidado do que aparenta.",
      },
      {
        en: "Making space for care isn't always easy.",
        pt: "Abrir espaço para cuidado nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of care in my life.",
        pt: "Tenho refletido sobre o papel de cuidado na minha vida.",
      },
    ],
    quote: [
      "It is never too late to be wise.",
      "Nunca é tarde para ser sábio.",
      "Robinson Crusoe",
      "Daniel Defoe",
    ],
  },
  {
    word: "protection",
    translation: "proteção",
    kind: "substantivo",
    examples: [
      {
        en: "A little protection can change the way we see things.",
        pt: "Um pouco de proteção pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does protection look like in real life?",
        pt: "Como seria proteção na vida real?",
      },
      {
        en: "We often discover protection in unexpected places.",
        pt: "Muitas vezes descobrimos proteção em lugares inesperados.",
      },
    ],
    quote: [
      "We need never be ashamed of our tears.",
      "Nunca precisamos ter vergonha de nossas lágrimas.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "help",
    translation: "ajuda",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much help mattered to me.",
        pt: "Eu não percebia o quanto ajuda importava para mim.",
      },
      {
        en: "I've been reflecting on the role of help in my life.",
        pt: "Tenho refletido sobre o papel de ajuda na minha vida.",
      },
      {
        en: "The conversation brought up the subject of help.",
        pt: "A conversa trouxe à tona o tema de ajuda.",
      },
    ],
    quote: [
      "The sun himself is weak when he first rises, and gathers strength and courage as the day gets on.",
      "O próprio sol é fraco quando nasce e ganha força e coragem conforme o dia avança.",
      "The Old Curiosity Shop",
      "Charles Dickens",
    ],
  },
  {
    word: "service",
    translation: "serviço",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for service isn't always easy.",
        pt: "Abrir espaço para serviço nem sempre é fácil.",
      },
      {
        en: "We often discover service in unexpected places.",
        pt: "Muitas vezes descobrimos serviço em lugares inesperados.",
      },
      {
        en: "It's worth questioning what service means to us.",
        pt: "Vale questionar o que serviço significa para nós.",
      },
    ],
    quote: [
      "I am no bird; and no net ensnares me.",
      "Não sou pássaro algum; e nenhuma rede me prende.",
      "Jane Eyre",
      "Charlotte Brontë",
    ],
  },
  {
    word: "gift",
    translation: "presente",
    kind: "substantivo",
    examples: [
      {
        en: "What does gift look like in real life?",
        pt: "Como seria presente na vida real?",
      },
      {
        en: "The conversation brought up the subject of gift.",
        pt: "A conversa trouxe à tona o tema de presente.",
      },
      {
        en: "Could gift be exactly what this situation needs?",
        pt: "Será que presente é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      "É uma verdade universalmente reconhecida que um homem solteiro, dono de uma boa fortuna, deve estar à procura de uma esposa.",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "surprise",
    translation: "surpresa",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of surprise in my life.",
        pt: "Tenho refletido sobre o papel de surpresa na minha vida.",
      },
      {
        en: "It's worth questioning what surprise means to us.",
        pt: "Vale questionar o que surpresa significa para nós.",
      },
      {
        en: "I never thought surprise would teach me so much.",
        pt: "Nunca pensei que surpresa me ensinaria tanto.",
      },
    ],
    quote: [
      "We are all in the gutter, but some of us are looking at the stars.",
      "Estamos todos na sarjeta, mas alguns de nós estão olhando para as estrelas.",
      "Lady Windermere’s Fan",
      "Oscar Wilde",
    ],
  },
  {
    word: "celebration",
    translation: "celebração",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover celebration in unexpected places.",
        pt: "Muitas vezes descobrimos celebração em lugares inesperados.",
      },
      {
        en: "Could celebration be exactly what this situation needs?",
        pt: "Será que celebração é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes celebration arrives when we least expect it.",
        pt: "Às vezes, celebração chega quando menos esperamos.",
      },
    ],
    quote: [
      "Whatever our souls are made of, his and mine are the same.",
      "Seja do que for que nossas almas sejam feitas, a dele e a minha são iguais.",
      "Wuthering Heights",
      "Emily Brontë",
    ],
  },
  {
    word: "fun",
    translation: "diversão",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of fun.",
        pt: "A conversa trouxe à tona o tema de diversão.",
      },
      {
        en: "I never thought fun would teach me so much.",
        pt: "Nunca pensei que diversão me ensinaria tanto.",
      },
      {
        en: "There is more to fun than meets the eye.",
        pt: "Há mais em diversão do que aparenta.",
      },
    ],
    quote: [
      "There is no charm equal to tenderness of heart.",
      "Não há encanto igual à ternura do coração.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "laughter",
    translation: "risada",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what laughter means to us.",
        pt: "Vale questionar o que risada significa para nós.",
      },
      {
        en: "Sometimes laughter arrives when we least expect it.",
        pt: "Às vezes, risada chega quando menos esperamos.",
      },
      {
        en: "A little laughter can change the way we see things.",
        pt: "Um pouco de risada pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "It was the best of times, it was the worst of times.",
      "Foi o melhor dos tempos, foi o pior dos tempos.",
      "A Tale of Two Cities",
      "Charles Dickens",
    ],
  },
  {
    word: "humor",
    translation: "humor",
    kind: "substantivo",
    examples: [
      {
        en: "Could humor be exactly what this situation needs?",
        pt: "Será que humor é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to humor than meets the eye.",
        pt: "Há mais em humor do que aparenta.",
      },
      {
        en: "I didn't realize how much humor mattered to me.",
        pt: "Eu não percebia o quanto humor importava para mim.",
      },
    ],
    quote: [
      "I am not afraid of storms, for I am learning how to sail my ship.",
      "Não tenho medo de tempestades, pois estou aprendendo a conduzir meu navio.",
      "Little Women",
      "Louisa May Alcott",
    ],
  },
  {
    word: "smile",
    translation: "sorriso",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought smile would teach me so much.",
        pt: "Nunca pensei que sorriso me ensinaria tanto.",
      },
      {
        en: "A little smile can change the way we see things.",
        pt: "Um pouco de sorriso pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for smile isn't always easy.",
        pt: "Abrir espaço para sorriso nem sempre é fácil.",
      },
    ],
    quote: [
      "There is nothing like staying at home for real comfort.",
      "Não há nada como ficar em casa para sentir verdadeiro conforto.",
      "Emma",
      "Jane Austen",
    ],
  },
  {
    word: "delight",
    translation: "encanto",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes delight arrives when we least expect it.",
        pt: "Às vezes, encanto chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much delight mattered to me.",
        pt: "Eu não percebia o quanto encanto importava para mim.",
      },
      {
        en: "What does delight look like in real life?",
        pt: "Como seria encanto na vida real?",
      },
    ],
    quote: [
      "The only way to get rid of a temptation is to yield to it.",
      "A única maneira de se livrar de uma tentação é ceder a ela.",
      "The Picture of Dorian Gray",
      "Oscar Wilde",
    ],
  },
  {
    word: "excitement",
    translation: "animação",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to excitement than meets the eye.",
        pt: "Há mais em animação do que aparenta.",
      },
      {
        en: "Making space for excitement isn't always easy.",
        pt: "Abrir espaço para animação nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of excitement in my life.",
        pt: "Tenho refletido sobre o papel de animação na minha vida.",
      },
    ],
    quote: [
      "Beware; for I am fearless, and therefore powerful.",
      "Cuidado, pois não tenho medo e, portanto, sou poderoso.",
      "Frankenstein",
      "Mary Shelley",
    ],
  },
  {
    word: "enthusiasm",
    translation: "entusiasmo",
    kind: "substantivo",
    examples: [
      {
        en: "A little enthusiasm can change the way we see things.",
        pt: "Um pouco de entusiasmo pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does enthusiasm look like in real life?",
        pt: "Como seria entusiasmo na vida real?",
      },
      {
        en: "We often discover enthusiasm in unexpected places.",
        pt: "Muitas vezes descobrimos entusiasmo em lugares inesperados.",
      },
    ],
    quote: [
      "There is no enjoyment like reading!",
      "Não há prazer como a leitura!",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "interest",
    translation: "interesse",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much interest mattered to me.",
        pt: "Eu não percebia o quanto interesse importava para mim.",
      },
      {
        en: "I've been reflecting on the role of interest in my life.",
        pt: "Tenho refletido sobre o papel de interesse na minha vida.",
      },
      {
        en: "The conversation brought up the subject of interest.",
        pt: "A conversa trouxe à tona o tema de interesse.",
      },
    ],
    quote: [
      "I have been bent and broken, but — I hope — into a better shape.",
      "Fui dobrado e quebrado, mas espero que em uma forma melhor.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "style",
    translation: "estilo",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for style isn't always easy.",
        pt: "Abrir espaço para estilo nem sempre é fácil.",
      },
      {
        en: "We often discover style in unexpected places.",
        pt: "Muitas vezes descobrimos estilo em lugares inesperados.",
      },
      {
        en: "It's worth questioning what style means to us.",
        pt: "Vale questionar o que estilo significa para nós.",
      },
    ],
    quote: [
      "There are darknesses in life and there are lights.",
      "Existem escuridões na vida e também existem luzes.",
      "Dracula",
      "Bram Stoker",
    ],
  },
  {
    word: "beauty",
    translation: "beleza",
    kind: "substantivo",
    examples: [
      {
        en: "What does beauty look like in real life?",
        pt: "Como seria beleza na vida real?",
      },
      {
        en: "The conversation brought up the subject of beauty.",
        pt: "A conversa trouxe à tona o tema de beleza.",
      },
      {
        en: "Could beauty be exactly what this situation needs?",
        pt: "Será que beleza é exatamente o que essa situação precisa?",
      },
    ],
    quote: [
      "We are such stuff as dreams are made on.",
      "Somos feitos da mesma matéria dos sonhos.",
      "The Tempest",
      "William Shakespeare",
    ],
  },
  {
    word: "elegance",
    translation: "elegância",
    kind: "substantivo",
    examples: [
      {
        en: "I've been reflecting on the role of elegance in my life.",
        pt: "Tenho refletido sobre o papel de elegância na minha vida.",
      },
      {
        en: "It's worth questioning what elegance means to us.",
        pt: "Vale questionar o que elegância significa para nós.",
      },
      {
        en: "I never thought elegance would teach me so much.",
        pt: "Nunca pensei que elegância me ensinaria tanto.",
      },
    ],
    quote: [
      "To be, or not to be: that is the question.",
      "Ser ou não ser: eis a questão.",
      "Hamlet",
      "William Shakespeare",
    ],
  },
  {
    word: "simplicity",
    translation: "simplicidade",
    kind: "substantivo",
    examples: [
      {
        en: "We often discover simplicity in unexpected places.",
        pt: "Muitas vezes descobrimos simplicidade em lugares inesperados.",
      },
      {
        en: "Could simplicity be exactly what this situation needs?",
        pt: "Será que simplicidade é exatamente o que essa situação precisa?",
      },
      {
        en: "Sometimes simplicity arrives when we least expect it.",
        pt: "Às vezes, simplicidade chega quando menos esperamos.",
      },
    ],
    quote: [
      "All the world’s a stage.",
      "O mundo inteiro é um palco.",
      "As You Like It",
      "William Shakespeare",
    ],
  },
  {
    word: "order",
    translation: "ordem",
    kind: "substantivo",
    examples: [
      {
        en: "The conversation brought up the subject of order.",
        pt: "A conversa trouxe à tona o tema de ordem.",
      },
      {
        en: "I never thought order would teach me so much.",
        pt: "Nunca pensei que ordem me ensinaria tanto.",
      },
      {
        en: "There is more to order than meets the eye.",
        pt: "Há mais em ordem do que aparenta.",
      },
    ],
    quote: [
      "The course of true love never did run smooth.",
      "O caminho do amor verdadeiro nunca foi tranquilo.",
      "A Midsummer Night’s Dream",
      "William Shakespeare",
    ],
  },
  {
    word: "organization",
    translation: "organização",
    kind: "substantivo",
    examples: [
      {
        en: "It's worth questioning what organization means to us.",
        pt: "Vale questionar o que organização significa para nós.",
      },
      {
        en: "Sometimes organization arrives when we least expect it.",
        pt: "Às vezes, organização chega quando menos esperamos.",
      },
      {
        en: "A little organization can change the way we see things.",
        pt: "Um pouco de organização pode mudar a forma como vemos as coisas.",
      },
    ],
    quote: [
      "It is never too late to be wise.",
      "Nunca é tarde para ser sábio.",
      "Robinson Crusoe",
      "Daniel Defoe",
    ],
  },
  {
    word: "harmony",
    translation: "harmonia",
    kind: "substantivo",
    examples: [
      {
        en: "Could harmony be exactly what this situation needs?",
        pt: "Será que harmonia é exatamente o que essa situação precisa?",
      },
      {
        en: "There is more to harmony than meets the eye.",
        pt: "Há mais em harmonia do que aparenta.",
      },
      {
        en: "I didn't realize how much harmony mattered to me.",
        pt: "Eu não percebia o quanto harmonia importava para mim.",
      },
    ],
    quote: [
      "We need never be ashamed of our tears.",
      "Nunca precisamos ter vergonha de nossas lágrimas.",
      "Great Expectations",
      "Charles Dickens",
    ],
  },
  {
    word: "calm",
    translation: "calma",
    kind: "substantivo",
    examples: [
      {
        en: "I never thought calm would teach me so much.",
        pt: "Nunca pensei que calma me ensinaria tanto.",
      },
      {
        en: "A little calm can change the way we see things.",
        pt: "Um pouco de calma pode mudar a forma como vemos as coisas.",
      },
      {
        en: "Making space for calm isn't always easy.",
        pt: "Abrir espaço para calma nem sempre é fácil.",
      },
    ],
    quote: [
      "The sun himself is weak when he first rises, and gathers strength and courage as the day gets on.",
      "O próprio sol é fraco quando nasce e ganha força e coragem conforme o dia avança.",
      "The Old Curiosity Shop",
      "Charles Dickens",
    ],
  },
  {
    word: "stillness",
    translation: "quietude",
    kind: "substantivo",
    examples: [
      {
        en: "Sometimes stillness arrives when we least expect it.",
        pt: "Às vezes, quietude chega quando menos esperamos.",
      },
      {
        en: "I didn't realize how much stillness mattered to me.",
        pt: "Eu não percebia o quanto quietude importava para mim.",
      },
      {
        en: "What does stillness look like in real life?",
        pt: "Como seria quietude na vida real?",
      },
    ],
    quote: [
      "I am no bird; and no net ensnares me.",
      "Não sou pássaro algum; e nenhuma rede me prende.",
      "Jane Eyre",
      "Charlotte Brontë",
    ],
  },
  {
    word: "silence",
    translation: "silêncio",
    kind: "substantivo",
    examples: [
      {
        en: "There is more to silence than meets the eye.",
        pt: "Há mais em silêncio do que aparenta.",
      },
      {
        en: "Making space for silence isn't always easy.",
        pt: "Abrir espaço para silêncio nem sempre é fácil.",
      },
      {
        en: "I've been reflecting on the role of silence in my life.",
        pt: "Tenho refletido sobre o papel de silêncio na minha vida.",
      },
    ],
    quote: [
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      "É uma verdade universalmente reconhecida que um homem solteiro, dono de uma boa fortuna, deve estar à procura de uma esposa.",
      "Pride and Prejudice",
      "Jane Austen",
    ],
  },
  {
    word: "light",
    translation: "luz",
    kind: "substantivo",
    examples: [
      {
        en: "A little light can change the way we see things.",
        pt: "Um pouco de luz pode mudar a forma como vemos as coisas.",
      },
      {
        en: "What does light look like in real life?",
        pt: "Como seria luz na vida real?",
      },
      {
        en: "We often discover light in unexpected places.",
        pt: "Muitas vezes descobrimos luz em lugares inesperados.",
      },
    ],
    quote: [
      "We are all in the gutter, but some of us are looking at the stars.",
      "Estamos todos na sarjeta, mas alguns de nós estão olhando para as estrelas.",
      "Lady Windermere’s Fan",
      "Oscar Wilde",
    ],
  },
  {
    word: "shadow",
    translation: "sombra",
    kind: "substantivo",
    examples: [
      {
        en: "I didn't realize how much shadow mattered to me.",
        pt: "Eu não percebia o quanto sombra importava para mim.",
      },
      {
        en: "I've been reflecting on the role of shadow in my life.",
        pt: "Tenho refletido sobre o papel de sombra na minha vida.",
      },
      {
        en: "The conversation brought up the subject of shadow.",
        pt: "A conversa trouxe à tona o tema de sombra.",
      },
    ],
    quote: [
      "Whatever our souls are made of, his and mine are the same.",
      "Seja do que for que nossas almas sejam feitas, a dele e a minha são iguais.",
      "Wuthering Heights",
      "Emily Brontë",
    ],
  },
  {
    word: "color",
    translation: "cor",
    kind: "substantivo",
    examples: [
      {
        en: "Making space for color isn't always easy.",
        pt: "Abrir espaço para cor nem sempre é fácil.",
      },
      {
        en: "We often discover color in unexpected places.",
        pt: "Muitas vezes descobrimos cor em lugares inesperados.",
      },
      {
        en: "It's worth questioning what color means to us.",
        pt: "Vale questionar o que cor significa para nós.",
      },
    ],
    quote: [
      "There is no charm equal to tenderness of heart.",
      "Não há encanto igual à ternura do coração.",
      "Emma",
      "Jane Austen",
    ],
  },
]
const SPECIAL = {
  "2027-09-01": "Que parte de setembro eu posso tornar mais gentil comigo?",
  "2027-09-02":
    "O que costuma me entristecer nesta época e do que preciso quando isso acontece?",
  "2027-09-03": "Que expectativa sobre meu aniversário eu posso soltar?",
  "2027-09-04": "Como gostaria de ser tratada quando estou mais sensível?",
  "2027-09-05": "O que posso fazer hoje sem exigir que meu humor mude?",
  "2027-09-06": "Qual lembrança boa eu gostaria de guardar comigo?",
  "2027-09-07": "Como posso pedir apoio sem precisar explicar tudo?",
  "2027-09-08": "Que limite pode proteger minha energia neste mês?",
  "2027-09-09": "Que pequena alegria consigo perceber agora?",
  "2027-09-10": "O que meu corpo está tentando me comunicar?",
  "2027-09-11":
    "Qual pensamento doloroso não precisa ser tratado como verdade?",
  "2027-09-12": "Que tipo de celebração combina com a minha realidade?",
  "2027-09-13": "Como posso cuidar de mim depois de um dia difícil?",
  "2027-09-14": "Que coisa simples me faz sentir em casa?",
  "2027-09-15": "Qual expectativa alheia eu não preciso carregar?",
  "2027-09-16": "O que eu gostaria que alguém dissesse para mim?",
  "2027-09-17": "Como posso oferecer essas palavras a mim mesma?",
  "2027-09-18": "Qual memória quero criar antes do meu aniversário?",
  "2027-09-19": "O que posso deixar para depois, sem culpa?",
  "2027-09-20": "Que necessidade minha merece atenção?",
  "2027-09-21": "Qual pessoa me ajuda a sentir segurança?",
  "2027-09-22": "Como posso tornar amanhã um pouco mais leve?",
  "2027-09-23": "O que gostaria de fazer apenas por prazer?",
  "2027-09-24": "Que comparação posso abandonar hoje?",
  "2027-09-25": "O que sobrevivi e raramente reconheço?",
  "2027-09-26":
    "Que plano alternativo me acolheria se eu não quiser comemorar?",
  "2027-09-27": "O que quero sentir no meu aniversário, sem obrigatoriedade?",
  "2027-09-28": "Como posso me preparar para o dia seguinte ao aniversário?",
  "2027-09-29": "O que gostaria de lembrar quando setembro terminar?",
  "2027-09-30": "Que gesto de carinho posso deixar preparado para mim?",
  "2027-10-01":
    "O que quero celebrar em mim, independentemente do que este ano trouxe?",
  "2027-10-02":
    "Como posso me acolher depois do meu aniversário, sem cobrar que a tristeza desapareça?",
}
const DAYS = [
    {
      date: "2027-01-01",
      theme: "recomeços",
      word: "começo",
      action: "renovar",
      prompts: [
        "O que recomeços significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-02",
      theme: "limites",
      word: "limite",
      action: "proteger",
      prompts: [
        "O que limites significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-03",
      theme: "coragem",
      word: "coragem",
      action: "enfrentar",
      prompts: [
        "O que coragem significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-04",
      theme: "descanso",
      word: "pausa",
      action: "descansar",
      prompts: [
        "O que descanso significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-05",
      theme: "autoestima",
      word: "valor",
      action: "reconhecer",
      prompts: [
        "O que autoestima significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-06",
      theme: "amizades",
      word: "vínculo",
      action: "aproximar",
      prompts: [
        "O que amizades significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-07",
      theme: "família",
      word: "origem",
      action: "compreender",
      prompts: [
        "O que família significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-08",
      theme: "trabalho",
      word: "propósito",
      action: "construir",
      prompts: [
        "O que trabalho significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-09",
      theme: "dinheiro",
      word: "escolha",
      action: "planejar",
      prompts: [
        "O que dinheiro significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-10",
      theme: "saúde",
      word: "cuidado",
      action: "cuidar",
      prompts: [
        "O que saúde significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-11",
      theme: "criatividade",
      word: "criação",
      action: "inventar",
      prompts: [
        "O que criatividade significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-12",
      theme: "tempo",
      word: "presença",
      action: "priorizar",
      prompts: [
        "O que tempo significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-13",
      theme: "mudanças",
      word: "mudança",
      action: "adaptar",
      prompts: [
        "O que mudanças significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-14",
      theme: "medos",
      word: "medo",
      action: "enfrentar",
      prompts: [
        "O que medos significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-15",
      theme: "alegria",
      word: "alegria",
      action: "celebrar",
      prompts: [
        "O que alegria significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-16",
      theme: "frustração",
      word: "frustração",
      action: "acolher",
      prompts: [
        "O que frustração significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-17",
      theme: "gratidão",
      word: "gratidão",
      action: "agradecer",
      prompts: [
        "O que gratidão significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-18",
      theme: "solidão",
      word: "companhia",
      action: "escutar",
      prompts: [
        "O que solidão significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-19",
      theme: "autonomia",
      word: "autonomia",
      action: "decidir",
      prompts: [
        "O que autonomia significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-20",
      theme: "perdão",
      word: "perdão",
      action: "libertar",
      prompts: [
        "O que perdão significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-21",
      theme: "expectativas",
      word: "expectativa",
      action: "ajustar",
      prompts: [
        "O que expectativas significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-22",
      theme: "corpo",
      word: "corpo",
      action: "escutar",
      prompts: [
        "O que corpo significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-23",
      theme: "hábitos",
      word: "hábito",
      action: "praticar",
      prompts: [
        "O que hábitos significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-24",
      theme: "sonhos",
      word: "sonho",
      action: "imaginar",
      prompts: [
        "O que sonhos significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-25",
      theme: "conflitos",
      word: "conflito",
      action: "dialogar",
      prompts: [
        "O que conflitos significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-26",
      theme: "paciência",
      word: "paciência",
      action: "esperar",
      prompts: [
        "O que paciência significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-27",
      theme: "memórias",
      word: "memória",
      action: "lembrar",
      prompts: [
        "O que memórias significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-28",
      theme: "confiança",
      word: "confiança",
      action: "confiar",
      prompts: [
        "O que confiança significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-29",
      theme: "vulnerabilidade",
      word: "vulnerabilidade",
      action: "expressar",
      prompts: [
        "O que vulnerabilidade significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-30",
      theme: "pertencimento",
      word: "pertencimento",
      action: "conectar",
      prompts: [
        "O que pertencimento significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-01-31",
      theme: "simplicidade",
      word: "simplicidade",
      action: "simplificar",
      prompts: [
        "O que simplicidade significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-01",
      theme: "curiosidade",
      word: "curiosidade",
      action: "explorar",
      prompts: [
        "O que curiosidade significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-02",
      theme: "autenticidade",
      word: "autenticidade",
      action: "assumir",
      prompts: [
        "O que autenticidade significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-03",
      theme: "energia",
      word: "energia",
      action: "preservar",
      prompts: [
        "O que energia significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-04",
      theme: "conquistas",
      word: "conquista",
      action: "valorizar",
      prompts: [
        "O que conquistas significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-05",
      theme: "incerteza",
      word: "incerteza",
      action: "tolerar",
      prompts: [
        "O que incerteza significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-06",
      theme: "generosidade",
      word: "generosidade",
      action: "oferecer",
      prompts: [
        "O que generosidade significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-07",
      theme: "comunicação",
      word: "comunicação",
      action: "conversar",
      prompts: [
        "O que comunicação significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-08",
      theme: "disciplina",
      word: "disciplina",
      action: "persistir",
      prompts: [
        "O que disciplina significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-09",
      theme: "luto",
      word: "saudade",
      action: "acolher",
      prompts: [
        "O que luto significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-10",
      theme: "desejos",
      word: "desejo",
      action: "desejar",
      prompts: [
        "O que desejos significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-11",
      theme: "justiça",
      word: "justiça",
      action: "ponderar",
      prompts: [
        "O que justiça significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-12",
      theme: "diversão",
      word: "diversão",
      action: "brincar",
      prompts: [
        "O que diversão significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-13",
      theme: "organização",
      word: "ordem",
      action: "organizar",
      prompts: [
        "O que organização significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-14",
      theme: "comparação",
      word: "singularidade",
      action: "respeitar",
      prompts: [
        "O que comparação significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-15",
      theme: "afeto",
      word: "afeto",
      action: "demonstrar",
      prompts: [
        "O que afeto significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-16",
      theme: "resiliência",
      word: "resiliência",
      action: "reconstruir",
      prompts: [
        "O que resiliência significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-17",
      theme: "honestidade",
      word: "honestidade",
      action: "admitir",
      prompts: [
        "O que honestidade significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-18",
      theme: "esperança",
      word: "esperança",
      action: "acreditar",
      prompts: [
        "O que esperança significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-19",
      theme: "desapego",
      word: "desapego",
      action: "soltar",
      prompts: [
        "O que desapego significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-20",
      theme: "orgulho",
      word: "orgulho",
      action: "reconhecer",
      prompts: [
        "O que orgulho significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-21",
      theme: "compaixão",
      word: "compaixão",
      action: "gentileza",
      prompts: [
        "O que compaixão significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-22",
      theme: "fechamento",
      word: "síntese",
      action: "encerrar",
      prompts: [
        "O que fechamento significa na minha vida hoje?",
        "Onde percebi esse tema no meu dia?",
        "Qual pensamento sobre isso merece revisão?",
        "Que pequena atitude posso tomar?",
        "O que quero levar para amanhã?",
      ],
    },
    {
      date: "2027-02-23",
      theme: "recomeços",
      word: "começo",
      action: "renovar",
      prompts: [
        "Qual lembrança me vem quando penso em recomeços?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-02-24",
      theme: "limites",
      word: "limite",
      action: "proteger",
      prompts: [
        "Qual lembrança me vem quando penso em limites?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-02-25",
      theme: "coragem",
      word: "coragem",
      action: "enfrentar",
      prompts: [
        "Qual lembrança me vem quando penso em coragem?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-02-26",
      theme: "descanso",
      word: "pausa",
      action: "descansar",
      prompts: [
        "Qual lembrança me vem quando penso em descanso?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-02-27",
      theme: "autoestima",
      word: "valor",
      action: "reconhecer",
      prompts: [
        "Qual lembrança me vem quando penso em autoestima?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-02-28",
      theme: "amizades",
      word: "vínculo",
      action: "aproximar",
      prompts: [
        "Qual lembrança me vem quando penso em amizades?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-01",
      theme: "família",
      word: "origem",
      action: "compreender",
      prompts: [
        "Qual lembrança me vem quando penso em família?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-02",
      theme: "trabalho",
      word: "propósito",
      action: "construir",
      prompts: [
        "Qual lembrança me vem quando penso em trabalho?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-03",
      theme: "dinheiro",
      word: "escolha",
      action: "planejar",
      prompts: [
        "Qual lembrança me vem quando penso em dinheiro?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-04",
      theme: "saúde",
      word: "cuidado",
      action: "cuidar",
      prompts: [
        "Qual lembrança me vem quando penso em saúde?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-05",
      theme: "criatividade",
      word: "criação",
      action: "inventar",
      prompts: [
        "Qual lembrança me vem quando penso em criatividade?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-06",
      theme: "tempo",
      word: "presença",
      action: "priorizar",
      prompts: [
        "Qual lembrança me vem quando penso em tempo?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-07",
      theme: "mudanças",
      word: "mudança",
      action: "adaptar",
      prompts: [
        "Qual lembrança me vem quando penso em mudanças?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-08",
      theme: "medos",
      word: "medo",
      action: "enfrentar",
      prompts: [
        "Qual lembrança me vem quando penso em medos?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-09",
      theme: "alegria",
      word: "alegria",
      action: "celebrar",
      prompts: [
        "Qual lembrança me vem quando penso em alegria?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-10",
      theme: "frustração",
      word: "frustração",
      action: "acolher",
      prompts: [
        "Qual lembrança me vem quando penso em frustração?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-11",
      theme: "gratidão",
      word: "gratidão",
      action: "agradecer",
      prompts: [
        "Qual lembrança me vem quando penso em gratidão?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-12",
      theme: "solidão",
      word: "companhia",
      action: "escutar",
      prompts: [
        "Qual lembrança me vem quando penso em solidão?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-13",
      theme: "autonomia",
      word: "autonomia",
      action: "decidir",
      prompts: [
        "Qual lembrança me vem quando penso em autonomia?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-14",
      theme: "perdão",
      word: "perdão",
      action: "libertar",
      prompts: [
        "Qual lembrança me vem quando penso em perdão?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-15",
      theme: "expectativas",
      word: "expectativa",
      action: "ajustar",
      prompts: [
        "Qual lembrança me vem quando penso em expectativas?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-16",
      theme: "corpo",
      word: "corpo",
      action: "escutar",
      prompts: [
        "Qual lembrança me vem quando penso em corpo?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-17",
      theme: "hábitos",
      word: "hábito",
      action: "praticar",
      prompts: [
        "Qual lembrança me vem quando penso em hábitos?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-18",
      theme: "sonhos",
      word: "sonho",
      action: "imaginar",
      prompts: [
        "Qual lembrança me vem quando penso em sonhos?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-19",
      theme: "conflitos",
      word: "conflito",
      action: "dialogar",
      prompts: [
        "Qual lembrança me vem quando penso em conflitos?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-20",
      theme: "paciência",
      word: "paciência",
      action: "esperar",
      prompts: [
        "Qual lembrança me vem quando penso em paciência?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-21",
      theme: "memórias",
      word: "memória",
      action: "lembrar",
      prompts: [
        "Qual lembrança me vem quando penso em memórias?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-22",
      theme: "confiança",
      word: "confiança",
      action: "confiar",
      prompts: [
        "Qual lembrança me vem quando penso em confiança?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-23",
      theme: "vulnerabilidade",
      word: "vulnerabilidade",
      action: "expressar",
      prompts: [
        "Qual lembrança me vem quando penso em vulnerabilidade?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-24",
      theme: "pertencimento",
      word: "pertencimento",
      action: "conectar",
      prompts: [
        "Qual lembrança me vem quando penso em pertencimento?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-25",
      theme: "simplicidade",
      word: "simplicidade",
      action: "simplificar",
      prompts: [
        "Qual lembrança me vem quando penso em simplicidade?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-26",
      theme: "curiosidade",
      word: "curiosidade",
      action: "explorar",
      prompts: [
        "Qual lembrança me vem quando penso em curiosidade?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-27",
      theme: "autenticidade",
      word: "autenticidade",
      action: "assumir",
      prompts: [
        "Qual lembrança me vem quando penso em autenticidade?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-28",
      theme: "energia",
      word: "energia",
      action: "preservar",
      prompts: [
        "Qual lembrança me vem quando penso em energia?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-29",
      theme: "conquistas",
      word: "conquista",
      action: "valorizar",
      prompts: [
        "Qual lembrança me vem quando penso em conquistas?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-30",
      theme: "incerteza",
      word: "incerteza",
      action: "tolerar",
      prompts: [
        "Qual lembrança me vem quando penso em incerteza?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-03-31",
      theme: "generosidade",
      word: "generosidade",
      action: "oferecer",
      prompts: [
        "Qual lembrança me vem quando penso em generosidade?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-04-01",
      theme: "comunicação",
      word: "comunicação",
      action: "conversar",
      prompts: [
        "Qual lembrança me vem quando penso em comunicação?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-04-02",
      theme: "disciplina",
      word: "disciplina",
      action: "persistir",
      prompts: [
        "Qual lembrança me vem quando penso em disciplina?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-04-03",
      theme: "luto",
      word: "saudade",
      action: "acolher",
      prompts: [
        "Qual lembrança me vem quando penso em luto?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-04-04",
      theme: "desejos",
      word: "desejo",
      action: "desejar",
      prompts: [
        "Qual lembrança me vem quando penso em desejos?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-04-05",
      theme: "justiça",
      word: "justiça",
      action: "ponderar",
      prompts: [
        "Qual lembrança me vem quando penso em justiça?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-04-06",
      theme: "diversão",
      word: "diversão",
      action: "brincar",
      prompts: [
        "Qual lembrança me vem quando penso em diversão?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-04-07",
      theme: "organização",
      word: "ordem",
      action: "organizar",
      prompts: [
        "Qual lembrança me vem quando penso em organização?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-04-08",
      theme: "comparação",
      word: "singularidade",
      action: "respeitar",
      prompts: [
        "Qual lembrança me vem quando penso em comparação?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-04-09",
      theme: "afeto",
      word: "afeto",
      action: "demonstrar",
      prompts: [
        "Qual lembrança me vem quando penso em afeto?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-04-10",
      theme: "resiliência",
      word: "resiliência",
      action: "reconstruir",
      prompts: [
        "Qual lembrança me vem quando penso em resiliência?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-04-11",
      theme: "honestidade",
      word: "honestidade",
      action: "admitir",
      prompts: [
        "Qual lembrança me vem quando penso em honestidade?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-04-12",
      theme: "esperança",
      word: "esperança",
      action: "acreditar",
      prompts: [
        "Qual lembrança me vem quando penso em esperança?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-04-13",
      theme: "desapego",
      word: "desapego",
      action: "soltar",
      prompts: [
        "Qual lembrança me vem quando penso em desapego?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-04-14",
      theme: "orgulho",
      word: "orgulho",
      action: "reconhecer",
      prompts: [
        "Qual lembrança me vem quando penso em orgulho?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-04-15",
      theme: "compaixão",
      word: "compaixão",
      action: "gentileza",
      prompts: [
        "Qual lembrança me vem quando penso em compaixão?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-04-16",
      theme: "fechamento",
      word: "síntese",
      action: "encerrar",
      prompts: [
        "Qual lembrança me vem quando penso em fechamento?",
        "Que emoção apareceu junto dela?",
        "O que essa lembrança ainda me ensina?",
        "Como posso me acolher diante disso?",
        "O que merece ser escrito sem censura?",
      ],
    },
    {
      date: "2027-04-17",
      theme: "recomeços",
      word: "começo",
      action: "renovar",
      prompts: [
        "Como tenho lidado com recomeços ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-04-18",
      theme: "limites",
      word: "limite",
      action: "proteger",
      prompts: [
        "Como tenho lidado com limites ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-04-19",
      theme: "coragem",
      word: "coragem",
      action: "enfrentar",
      prompts: [
        "Como tenho lidado com coragem ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-04-20",
      theme: "descanso",
      word: "pausa",
      action: "descansar",
      prompts: [
        "Como tenho lidado com descanso ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-04-21",
      theme: "autoestima",
      word: "valor",
      action: "reconhecer",
      prompts: [
        "Como tenho lidado com autoestima ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-04-22",
      theme: "amizades",
      word: "vínculo",
      action: "aproximar",
      prompts: [
        "Como tenho lidado com amizades ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-04-23",
      theme: "família",
      word: "origem",
      action: "compreender",
      prompts: [
        "Como tenho lidado com família ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-04-24",
      theme: "trabalho",
      word: "propósito",
      action: "construir",
      prompts: [
        "Como tenho lidado com trabalho ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-04-25",
      theme: "dinheiro",
      word: "escolha",
      action: "planejar",
      prompts: [
        "Como tenho lidado com dinheiro ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-04-26",
      theme: "saúde",
      word: "cuidado",
      action: "cuidar",
      prompts: [
        "Como tenho lidado com saúde ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-04-27",
      theme: "criatividade",
      word: "criação",
      action: "inventar",
      prompts: [
        "Como tenho lidado com criatividade ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-04-28",
      theme: "tempo",
      word: "presença",
      action: "priorizar",
      prompts: [
        "Como tenho lidado com tempo ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-04-29",
      theme: "mudanças",
      word: "mudança",
      action: "adaptar",
      prompts: [
        "Como tenho lidado com mudanças ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-04-30",
      theme: "medos",
      word: "medo",
      action: "enfrentar",
      prompts: [
        "Como tenho lidado com medos ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-01",
      theme: "alegria",
      word: "alegria",
      action: "celebrar",
      prompts: [
        "Como tenho lidado com alegria ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-02",
      theme: "frustração",
      word: "frustração",
      action: "acolher",
      prompts: [
        "Como tenho lidado com frustração ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-03",
      theme: "gratidão",
      word: "gratidão",
      action: "agradecer",
      prompts: [
        "Como tenho lidado com gratidão ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-04",
      theme: "solidão",
      word: "companhia",
      action: "escutar",
      prompts: [
        "Como tenho lidado com solidão ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-05",
      theme: "autonomia",
      word: "autonomia",
      action: "decidir",
      prompts: [
        "Como tenho lidado com autonomia ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-06",
      theme: "perdão",
      word: "perdão",
      action: "libertar",
      prompts: [
        "Como tenho lidado com perdão ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-07",
      theme: "expectativas",
      word: "expectativa",
      action: "ajustar",
      prompts: [
        "Como tenho lidado com expectativas ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-08",
      theme: "corpo",
      word: "corpo",
      action: "escutar",
      prompts: [
        "Como tenho lidado com corpo ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-09",
      theme: "hábitos",
      word: "hábito",
      action: "praticar",
      prompts: [
        "Como tenho lidado com hábitos ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-10",
      theme: "sonhos",
      word: "sonho",
      action: "imaginar",
      prompts: [
        "Como tenho lidado com sonhos ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-11",
      theme: "conflitos",
      word: "conflito",
      action: "dialogar",
      prompts: [
        "Como tenho lidado com conflitos ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-12",
      theme: "paciência",
      word: "paciência",
      action: "esperar",
      prompts: [
        "Como tenho lidado com paciência ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-13",
      theme: "memórias",
      word: "memória",
      action: "lembrar",
      prompts: [
        "Como tenho lidado com memórias ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-14",
      theme: "confiança",
      word: "confiança",
      action: "confiar",
      prompts: [
        "Como tenho lidado com confiança ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-15",
      theme: "vulnerabilidade",
      word: "vulnerabilidade",
      action: "expressar",
      prompts: [
        "Como tenho lidado com vulnerabilidade ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-16",
      theme: "pertencimento",
      word: "pertencimento",
      action: "conectar",
      prompts: [
        "Como tenho lidado com pertencimento ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-17",
      theme: "simplicidade",
      word: "simplicidade",
      action: "simplificar",
      prompts: [
        "Como tenho lidado com simplicidade ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-18",
      theme: "curiosidade",
      word: "curiosidade",
      action: "explorar",
      prompts: [
        "Como tenho lidado com curiosidade ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-19",
      theme: "autenticidade",
      word: "autenticidade",
      action: "assumir",
      prompts: [
        "Como tenho lidado com autenticidade ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-20",
      theme: "energia",
      word: "energia",
      action: "preservar",
      prompts: [
        "Como tenho lidado com energia ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-21",
      theme: "conquistas",
      word: "conquista",
      action: "valorizar",
      prompts: [
        "Como tenho lidado com conquistas ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-22",
      theme: "incerteza",
      word: "incerteza",
      action: "tolerar",
      prompts: [
        "Como tenho lidado com incerteza ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-23",
      theme: "generosidade",
      word: "generosidade",
      action: "oferecer",
      prompts: [
        "Como tenho lidado com generosidade ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-24",
      theme: "comunicação",
      word: "comunicação",
      action: "conversar",
      prompts: [
        "Como tenho lidado com comunicação ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-25",
      theme: "disciplina",
      word: "disciplina",
      action: "persistir",
      prompts: [
        "Como tenho lidado com disciplina ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-26",
      theme: "luto",
      word: "saudade",
      action: "acolher",
      prompts: [
        "Como tenho lidado com luto ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-27",
      theme: "desejos",
      word: "desejo",
      action: "desejar",
      prompts: [
        "Como tenho lidado com desejos ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-28",
      theme: "justiça",
      word: "justiça",
      action: "ponderar",
      prompts: [
        "Como tenho lidado com justiça ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-29",
      theme: "diversão",
      word: "diversão",
      action: "brincar",
      prompts: [
        "Como tenho lidado com diversão ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-30",
      theme: "organização",
      word: "ordem",
      action: "organizar",
      prompts: [
        "Como tenho lidado com organização ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-05-31",
      theme: "comparação",
      word: "singularidade",
      action: "respeitar",
      prompts: [
        "Como tenho lidado com comparação ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-06-01",
      theme: "afeto",
      word: "afeto",
      action: "demonstrar",
      prompts: [
        "Como tenho lidado com afeto ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-06-02",
      theme: "resiliência",
      word: "resiliência",
      action: "reconstruir",
      prompts: [
        "Como tenho lidado com resiliência ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-06-03",
      theme: "honestidade",
      word: "honestidade",
      action: "admitir",
      prompts: [
        "Como tenho lidado com honestidade ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-06-04",
      theme: "esperança",
      word: "esperança",
      action: "acreditar",
      prompts: [
        "Como tenho lidado com esperança ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-06-05",
      theme: "desapego",
      word: "desapego",
      action: "soltar",
      prompts: [
        "Como tenho lidado com desapego ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-06-06",
      theme: "orgulho",
      word: "orgulho",
      action: "reconhecer",
      prompts: [
        "Como tenho lidado com orgulho ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-06-07",
      theme: "compaixão",
      word: "compaixão",
      action: "gentileza",
      prompts: [
        "Como tenho lidado com compaixão ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-06-08",
      theme: "fechamento",
      word: "síntese",
      action: "encerrar",
      prompts: [
        "Como tenho lidado com fechamento ultimamente?",
        "Que padrão consigo identificar?",
        "O que está sob meu controle?",
        "Qual alternativa ainda não experimentei?",
        "O que seria um avanço possível?",
      ],
    },
    {
      date: "2027-06-09",
      theme: "recomeços",
      word: "começo",
      action: "renovar",
      prompts: [
        "Que pessoa ou situação me faz pensar em recomeços?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-06-10",
      theme: "limites",
      word: "limite",
      action: "proteger",
      prompts: [
        "Que pessoa ou situação me faz pensar em limites?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-06-11",
      theme: "coragem",
      word: "coragem",
      action: "enfrentar",
      prompts: [
        "Que pessoa ou situação me faz pensar em coragem?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-06-12",
      theme: "descanso",
      word: "pausa",
      action: "descansar",
      prompts: [
        "Que pessoa ou situação me faz pensar em descanso?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-06-13",
      theme: "autoestima",
      word: "valor",
      action: "reconhecer",
      prompts: [
        "Que pessoa ou situação me faz pensar em autoestima?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-06-14",
      theme: "amizades",
      word: "vínculo",
      action: "aproximar",
      prompts: [
        "Que pessoa ou situação me faz pensar em amizades?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-06-15",
      theme: "família",
      word: "origem",
      action: "compreender",
      prompts: [
        "Que pessoa ou situação me faz pensar em família?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-06-16",
      theme: "trabalho",
      word: "propósito",
      action: "construir",
      prompts: [
        "Que pessoa ou situação me faz pensar em trabalho?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-06-17",
      theme: "dinheiro",
      word: "escolha",
      action: "planejar",
      prompts: [
        "Que pessoa ou situação me faz pensar em dinheiro?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-06-18",
      theme: "saúde",
      word: "cuidado",
      action: "cuidar",
      prompts: [
        "Que pessoa ou situação me faz pensar em saúde?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-06-19",
      theme: "criatividade",
      word: "criação",
      action: "inventar",
      prompts: [
        "Que pessoa ou situação me faz pensar em criatividade?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-06-20",
      theme: "tempo",
      word: "presença",
      action: "priorizar",
      prompts: [
        "Que pessoa ou situação me faz pensar em tempo?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-06-21",
      theme: "mudanças",
      word: "mudança",
      action: "adaptar",
      prompts: [
        "Que pessoa ou situação me faz pensar em mudanças?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-06-22",
      theme: "medos",
      word: "medo",
      action: "enfrentar",
      prompts: [
        "Que pessoa ou situação me faz pensar em medos?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-06-23",
      theme: "alegria",
      word: "alegria",
      action: "celebrar",
      prompts: [
        "Que pessoa ou situação me faz pensar em alegria?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-06-24",
      theme: "frustração",
      word: "frustração",
      action: "acolher",
      prompts: [
        "Que pessoa ou situação me faz pensar em frustração?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-06-25",
      theme: "gratidão",
      word: "gratidão",
      action: "agradecer",
      prompts: [
        "Que pessoa ou situação me faz pensar em gratidão?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-06-26",
      theme: "solidão",
      word: "companhia",
      action: "escutar",
      prompts: [
        "Que pessoa ou situação me faz pensar em solidão?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-06-27",
      theme: "autonomia",
      word: "autonomia",
      action: "decidir",
      prompts: [
        "Que pessoa ou situação me faz pensar em autonomia?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-06-28",
      theme: "perdão",
      word: "perdão",
      action: "libertar",
      prompts: [
        "Que pessoa ou situação me faz pensar em perdão?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-06-29",
      theme: "expectativas",
      word: "expectativa",
      action: "ajustar",
      prompts: [
        "Que pessoa ou situação me faz pensar em expectativas?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-06-30",
      theme: "corpo",
      word: "corpo",
      action: "escutar",
      prompts: [
        "Que pessoa ou situação me faz pensar em corpo?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-01",
      theme: "hábitos",
      word: "hábito",
      action: "praticar",
      prompts: [
        "Que pessoa ou situação me faz pensar em hábitos?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-02",
      theme: "sonhos",
      word: "sonho",
      action: "imaginar",
      prompts: [
        "Que pessoa ou situação me faz pensar em sonhos?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-03",
      theme: "conflitos",
      word: "conflito",
      action: "dialogar",
      prompts: [
        "Que pessoa ou situação me faz pensar em conflitos?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-04",
      theme: "paciência",
      word: "paciência",
      action: "esperar",
      prompts: [
        "Que pessoa ou situação me faz pensar em paciência?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-05",
      theme: "memórias",
      word: "memória",
      action: "lembrar",
      prompts: [
        "Que pessoa ou situação me faz pensar em memórias?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-06",
      theme: "confiança",
      word: "confiança",
      action: "confiar",
      prompts: [
        "Que pessoa ou situação me faz pensar em confiança?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-07",
      theme: "vulnerabilidade",
      word: "vulnerabilidade",
      action: "expressar",
      prompts: [
        "Que pessoa ou situação me faz pensar em vulnerabilidade?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-08",
      theme: "pertencimento",
      word: "pertencimento",
      action: "conectar",
      prompts: [
        "Que pessoa ou situação me faz pensar em pertencimento?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-09",
      theme: "simplicidade",
      word: "simplicidade",
      action: "simplificar",
      prompts: [
        "Que pessoa ou situação me faz pensar em simplicidade?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-10",
      theme: "curiosidade",
      word: "curiosidade",
      action: "explorar",
      prompts: [
        "Que pessoa ou situação me faz pensar em curiosidade?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-11",
      theme: "autenticidade",
      word: "autenticidade",
      action: "assumir",
      prompts: [
        "Que pessoa ou situação me faz pensar em autenticidade?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-12",
      theme: "energia",
      word: "energia",
      action: "preservar",
      prompts: [
        "Que pessoa ou situação me faz pensar em energia?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-13",
      theme: "conquistas",
      word: "conquista",
      action: "valorizar",
      prompts: [
        "Que pessoa ou situação me faz pensar em conquistas?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-14",
      theme: "incerteza",
      word: "incerteza",
      action: "tolerar",
      prompts: [
        "Que pessoa ou situação me faz pensar em incerteza?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-15",
      theme: "generosidade",
      word: "generosidade",
      action: "oferecer",
      prompts: [
        "Que pessoa ou situação me faz pensar em generosidade?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-16",
      theme: "comunicação",
      word: "comunicação",
      action: "conversar",
      prompts: [
        "Que pessoa ou situação me faz pensar em comunicação?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-17",
      theme: "disciplina",
      word: "disciplina",
      action: "persistir",
      prompts: [
        "Que pessoa ou situação me faz pensar em disciplina?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-18",
      theme: "luto",
      word: "saudade",
      action: "acolher",
      prompts: [
        "Que pessoa ou situação me faz pensar em luto?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-19",
      theme: "desejos",
      word: "desejo",
      action: "desejar",
      prompts: [
        "Que pessoa ou situação me faz pensar em desejos?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-20",
      theme: "justiça",
      word: "justiça",
      action: "ponderar",
      prompts: [
        "Que pessoa ou situação me faz pensar em justiça?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-21",
      theme: "diversão",
      word: "diversão",
      action: "brincar",
      prompts: [
        "Que pessoa ou situação me faz pensar em diversão?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-22",
      theme: "organização",
      word: "ordem",
      action: "organizar",
      prompts: [
        "Que pessoa ou situação me faz pensar em organização?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-23",
      theme: "comparação",
      word: "singularidade",
      action: "respeitar",
      prompts: [
        "Que pessoa ou situação me faz pensar em comparação?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-24",
      theme: "afeto",
      word: "afeto",
      action: "demonstrar",
      prompts: [
        "Que pessoa ou situação me faz pensar em afeto?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-25",
      theme: "resiliência",
      word: "resiliência",
      action: "reconstruir",
      prompts: [
        "Que pessoa ou situação me faz pensar em resiliência?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-26",
      theme: "honestidade",
      word: "honestidade",
      action: "admitir",
      prompts: [
        "Que pessoa ou situação me faz pensar em honestidade?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-27",
      theme: "esperança",
      word: "esperança",
      action: "acreditar",
      prompts: [
        "Que pessoa ou situação me faz pensar em esperança?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-28",
      theme: "desapego",
      word: "desapego",
      action: "soltar",
      prompts: [
        "Que pessoa ou situação me faz pensar em desapego?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-29",
      theme: "orgulho",
      word: "orgulho",
      action: "reconhecer",
      prompts: [
        "Que pessoa ou situação me faz pensar em orgulho?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-30",
      theme: "compaixão",
      word: "compaixão",
      action: "gentileza",
      prompts: [
        "Que pessoa ou situação me faz pensar em compaixão?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-07-31",
      theme: "fechamento",
      word: "síntese",
      action: "encerrar",
      prompts: [
        "Que pessoa ou situação me faz pensar em fechamento?",
        "Como me sinto nessa relação ou situação?",
        "Que necessidade minha aparece aqui?",
        "O que posso comunicar com clareza?",
        "Que limite ou aproximação faria sentido?",
      ],
    },
    {
      date: "2027-08-01",
      theme: "recomeços",
      word: "começo",
      action: "renovar",
      prompts: [
        "O que gostaria de entender melhor sobre recomeços?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-02",
      theme: "limites",
      word: "limite",
      action: "proteger",
      prompts: [
        "O que gostaria de entender melhor sobre limites?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-03",
      theme: "coragem",
      word: "coragem",
      action: "enfrentar",
      prompts: [
        "O que gostaria de entender melhor sobre coragem?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-04",
      theme: "descanso",
      word: "pausa",
      action: "descansar",
      prompts: [
        "O que gostaria de entender melhor sobre descanso?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-05",
      theme: "autoestima",
      word: "valor",
      action: "reconhecer",
      prompts: [
        "O que gostaria de entender melhor sobre autoestima?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-06",
      theme: "amizades",
      word: "vínculo",
      action: "aproximar",
      prompts: [
        "O que gostaria de entender melhor sobre amizades?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-07",
      theme: "família",
      word: "origem",
      action: "compreender",
      prompts: [
        "O que gostaria de entender melhor sobre família?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-08",
      theme: "trabalho",
      word: "propósito",
      action: "construir",
      prompts: [
        "O que gostaria de entender melhor sobre trabalho?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-09",
      theme: "dinheiro",
      word: "escolha",
      action: "planejar",
      prompts: [
        "O que gostaria de entender melhor sobre dinheiro?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-10",
      theme: "saúde",
      word: "cuidado",
      action: "cuidar",
      prompts: [
        "O que gostaria de entender melhor sobre saúde?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-11",
      theme: "criatividade",
      word: "criação",
      action: "inventar",
      prompts: [
        "O que gostaria de entender melhor sobre criatividade?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-12",
      theme: "tempo",
      word: "presença",
      action: "priorizar",
      prompts: [
        "O que gostaria de entender melhor sobre tempo?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-13",
      theme: "mudanças",
      word: "mudança",
      action: "adaptar",
      prompts: [
        "O que gostaria de entender melhor sobre mudanças?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-14",
      theme: "medos",
      word: "medo",
      action: "enfrentar",
      prompts: [
        "O que gostaria de entender melhor sobre medos?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-15",
      theme: "alegria",
      word: "alegria",
      action: "celebrar",
      prompts: [
        "O que gostaria de entender melhor sobre alegria?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-16",
      theme: "frustração",
      word: "frustração",
      action: "acolher",
      prompts: [
        "O que gostaria de entender melhor sobre frustração?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-17",
      theme: "gratidão",
      word: "gratidão",
      action: "agradecer",
      prompts: [
        "O que gostaria de entender melhor sobre gratidão?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-18",
      theme: "solidão",
      word: "companhia",
      action: "escutar",
      prompts: [
        "O que gostaria de entender melhor sobre solidão?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-19",
      theme: "autonomia",
      word: "autonomia",
      action: "decidir",
      prompts: [
        "O que gostaria de entender melhor sobre autonomia?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-20",
      theme: "perdão",
      word: "perdão",
      action: "libertar",
      prompts: [
        "O que gostaria de entender melhor sobre perdão?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-21",
      theme: "expectativas",
      word: "expectativa",
      action: "ajustar",
      prompts: [
        "O que gostaria de entender melhor sobre expectativas?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-22",
      theme: "corpo",
      word: "corpo",
      action: "escutar",
      prompts: [
        "O que gostaria de entender melhor sobre corpo?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-23",
      theme: "hábitos",
      word: "hábito",
      action: "praticar",
      prompts: [
        "O que gostaria de entender melhor sobre hábitos?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-24",
      theme: "sonhos",
      word: "sonho",
      action: "imaginar",
      prompts: [
        "O que gostaria de entender melhor sobre sonhos?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-25",
      theme: "conflitos",
      word: "conflito",
      action: "dialogar",
      prompts: [
        "O que gostaria de entender melhor sobre conflitos?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-26",
      theme: "paciência",
      word: "paciência",
      action: "esperar",
      prompts: [
        "O que gostaria de entender melhor sobre paciência?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-27",
      theme: "memórias",
      word: "memória",
      action: "lembrar",
      prompts: [
        "O que gostaria de entender melhor sobre memórias?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-28",
      theme: "confiança",
      word: "confiança",
      action: "confiar",
      prompts: [
        "O que gostaria de entender melhor sobre confiança?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-29",
      theme: "vulnerabilidade",
      word: "vulnerabilidade",
      action: "expressar",
      prompts: [
        "O que gostaria de entender melhor sobre vulnerabilidade?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-30",
      theme: "pertencimento",
      word: "pertencimento",
      action: "conectar",
      prompts: [
        "O que gostaria de entender melhor sobre pertencimento?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-08-31",
      theme: "simplicidade",
      word: "simplicidade",
      action: "simplificar",
      prompts: [
        "O que gostaria de entender melhor sobre simplicidade?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-01",
      theme: "curiosidade",
      word: "curiosidade",
      action: "explorar",
      prompts: [
        "O que gostaria de entender melhor sobre curiosidade?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-02",
      theme: "autenticidade",
      word: "autenticidade",
      action: "assumir",
      prompts: [
        "O que gostaria de entender melhor sobre autenticidade?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-03",
      theme: "energia",
      word: "energia",
      action: "preservar",
      prompts: [
        "O que gostaria de entender melhor sobre energia?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-04",
      theme: "conquistas",
      word: "conquista",
      action: "valorizar",
      prompts: [
        "O que gostaria de entender melhor sobre conquistas?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-05",
      theme: "incerteza",
      word: "incerteza",
      action: "tolerar",
      prompts: [
        "O que gostaria de entender melhor sobre incerteza?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-06",
      theme: "generosidade",
      word: "generosidade",
      action: "oferecer",
      prompts: [
        "O que gostaria de entender melhor sobre generosidade?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-07",
      theme: "comunicação",
      word: "comunicação",
      action: "conversar",
      prompts: [
        "O que gostaria de entender melhor sobre comunicação?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-08",
      theme: "disciplina",
      word: "disciplina",
      action: "persistir",
      prompts: [
        "O que gostaria de entender melhor sobre disciplina?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-09",
      theme: "luto",
      word: "saudade",
      action: "acolher",
      prompts: [
        "O que gostaria de entender melhor sobre luto?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-10",
      theme: "desejos",
      word: "desejo",
      action: "desejar",
      prompts: [
        "O que gostaria de entender melhor sobre desejos?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-11",
      theme: "justiça",
      word: "justiça",
      action: "ponderar",
      prompts: [
        "O que gostaria de entender melhor sobre justiça?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-12",
      theme: "diversão",
      word: "diversão",
      action: "brincar",
      prompts: [
        "O que gostaria de entender melhor sobre diversão?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-13",
      theme: "organização",
      word: "ordem",
      action: "organizar",
      prompts: [
        "O que gostaria de entender melhor sobre organização?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-14",
      theme: "comparação",
      word: "singularidade",
      action: "respeitar",
      prompts: [
        "O que gostaria de entender melhor sobre comparação?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-15",
      theme: "afeto",
      word: "afeto",
      action: "demonstrar",
      prompts: [
        "O que gostaria de entender melhor sobre afeto?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-16",
      theme: "resiliência",
      word: "resiliência",
      action: "reconstruir",
      prompts: [
        "O que gostaria de entender melhor sobre resiliência?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-17",
      theme: "honestidade",
      word: "honestidade",
      action: "admitir",
      prompts: [
        "O que gostaria de entender melhor sobre honestidade?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-18",
      theme: "esperança",
      word: "esperança",
      action: "acreditar",
      prompts: [
        "O que gostaria de entender melhor sobre esperança?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-19",
      theme: "desapego",
      word: "desapego",
      action: "soltar",
      prompts: [
        "O que gostaria de entender melhor sobre desapego?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-20",
      theme: "orgulho",
      word: "orgulho",
      action: "reconhecer",
      prompts: [
        "O que gostaria de entender melhor sobre orgulho?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-21",
      theme: "compaixão",
      word: "compaixão",
      action: "gentileza",
      prompts: [
        "O que gostaria de entender melhor sobre compaixão?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-22",
      theme: "fechamento",
      word: "síntese",
      action: "encerrar",
      prompts: [
        "O que gostaria de entender melhor sobre fechamento?",
        "Qual pergunta posso levar à terapia?",
        "Que resposta já encontro em mim?",
        "Que ação combina com o que descobri?",
        "O que não preciso resolver agora?",
      ],
    },
    {
      date: "2027-09-23",
      theme: "recomeços",
      word: "começo",
      action: "renovar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo recomeços?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-09-24",
      theme: "limites",
      word: "limite",
      action: "proteger",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo limites?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-09-25",
      theme: "coragem",
      word: "coragem",
      action: "enfrentar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo coragem?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-09-26",
      theme: "descanso",
      word: "pausa",
      action: "descansar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo descanso?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-09-27",
      theme: "autoestima",
      word: "valor",
      action: "reconhecer",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo autoestima?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-09-28",
      theme: "amizades",
      word: "vínculo",
      action: "aproximar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo amizades?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-09-29",
      theme: "família",
      word: "origem",
      action: "compreender",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo família?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-09-30",
      theme: "trabalho",
      word: "propósito",
      action: "construir",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo trabalho?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-01",
      theme: "dinheiro",
      word: "escolha",
      action: "planejar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo dinheiro?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-02",
      theme: "saúde",
      word: "cuidado",
      action: "cuidar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo saúde?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-03",
      theme: "criatividade",
      word: "criação",
      action: "inventar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo criatividade?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-04",
      theme: "tempo",
      word: "presença",
      action: "priorizar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo tempo?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-05",
      theme: "mudanças",
      word: "mudança",
      action: "adaptar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo mudanças?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-06",
      theme: "medos",
      word: "medo",
      action: "enfrentar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo medos?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-07",
      theme: "alegria",
      word: "alegria",
      action: "celebrar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo alegria?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-08",
      theme: "frustração",
      word: "frustração",
      action: "acolher",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo frustração?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-09",
      theme: "gratidão",
      word: "gratidão",
      action: "agradecer",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo gratidão?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-10",
      theme: "solidão",
      word: "companhia",
      action: "escutar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo solidão?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-11",
      theme: "autonomia",
      word: "autonomia",
      action: "decidir",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo autonomia?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-12",
      theme: "perdão",
      word: "perdão",
      action: "libertar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo perdão?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-13",
      theme: "expectativas",
      word: "expectativa",
      action: "ajustar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo expectativas?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-14",
      theme: "corpo",
      word: "corpo",
      action: "escutar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo corpo?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-15",
      theme: "hábitos",
      word: "hábito",
      action: "praticar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo hábitos?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-16",
      theme: "sonhos",
      word: "sonho",
      action: "imaginar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo sonhos?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-17",
      theme: "conflitos",
      word: "conflito",
      action: "dialogar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo conflitos?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-18",
      theme: "paciência",
      word: "paciência",
      action: "esperar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo paciência?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-19",
      theme: "memórias",
      word: "memória",
      action: "lembrar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo memórias?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-20",
      theme: "confiança",
      word: "confiança",
      action: "confiar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo confiança?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-21",
      theme: "vulnerabilidade",
      word: "vulnerabilidade",
      action: "expressar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo vulnerabilidade?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-22",
      theme: "pertencimento",
      word: "pertencimento",
      action: "conectar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo pertencimento?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-23",
      theme: "simplicidade",
      word: "simplicidade",
      action: "simplificar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo simplicidade?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-24",
      theme: "curiosidade",
      word: "curiosidade",
      action: "explorar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo curiosidade?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-25",
      theme: "autenticidade",
      word: "autenticidade",
      action: "assumir",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo autenticidade?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-26",
      theme: "energia",
      word: "energia",
      action: "preservar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo energia?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-27",
      theme: "conquistas",
      word: "conquista",
      action: "valorizar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo conquistas?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-28",
      theme: "incerteza",
      word: "incerteza",
      action: "tolerar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo incerteza?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-29",
      theme: "generosidade",
      word: "generosidade",
      action: "oferecer",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo generosidade?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-30",
      theme: "comunicação",
      word: "comunicação",
      action: "conversar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo comunicação?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-10-31",
      theme: "disciplina",
      word: "disciplina",
      action: "persistir",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo disciplina?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-11-01",
      theme: "luto",
      word: "saudade",
      action: "acolher",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo luto?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-11-02",
      theme: "desejos",
      word: "desejo",
      action: "desejar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo desejos?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-11-03",
      theme: "justiça",
      word: "justiça",
      action: "ponderar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo justiça?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-11-04",
      theme: "diversão",
      word: "diversão",
      action: "brincar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo diversão?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-11-05",
      theme: "organização",
      word: "ordem",
      action: "organizar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo organização?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-11-06",
      theme: "comparação",
      word: "singularidade",
      action: "respeitar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo comparação?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-11-07",
      theme: "afeto",
      word: "afeto",
      action: "demonstrar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo afeto?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-11-08",
      theme: "resiliência",
      word: "resiliência",
      action: "reconstruir",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo resiliência?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-11-09",
      theme: "honestidade",
      word: "honestidade",
      action: "admitir",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo honestidade?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-11-10",
      theme: "esperança",
      word: "esperança",
      action: "acreditar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo esperança?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-11-11",
      theme: "desapego",
      word: "desapego",
      action: "soltar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo desapego?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-11-12",
      theme: "orgulho",
      word: "orgulho",
      action: "reconhecer",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo orgulho?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-11-13",
      theme: "compaixão",
      word: "compaixão",
      action: "gentileza",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo compaixão?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-11-14",
      theme: "fechamento",
      word: "síntese",
      action: "encerrar",
      prompts: [
        "Qual foi meu pequeno acerto envolvendo fechamento?",
        "Como isso influenciou meu humor?",
        "Que recurso pessoal usei sem perceber?",
        "Como posso repetir o que funcionou?",
        "O que quero celebrar hoje?",
      ],
    },
    {
      date: "2027-11-15",
      theme: "recomeços",
      word: "começo",
      action: "renovar",
      prompts: [
        "Como quero me relacionar com recomeços na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-11-16",
      theme: "limites",
      word: "limite",
      action: "proteger",
      prompts: [
        "Como quero me relacionar com limites na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-11-17",
      theme: "coragem",
      word: "coragem",
      action: "enfrentar",
      prompts: [
        "Como quero me relacionar com coragem na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-11-18",
      theme: "descanso",
      word: "pausa",
      action: "descansar",
      prompts: [
        "Como quero me relacionar com descanso na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-11-19",
      theme: "autoestima",
      word: "valor",
      action: "reconhecer",
      prompts: [
        "Como quero me relacionar com autoestima na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-11-20",
      theme: "amizades",
      word: "vínculo",
      action: "aproximar",
      prompts: [
        "Como quero me relacionar com amizades na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-11-21",
      theme: "família",
      word: "origem",
      action: "compreender",
      prompts: [
        "Como quero me relacionar com família na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-11-22",
      theme: "trabalho",
      word: "propósito",
      action: "construir",
      prompts: [
        "Como quero me relacionar com trabalho na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-11-23",
      theme: "dinheiro",
      word: "escolha",
      action: "planejar",
      prompts: [
        "Como quero me relacionar com dinheiro na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-11-24",
      theme: "saúde",
      word: "cuidado",
      action: "cuidar",
      prompts: [
        "Como quero me relacionar com saúde na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-11-25",
      theme: "criatividade",
      word: "criação",
      action: "inventar",
      prompts: [
        "Como quero me relacionar com criatividade na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-11-26",
      theme: "tempo",
      word: "presença",
      action: "priorizar",
      prompts: [
        "Como quero me relacionar com tempo na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-11-27",
      theme: "mudanças",
      word: "mudança",
      action: "adaptar",
      prompts: [
        "Como quero me relacionar com mudanças na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-11-28",
      theme: "medos",
      word: "medo",
      action: "enfrentar",
      prompts: [
        "Como quero me relacionar com medos na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-11-29",
      theme: "alegria",
      word: "alegria",
      action: "celebrar",
      prompts: [
        "Como quero me relacionar com alegria na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-11-30",
      theme: "frustração",
      word: "frustração",
      action: "acolher",
      prompts: [
        "Como quero me relacionar com frustração na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-01",
      theme: "gratidão",
      word: "gratidão",
      action: "agradecer",
      prompts: [
        "Como quero me relacionar com gratidão na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-02",
      theme: "solidão",
      word: "companhia",
      action: "escutar",
      prompts: [
        "Como quero me relacionar com solidão na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-03",
      theme: "autonomia",
      word: "autonomia",
      action: "decidir",
      prompts: [
        "Como quero me relacionar com autonomia na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-04",
      theme: "perdão",
      word: "perdão",
      action: "libertar",
      prompts: [
        "Como quero me relacionar com perdão na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-05",
      theme: "expectativas",
      word: "expectativa",
      action: "ajustar",
      prompts: [
        "Como quero me relacionar com expectativas na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-06",
      theme: "corpo",
      word: "corpo",
      action: "escutar",
      prompts: [
        "Como quero me relacionar com corpo na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-07",
      theme: "hábitos",
      word: "hábito",
      action: "praticar",
      prompts: [
        "Como quero me relacionar com hábitos na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-08",
      theme: "sonhos",
      word: "sonho",
      action: "imaginar",
      prompts: [
        "Como quero me relacionar com sonhos na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-09",
      theme: "conflitos",
      word: "conflito",
      action: "dialogar",
      prompts: [
        "Como quero me relacionar com conflitos na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-10",
      theme: "paciência",
      word: "paciência",
      action: "esperar",
      prompts: [
        "Como quero me relacionar com paciência na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-11",
      theme: "memórias",
      word: "memória",
      action: "lembrar",
      prompts: [
        "Como quero me relacionar com memórias na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-12",
      theme: "confiança",
      word: "confiança",
      action: "confiar",
      prompts: [
        "Como quero me relacionar com confiança na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-13",
      theme: "vulnerabilidade",
      word: "vulnerabilidade",
      action: "expressar",
      prompts: [
        "Como quero me relacionar com vulnerabilidade na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-14",
      theme: "pertencimento",
      word: "pertencimento",
      action: "conectar",
      prompts: [
        "Como quero me relacionar com pertencimento na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-15",
      theme: "simplicidade",
      word: "simplicidade",
      action: "simplificar",
      prompts: [
        "Como quero me relacionar com simplicidade na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-16",
      theme: "curiosidade",
      word: "curiosidade",
      action: "explorar",
      prompts: [
        "Como quero me relacionar com curiosidade na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-17",
      theme: "autenticidade",
      word: "autenticidade",
      action: "assumir",
      prompts: [
        "Como quero me relacionar com autenticidade na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-18",
      theme: "energia",
      word: "energia",
      action: "preservar",
      prompts: [
        "Como quero me relacionar com energia na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-19",
      theme: "conquistas",
      word: "conquista",
      action: "valorizar",
      prompts: [
        "Como quero me relacionar com conquistas na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-20",
      theme: "incerteza",
      word: "incerteza",
      action: "tolerar",
      prompts: [
        "Como quero me relacionar com incerteza na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-21",
      theme: "generosidade",
      word: "generosidade",
      action: "oferecer",
      prompts: [
        "Como quero me relacionar com generosidade na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-22",
      theme: "comunicação",
      word: "comunicação",
      action: "conversar",
      prompts: [
        "Como quero me relacionar com comunicação na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-23",
      theme: "disciplina",
      word: "disciplina",
      action: "persistir",
      prompts: [
        "Como quero me relacionar com disciplina na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-24",
      theme: "luto",
      word: "saudade",
      action: "acolher",
      prompts: [
        "Como quero me relacionar com luto na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-25",
      theme: "desejos",
      word: "desejo",
      action: "desejar",
      prompts: [
        "Como quero me relacionar com desejos na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-26",
      theme: "justiça",
      word: "justiça",
      action: "ponderar",
      prompts: [
        "Como quero me relacionar com justiça na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-27",
      theme: "diversão",
      word: "diversão",
      action: "brincar",
      prompts: [
        "Como quero me relacionar com diversão na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-28",
      theme: "organização",
      word: "ordem",
      action: "organizar",
      prompts: [
        "Como quero me relacionar com organização na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-29",
      theme: "comparação",
      word: "singularidade",
      action: "respeitar",
      prompts: [
        "Como quero me relacionar com comparação na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-30",
      theme: "afeto",
      word: "afeto",
      action: "demonstrar",
      prompts: [
        "Como quero me relacionar com afeto na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
    {
      date: "2027-12-31",
      theme: "resiliência",
      word: "resiliência",
      action: "reconstruir",
      prompts: [
        "Como quero me relacionar com resiliência na próxima semana?",
        "O que não quero repetir?",
        "Que sinal vai me lembrar da minha intenção?",
        "Qual passo cabe na minha rotina real?",
        "Como posso reconhecer meu esforço?",
      ],
    },
  ],
  KEY = "still-i-rise-2027-completo-v1"
const months = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
]
const names = [
  "Início",
  "Dia",
  "Calendário",
  "Leitura",
  "Nós dois",
  "Planejar 2027",
  "Mural",
  "Metas",
  "Configurações",
]
let state = {}
let selected = "2027-01-01",
  page = 0,
  month = 0,
  toastTimer
const $ = (id) => document.getElementById(id)
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  )
const get = (k, d = "") => state[k] ?? d
let pending = new Map(),
  timer,
  saving = false
function status(t) {
  $("saved").textContent = t
  $("saved").classList.add("show")
}
function save(k, v) {
  state[k] = v
  pending.set(k, v)
  status("Salvando no banco…")
  clearTimeout(timer)
  timer = setTimeout(flush, 700)
}
async function flush() {
  if (saving || !pending.size) return
  saving = true
  const batch = Object.fromEntries(pending)
  pending.clear()
  try {
    await DB.save(batch)
    if (pending.size) flush()
    else status("Salvo no banco ✓")
  } catch (e) {
    for (const [k, v] of Object.entries(batch))
      if (!pending.has(k)) pending.set(k, v)
    status("Erro ao salvar. Alterações ainda não enviadas.")
  } finally {
    saving = false
    if (
      pending.size &&
      $("saved").textContent !==
        "Erro ao salvar. Alterações ainda não enviadas."
    )
      flush()
  }
}
async function clearData() {
  if (!confirm("Apagar todos os dados do banco?")) return
  clearTimeout(timer)
  pending.clear()
  try {
    await DB.clear()
    state = {}
    render()
    status("Dados apagados.")
  } catch (e) {
    status("Erro ao apagar dados.")
  }
}

function field(k, title, placeholder = "", rows = 3) {
  return `<label for="${k}">${title}</label><textarea id="${k}" rows="${rows}" placeholder="${placeholder}" oninput="save(this.id,this.value)">${esc(get(k))}</textarea>`
}
function input(k, title, type = "text") {
  return `<label for="${k}">${title}</label><input id="${k}" type="${type}" value="${esc(get(k))}" oninput="save(this.id,this.value)">`
}
function check(k, t) {
  return `<label><input type="checkbox" ${get(k, false) ? "checked" : ""} onchange="save('${k}',this.checked);if(page===0||page===5)render()"> ${t}</label>`
}
function card(title, content) {
  return `<section class="card"><h3>${title}</h3>${content}</section>`
}
function nav() {
  $("nav").innerHTML = names
    .map(
      (n, i) =>
        `<button class="${page === i ? "active" : ""}" onclick="go(${i})">${n}</button>`,
    )
    .join("")
  $("nav").children[page]?.scrollIntoView({
    block: "nearest",
    inline: "nearest",
  })
}
function go(i) {
  page = i
  render()
  window.scrollTo({ top: 0, behavior: "smooth" })
}
const DAILY_QUOTES = [
  [
    "But first it bent and then it broke, Thus did my love prove false to me.",
    "Mas primeiro ele se curvou e depois se partiu; assim meu amor se revelou falso.",
    "The Water Is Wide",
    "Traditional",
    "música",
    "",
  ],
  [
    "But one man loved the pilgrim soul in you, And loved the sorrows of your changing face;",
    "Mas um homem amou a alma peregrina em você e amou as tristezas do seu rosto em transformação.",
    "When You Are Old",
    "W. B. Yeats",
    "poema",
    "",
  ],
  [
    "There are darknesses in life and there are lights.",
    "Existem escuridões na vida e também existem luzes.",
    "Dracula",
    "Bram Stoker",
    "livro",
    "",
  ],
  [
    "Three beauteous springs to yellow autumn turn’d In process of the seasons have I seen,",
    "Vi três belas primaveras se transformarem em amarelos outonos no curso das estações.",
    "Shakespeare’s Sonnets · 104",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Gone are the cares of life’s busy throng, Beautiful dreamer, awake unto me!",
    "Foram embora as preocupações da multidão ocupada da vida; bela sonhadora, desperte para mim!",
    "Beautiful Dreamer",
    "Stephen Foster",
    "música",
    "",
  ],
  [
    "Out of the night that covers me, Black as the pit from pole to pole,",
    "Da noite que me cobre, negra como o abismo de um polo a outro;",
    "Invictus",
    "William Ernest Henley",
    "poema",
    "",
  ],
  [
    "The course of true love never did run smooth.",
    "O caminho do amor verdadeiro nunca foi tranquilo.",
    "A Midsummer Night’s Dream",
    "William Shakespeare",
    "livro",
    "",
  ],
  [
    "My labor and my leisure too, For His Civility—",
    "Também meu trabalho e meu lazer, em respeito à sua cortesia;",
    "Because I could not stop for Death",
    "Emily Dickinson",
    "poema",
    "",
  ],
  [
    "If snow be white, why then her breasts are dun; If hairs be wires, black wires grow on her head.",
    "Se a neve é branca, os seios dela são morenos; se cabelos são fios, fios negros crescem em sua cabeça.",
    "Shakespeare’s Sonnets · 130",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Ah, distinctly I remember it was in the bleak December; And each separate dying ember wrought its ghost upon the floor.",
    "Lembro-me nitidamente de que era no sombrio dezembro, e cada brasa moribunda projetava seu fantasma no chão.",
    "The Raven",
    "Edgar Allan Poe",
    "poema",
    "",
  ],
  [
    "And beauty making beautiful old rhyme, In praise of ladies dead and lovely knights,",
    "E a beleza compõe belos versos antigos em louvor a damas mortas e amáveis cavaleiros;",
    "Shakespeare’s Sonnets · 106",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "The cause of this fair gift in me is wanting, And so my patent back again is swerving.",
    "Não encontro em mim o merecimento dessa bela dádiva, e assim meu direito retorna.",
    "Shakespeare’s Sonnets · 87",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "If you can keep your head when all about you Are losing theirs and blaming it on you,",
    "Se consegues manter a cabeça quando todos ao teu redor a perdem e te culpam;",
    "If—",
    "Rudyard Kipling",
    "poema",
    "",
  ],
  [
    "If this be error and upon me proved, I never writ, nor no man ever loved.",
    "Se isso for erro e contra mim provado, jamais escrevi, nem homem algum amou.",
    "Shakespeare’s Sonnets · 116",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Yet in these thoughts myself almost despising, Haply I think on thee, and then my state,",
    "Ainda assim, nesses pensamentos, quase me desprezando, por acaso penso em ti, e então meu estado",
    "Shakespeare’s Sonnets · 29",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Look on my Works, ye Mighty, and despair! Nothing beside remains.",
    "Contemplai minhas obras, ó poderosos, e desesperai-vos! Nada mais resta.",
    "Ozymandias",
    "Percy Bysshe Shelley",
    "poema",
    "",
  ],
  [
    "For summer and his pleasures wait on thee, And, thou away, the very birds are mute:",
    "Pois o verão e seus prazeres esperam por ti, e, sem ti, até os pássaros se calam.",
    "Shakespeare’s Sonnets · 97",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Upon those boughs which shake against the cold, Bare ruin’d choirs, where late the sweet birds sang.",
    "Sobre aqueles galhos que tremem contra o frio, coros nus e arruinados, onde há pouco cantavam doces pássaros.",
    "Shakespeare’s Sonnets · 73",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "We passed the Fields of Gazing Grain— We passed the Setting Sun—",
    "Passamos pelos campos de grãos que nos fitavam, passamos pelo sol poente.",
    "Because I could not stop for Death",
    "Emily Dickinson",
    "poema",
    "",
  ],
  [
    "The only way to get rid of a temptation is to yield to it.",
    "A única maneira de se livrar de uma tentação é ceder a ela.",
    "The Picture of Dorian Gray",
    "Oscar Wilde",
    "livro",
    "",
  ],
  [
    "And slowly read, and dream of the soft look Your eyes had once, and of their shadows deep;",
    "E ler devagar, e sonhar com o olhar suave que teus olhos tiveram outrora e com suas sombras profundas;",
    "When You Are Old",
    "W. B. Yeats",
    "poema",
    "",
  ],
  [
    "It was the best of times, it was the worst of times.",
    "Foi o melhor dos tempos, foi o pior dos tempos.",
    "A Tale of Two Cities",
    "Charles Dickens",
    "livro",
    "",
  ],
  [
    "We are all in the gutter, but some of us are looking at the stars.",
    "Estamos todos na sarjeta, mas alguns de nós estão olhando para as estrelas.",
    "Lady Windermere’s Fan",
    "Oscar Wilde",
    "livro",
    "",
  ],
  [
    "Beware; for I am fearless, and therefore powerful.",
    "Cuidado, pois não tenho medo e, portanto, sou poderoso.",
    "Frankenstein",
    "Mary Shelley",
    "livro",
    "",
  ],
  [
    "To be, or not to be: that is the question.",
    "Ser ou não ser: eis a questão.",
    "Hamlet",
    "William Shakespeare",
    "livro",
    "",
  ],
  [
    "She walks in beauty, like the night Of cloudless climes and starry skies;",
    "Ela caminha em beleza, como a noite de climas sem nuvens e céus estrelados;",
    "She Walks in Beauty",
    "Lord Byron",
    "poema",
    "",
  ],
  [
    "And what shoulder, & what art, Could twist the sinews of thy heart?",
    "Que ombro e que arte poderiam torcer os músculos do teu coração?",
    "The Tyger",
    "William Blake",
    "poema",
    "",
  ],
  [
    "I have been bent and broken, but — I hope — into a better shape.",
    "Fui dobrado e quebrado, mas espero que em uma forma melhor.",
    "Great Expectations",
    "Charles Dickens",
    "livro",
    "",
  ],
  [
    "But give me, oh, give me, the pleasures of home!",
    "Mas me dê, oh, me dê os prazeres do lar!",
    "Home, Sweet Home",
    "John Howard Payne",
    "música",
    "",
  ],
  [
    "The Carriage held but just Ourselves— And Immortality.",
    "A carruagem continha apenas nós dois e a Imortalidade.",
    "Because I could not stop for Death",
    "Emily Dickinson",
    "poema",
    "",
  ],
  [
    "Like to the lark at break of day arising From sullen earth, sings hymns at heaven’s gate;",
    "Como a cotovia que, ao romper do dia, ergue-se da terra sombria e canta hinos às portas do céu;",
    "Shakespeare’s Sonnets · 29",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "He bit an Angleworm in halves And ate the fellow, raw,",
    "Ele mordeu uma minhoca ao meio e comeu o companheiro cru.",
    "A Bird came down the Walk",
    "Emily Dickinson",
    "poema",
    "",
  ],
  [
    "Angels watching e’er around thee, All through the night;",
    "Anjos velam sempre ao teu redor durante toda a noite;",
    "All Through the Night",
    "Traditional",
    "música",
    "",
  ],
  [
    "He is called by thy name, For he calls himself a Lamb.",
    "Ele é chamado pelo teu nome, pois chama a si mesmo de Cordeiro.",
    "The Lamb",
    "William Blake",
    "poema",
    "",
  ],
  [
    "Beautiful dreamer, queen of my song, List while I woo thee with soft melody;",
    "Bela sonhadora, rainha de minha canção, escute enquanto te cortejo com doce melodia;",
    "Beautiful Dreamer",
    "Stephen Foster",
    "música",
    "",
  ],
  [
    "The wee birdies sing and the wild flowers spring, And in sunshine the waters are sleeping,",
    "Os passarinhos cantam e as flores silvestres brotam, e as águas dormem sob o sol;",
    "Loch Lomond",
    "Traditional",
    "música",
    "",
  ],
  [
    "We need never be ashamed of our tears.",
    "Nunca precisamos ter vergonha de nossas lágrimas.",
    "Great Expectations",
    "Charles Dickens",
    "livro",
    "",
  ],
  [
    "For the soul is dead that slumbers, And things are not what they seem.",
    "Pois a alma que dorme está morta, e as coisas não são o que parecem.",
    "A Psalm of Life",
    "Henry Wadsworth Longfellow",
    "poema",
    "",
  ],
  [
    "When to the sessions of sweet silent thought I summon up remembrance of things past,",
    "Quando, em doces e silenciosas sessões de pensamento, evoco lembranças de coisas passadas;",
    "Shakespeare’s Sonnets · 30",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Since, spite of him, I’ll live in this poor rhyme, While he insults o’er dull and speechless tribes:",
    "Apesar dele, viverei neste pobre verso, enquanto ele insulta tribos mudas e sem voz;",
    "Shakespeare’s Sonnets · 107",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "How precious did that grace appear The hour I first believed!",
    "Quão preciosa aquela graça pareceu na hora em que acreditei pela primeira vez!",
    "Amazing Grace",
    "John Newton",
    "música",
    "",
  ],
  [
    "Let others delight ’mid new pleasures to roam, But give me, oh, give me, the pleasures of home!",
    "Que outros se deleitem em vagar por novos prazeres, mas me deem, oh, me deem os prazeres do lar!",
    "Home, Sweet Home",
    "John Howard Payne",
    "música",
    "",
  ],
  [
    "Could make me any summer’s story tell, Or from their proud lap pluck them where they grew:",
    "Nem me fizeram contar histórias de verão, nem colher flores de seu orgulhoso colo;",
    "Shakespeare’s Sonnets · 98",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "One shade the more, one ray the less, Had half impaired the nameless grace",
    "Uma sombra a mais, um raio a menos, teria diminuído pela metade a graça indescritível.",
    "She Walks in Beauty",
    "Lord Byron",
    "poema",
    "",
  ],
  [
    "So all their praises are but prophecies Of this our time, all you prefiguring;",
    "Assim, todos os seus louvores são apenas profecias do nosso tempo, prefigurando-te inteiramente;",
    "Shakespeare’s Sonnets · 106",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Can yet the lease of my true love control, Supposed as forfeit to a confined doom.",
    "Podem ainda controlar o curso do meu verdadeiro amor, supostamente condenado a um destino limitado.",
    "Shakespeare’s Sonnets · 107",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Or being hated, don’t give way to hating, And yet don’t look too good, nor talk too wise:",
    "Ou, sendo odiado, não ceder ao ódio, sem parecer bom demais ou falar com sabedoria excessiva;",
    "If—",
    "Rudyard Kipling",
    "poema",
    "",
  ],
  [
    "We are such stuff as dreams are made on.",
    "Somos feitos da mesma matéria dos sonhos.",
    "The Tempest",
    "William Shakespeare",
    "livro",
    "",
  ],
  [
    "I thank whatever gods may be For my unconquerable soul.",
    "Agradeço a quaisquer deuses que existam por minha alma inconquistável.",
    "Invictus",
    "William Ernest Henley",
    "poema",
    "",
  ],
  [
    "And on the pedestal, these words appear: My name is Ozymandias, King of Kings;",
    "E no pedestal aparecem estas palavras: meu nome é Ozymandias, rei dos reis;",
    "Ozymandias",
    "Percy Bysshe Shelley",
    "poema",
    "",
  ],
  [
    "When you are old and grey and full of sleep, And nodding by the fire, take down this book,",
    "Quando fores velha, grisalha e sonolenta, cochilando junto ao fogo, toma este livro;",
    "When You Are Old",
    "W. B. Yeats",
    "poema",
    "",
  ],
  [
    "Gave thee such a tender voice, Making all the vales rejoice!",
    "Deu-te uma voz tão terna, que fez todos os vales se alegrarem!",
    "The Lamb",
    "William Blake",
    "poema",
    "",
  ],
  [
    "My reason, the physician to my love, Angry that his prescriptions are not kept,",
    "Minha razão, médica do meu amor, zangada por não seguirem suas prescrições;",
    "Shakespeare’s Sonnets · 147",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "On what wings dare he aspire? What the hand, dare seize the fire?",
    "Em que asas ele ousaria subir? Que mão ousaria agarrar o fogo?",
    "The Tyger",
    "William Blake",
    "poema",
    "",
  ],
  [
    "And all that’s best of dark and bright Meet in her aspect and her eyes;",
    "E tudo o que há de melhor na escuridão e na luz se encontra em seu rosto e em seus olhos;",
    "She Walks in Beauty",
    "Lord Byron",
    "poema",
    "",
  ],
  [
    "While the moon her watch is keeping, While the weary world is sleeping,",
    "Enquanto a lua mantém sua vigília e o mundo cansado dorme;",
    "All Through the Night",
    "Traditional",
    "música",
    "",
  ],
  [
    "Yet seem’d it winter still, and, you away, As with your shadow I with these did play.",
    "Ainda assim, parecia inverno, e, sem você, eu brincava com eles como com sua sombra.",
    "Shakespeare’s Sonnets · 98",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "There is nothing like staying at home for real comfort.",
    "Não há nada como ficar em casa para sentir verdadeiro conforto.",
    "Emma",
    "Jane Austen",
    "livro",
    "",
  ],
  [
    "When, in disgrace with fortune and men’s eyes, I all alone beweep my outcast state,",
    "Quando, em desgraça diante da fortuna e dos olhos dos homens, lamento sozinho meu estado de rejeição;",
    "Shakespeare’s Sonnets · 29",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "But to act, that each to-morrow Find us farther than to-day.",
    "Mas agir, para que cada amanhã nos encontre mais adiante do que hoje.",
    "A Psalm of Life",
    "Henry Wadsworth Longfellow",
    "poema",
    "",
  ],
  [
    "My thoughts and my discourse as madmen’s are, At random from the truth vainly express’d;",
    "Meus pensamentos e minhas palavras são como os de loucos, expressos ao acaso, distantes da verdade.",
    "Shakespeare’s Sonnets · 147",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "And all I’ve done for want of wit, To memory now I can’t recall.",
    "E tudo o que fiz por falta de juízo já não consigo recordar.",
    "The Parting Glass",
    "Traditional",
    "música",
    "",
  ],
  [
    "And bending down beside the glowing bars, Murmur, a little sadly, how Love fled",
    "E, inclinando-se junto às grades incandescentes, murmura, um pouco tristemente, como o Amor fugiu;",
    "When You Are Old",
    "W. B. Yeats",
    "poema",
    "",
  ],
  [
    "It is never too late to be wise.",
    "Nunca é tarde para ser sábio.",
    "Robinson Crusoe",
    "Daniel Defoe",
    "livro",
    "",
  ],
  [
    "If you can meet with Triumph and Disaster And treat those two impostors just the same;",
    "Se podes encontrar o Triunfo e o Desastre e tratar esses dois impostores exatamente da mesma maneira;",
    "If—",
    "Rudyard Kipling",
    "poema",
    "",
  ],
  [
    "And we’ll tak a right gude-willie waught, For auld lang syne.",
    "E beberemos juntos, com boa vontade, pelos velhos tempos.",
    "Auld Lang Syne",
    "Robert Burns",
    "música",
    "",
  ],
  [
    "’Mid pleasures and palaces though we may roam, Be it ever so humble, there’s no place like home;",
    "Entre prazeres e palácios podemos vagar, mas, por mais humilde que seja, não há lugar como o lar;",
    "Home, Sweet Home",
    "John Howard Payne",
    "música",
    "",
  ],
  [
    "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
    "É uma verdade universalmente reconhecida que um homem solteiro, dono de uma boa fortuna, deve estar à procura de uma esposa.",
    "Pride and Prejudice",
    "Jane Austen",
    "livro",
    "",
  ],
  [
    "And sings the tune without the words— And never stops—at all—",
    "E canta a melodia sem palavras, sem nunca parar;",
    "Hope is the thing with feathers",
    "Emily Dickinson",
    "poema",
    "",
  ],
  [
    "Where me and my true love were ever wont to gae, On the bonnie, bonnie banks of Loch Lomond.",
    "Onde eu e meu amor costumávamos ir, às belas margens de Loch Lomond.",
    "Loch Lomond",
    "Traditional",
    "música",
    "",
  ],
  [
    "Continuous as the stars that shine And twinkle on the milky way,",
    "Contínuas como as estrelas que brilham e cintilam na Via Láctea;",
    "I Wandered Lonely as a Cloud",
    "William Wordsworth",
    "poema",
    "",
  ],
  [
    "And trouble deaf heaven with my bootless cries, And look upon myself and curse my fate,",
    "E importuno o céu surdo com meus gritos inúteis, olho para mim mesmo e amaldiçoo meu destino;",
    "Shakespeare’s Sonnets · 29",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Whatever our souls are made of, his and mine are the same.",
    "Seja do que for que nossas almas sejam feitas, a dele e a minha são iguais.",
    "Wuthering Heights",
    "Emily Brontë",
    "livro",
    "",
  ],
  [
    "But thy eternal summer shall not fade, Nor lose possession of that fair thou ow’st;",
    "Mas teu verão eterno não se apagará, nem perderá a beleza que possuis;",
    "Shakespeare’s Sonnets · 18",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "For seven long years I’ve been a rover, Away, we’re bound away across the wide Missouri.",
    "Por sete longos anos vaguei, seguindo viagem pelo vasto Missouri.",
    "Shenandoah",
    "Traditional",
    "música",
    "",
  ],
  [
    "Nor shall Death brag thou wander’st in his shade, When in eternal lines to time thou grow’st:",
    "Nem a Morte se vangloriará de que vagas em sua sombra, quando cresceres nos versos eternos:",
    "Shakespeare’s Sonnets · 18",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "And paced upon the mountains overhead And hid his face amid a crowd of stars.",
    "E caminhou sobre as montanhas, ocultando o rosto em meio a uma multidão de estrelas.",
    "When You Are Old",
    "W. B. Yeats",
    "poema",
    "",
  ],
  [
    "’Tis grace hath brought me safe thus far, And grace will lead me home.",
    "Foi a graça que me trouxe em segurança até aqui, e a graça me levará para casa.",
    "Amazing Grace",
    "John Newton",
    "música",
    "",
  ],
  [
    "I sigh the lack of many a thing I sought, And with old woes new wail my dear time’s waste:",
    "Suspiro pela falta de tantas coisas que procurei e lamento novamente o tempo desperdiçado em antigas tristezas.",
    "Shakespeare’s Sonnets · 30",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "So thy great gift, upon misprision growing, Comes home again, on better judgment making.",
    "Assim, tua grande dádiva, nascida de um equívoco, retorna ao lar quando melhor julgada.",
    "Shakespeare’s Sonnets · 87",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "How many loved your moments of glad grace, And loved your beauty with love false or true,",
    "Quantos amaram teus momentos de alegre graça e amaram tua beleza com amor falso ou verdadeiro;",
    "When You Are Old",
    "W. B. Yeats",
    "poema",
    "",
  ],
  [
    "So your sweet hue, which methinks still doth stand, Hath motion, and mine eye may be deceived:",
    "Assim, tua doce cor, que me parece imóvel, está em movimento, e meus olhos podem ser enganados;",
    "Shakespeare’s Sonnets · 104",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "“Hope” is the thing with feathers— That perches in the soul—",
    "A esperança é uma coisa com penas, que pousa na alma;",
    "Hope is the thing with feathers",
    "Emily Dickinson",
    "poema",
    "",
  ],
  [
    "There is a ship and she sails the sea, She’s loaded deep as deep can be,",
    "Há um navio que navega no mar, carregado tão profundamente quanto possível;",
    "The Water Is Wide",
    "Traditional",
    "música",
    "",
  ],
  [
    "And all the sweethearts that e’er I had, They would wish me one more day to stay.",
    "E todas as pessoas amadas que tive desejariam que eu ficasse mais um dia.",
    "The Parting Glass",
    "Traditional",
    "música",
    "",
  ],
  [
    "Desiring this man’s art and that man’s scope, With what I most enjoy contented least;",
    "Desejando a arte deste homem e a capacidade daquele, menos satisfeito com aquilo de que mais gosto;",
    "Shakespeare’s Sonnets · 29",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Yet—never—in Extremity, It asked a crumb—of me.",
    "Mesmo na adversidade, jamais pediu uma migalha de mim.",
    "Hope is the thing with feathers",
    "Emily Dickinson",
    "poema",
    "",
  ],
  [
    "Beautiful dreamer, wake unto me, Starlight and dewdrops are waiting for thee;",
    "Bela sonhadora, desperte para mim; estrelas e gotas de orvalho esperam por ti;",
    "Beautiful Dreamer",
    "Stephen Foster",
    "música",
    "",
  ],
  [
    "So long as men can breathe or eyes can see, So long lives this, and this gives life to thee.",
    "Enquanto homens respirarem ou olhos puderem ver, isto viverá, e isto te dará vida.",
    "Shakespeare’s Sonnets · 18",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Tyger Tyger, burning bright, In the forests of the night;",
    "Tigre, tigre, ardendo intensamente nas florestas da noite;",
    "The Tyger",
    "William Blake",
    "poema",
    "",
  ],
  [
    "But when ye come, and all the flowers are dying, If I am dead, as dead I well may be,",
    "Mas quando voltares e todas as flores estiverem morrendo, se eu estiver morto, como bem posso estar;",
    "Danny Boy",
    "Frederic Weatherly",
    "música",
    "",
  ],
  [
    "There is no charm equal to tenderness of heart.",
    "Não há encanto igual à ternura do coração.",
    "Emma",
    "Jane Austen",
    "livro",
    "",
  ],
  [
    "Gave thee clothing of delight, Softest clothing wooly bright;",
    "Deu-te uma roupa de alegria, a mais macia lã brilhante;",
    "The Lamb",
    "William Blake",
    "poema",
    "",
  ],
  [
    "Nine bean-rows will I have there, a hive for the honey-bee, And live alone in the bee-loud glade.",
    "Terei nove fileiras de feijões e uma colmeia, e viverei sozinho na clareira onde as abelhas zumbem.",
    "The Lake Isle of Innisfree",
    "W. B. Yeats",
    "poema",
    "",
  ],
  [
    "There is no enjoyment like reading!",
    "Não há prazer como a leitura!",
    "Pride and Prejudice",
    "Jane Austen",
    "livro",
    "",
  ],
  [
    "Stand in the desert. . . . Near them, on the sand, Half sunk a shattered visage lies, whose frown,",
    "Permanecem no deserto. Perto deles, na areia, jaz um rosto despedaçado, cuja carranca",
    "Ozymandias",
    "Percy Bysshe Shelley",
    "poema",
    "",
  ],
  [
    "For how do I hold thee but by thy granting? And for that riches where is my deserving?",
    "Pois como te possuo, senão com teu consentimento? E onde está meu merecimento de tal riqueza?",
    "Shakespeare’s Sonnets · 87",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Little Lamb who made thee Dost thou know who made thee",
    "Pequeno cordeiro, quem te criou? Sabes quem te criou?",
    "The Lamb",
    "William Blake",
    "poema",
    "",
  ],
  [
    "While I nodded, nearly napping, suddenly there came a tapping, As of some one gently rapping, rapping at my chamber door.",
    "Enquanto eu cochilava, quase dormindo, de repente houve uma batida, como alguém batendo suavemente à porta do meu quarto.",
    "The Raven",
    "Edgar Allan Poe",
    "poema",
    "",
  ],
  [
    "Little Lamb I’ll tell thee, Little Lamb I’ll tell thee!",
    "Pequeno cordeiro, eu te direi, pequeno cordeiro, eu te direi!",
    "The Lamb",
    "William Blake",
    "poema",
    "",
  ],
  [
    "And yet to times in hope my verse shall stand, Praising thy worth, despite his cruel hand.",
    "E, ainda assim, na esperança, meus versos resistirão ao tempo, louvando teu valor apesar de sua mão cruel.",
    "Shakespeare’s Sonnets · 60",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Which yet survive, stamped on these lifeless things, The hand that mocked them, and the heart that fed;",
    "Que ainda sobrevivem, impressas nessas coisas sem vida: a mão que zombou delas e o coração que as alimentou;",
    "Ozymandias",
    "Percy Bysshe Shelley",
    "poema",
    "",
  ],
  [
    "’Twas there that we parted in yon shady glen, On the steep, steep side of Ben Lomond,",
    "Foi ali que nos separamos, naquele vale sombreado, na encosta íngreme de Ben Lomond;",
    "Loch Lomond",
    "Traditional",
    "música",
    "",
  ],
  [
    "There midnight’s all a glimmer, and noon a purple glow, And evening full of the linnet’s wings.",
    "À meia-noite tudo cintila, ao meio-dia há um brilho púrpura e, à tarde, as asas do pintassilgo.",
    "The Lake Isle of Innisfree",
    "W. B. Yeats",
    "poema",
    "",
  ],
  [
    "Hath put a spirit of youth in every thing, That heavy Saturn laugh’d and leap’d with him.",
    "Ele pôs espírito jovem em tudo, de modo que até o pesado Saturno riu e saltou com ele.",
    "Shakespeare’s Sonnets · 98",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "I will arise and go now, for always night and day I hear lake water lapping with low sounds by the shore;",
    "Levantarei e irei agora, pois dia e noite ouço a água do lago bater baixinho contra a margem;",
    "The Lake Isle of Innisfree",
    "W. B. Yeats",
    "poema",
    "",
  ],
  [
    "Or, if they sing, ’tis with so dull a cheer That leaves look pale, dreading the winter’s near.",
    "Ou, se cantam, é com alegria tão apagada que as folhas empalidecem, temendo a proximidade do inverno.",
    "Shakespeare’s Sonnets · 97",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Beautiful dreamer, beam on my heart, E’en as the morn on the streamlet and sea;",
    "Bela sonhadora, ilumine meu coração, assim como a manhã ilumina o riacho e o mar;",
    "Beautiful Dreamer",
    "Stephen Foster",
    "música",
    "",
  ],
  [
    "A charm from the skies seems to hallow us there, Which, seek through the world, is ne’er met with elsewhere.",
    "Um encanto dos céus parece santificar aquele lugar, que não se encontra em nenhum outro.",
    "Home, Sweet Home",
    "John Howard Payne",
    "música",
    "",
  ],
  [
    "Thus much let me avow— You are not wrong, who deem",
    "Deixa-me declarar isto: você não está errado, você que julga",
    "A Dream Within a Dream",
    "Edgar Allan Poe",
    "poema",
    "",
  ],
  [
    "But not so deep as the love I’m in, I know not how I sink or swim.",
    "Mas não tão profundo quanto o amor em que estou; não sei se afundo ou nado.",
    "The Water Is Wide",
    "Traditional",
    "música",
    "",
  ],
  [
    "Even in the eyes of all posterity That wear this world out to the ending doom.",
    "Mesmo aos olhos de toda a posteridade que desgastará este mundo até o juízo final.",
    "Shakespeare’s Sonnets · 55",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "All the world’s a stage.",
    "O mundo inteiro é um palco.",
    "As You Like It",
    "William Shakespeare",
    "livro",
    "",
  ],
  [
    "That could abash the little Bird That kept so many warm—",
    "Que poderia envergonhar o pequeno pássaro que manteve tantos aquecidos;",
    "Hope is the thing with feathers",
    "Emily Dickinson",
    "poema",
    "",
  ],
  [
    "An exile from home, splendour dazzles in vain, Oh, give me my lowly thatched cottage again!",
    "Exilado de casa, o esplendor deslumbra em vão; oh, devolvam-me minha humilde cabana de palha!",
    "Home, Sweet Home",
    "John Howard Payne",
    "música",
    "",
  ],
  [
    "I’ve heard it in the chillest land— And on the strangest Sea—",
    "Ouvi-o na terra mais fria e no mar mais estranho;",
    "Hope is the thing with feathers",
    "Emily Dickinson",
    "poema",
    "",
  ],
  [
    "Home! Home! Sweet, sweet home! There’s no place like home, there’s no place like home!",
    "Lar! Lar! Doce, doce lar! Não há lugar como o lar, não há lugar como o lar!",
    "Home, Sweet Home",
    "John Howard Payne",
    "música",
    "",
  ],
  [
    "Ah! yet doth beauty, like a dial-hand, Steal from his figure, and no pace perceived;",
    "Ah! Ainda assim a beleza, como o ponteiro de um relógio, se afasta de sua posição sem que se perceba o movimento;",
    "Shakespeare’s Sonnets · 104",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "But since it falls unto my lot, That I should rise and you should not,",
    "Mas, como me cabe a sorte de partir enquanto você fica,",
    "The Parting Glass",
    "Traditional",
    "música",
    "",
  ],
  [
    "We slowly drove—He knew no haste And I had put away",
    "Viajávamos lentamente; ele não tinha pressa, e eu havia deixado de lado",
    "Because I could not stop for Death",
    "Emily Dickinson",
    "poema",
    "",
  ],
  [
    "A Bird came down the Walk— He did not know I saw—",
    "Um pássaro desceu pela trilha; ele não sabia que eu o via.",
    "A Bird came down the Walk",
    "Emily Dickinson",
    "poema",
    "",
  ],
  [
    "Take this kiss upon the brow! And, in parting from you now,",
    "Receba este beijo na testa! E, ao me despedir de você agora,",
    "A Dream Within a Dream",
    "Edgar Allan Poe",
    "poema",
    "",
  ],
  [
    "Through many dangers, toils, and snares, I have already come;",
    "Por muitos perigos, dificuldades e armadilhas, já passei;",
    "Amazing Grace",
    "John Newton",
    "música",
    "",
  ],
  [
    "They looked like frightened Beads, I thought, He stirred his Velvet Head.",
    "Pareciam contas assustadas, pensei, enquanto ele agitava a cabeça de veludo.",
    "A Bird came down the Walk",
    "Emily Dickinson",
    "poema",
    "",
  ],
  [
    "Which waves in every raven tress, Or softly lightens o’er her face;",
    "Que ondula em cada mecha negra ou ilumina suavemente seu rosto;",
    "She Walks in Beauty",
    "Lord Byron",
    "poema",
    "",
  ],
  [
    "Gave thee life & bid thee feed. By the stream & o’er the mead;",
    "Deu-te vida e ordenou que te alimentasses junto ao riacho e sobre o prado;",
    "The Lamb",
    "William Blake",
    "poema",
    "",
  ],
  [
    "The sun himself is weak when he first rises, and gathers strength and courage as the day gets on.",
    "O próprio sol é fraco quando nasce e ganha força e coragem conforme o dia avança.",
    "The Old Curiosity Shop",
    "Charles Dickens",
    "livro",
    "",
  ],
  [
    "Of all the money that e’er I had, I spent it in good company.",
    "De todo o dinheiro que tive, gastei-o em boa companhia.",
    "The Parting Glass",
    "Traditional",
    "música",
    "",
  ],
  [
    "Shall I compare thee to a summer’s day? Thou art more lovely and more temperate:",
    "Devo comparar-te a um dia de verão? És mais bela e mais amena:",
    "Shakespeare’s Sonnets · 18",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Three April perfumes in three hot Junes burn’d, Since first I saw you fresh, which yet are green.",
    "Três perfumes de abril queimaram em três junhos quentes desde que te vi, ainda frescos.",
    "Shakespeare’s Sonnets · 104",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Yet nor the lays of birds, nor the sweet smell Of different flowers in odour and in hue,",
    "Nem os cantos dos pássaros, nem o doce perfume de diferentes flores, em aroma e cor;",
    "Shakespeare’s Sonnets · 98",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "But come ye back when summer’s in the meadow, Or when the valley’s hushed and white with snow,",
    "Mas volte quando o verão estiver no prado ou quando o vale estiver silencioso e branco de neve;",
    "Danny Boy",
    "Frederic Weatherly",
    "música",
    "",
  ],
  [
    "Life is real! Life is earnest! And the grave is not its goal;",
    "A vida é real! A vida é séria! E a sepultura não é seu objetivo;",
    "A Psalm of Life",
    "Henry Wadsworth Longfellow",
    "poema",
    "",
  ],
  [
    "Incertainties now crown themselves assured, And peace proclaims olives of endless age.",
    "As incertezas agora se coroam seguras, e a paz proclama oliveiras de uma era sem fim.",
    "Shakespeare’s Sonnets · 107",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "For I have sworn thee fair and thought thee bright, Who art as black as hell, as dark as night.",
    "Pois jurei que eras bela e te julguei brilhante, tu que és negra como o inferno e escura como a noite.",
    "Shakespeare’s Sonnets · 147",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Wishing me like to one more rich in hope, Featured like him, like him with friends possess’d,",
    "Desejando ser como alguém mais rico em esperança, parecido com ele, possuidor de amigos como ele;",
    "Shakespeare’s Sonnets · 29",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Eagerly I wished the morrow;—vainly I had sought to borrow From my books surcease of sorrow—sorrow for the lost Lenore—",
    "Ansiosamente desejei o amanhã; em vão buscara em meus livros alívio para a tristeza, tristeza pela perdida Lenore;",
    "The Raven",
    "Edgar Allan Poe",
    "poema",
    "",
  ],
  [
    "Midnight slumber close surround thee, All through the night.",
    "Que o sono da meia-noite te envolva de perto durante toda a noite.",
    "All Through the Night",
    "Traditional",
    "música",
    "",
  ],
  [
    "’Twas grace that taught my heart to fear, And grace my fears relieved;",
    "Foi a graça que ensinou meu coração a temer, e a graça aliviou meus temores;",
    "Amazing Grace",
    "John Newton",
    "música",
    "",
  ],
  [
    "And there’s a hand, my trusty fiere! And gie’s a hand o’ thine!",
    "E aqui está uma mão, meu fiel amigo! E dê-me uma mão tua!",
    "Auld Lang Syne",
    "Robert Burns",
    "música",
    "",
  ],
  [
    "How sweet ’tis to sit ’neath a fond father’s smile, And the cares of a mother to soothe and beguile!",
    "Como é doce sentar sob o sorriso carinhoso de um pai e aliviar e distrair as preocupações de uma mãe!",
    "Home, Sweet Home",
    "John Howard Payne",
    "música",
    "",
  ],
  [
    "In a night, or in a day, In a vision, or in none,",
    "Numa noite ou num dia, numa visão ou em nenhuma,",
    "A Dream Within a Dream",
    "Edgar Allan Poe",
    "poema",
    "",
  ],
  [
    "Crooked eclipses ’gainst his glory fight, And Time that gave doth now his gift confound.",
    "Eclipses tortuosos lutam contra sua glória, e o Tempo que deu agora destrói sua dádiva.",
    "Shakespeare’s Sonnets · 60",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Over the streamlet vapors are borne, Waiting to fade at the bright coming morn.",
    "Sobre o riacho, vapores são levados, esperando desaparecer na brilhante manhã que se aproxima.",
    "Beautiful Dreamer",
    "Stephen Foster",
    "música",
    "",
  ],
  [
    "But love grows old and waxes cold, And fades away like morning dew.",
    "Mas o amor envelhece e esfria, e desaparece como o orvalho da manhã.",
    "The Water Is Wide",
    "Traditional",
    "música",
    "",
  ],
  [
    "But the broken heart it kens nae second spring again, Though the waefu’ may cease frae their greeting.",
    "Mas o coração partido sabe que não haverá outra primavera, embora os aflitos possam parar de chorar.",
    "Loch Lomond",
    "Traditional",
    "música",
    "",
  ],
  [
    "In me thou see’st the glowing of such fire That on the ashes of his youth doth lie,",
    "Em mim vês o brilho de um fogo que repousa sobre as cinzas de sua juventude;",
    "Shakespeare’s Sonnets · 73",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "The birds singing gaily, that came at my call, Give me them, and the peace of mind dearer than all!",
    "Os pássaros cantando alegremente, que vinham ao meu chamado; deem-me eles e a paz de espírito, mais preciosa que tudo!",
    "Home, Sweet Home",
    "John Howard Payne",
    "música",
    "",
  ],
  [
    "I leaned my back up against an oak, Thinking it was a trusty tree,",
    "Apoiei minhas costas num carvalho, pensando que era uma árvore confiável;",
    "The Water Is Wide",
    "Traditional",
    "música",
    "",
  ],
  [
    "And thou in this shalt find thy monument, When tyrants’ crests and tombs of brass are spent.",
    "E neste verso encontrarás teu monumento, quando os brasões de tiranos e túmulos de bronze se acabarem.",
    "Shakespeare’s Sonnets · 107",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "I my loving vigil keeping, All through the night.",
    "Mantendo minha amorosa vigília durante toda a noite.",
    "All Through the Night",
    "Traditional",
    "música",
    "",
  ],
  [
    "Sometime too hot the eye of heaven shines, And often is his gold complexion dimm’d;",
    "Às vezes, o olho do céu brilha quente demais, e muitas vezes sua tez dourada se obscurece;",
    "Shakespeare’s Sonnets · 18",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "O ye’ll tak’ the high road and I’ll tak’ the low road, And I’ll be in Scotland afore ye;",
    "Tu tomarás a estrada alta e eu tomarei a baixa, e chegarei à Escócia antes de ti;",
    "Loch Lomond",
    "Traditional",
    "música",
    "",
  ],
  [
    "The deeper that sorrow carves into your being, the more joy you can contain.",
    "Quanto mais profundamente a tristeza esculpe teu ser, mais alegria podes conter.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Once upon a midnight dreary, while I pondered, weak and weary, Over many a quaint and curious volume of forgotten lore—",
    "Certa vez, numa meia-noite sombria, enquanto refletia, fraco e cansado, sobre volumes curiosos de saberes esquecidos;",
    "The Raven",
    "Edgar Allan Poe",
    "poema",
    "",
  ],
  [
    "When wasteful war shall statues overturn, And broils root out the work of masonry,",
    "Quando a guerra devastadora derrubar estátuas e conflitos arrancarem pela raiz as obras de alvenaria;",
    "Shakespeare’s Sonnets · 55",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Soft the drowsy hours are creeping, Hill and vale in slumber sleeping,",
    "Suavemente as horas sonolentas avançam, colinas e vales dormem em repouso;",
    "All Through the Night",
    "Traditional",
    "música",
    "",
  ],
  [
    "Which by and by black night doth take away, Death’s second self, that seals up all in rest.",
    "Que logo a noite negra leva embora, segunda face da Morte, que encerra tudo em repouso.",
    "Shakespeare’s Sonnets · 73",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "In what distant deeps or skies. Burnt the fire of thine eyes?",
    "Em que distantes profundezas ou céus ardeu o fogo de teus olhos?",
    "The Tyger",
    "William Blake",
    "poema",
    "",
  ],
  [
    "Of all the comrades that e’er I had, They are sorry for my going away.",
    "De todos os companheiros que tive, eles lamentam minha partida.",
    "The Parting Glass",
    "Traditional",
    "música",
    "",
  ],
  [
    "What freezings have I felt, what dark days seen! What old December’s bareness every where!",
    "Que frios senti, que dias escuros vi! Quanta nudez do velho dezembro por toda parte!",
    "Shakespeare’s Sonnets · 97",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Because I could not stop for Death— He kindly stopped for me—",
    "Como não pude parar para a Morte, ela gentilmente parou para mim;",
    "Because I could not stop for Death",
    "Emily Dickinson",
    "poema",
    "",
  ],
  [
    "Nor did I wonder at the lily’s white, Nor praise the deep vermilion in the rose;",
    "Nem admirei a brancura do lírio, nem louvei o intenso vermelho da rosa;",
    "Shakespeare’s Sonnets · 98",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Thus mellowed to that tender light Which heaven to gaudy day denies.",
    "Assim, tudo se suaviza naquela luz terna que o céu nega ao dia espalhafatoso.",
    "She Walks in Beauty",
    "Lord Byron",
    "poema",
    "",
  ],
  [
    "From you have I been absent in the spring, When proud-pied April, dress’d in all his trim,",
    "De ti estive ausente na primavera, quando abril, orgulhoso e colorido, vestido com todos os seus adornos,",
    "Shakespeare’s Sonnets · 98",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "In the fell clutch of circumstance I have not winced nor cried aloud.",
    "No aperto cruel das circunstâncias, não me encolhi nem chorei alto.",
    "Invictus",
    "William Ernest Henley",
    "poema",
    "",
  ],
  [
    "Amazing grace! how sweet the sound That saved a wretch like me!",
    "Graça maravilhosa! Quão doce o som que salvou um miserável como eu!",
    "Amazing Grace",
    "John Newton",
    "música",
    "",
  ],
  [
    "Where thoughts serenely sweet express, How pure, how dear their dwelling-place.",
    "Onde pensamentos serenamente doces expressam quão puro e querido é o lugar onde habitam.",
    "She Walks in Beauty",
    "Lord Byron",
    "poema",
    "",
  ],
  [
    "Sleep, my child, and peace attend thee, All through the night;",
    "Dorme, meu filho, e que a paz te acompanhe durante toda a noite;",
    "All Through the Night",
    "Traditional",
    "música",
    "",
  ],
  [
    "’Gainst death and all-oblivious enmity Shall you pace forth; your praise shall still find room",
    "Contra a morte e a inimizade que tudo esquece, seguirás adiante; teu louvor ainda encontrará espaço.",
    "Shakespeare’s Sonnets · 55",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Past cure I am, now reason is past care, And frantic-mad with evermore unrest;",
    "Sem cura estou; a razão já não se importa, e enlouqueço em inquietação sem fim;",
    "Shakespeare’s Sonnets · 147",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "For the rare and radiant maiden whom the angels name Lenore— Nameless here for evermore.",
    "Pela rara e radiante donzela que os anjos chamam Lenore, sem nome aqui para sempre.",
    "The Raven",
    "Edgar Allan Poe",
    "poema",
    "",
  ],
  [
    "The mortal moon hath her eclipse endured, And the sad augurs mock their own presage;",
    "A lua mortal suportou seu eclipse, e os tristes áugures zombam de seus próprios presságios;",
    "Shakespeare’s Sonnets · 107",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "For thy sweet love remember’d such wealth brings That then I scorn to change my state with kings.",
    "Pois a lembrança de teu doce amor traz tamanha riqueza que desprezo trocar meu estado pelo de reis.",
    "Shakespeare’s Sonnets · 29",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "We passed the School, where Children strove At Recess—in the Ring—",
    "Passamos pela escola, onde as crianças disputavam no recreio, em círculo;",
    "Because I could not stop for Death",
    "Emily Dickinson",
    "poema",
    "",
  ],
  [
    "They stretched in never-ending line Along the margin of a bay:",
    "Estendiam-se em linha interminável ao longo da margem de uma baía;",
    "I Wandered Lonely as a Cloud",
    "William Wordsworth",
    "poema",
    "",
  ],
  [
    "And every fair from fair sometime declines, By chance, or nature’s changing course, untrimm’d;",
    "E tudo o que é belo um dia deixa de ser belo, por acaso ou pelo curso da natureza;",
    "Shakespeare’s Sonnets · 18",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Sounds of the rude world heard in the day, Lulled by the moonlight have all passed away!",
    "Os sons do mundo rude ouvidos durante o dia, embalados pela luz da lua, desapareceram!",
    "Beautiful Dreamer",
    "Stephen Foster",
    "música",
    "",
  ],
  [
    "I will arise and go now, and go to Innisfree, And a small cabin build there, of clay and wattles made;",
    "Levantarei e irei agora, e irei a Innisfree, e construirei ali uma pequena cabana de barro e ramos;",
    "The Lake Isle of Innisfree",
    "W. B. Yeats",
    "poema",
    "",
  ],
  [
    "And sweetest—in the Gale—is heard— And sore must be the storm—",
    "E mais doce é ouvido no vendaval, e terrível deve ser a tempestade;",
    "Hope is the thing with feathers",
    "Emily Dickinson",
    "poema",
    "",
  ],
  [
    "I met a traveller from an antique land, Who said—“Two vast and trunkless legs of stone",
    "Encontrei um viajante de uma terra antiga que disse: duas vastas pernas de pedra sem tronco",
    "Ozymandias",
    "Percy Bysshe Shelley",
    "poema",
    "",
  ],
  [
    "Should auld acquaintance be forgot, And never brought to mind?",
    "Devem velhos conhecidos ser esquecidos e jamais lembrados?",
    "Auld Lang Syne",
    "Robert Burns",
    "música",
    "",
  ],
  [
    "Beside the lake, beneath the trees, Fluttering and dancing in the breeze.",
    "Junto ao lago, sob as árvores, esvoaçando e dançando na brisa.",
    "I Wandered Lonely as a Cloud",
    "William Wordsworth",
    "poema",
    "",
  ],
  [
    "Tell me not, in mournful numbers, Life is but an empty dream!—",
    "Não me digas, em versos tristes, que a vida é apenas um sonho vazio!",
    "A Psalm of Life",
    "Henry Wadsworth Longfellow",
    "poema",
    "",
  ],
  [
    "’Tis I’ll be here in sunshine or in shadow, Oh, Danny boy, oh, Danny boy, I love you so!",
    "Estarei aqui sob o sol ou na sombra, oh, Danny boy, eu te amo tanto!",
    "Danny Boy",
    "Frederic Weatherly",
    "música",
    "",
  ],
  [
    "And, for they look’d but with divining eyes, They had not skill enough your worth to sing:",
    "E, como enxergavam apenas com olhos proféticos, não tinham habilidade suficiente para cantar teu valor;",
    "Shakespeare’s Sonnets · 106",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Ye’ll come and find the place where I am lying, And kneel and say an Ave there for me.",
    "Virás encontrar o lugar onde estou e te ajoelharás para rezar uma ave-maria por mim.",
    "Danny Boy",
    "Frederic Weatherly",
    "música",
    "",
  ],
  [
    "Dust thou art, to dust returnest, Was not spoken of the soul.",
    "Pó és e ao pó retornarás não foi dito da alma.",
    "A Psalm of Life",
    "Henry Wadsworth Longfellow",
    "poema",
    "",
  ],
  [
    "He will my shield and portion be, As long as life endures.",
    "Ele será meu escudo e minha porção enquanto durar a vida.",
    "Amazing Grace",
    "John Newton",
    "música",
    "",
  ],
  [
    "And then he drank a Dew From a convenient Grass—",
    "E então bebeu uma gota de orvalho de uma relva próxima;",
    "A Bird came down the Walk",
    "Emily Dickinson",
    "poema",
    "",
  ],
  [
    "Rough winds do shake the darling buds of May, And summer’s lease hath all too short a date:",
    "Ventos fortes sacodem os queridos botões de maio, e o verão tem prazo curto demais:",
    "Shakespeare’s Sonnets · 18",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "O’er thy spirit gently stealing, Visions of delight revealing.",
    "Sobre teu espírito, deslizando suavemente, revelando visões de alegria.",
    "All Through the Night",
    "Traditional",
    "música",
    "",
  ],
  [
    "So fill to me the parting glass, Good night and joy be with you all.",
    "Então encham para mim o copo da despedida; boa noite e alegria a todos vocês.",
    "The Parting Glass",
    "Traditional",
    "música",
    "",
  ],
  [
    "Such seems your beauty still. Three winters cold Have from the forests shook three summers’ pride,",
    "Assim tua beleza ainda me parece. Três invernos frios sacudiram das florestas o orgulho de três verões;",
    "Shakespeare’s Sonnets · 104",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Then will all clouds of sorrow depart, Beautiful dreamer, awake unto me!",
    "Então todas as nuvens de tristeza partirão; bela sonhadora, desperte para mim!",
    "Beautiful Dreamer",
    "Stephen Foster",
    "música",
    "",
  ],
  [
    "Which alters when it alteration finds, Or bends with the remover to remove:",
    "Que muda quando encontra mudança ou se inclina para desaparecer com quem se afasta;",
    "Shakespeare’s Sonnets · 116",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "I have seen roses damask’d, red and white, But no such roses see I in her cheeks;",
    "Vi rosas mescladas de vermelho e branco, mas não vejo tais rosas em suas faces;",
    "Shakespeare’s Sonnets · 130",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "That my days have been a dream; Yet if hope has flown away",
    "Que meus dias foram um sonho; ainda assim, se a esperança se foi",
    "A Dream Within a Dream",
    "Edgar Allan Poe",
    "poema",
    "",
  ],
  [
    "And then hopped sidewise to the Wall To let a Beetle pass—",
    "E então saltou de lado para o muro para deixar passar um besouro;",
    "A Bird came down the Walk",
    "Emily Dickinson",
    "poema",
    "",
  ],
  [
    "For fear of which, hear this, thou age unbred: Ere you were born was beauty’s summer dead.",
    "Por temor disso, ouve-me, geração ainda não nascida: antes de nasceres, o verão da beleza já havia morrido.",
    "Shakespeare’s Sonnets · 104",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "I see their antique pen would have express’d Even such a beauty as you master now.",
    "Vejo que suas penas antigas teriam expressado exatamente a beleza que agora dominas.",
    "Shakespeare’s Sonnets · 106",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "And I shall have some peace there, for peace comes dropping slow, Dropping from the veils of the morning to where the cricket sings;",
    "E terei alguma paz ali, pois a paz cai devagar, dos véus da manhã até onde canta o grilo;",
    "The Lake Isle of Innisfree",
    "W. B. Yeats",
    "poema",
    "",
  ],
  [
    "If you can wait and not be tired by waiting, Or being lied about, don’t deal in lies,",
    "Se podes esperar sem te cansar da espera ou, sendo alvo de mentiras, não lidar com mentiras;",
    "If—",
    "Rudyard Kipling",
    "poema",
    "",
  ],
  [
    "And there are those who give and know not pain in giving, nor do they seek joy, nor give with mindfulness of virtue;",
    "E há os que dão sem sentir dor ao dar, sem buscar alegria nem dar pensando na virtude;",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Not enjoyment, and not sorrow, Is our destined end or way;",
    "Nem o prazer nem a tristeza são nosso destino ou caminho;",
    "A Psalm of Life",
    "Henry Wadsworth Longfellow",
    "poema",
    "",
  ],
  [
    "My love is as a fever, longing still For that which longer nurseth the disease;",
    "Meu amor é como uma febre, ainda desejando aquilo que por mais tempo alimenta a doença;",
    "Shakespeare’s Sonnets · 147",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Feeds on the rarities of nature’s truth, And nothing stands but for his scythe to mow:",
    "Alimenta-se das raridades da verdade da natureza, e nada resiste à sua foice:",
    "Shakespeare’s Sonnets · 60",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "But if the while I think on thee, dear friend, All losses are restored and sorrows end.",
    "Mas, se enquanto isso penso em ti, querido amigo, todas as perdas são restauradas e as tristezas acabam.",
    "Shakespeare’s Sonnets · 30",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "The charter of thy worth gives thee releasing; My bonds in thee are all determinate.",
    "A carta de teu valor te liberta; meus laços contigo estão todos definidos.",
    "Shakespeare’s Sonnets · 87",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "The Lord has promised good to me, His word my hope secures;",
    "O Senhor prometeu o bem para mim; sua palavra garante minha esperança;",
    "Amazing Grace",
    "John Newton",
    "música",
    "",
  ],
  [
    "And I shall hear, though soft you tread above me, And all my grave will warmer, sweeter be,",
    "E ouvirei, embora caminhes suavemente acima de mim, e toda minha sepultura ficará mais quente e doce;",
    "Danny Boy",
    "Frederic Weatherly",
    "música",
    "",
  ],
  [
    "Is but a dream within a dream. I stand amid the roar",
    "É apenas um sonho dentro de um sonho. Estou em meio ao rugido",
    "A Dream Within a Dream",
    "Edgar Allan Poe",
    "poema",
    "",
  ],
  [
    "They were but sweet, but figures of delight, Drawn after you, you pattern of all those.",
    "Eram apenas doces, figuras de prazer, desenhadas a partir de ti, modelo de todas elas.",
    "Shakespeare’s Sonnets · 98",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "I grant I never saw a goddess go; My mistress, when she walks, treads on the ground:",
    "Admito que jamais vi uma deusa andar; minha amada, quando caminha, pisa no chão:",
    "Shakespeare’s Sonnets · 130",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Should auld acquaintance be forgot, And auld lang syne!",
    "Devem velhos conhecidos ser esquecidos, e os velhos tempos também?",
    "Auld Lang Syne",
    "Robert Burns",
    "música",
    "",
  ],
  [
    "Each changing place with that which goes before, In sequent toil all forwards do contend.",
    "Cada uma ocupa o lugar da anterior; em esforço sucessivo, todas avançam.",
    "Shakespeare’s Sonnets · 60",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Then can I grieve at grievances foregone, And heavily from woe to woe tell o’er",
    "Então posso lamentar novamente antigas mágoas e, pesadamente, contar de tristeza em tristeza",
    "Shakespeare’s Sonnets · 30",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "And when thy heart began to beat, What dread hand? & what dread feet?",
    "E quando teu coração começou a bater, que mão terrível? E que pés terríveis?",
    "The Tyger",
    "William Blake",
    "poema",
    "",
  ],
  [
    "So, till the judgment that yourself arise, You live in this, and dwell in lovers’ eyes.",
    "Assim, até o juízo em que te erguerás, vives nisto e habitas nos olhos dos amantes.",
    "Shakespeare’s Sonnets · 55",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Then can I drown an eye, unused to flow, For precious friends hid in death’s dateless night,",
    "Então posso afogar em lágrimas olhos pouco acostumados a chorar por amigos preciosos escondidos na noite eterna da morte;",
    "Shakespeare’s Sonnets · 30",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "But we’ve wander’d mony a weary fit, Sin’ auld lang syne.",
    "Mas vagamos muitos passos cansados desde os velhos tempos.",
    "Auld Lang Syne",
    "Robert Burns",
    "música",
    "",
  ],
  [
    "But me and my true love will never meet again, On the bonnie, bonnie banks of Loch Lomond.",
    "Mas eu e meu verdadeiro amor jamais nos encontraremos novamente nas belas margens de Loch Lomond.",
    "Loch Lomond",
    "Traditional",
    "música",
    "",
  ],
  [
    "He glanced with rapid eyes That hurried all abroad—",
    "Ele lançou olhares rápidos que se apressavam por toda parte;",
    "A Bird came down the Walk",
    "Emily Dickinson",
    "poema",
    "",
  ],
  [
    "In me thou see’st the twilight of such day As after sunset fadeth in the west,",
    "Em mim vês o crepúsculo de um dia que se apaga no oeste depois do pôr do sol;",
    "Shakespeare’s Sonnets · 73",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "I’ll gently rise and softly call, Good night and joy be with you all.",
    "Erguerei-me gentilmente e chamarei baixinho: boa noite e alegria a todos vocês.",
    "The Parting Glass",
    "Traditional",
    "música",
    "",
  ],
  [
    "Beyond this place of wrath and tears Looms but the Horror of the shade,",
    "Além deste lugar de ira e lágrimas, ergue-se apenas o horror da sombra;",
    "Invictus",
    "William Ernest Henley",
    "poema",
    "",
  ],
  [
    "Hath left me, and I desperate now approve Desire is death, which physic did except.",
    "Abandonou-me, e agora, desesperado, reconheço que o desejo é morte, aquilo que o remédio queria evitar.",
    "Shakespeare’s Sonnets · 147",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Now with the drops of this most balmy time My love looks fresh, and Death to me subscribes,",
    "Agora, com as gotas deste tempo tão ameno, meu amor parece renovado, e a Morte se rende a mim;",
    "Shakespeare’s Sonnets · 107",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "To me, fair friend, you never can be old, For as you were when first your eye I eyed,",
    "Para mim, belo amigo, você jamais envelhecerá, pois, como era quando meus olhos o viram pela primeira vez,",
    "Shakespeare’s Sonnets · 104",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "And yet, by heaven, I think my love as rare As any she belied with false compare.",
    "E, no entanto, pelos céus, considero meu amor tão raro quanto qualquer mulher falsamente comparada.",
    "Shakespeare’s Sonnets · 130",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "“’Tis some visitor,” I muttered, “tapping at my chamber door— Only this and nothing more.”",
    "É algum visitante, murmurei, batendo à porta do meu quarto, apenas isso e nada mais.",
    "The Raven",
    "Edgar Allan Poe",
    "poema",
    "",
  ],
  [
    "And wrinkled lip, and sneer of cold command, Tell that its sculptor well those passions read",
    "E o lábio enrugado e o escárnio de comando frio mostram que o escultor compreendeu bem essas paixões.",
    "Ozymandias",
    "Percy Bysshe Shelley",
    "poema",
    "",
  ],
  [
    "We twa hae run about the braes, And pu’d the gowans fine;",
    "Nós dois corremos pelas colinas e colhemos belas margaridas;",
    "Auld Lang Syne",
    "Robert Burns",
    "música",
    "",
  ],
  [
    "Feeding on that which doth preserve the ill, The uncertain sickly appetite to please.",
    "Alimentando-se daquilo que preserva o mal, para satisfazer o incerto apetite doentio.",
    "Shakespeare’s Sonnets · 147",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Is it therefore the less gone? All that we see or seem",
    "Está, portanto, menos perdida? Tudo o que vemos ou parecemos ver",
    "A Dream Within a Dream",
    "Edgar Allan Poe",
    "poema",
    "",
  ],
  [
    "If you can dream—and not make dreams your master; If you can think—and not make thoughts your aim;",
    "Se podes sonhar sem fazer dos sonhos teu senhor; se podes pensar sem fazer dos pensamentos teu objetivo;",
    "If—",
    "Rudyard Kipling",
    "poema",
    "",
  ],
  [
    "The sad account of fore-bemoaned moan, Which I new pay as if not paid before.",
    "A triste conta de lamentos já lamentados, que agora pago novamente como se não tivesse pago antes.",
    "Shakespeare’s Sonnets · 30",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "I love to hear her speak, yet well I know That music hath a far more pleasing sound;",
    "Adoro ouvi-la falar, mas sei bem que a música tem um som muito mais agradável;",
    "Shakespeare’s Sonnets · 130",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Nor Mars his sword nor war’s quick fire shall burn The living record of your memory.",
    "Nem a espada de Marte nem o fogo veloz da guerra queimarão o registro vivo de tua memória.",
    "Shakespeare’s Sonnets · 55",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "If you can trust yourself when all men doubt you, But make allowance for their doubting too;",
    "Se podes confiar em ti quando todos duvidam, mas também levar em conta as dúvidas deles;",
    "If—",
    "Rudyard Kipling",
    "poema",
    "",
  ],
  [
    "I once was lost, but now am found, Was blind, but now I see.",
    "Estive perdido, mas agora fui encontrado; era cego, mas agora vejo.",
    "Amazing Grace",
    "John Newton",
    "música",
    "",
  ],
  [
    "We twa hae paidl’d i’ the burn, Frae morning sun till dine;",
    "Nós dois remamos no riacho desde o sol da manhã até o jantar;",
    "Auld Lang Syne",
    "Robert Burns",
    "música",
    "",
  ],
  [
    "Then, in the blazon of sweet beauty’s best, Of hand, of foot, of lip, of eye, of brow,",
    "Então, no brasão do melhor da doce beleza, da mão, do pé, dos lábios, dos olhos, da fronte,",
    "Shakespeare’s Sonnets · 106",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Your joy is your sorrow unmasked.",
    "Tua alegria é tua tristeza sem máscara.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "By yon bonnie banks and by yon bonnie braes, Where the sun shines bright on Loch Lomond,",
    "Naquelas belas margens e colinas, onde o sol brilha sobre Loch Lomond,",
    "Loch Lomond",
    "Traditional",
    "música",
    "",
  ],
  [
    "Love alters not with his brief hours and weeks, But bears it out even to the edge of doom.",
    "O amor não muda com suas breves horas e semanas, mas resiste até o limite do destino.",
    "Shakespeare’s Sonnets · 116",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "What immortal hand or eye, Could frame thy fearful symmetry?",
    "Que mão ou olho imortal poderia criar tua terrível simetria?",
    "The Tyger",
    "William Blake",
    "poema",
    "",
  ],
  [
    "Not mine own fears, nor the prophetic soul Of the wide world dreaming on things to come,",
    "Nem meus próprios medos, nem a alma profética do vasto mundo que sonha com o futuro,",
    "Shakespeare’s Sonnets · 107",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Guardian angels God will send thee, All through the night.",
    "Deus enviará anjos guardiões para ti durante toda a noite.",
    "All Through the Night",
    "Traditional",
    "música",
    "",
  ],
  [
    "While I stand on the roadway, or on the pavements grey, I hear it in the deep heart’s core.",
    "Enquanto estou na estrada ou nas calçadas cinzentas, ouço-o no fundo do meu coração.",
    "The Lake Isle of Innisfree",
    "W. B. Yeats",
    "poema",
    "",
  ],
  [
    "Farewell! thou art too dear for my possessing, And like enough thou know’st thy estimate:",
    "Adeus! És precioso demais para que eu te possua, e provavelmente conheces teu próprio valor:",
    "Shakespeare’s Sonnets · 87",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Time doth transfix the flourish set on youth And delves the parallels in beauty’s brow,",
    "O Tempo atravessa a flor da juventude e cava linhas na fronte da beleza;",
    "Shakespeare’s Sonnets · 60",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Oh, Danny boy, the pipes, the pipes are calling From glen to glen, and down the mountain side.",
    "Oh, Danny boy, as gaitas chamam de vale em vale e pela encosta da montanha.",
    "Danny Boy",
    "Frederic Weatherly",
    "música",
    "",
  ],
  [
    "And yet the menace of the years Finds and shall find me unafraid.",
    "E, ainda assim, a ameaça dos anos me encontra e me encontrará sem medo.",
    "Invictus",
    "William Ernest Henley",
    "poema",
    "",
  ],
  [
    "For you will bend and tell me that you love me, And I shall sleep in peace until you come to me.",
    "Pois te inclinarás e me dirás que me amas, e dormirei em paz até que venhas a mim.",
    "Danny Boy",
    "Frederic Weatherly",
    "música",
    "",
  ],
  [
    "But you shall shine more bright in these contents Than unswept stone, besmear’d with sluttish time.",
    "Mas brilharás mais intensamente nestes versos do que pedras não varridas, manchadas pelo tempo desleixado.",
    "Shakespeare’s Sonnets · 55",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "And all the harm that e’er I’ve done, Alas, it was to none but me.",
    "E todo o mal que já fiz, infelizmente, foi apenas a mim mesmo.",
    "The Parting Glass",
    "Traditional",
    "música",
    "",
  ],
  [
    "Thus have I had thee, as a dream doth flatter, In sleep a king, but waking no such matter.",
    "Assim te tive, como um sonho que ilude: no sono, um rei; ao despertar, nada disso.",
    "Shakespeare’s Sonnets · 87",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "The water is wide, I cannot get o’er, And neither have I wings to fly.",
    "A água é larga, não consigo atravessá-la, e também não tenho asas para voar.",
    "The Water Is Wide",
    "Traditional",
    "música",
    "",
  ],
  [
    "Beautiful dreamer, out on the sea, Mermaids are chanting the wild lorelei;",
    "Bela sonhadora, lá no mar, sereias entoam a selvagem Lorelei;",
    "Beautiful Dreamer",
    "Stephen Foster",
    "música",
    "",
  ],
  [
    "When in the chronicle of wasted time I see descriptions of the fairest wights,",
    "Quando na crônica do tempo passado vejo descrições dos seres mais belos,",
    "Shakespeare’s Sonnets · 106",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Ten thousand saw I at a glance, Tossing their heads in sprightly dance.",
    "Vi dez mil num relance, balançando a cabeça em dança alegre.",
    "I Wandered Lonely as a Cloud",
    "William Wordsworth",
    "poema",
    "",
  ],
  [
    "Surely he who is worthy to receive his days and his nights, is worthy of all else from you.",
    "Certamente quem merece receber seus dias e suas noites merece receber de ti tudo o mais.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "How like a winter hath my absence been From thee, the pleasure of the fleeting year!",
    "Quão parecido com um inverno foi meu afastamento de ti, prazer do ano fugaz!",
    "Shakespeare’s Sonnets · 97",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Even those who limp go not backward.",
    "Mesmo os que mancam não retrocedem.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Not marble, nor the gilded monuments Of princes, shall outlive this powerful rhyme;",
    "Nem o mármore, nem os monumentos dourados dos príncipes sobreviverão a este poderoso verso;",
    "Shakespeare’s Sonnets · 55",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "And weep afresh love’s long since cancell’d woe, And moan the expense of many a vanish’d sight:",
    "E chorar novamente a dor do amor há muito cancelada, e lamentar o preço de muitas visões desaparecidas:",
    "Shakespeare’s Sonnets · 30",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Nativity, once in the main of light, Crawls to maturity, wherewith being crown’d,",
    "O nascimento, uma vez no vasto mar de luz, rasteja até a maturidade, com a qual é coroado;",
    "Shakespeare’s Sonnets · 60",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Where in purple hue the Hieland hills we view, And the moon coming out in the gloaming.",
    "Onde vemos as colinas das Terras Altas em tom púrpura e a lua surgindo no crepúsculo.",
    "Loch Lomond",
    "Traditional",
    "música",
    "",
  ],
  [
    "Thyself thou gav’st, thy own worth then not knowing, Or me, to whom thou gav’st it, else mistaking;",
    "Tu te entregaste sem conhecer teu próprio valor, ou me deste a mim por engano;",
    "Shakespeare’s Sonnets · 87",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "This thou perceiv’st, which makes thy love more strong, To love that well which thou must leave ere long.",
    "Isso percebes, o que torna teu amor mais forte: amar bem aquilo que em breve terás de deixar.",
    "Shakespeare’s Sonnets · 73",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Under the bludgeonings of chance My head is bloody, but unbowed.",
    "Sob os golpes do acaso, minha cabeça sangra, mas permanece erguida.",
    "Invictus",
    "William Ernest Henley",
    "poema",
    "",
  ],
  [
    "Give me a boat that can carry two, And both shall row, my love and I.",
    "Dê-me um barco que possa levar dois, e ambos remaremos, meu amor e eu.",
    "The Water Is Wide",
    "Traditional",
    "música",
    "",
  ],
  [
    "I am no bird; and no net ensnares me.",
    "Não sou pássaro algum; e nenhuma rede me prende.",
    "Jane Eyre",
    "Charlotte Brontë",
    "livro",
    "",
  ],
  [
    "I am not afraid of storms, for I am learning how to sail my ship.",
    "Não tenho medo de tempestades, pois estou aprendendo a conduzir meu navio.",
    "Little Women",
    "Louisa May Alcott",
    "livro",
    "",
  ],
  [
    "Oh Shenandoah, I long to see you, Away, we’re bound away across the wide Missouri.",
    "Oh, Shenandoah, anseio por te ver; seguimos viagem pelo vasto Missouri.",
    "Shenandoah",
    "Traditional",
    "música",
    "",
  ],
  [
    "Like as the waves make towards the pebbled shore, So do our minutes hasten to their end;",
    "Como as ondas avançam em direção à praia de seixos, assim nossos minutos correm para o fim;",
    "Shakespeare’s Sonnets · 60",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Give your hearts, but not into each other’s keeping.",
    "Deem seus corações, mas não para que o outro os guarde.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "The summer’s gone, and all the roses falling, ’Tis you, ’tis you must go and I must bide.",
    "O verão se foi e todas as rosas caem; és tu quem deve partir e eu quem devo ficar.",
    "Danny Boy",
    "Frederic Weatherly",
    "música",
    "",
  ],
  [
    "O love is handsome and love is fine, And love’s a jewel when first it’s new,",
    "O amor é belo e bom, e é uma joia quando ainda é novo;",
    "The Water Is Wide",
    "Traditional",
    "música",
    "",
  ],
  [
    "And in some perfumes is there more delight Than in the breath that from my mistress reeks.",
    "E alguns perfumes dão mais prazer que o hálito que minha amada exala.",
    "Shakespeare’s Sonnets · 130",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Give one another of your bread but eat not from the same loaf.",
    "Deem um ao outro de seu pão, mas não comam do mesmo pão.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Bearing the wanton burthen of the prime, Like widow’d wombs after their lords’ decease:",
    "Carregando o fardo exuberante da primavera, como ventres viúvos após a morte de seus senhores:",
    "Shakespeare’s Sonnets · 97",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "For we, which now behold these present days, Have eyes to wonder, but lack tongues to praise.",
    "Pois nós, que contemplamos os dias presentes, temos olhos para nos maravilhar, mas faltam-nos línguas para louvar.",
    "Shakespeare’s Sonnets · 106",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "It is well to give when asked, but it is better to give unasked, through understanding;",
    "É bom dar quando solicitado, mas é melhor dar sem que peçam, por compreensão;",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "For seven long years I’ve been a rover, Away, you rolling river,",
    "Por sete longos anos vaguei, ó rio que flui,",
    "Shenandoah",
    "Traditional",
    "música",
    "",
  ],
  [
    "My mistress’ eyes are nothing like the sun; Coral is far more red than her lips’ red;",
    "Os olhos de minha amada nada têm de sol; o coral é muito mais vermelho que seus lábios;",
    "Shakespeare’s Sonnets · 130",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "These are the believers in life and the bounty of life, and their coffer is never empty.",
    "Estes acreditam na vida e em sua abundância, e seu cofre jamais fica vazio.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "It is the star to every wandering bark, Whose worth’s unknown, although his height be taken.",
    "É a estrela de todo barco errante, cujo valor é desconhecido, embora sua altura seja medida.",
    "Shakespeare’s Sonnets · 116",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "I wandered lonely as a cloud That floats on high o’er vales and hills,",
    "Eu vagueava solitário como uma nuvem que flutua no alto sobre vales e colinas;",
    "I Wandered Lonely as a Cloud",
    "William Wordsworth",
    "poema",
    "",
  ],
  [
    "O no! it is an ever-fixed mark That looks on tempests and is never shaken;",
    "Oh, não! É um marco sempre fixo que contempla tempestades e jamais se abala;",
    "Shakespeare’s Sonnets · 116",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Yet this abundant issue seem’d to me But hope of orphans and unfather’d fruit;",
    "Ainda assim, essa abundância me parecia apenas esperança de órfãos e frutos sem pai;",
    "Shakespeare’s Sonnets · 97",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "That time of year thou mayst in me behold When yellow leaves, or none, or few, do hang",
    "Em mim podes contemplar aquela época do ano em que folhas amarelas, poucas ou nenhuma, pendem;",
    "Shakespeare’s Sonnets · 73",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Love’s not Time’s fool, though rosy lips and cheeks Within his bending sickle’s compass come;",
    "O amor não é tolo do Tempo, embora lábios e faces rosadas entrem no alcance de sua foice;",
    "Shakespeare’s Sonnets · 116",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "And yet this time removed was summer’s time; The teeming autumn, big with rich increase,",
    "E, no entanto, aquele tempo distante era verão; o outono fecundo, cheio de rica abundância;",
    "Shakespeare’s Sonnets · 97",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Let me not to the marriage of true minds Admit impediments. Love is not love",
    "Que eu não admita impedimentos ao casamento de mentes verdadeiras. O amor não é amor",
    "Shakespeare’s Sonnets · 116",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Oh Shenandoah, I long to hear you, Away, we’re bound away across the wide Missouri.",
    "Oh, Shenandoah, anseio por te ouvir; seguimos viagem pelo vasto Missouri.",
    "Shenandoah",
    "Traditional",
    "música",
    "",
  ],
  [
    "When all at once I saw a crowd, A host, of golden daffodils;",
    "Quando de repente vi uma multidão, uma hoste de narcisos dourados;",
    "I Wandered Lonely as a Cloud",
    "William Wordsworth",
    "poema",
    "",
  ],
  [
    "As the death-bed whereon it must expire, Consumed with that which it was nourish’d by.",
    "Como o leito de morte onde deve expirar, consumido por aquilo que o alimentou.",
    "Shakespeare’s Sonnets · 73",
    "William Shakespeare",
    "livro",
    "https://www.gutenberg.org/cache/epub/1105/pg1105-images.html",
  ],
  [
    "Oh Shenandoah, I love your daughter, Away, you rolling river,",
    "Oh, Shenandoah, amo tua filha, ó rio que flui;",
    "Shenandoah",
    "Traditional",
    "música",
    "",
  ],
  [
    "It grows in the sun and sleeps in the stillness of the night; and it is not dreamless.",
    "Cresce ao sol e dorme na quietude da noite, mas não deixa de sonhar.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Oh Shenandoah, I love your daughter, Away, we’re bound away across the wide Missouri.",
    "Oh, Shenandoah, amo tua filha; seguimos viagem pelo vasto Missouri.",
    "Shenandoah",
    "Traditional",
    "música",
    "",
  ],
  [
    "And forget not that the earth delights to feel your bare feet and the winds long to play with your hair.",
    "E não esqueças que a terra se deleita em sentir teus pés descalços e os ventos desejam brincar com teus cabelos.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Oh Shenandoah, I long to hear you, Away, you rolling river,",
    "Oh, Shenandoah, anseio por te ouvir, ó rio que flui;",
    "Shenandoah",
    "Traditional",
    "música",
    "",
  ],
  [
    "You are good when you are one with yourself.",
    "És bom quando estás em harmonia contigo mesmo.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Oh Shenandoah, I long to see you, Away, you rolling river,",
    "Oh, Shenandoah, anseio por te ver, ó rio que flui;",
    "Shenandoah",
    "Traditional",
    "música",
    "",
  ],
  [
    "Through the hands of such as these God speaks, and from behind their eyes He smiles upon the earth.",
    "Pelas mãos de pessoas assim Deus fala, e por trás de seus olhos Ele sorri para a terra.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "There are those who give with joy, and that joy is their reward.",
    "Há os que dão com alegria, e essa alegria é sua recompensa.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "When you are joyous, look deep into your heart and you shall find it is only that which has given you sorrow that is giving you joy.",
    "Quando estiveres alegre, olha fundo em teu coração e descobrirás que aquilo que te trouxe tristeza também te traz alegria.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "And there are those who give with pain, and that pain is their baptism.",
    "E há os que dão com dor, e essa dor é seu batismo.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "They give as in yonder valley the myrtle breathes its fragrance into space.",
    "Eles dão como, naquele vale, a murta exala sua fragrância no espaço.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Yet you are not evil when you seek gain for yourself.",
    "Mas não és mau quando buscas ganho para ti mesmo.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Yet when you are not one with yourself you are not evil.",
    "E quando não estás em harmonia contigo mesmo, não és mau.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "For in truth it is life that gives unto life—while you, who deem yourself a giver, are but a witness.",
    "Pois, na verdade, é a vida que dá à vida, enquanto tu, que te julgas doador, és apenas testemunha.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "For the breath of life is in the sunlight and the hand of life is in the wind.",
    "Pois o sopro da vida está na luz do sol e a mão da vida está no vento.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "You often say, “I would give, but only to the deserving.”",
    "Muitas vezes dizes: eu daria, mas apenas aos merecedores.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "For only the hand of Life can contain your hearts.",
    "Pois somente a mão da Vida pode conter seus corações.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "They give that they may live, for to withhold is to perish.",
    "Eles dão para viver, pois reter é perecer.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Pleasure is a freedom-song, but it is not freedom.",
    "O prazer é uma canção de liberdade, mas não é liberdade.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "For what are your possessions but things you keep and guard for fear you may need them tomorrow?",
    "Pois o que são teus bens senão coisas que guardas por medo de precisar delas amanhã?",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "For that which is boundless in you abides in the mansion of the sky, whose door is the morning mist, and whose windows are the songs and the silences of night.",
    "Pois aquilo que é ilimitado em ti habita na mansão do céu, cuja porta é a névoa da manhã e cujas janelas são os cantos e os silêncios da noite.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Your house is your larger body.",
    "Tua casa é teu corpo maior.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "And what desert greater shall there be, than that which lies in the courage and the confidence, nay the charity, of receiving?",
    "E que merecimento maior haverá do que aquele que reside na coragem, na confiança e até na caridade de receber?",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "You are good when you walk to your goal firmly and with bold steps.",
    "És bom quando caminhas para teu objetivo com firmeza e passos ousados.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Love one another, but make not a bond of love:",
    "Amem-se uns aos outros, mas não façam do amor uma prisão:",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Beauty is eternity gazing at itself in a mirror.",
    "A beleza é a eternidade contemplando a si mesma num espelho.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "It is the caged taking wing, but it is not space encompassed.",
    "É o pássaro engaiolado alçando voo, mas não é a imensidão do espaço.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "In your longing for your giant self lies your goodness: and that longing is in all of you.",
    "No teu anseio pelo teu eu grandioso reside tua bondade, e esse anseio está em todos vocês.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Rather rise together with the giver on his gifts as on wings;",
    "Antes, elevem-se juntos com o doador sobre suas dádivas, como sobre asas;",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "And when he speaks to you believe in him, though his voice may shatter your dreams as the north wind lays waste the garden.",
    "E quando ele falar contigo, acredita nele, ainda que sua voz possa despedaçar teus sonhos como o vento norte devasta o jardim.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Let it rather be a moving sea between the shores of your souls.",
    "Que seja, antes, um mar em movimento entre as margens de suas almas.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "You are good when you strive to give of yourself.",
    "És bom quando te esforças para dar de ti mesmo.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "But I say unto you, they are inseparable.",
    "Mas eu vos digo: são inseparáveis.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Your house shall not be an anchor but a mast.",
    "Tua casa não será uma âncora, mas um mastro.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "All you have shall some day be given;",
    "Tudo o que tens um dia será dado;",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "And there are those who have little and give it all.",
    "E há os que têm pouco e dão tudo.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "And stand together yet not too near together:",
    "E permaneçam juntos, mas não próximos demais:",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "There are those who give little of the much which they have—and they give it for recognition and their hidden desire makes their gifts unwholesome.",
    "Há os que dão pouco do muito que têm e o fazem para receber reconhecimento, e seu desejo oculto torna suas dádivas impuras.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Your clothes conceal much of your beauty, yet they hide not the unbeautiful.",
    "Tuas roupas escondem grande parte de tua beleza, mas não escondem o que não é belo.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Together they come, and when one sits alone with you at your board, remember that the other is asleep upon your bed.",
    "Juntos eles chegam, e quando um se senta sozinho contigo à mesa, lembra-te de que o outro dorme em tua cama.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Therefore give now, that the season of giving may be yours and not your inheritors’.",
    "Portanto, dá agora, para que a época de dar seja tua e não de teus herdeiros.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "And is not the lute that soothes your spirit, the very wood that was hollowed with knives?",
    "E o alaúde que acalma teu espírito não é a mesma madeira que foi escavada com facas?",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "And you receivers—and you are all receivers—assume no weight of gratitude, lest you lay a yoke upon yourself and upon him who gives.",
    "E vocês, receptores, pois todos recebem, não carreguem o peso da gratidão, para não impor um jugo a si mesmos e a quem dá.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "It shall not be a glistening film that covers a wound, but an eyelid that guards the eye.",
    "Não será uma película brilhante que cobre uma ferida, mas uma pálpebra que protege o olho.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "It is when you give of yourself that you truly give.",
    "É quando dás de ti mesmo que verdadeiramente dás.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "For to be overmindful of your debt, is to doubt his generosity who has the free-hearted earth for mother, and God for father.",
    "Pois preocupar-se demais com tua dívida é duvidar da generosidade daquele cuja mãe é a terra de coração livre e cujo pai é Deus.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Is not the cup that holds your wine the very cup that was burned in the potter’s oven?",
    "Não é a taça que contém teu vinho a mesma taça que foi queimada no forno do oleiro?",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "When you are sorrowful look again in your heart, and you shall see that in truth you are weeping for that which has been your delight.",
    "Quando estiveres triste, olha novamente em teu coração e verás que, na verdade, choras por aquilo que foi tua alegria.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "The trees in your orchard say not so, nor the flocks in your pasture.",
    "As árvores de teu pomar não dizem isso, nem os rebanhos de teu pasto.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "And he who has deserved to drink from the ocean of life deserves to fill his cup from your little stream.",
    "E aquele que mereceu beber do oceano da vida merece encher sua taça em teu pequeno riacho.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "It is the blossoming of your desires, but it is not their fruit.",
    "É o florescer de teus desejos, mas não é seu fruto.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "And tomorrow, what shall tomorrow bring to the overprudent dog burying bones in the trackless sand as he follows the pilgrims to the holy city?",
    "E amanhã, o que trará ao cão excessivamente prudente que enterra ossos na areia sem trilhas enquanto segue peregrinos à cidade santa?",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "You give but little when you give of your possessions.",
    "Dás muito pouco quando dás de teus bens.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Only when you are empty are you at standstill and balanced.",
    "Somente quando estás vazio estás imóvel e em equilíbrio.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Is not dread of thirst when your well is full, thirst that is unquenchable?",
    "Não é o medo da sede, quando teu poço está cheio, a própria sede que não se pode saciar?",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "And who are you that men should rend their bosom and unveil their pride, that you may see their worth naked and their pride unabashed?",
    "E quem és tu para que homens rasguem o peito e revelem seu orgulho, para que vejas seu valor nu e seu orgulho sem constrangimento?",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Some of you say, “Joy is greater than sorrow,” and others say, “Nay, sorrow is the greater.”",
    "Alguns de vocês dizem que a alegria é maior que a tristeza, e outros dizem que a tristeza é maior.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "See first that you yourself deserve to be a giver, and an instrument of giving.",
    "Vê primeiro se tu mesmo mereces ser um doador e instrumento da dádiva.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "And what is fear of need but need itself?",
    "E o que é o medo da necessidade senão a própria necessidade?",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "And to the open-handed the search for one who shall receive is joy greater than giving.",
    "E, para quem tem as mãos abertas, a busca por alguém que receba é uma alegria maior que a de dar.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "When love beckons to you, follow him, though his ways are hard and steep.",
    "Quando o amor te chamar, segue-o, embora seus caminhos sejam difíceis e íngremes.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "But seas between us braid hae roar’d Sin’ auld lang syne.",
    "Mas mares imensos rugiram entre nós desde os velhos tempos.",
    "Auld Lang Syne",
    "Robert Burns",
    "música",
    "",
  ],
  [
    "And when his wings enfold you yield to him, though the sword hidden among his pinions may wound you.",
    "E quando suas asas te envolverem, entrega-te, embora a espada escondida entre suas penas possa ferir-te.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "Fill each other’s cup but drink not from one cup.",
    "Encham a taça um do outro, mas não bebam da mesma taça.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
  [
    "But you are eternity and you are the mirror.",
    "Mas tu és a eternidade e és o espelho.",
    "The Prophet",
    "Kahlil Gibran",
    "livro",
    "https://www.gutenberg.org/cache/epub/58585/pg58585-images.html",
  ],
]
function day() {
  return DAYS.find((d) => d.date === selected) || DAYS[0]
}
function dateLabel() {
  return new Date(selected + "T12:00:00").toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    weekday: "long",
  })
}
function selectDay(d) {
  selected = d
  month = +d.slice(5, 7) - 1
  go(1)
}
function shift(n) {
  let i = DAYS.findIndex((d) => d.date === selected)
  if (i + n >= 0 && i + n < 365) selectDay(DAYS[i + n].date)
}
function daily() {
  let d = day(),
    k = "day:" + selected + ":",
    ex = EXTRA[DAYS.indexOf(d)],
    idx = DAYS.indexOf(d),
    isSep = selected.startsWith("2027-09"),
    birthday = selected === "2027-10-01"
  return `<div class="row"><button onclick="shift(-1)" ${selected === DAYS[0].date ? "disabled" : ""}>←</button><div><div class="tag">${dateLabel()} · ${DAYS.indexOf(d) + 1}/365</div><h2>🪞 Palavra: ${d.word}</h2></div><button onclick="shift(1)" ${selected === DAYS[364].date ? "disabled" : ""}>→</button></div>
${birthday ? card("🎂 Seu aniversário", `<p class="quote">Hoje não é uma prova do quanto você conquistou. É um dia da sua vida, e você merece carinho mesmo se estiver triste.</p><p>Não precisa transformar a data em uma festa, nem fingir que está tudo bem. Faça do jeito que couber em você. ♡</p>${field(k + "birthdaywish", "Um desejo que faço por mim")}${field(k + "birthdaycare", "Meu presente de cuidado para mim mesma")}${field(k + "birthdaymemory", "O que quero guardar deste dia")}`) : ""}
${isSep ? card("🪻 Setembro mais gentil", `<p>Este mês pode ser sensível. Não precisa vencer a tristeza nem preencher todos os espaços. Escolha só o que fizer sentido hoje.</p><p class="quote">${SPECIAL[selected]}</p>${field(k + "septcare", "Minha resposta, sem pressão")}${field(k + "septneed", "O que me ajudaria hoje?", "Descanso, companhia, silêncio, ajuda…", 2)}`) : selected === "2027-10-02" ? card("🌙 Depois do aniversário", `<p>O dia seguinte também merece cuidado. Você não precisa se recuperar de uma data em um prazo determinado.</p><p class="quote">${SPECIAL[selected]}</p>${field(k + "afterbirthday", "O que estou sentindo hoje?")}`) : ""}
${card("🇬🇧 English of the day", `<div class="english-word">${esc(ex.word)}</div><p class="translation">${esc(ex.translation)} · ${esc(ex.kind)}</p><p class="notice">Inglês intermediário: palavras menos óbvias, expressões e phrasal verbs.</p>${ex.examples.map((e, i) => `<div class="example"><strong>Exemplo ${i + 1}</strong><p>${esc(e.en)}</p><p class="muted">${esc(e.pt)}</p></div>`).join("")}${field(k + "english", "Crie sua própria frase em inglês", "Não precisa ser perfeita", 2)}${field(k + "englishReview", "Onde posso usar essa palavra?", "No trabalho, em uma conversa, num livro…", 2)}`)}
${card("📖 Citação do dia", `<blockquote class="quote">“${esc(DAILY_QUOTES[idx][0])}”</blockquote>${DAILY_QUOTES[idx][1] ? `<p class="translation">${esc(DAILY_QUOTES[idx][1])}</p>` : ""}<p class="muted">${esc(DAILY_QUOTES[idx][2])} · ${esc(DAILY_QUOTES[idx][3])}</p><p class="notice">${esc(DAILY_QUOTES[idx][4]) === "música" ? "Trecho de canção" : "Trecho de obra literária"} · tradução livre em português</p>${DAILY_QUOTES[idx][5] ? `<p><a href="${esc(DAILY_QUOTES[idx][5])}" target="_blank" rel="noopener" style="color:var(--gold)">Consultar a obra original ↗</a></p>` : ""}${field(k + "quoteThought", "O que essa frase despertou em mim?", "Sua interpretação, sem obrigação de gostar.", 3)}`)}
${card("🌤️ Hoje, sem pressão", `<p>Intenção: <em>${d.action}</em> algo que importa.</p><div class="grid"><div>${input(k + "humor", "Humor de 0 a 10", "number")}${field(k + "favorite", "Meu momento favorito", "Um detalhe que valeu a pena", 2)}</div><div>${field(k + "win", "Pequena vitória", "Até sobreviver à terça conta", 2)}${field(k + "thought", "Pensamento do dia", "O que ficou na minha cabeça?", 2)}</div></div>`)}
${card("🔮 Diário guiado", d.prompts.map((p, i) => `<div class="prompt"><p>${i + 1}. ${p}</p>${field(k + "prompt" + i, "Minha resposta", "Escreva só o que quiser", 2)}</div>`).join(""))}
${card("📚 Rotina de leitura", input(k + "pages", "Páginas lidas hoje", "number") + field(k + "reading", "O que ficou da leitura?", "Uma frase, ideia ou reação", 3))}
${card("🌿 Terapia e autocuidado", `<p class="notice">Não precisa revisitar experiências difíceis sozinha. Se algo pesar, pare e leve à terapia.</p>${field(k + "trigger", "O que me ativou hoje?")}${field(k + "body", "O que senti no corpo?")}${field(k + "need", "Do que preciso agora?")}${field(k + "therapy", "Quero levar para a próxima sessão")}`)}`
}
function home() {
  let k = "day:" + selected + ":"
  let defaults = [
    "Ler algumas páginas",
    "Beber água",
    "Pausa de verdade",
    "Registrar um momento bom",
  ]
  let checks = Array.from({ length: 16 }, (_, i) =>
    get("goal:" + i, defaults[i] || ""),
  )
  let visible = checks.map((t, i) => ({ t, i })).filter((x) => x.t.trim())
  let n = visible.filter((x) => get(k + "task" + x.i, false)).length
  return `<div class="hero"><div class="tag">Seu espaço, seu ritmo</div><h2>Still I rise.</h2><p>Você não precisa vencer o ano hoje. Só precisa começar pelo dia que está vivendo.</p><button class="primary" onclick="go(1)">Abrir meu dia ✦</button><svg class="hero-art" viewBox="0 0 320 160" fill="none" aria-label="Lua, rosa, estrelas e ramos"><defs><linearGradient id="moon" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8ea8df"/><stop offset="1" stop-color="#b52c45"/></linearGradient></defs><circle cx="160" cy="74" r="56" stroke="#354d76"/><path d="M177 20a55 55 0 1 0 40 83 47 47 0 1 1-40-83Z" fill="url(#moon)" fill-opacity=".65"/><path d="M12 145Q65 102 127 151M308 145Q260 100 198 151M43 128l-12-24m31 15 11-25m16 27 17-15M278 128l12-24m-31 15-11-25m-16 27-17-15" stroke="#6079a5" stroke-width="1.5"/><g stroke="#e45c73"><path d="M36 25v24m-12-12h24M281 33v20m-10-10h20M84 62v14m-7-7h14M241 83v14m-7-7h14"/><circle cx="63" cy="45" r="2"/><circle cx="258" cy="19" r="2"/></g><path d="M160 130c-22-15-22-29-10-34 8-3 12 3 10 8 3-7 11-9 15-2 6 10-7 20-15 28Z" fill="#b52c45" stroke="#f06b82"/></svg></div>
<div class="grid">${card("Hoje", `<p>${dateLabel()}</p><button onclick="go(1)">Ver diário</button>`)}${card("Meu progresso", `<strong>${n} de ${visible.length} metas</strong><div class="progress"><span style="width:${visible.length ? (n / visible.length) * 100 : 0}%"></span></div><div class="checks">${visible.map(({ t, i }) => check(k + "task" + i, esc(t))).join("")}</div>`)}</div>
${card("✦ Personalizar minhas metas", `<p class="muted">Escreva até 16 metas. Deixe vazias as que não quiser usar.</p><div class="grid">${checks.map((t, i) => `<div><label for="goal:${i}">Meta ${i + 1}</label><input id="goal:${i}" value="${esc(t)}" oninput="save(this.id,this.value)"></div>`).join("")}</div><button class="primary" onclick="render()">Atualizar metas</button>`)}
${card("✦ Uma pergunta para agora", `<p class="quote">${esc(day().prompts[0])}</p><button onclick="go(1)">Responder no diário</button>`)}
${card("Meu compromisso comigo", field("manifesto", "Manifesto de 2027", "Quero me tratar como alguém que merece cuidado."))}`
}
function cal() {
  let first = new Date(2027, month, 1).getDay(),
    total = new Date(2027, month + 1, 0).getDate()
  let cells = Array(first).fill("<span></span>")
  for (let i = 1; i <= total; i++) {
    let d = `2027-${String(month + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`
    cells.push(
      `<button class="${d === selected ? "selected" : ""}" onclick="selectDay('${d}')">${i}${Object.keys(state).some((k) => k.startsWith("day:" + d + ":")) ? " ·" : ""}</button>`,
    )
  }
  return `<h2>🗓️ Calendário 2027</h2><p class="muted">Toque em qualquer data para abrir o diário daquele dia.</p><div class="month">${months.map((m, i) => `<button class="${i === month ? "active" : ""}" onclick="month=${i};render()">${m}</button>`).join("")}</div>${card(months[month], `<div class="week">${["D", "S", "T", "Q", "Q", "S", "S"].map((x) => `<span>${x}</span>`).join("")}</div><div class="dates">${cells.join("")}</div>`)}${card("Agenda do mês", field("agenda:" + month, "Compromissos e datas importantes", "Data, horário e compromisso", 8))}`
}
function books() {
  let k = "book:" + month + ":"
  return `<h2>📚 Clube do livro</h2><p class="muted">Meta: um livro por mês. Sem transformar leitura em castigo.</p><div class="month">${months.map((m, i) => `<button class="${i === month ? "active" : ""}" onclick="month=${i};render()">${m}</button>`).join("")}</div>${card(months[month], input(k + "title", "Livro escolhido") + input(k + "author", "Autoria") + input(k + "start", "Data de início", "date") + input(k + "end", "Data de conclusão", "date") + input(k + "pages", "Total de páginas", "number") + field(k + "notes", "Personagens, frases e reflexões") + field(k + "review", "O que achei? Indicaria?") + field(k + "rating", "Minha nota de 0 a 10"))}${card("Resumo do ano", months.map((m, i) => `<p><strong>${m}:</strong> ${esc(get("book:" + i + ":title", "Ainda sem livro")) || "Ainda sem livro"}</p>`).join(""))}`
}
function couple() {
  let k = "couple:"
  return `<h2>Nós dois ♡</h2><p class="muted">Um espaço para vocês preencherem juntos. Sincronizado entre seus aparelhos pela mesma conta.</p>${card("Nosso check-in", field(k + "feel", "Como estamos nos sentindo?") + field(k + "love", "O que nos fez sentir amados?") + field(k + "improve", "O que podemos melhorar sem procurar culpados?"))}${card("Nossos planos", field(k + "dates", "Encontros que queremos fazer") + field(k + "dreams", "Sonhos em comum") + field(k + "messages", "Bilhetes um para o outro") + input(k + "important", "Próxima data especial", "date"))}`
}
// ============================================================
// INÍCIO DA ALTERAÇÃO: ABA PLANEJAR 2027 (ANTIGA DEZEMBRO)
// ============================================================
function plan2027() {
  const k = "plan2027:"
  const group = (title, questions) =>
    card(
      title,
      questions
        .map(([key, label, hint]) => field(k + key, label, hint, 4))
        .join(""),
    )
  return `<div class="hero"><div class="tag">Um novo capítulo · 2027</div><h2>Antes de começar, permita-se sonhar.</h2><p>Você não precisa ter todas as respostas. Imagine, explore, mude de ideia. Este espaço é seu.</p></div>
  ${group("01 · Quem quero ser em 2027?", [
    [
      "feeling",
      "Como quero me sentir na maior parte dos meus dias?",
      "Em paz, confiante, livre…",
    ],
    [
      "identity",
      "Como seria a minha versão de quem eu gostaria de ser?",
      "Como ela pensa, se trata e se posiciona?",
    ],
    [
      "leave",
      "O que quero deixar para trás?",
      "Medos, cobranças, padrões ou expectativas",
    ],
    ["words", "Três palavras para definir meu 2027", "Escreva suas palavras"],
  ])}
  ${group("02 · Minha vida ideal", [
    [
      "work",
      "Trabalho e carreira",
      "Como seria um dia de trabalho que me satisfaz?",
    ],
    [
      "health",
      "Saúde e bem-estar",
      "O que quero sentir no meu corpo e na minha rotina?",
    ],
    ["love", "Relacionamentos", "Como quero amar e ser amada?"],
    ["home", "Casa e rotina", "Que ambiente quero construir?"],
    ["fun", "Diversão e experiências", "Que momentos quero viver e lembrar?"],
  ])}
  ${group("03 · Sonhos sem limites", [
    [
      "dreams",
      "O que eu faria se não tivesse medo de falhar?",
      "Sonhe sem se preocupar com o como",
    ],
    [
      "experiences",
      "O que quero experimentar pela primeira vez?",
      "Lugares, hobbies, aventuras, aprendizados",
    ],
    [
      "learn",
      "O que quero aprender ou criar?",
      "Uma habilidade, um projeto, uma ideia",
    ],
    [
      "surprise",
      "Que surpresa gostaria que 2027 me trouxesse?",
      "Deixe espaço para o inesperado",
    ],
  ])}
  ${group("04 · O que realmente importa", [
    [
      "priorities",
      "Quais são minhas três maiores prioridades?",
      "O que merece minha energia?",
    ],
    ["why", "Por que essas prioridades importam?", "O que muda na minha vida?"],
    [
      "habits",
      "Que pequenos hábitos quero cultivar?",
      "Coisas possíveis, não uma rotina impossível",
    ],
    [
      "boundaries",
      "O que vou proteger em 2027?",
      "Meu tempo, minha paz, meus limites…",
    ],
  ])}
  ${group("05 · Janeiro: o primeiro passo", [
    [
      "january",
      "Como quero começar janeiro?",
      "Qual seria um começo gentil e possível?",
    ],
    [
      "firststep",
      "Qual é o primeiro passo de um sonho?",
      "Uma atitude pequena e concreta",
    ],
    [
      "support",
      "O que pode me ajudar a continuar?",
      "Pessoas, recursos, lembretes ou apoio",
    ],
  ])}
  ${group("06 · Carta para meu eu de dezembro de 2027", [
    [
      "letter",
      "Querida eu de dezembro de 2027…",
      "Escreva o que deseja lembrar, sentir e ter vivido. Não precisa ser uma promessa.",
      10,
    ],
  ])}
  ${card("✦ Minha intenção para 2027", field(k + "intention", "Uma frase que quero carregar comigo", "Minha intenção para este novo capítulo", 3))}`
}
// ============================================================
// FIM DA ALTERAÇÃO: ABA PLANEJAR 2027
// ============================================================
function wall() {
  let media = get("media", [])
  return `<h2>🌙 Mural de inspiração</h2>${card("Vision board", `<p class="notice">Imagens pequenas ajudam a manter o arquivo leve. GIFs podem ser adicionados.</p><input type="file" accept="image/*" multiple onchange="addImages(this)"><div class="media">${media.map((m, i) => `<div><img src="${m}" alt="Imagem do mural"><button onclick="removeImage(${i})">Remover</button></div>`).join("")}</div>`)}${card("Pensamentos e inspirações", field("wall:notes", "O que quero lembrar", "Frases, ideias, sonhos e mensagens", 10))}`
}
function addImages(el) {
  Array.from(el.files).forEach((f) => {
    if (f.size > 1500000) {
      alert("Escolha imagens com até 1,5 MB cada.")
      return
    }
    let r = new FileReader()
    r.onload = () => {
      save("media", [...get("media", []), r.result])
      render()
    }
    r.readAsDataURL(f)
  })
}
function removeImage(i) {
  save(
    "media",
    get("media", []).filter((_, j) => i !== j),
  )
  render()
}
function goals() {
  return `<h2>🎯 Minhas metas de 2027</h2><p class="muted">Poucas metas, passos concretos e espaço para mudar de ideia.</p>${["Pessoal", "Saúde e bem-estar", "Trabalho e estudos", "Finanças", "Relacionamentos", "Lazer e sonhos"].map((t) => card(t, field("goal:" + t, t, "Meta, primeiro passo e prazo"))).join("")}${card("Revisão trimestral", [1, 2, 3, 4].map((i) => field("quarter:" + i, "Trimestre " + i, "O que avançou? O que precisa mudar?")).join(""))}`
}
function settings() {
  return `<h2>Privacidade e cópia</h2>${card("Seus dados", `<p>Este planner salva seus registros no Supabase. Cada conta acessa somente seus próprios dados.</p><p>Faça cópias regularmente.</p><button onclick="exportData()">Exportar meus dados</button><button onclick="flush()">Reenviar alterações pendentes</button><label>Restaurar cópia</label><input type="file" accept=".json,application/json" onchange="importData(this)">`)}${card("Importante", `<p>O diário não substitui terapia. Não armazene senhas ou dados bancários.</p><p>Versão 2027 · 365 dias · uso pessoal</p>`)}${card("Ir para uma data", `<input type="date" min="2027-01-01" max="2027-12-31" value="${selected}" onchange="if(this.value)selectDay(this.value)">`)}<button onclick="logout()">Sair da conta</button><button onclick="clearData()">Apagar meus dados do banco</button>`
}
function exportData() {
  let a = document.createElement("a")
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }),
  )
  a.download =
    "still-i-rise-backup-" + new Date().toISOString().slice(0, 10) + ".json"
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
function importData(el) {
  let f = el.files[0]
  if (!f) return
  let r = new FileReader()
  r.onload = () => {
    try {
      let x = JSON.parse(r.result)
      if (!x || typeof x !== "object" || Array.isArray(x)) throw 0
      if (
        confirm(
          "Importar e sobrescrever os campos presentes na cópia? Campos ausentes serão mantidos.",
        )
      ) {
        state = x
        for (const [k, v] of Object.entries(x)) save(k, v)
        render()
      }
    } catch (e) {
      alert("Cópia inválida.")
    }
  }
  r.readAsText(f)
}
function render() {
  nav()
  $("app").innerHTML = [
    home,
    daily,
    cal,
    books,
    couple,
    plan2027,
    wall,
    goals,
    settings,
  ][page]()
}
function showAuth(show) {
  $("auth").hidden = !show
  $("app").hidden = show
  $("nav").hidden = show
}
async function init() {
  try {
    DB.start()
    const session = await DB.session()
    if (!session) {
      showAuth(true)
      return
    }
    showAuth(false)
    state = await DB.load()
    render()
    status("Conectado ao banco ✓")
  } catch (e) {
    $("app").textContent =
      "Não foi possível carregar o banco. Confira a configuração e recarregue a página."
    status(e.message)
  }
}
$("authForm").onsubmit = async (e) => {
  e.preventDefault()
  $("authError").textContent = ""
  try {
    await DB.login($("email").value, $("password").value)
    $("password").value = ""
    await init()
  } catch (err) {
    $("authError").textContent = err.message
  }
}
$("register").onclick = async () => {
  try {
    await DB.register($("email").value, $("password").value)
    $("authError").textContent = "Confira seu e-mail para confirmar a conta."
  } catch (err) {
    $("authError").textContent = err.message
  }
}
async function logout() {
  if (pending.size || saving) {
    alert("Aguarde a gravação terminar ou tente novamente antes de sair.")
    return
  }
  await DB.logout()
  state = {}
  $("app").innerHTML = ""
  showAuth(true)
}
init()
