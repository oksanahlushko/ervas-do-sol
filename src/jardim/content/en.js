// Versão inglesa. Cada texto está ligado ao original pela mesma chave (slug, id ou nome da fotografia).
// Uma entrada do diário ou um artigo sem tradução aqui não aparece em inglês.

/** Endereço em português → endereço em inglês. */
export const enPaths = {
  '/': '/en',
  '/diario': '/en/journal',
  '/diario/como-colher-e-secar-lavanda': '/en/journal/how-to-harvest-and-dry-lavender',
  '/aromas': '/en/scents',
  '/sabores': '/en/flavours',
  '/presentes': '/en/gifts',
  '/sobre-mim': '/en/about',
  '/contactos': '/en/contact',
};

export const seoEn = {
  '/': {
    title: 'Ervas do Sol | Lavender and herbs from Leiria, Portugal',
    description: 'A small garden in Leiria, Portugal, with Ukrainian roots. Lavender, herbs and the flavours of each season, grown with time and care.',
  },
  '/diario': {
    title: 'The Garden: journal of a garden in Portugal | Ervas do Sol',
    description: 'The garden journal: lavender, thyme in flower, bees, harvesting by hand and drying under the pear trees in Leiria, Portugal.',
  },
  '/diario/como-colher-e-secar-lavanda': {
    title: 'How to harvest and dry lavender, step by step | Ervas do Sol',
    description: 'When to harvest lavender, how to cut and hang it, and how long it takes to dry. What we do in a garden in Portugal, under the pear trees.',
  },
  '/aromas': {
    title: 'Lavender, dried bunches and herbs | Ervas do Sol',
    description: 'Scents of the Garden: lavender, dried bunches, lavender sachets and herbs from a small garden in Leiria, Portugal. Coming soon.',
  },
  '/sabores': {
    title: 'Herbal infusions, jams and preserves | Ervas do Sol',
    description: 'Flavours of the Garden: herbal infusions, rosemary, dried fruit, vegetables, jams, sauces and preserves. Coming soon.',
  },
  '/presentes': {
    title: 'Seasonal gift boxes from Leiria | Ervas do Sol',
    description: 'Gifts of the Sun: gift boxes for each season and keepsakes inspired by Leiria, Portugal, and what grows around it. Coming soon.',
  },
  '/sobre-mim': {
    title: 'A garden with Ukrainian roots | Ervas do Sol',
    description: 'From a fifth floor in Kyiv to a small lavender garden in Portugal: the story behind Ervas do Sol.',
  },
  '/contactos': {
    title: 'Contact | Ervas do Sol, Leiria, Portugal',
    description: 'Get in touch with Ervas do Sol on Instagram or WhatsApp. A small garden in Leiria, Portugal.',
  },
};

export const siteEn = {
  slogan: 'From the garden, with time and care.',
  intro: 'A small garden in Leiria, Portugal, where we plant, harvest and prepare at the pace of the seasons.',
  message: 'Hello! I would like to know more about Ervas do Sol.',
};

export const navEn = {
  '/diario': 'Garden',
  '/aromas': 'Scents',
  '/sabores': 'Flavours',
  '/presentes': 'Gifts',
  '/sobre-mim': 'About me',
};

export const statusLabelsEn = { soon: 'Coming soon' };

// Os produtos usam o nome da fotografia como chave.
export const collectionsEn = {
  aromas: {
    name: 'Scents of the Garden',
    summary: 'Lavender, dried bunches, scented sachets and herbs.',
    intro: 'What the garden leaves in the air, and what we keep to scent the house once the season ends.',
    items: {
      lavanda: { name: 'Lavender', text: 'In bunches, to scent a room, a drawer or a table.' },
      ramos: { name: 'Dried bunches', text: 'Flowers and leaves from the garden, dried slowly and arranged by hand.' },
      saquinhos: { name: 'Lavender sachets', text: 'Small sachets of dried flowers, to tuck in among your clothes.' },
      aromaticas: { name: 'Herbs', text: 'For the kitchen and the house, depending on what the season gives.' },
    },
  },
  sabores: {
    name: 'Flavours of the Garden',
    summary: 'Infusions, rosemary, dried fruit, vegetables, jams, sauces and preserves.',
    intro: 'The harvest passes through the kitchen: we dry it, cook it slowly, fill the jars and wait.',
    items: {
      infusoes: { name: 'Herbal infusions', text: 'Dried leaves and flowers, for an unhurried cup.' },
      alecrim: { name: 'Rosemary', text: 'Dried in small sprigs, for roasts, bread and potatoes.' },
      fruta: { name: 'Dried fruit', text: 'Slices of seasonal fruit, dried slowly.' },
      legumes: { name: 'Vegetables', text: 'Whatever the vegetable garden gives each season.' },
      doces: { name: 'Jams', text: 'Fruit, sugar and time, in small batches.' },
      molhos: { name: 'Sauces', text: 'Homemade, to keep within reach.' },
      conservas: { name: 'Seasonal preserves', text: 'A little summer, kept for the cold months.' },
    },
  },
  presentes: {
    name: 'Gifts of the Sun',
    summary: 'Gift boxes for each season and keepsakes inspired by the region.',
    intro: 'A little of the garden to give, chosen and wrapped by hand.',
    items: {
      caixas: { name: 'Seasonal boxes', text: 'Scents and flavours from the same time of year, together in one box.' },
      locais: { name: 'Gifts from the region', text: 'Keepsakes inspired by Leiria and what grows around it.' },
    },
  },
};

export const journalTypesEn = { jardim: 'In the garden', plantar: 'Planting', colher: 'Harvesting', preparar: 'Preparing' };

export const journalEn = {
  'secar-lavanda': {
    title: 'How to harvest and dry lavender',
    text: 'When to cut, how to hang it and how long to wait, just as we do under the pear trees.',
  },
  'dois-cortes': {
    title: 'Two harvests in one year',
    text: 'In 2026 our Hidcote gave two harvests: the first in late May, the last in mid-September.',
  },
  tomilho: { title: 'Thyme in flower', text: 'A low mound of pale-edged leaves and small lilac flowers.' },
  abelhas: { title: 'Bees on the lavender', text: 'When the lavender opens, the bees go from spike to spike.' },
  hortensia: { title: 'Hydrangeas in the sun', text: 'Pink flowers among broad leaves.' },
  botao: { title: 'Before it opens', text: 'Lavender still in bud, almost all green.' },
};

export const articlesEn = {
  'como-colher-e-secar-lavanda': {
    title: 'How to harvest and dry lavender',
    lead: 'At Ervas do Sol, lavender is harvested by hand and dried outdoors, in the garden, under the pear trees. This is how we do it, and it is easy to repeat at home.',
    summary: [
      ['Time of day', 'A sunny morning, once the dew has dried'],
      ['Cutting', 'By hand, with secateurs'],
      ['Drying', 'In the shade, flowers facing down'],
      ['How long', '7 days to 3 weeks'],
    ],
    sections: [
      {
        title: 'When to harvest lavender',
        text: ['It all depends on the variety and the weather. With a little luck, some lavenders can be cut more than once in a season. In 2026, our Hidcote gave two harvests.'],
        table: {
          caption: 'Our harvests in 2026',
          rows: [
            ['Hidcote, first harvest', 'late May'],
            ['Lavandin', 'mid-June to mid-July'],
            ['Hidcote, second harvest', 'mid-September'],
          ],
        },
        after: ['The best time of day is the morning, when the dew has dried and the sun is out. The flowers should feel dry to the touch.'],
      },
      {
        title: 'How to cut it',
        text: ['I use secateurs. Cut above the woody part and leave some green leaves on the plant, so that it can grow back.'],
      },
      {
        title: 'How to dry it',
        photo: 'artigoSecar',
        text: [
          'I hang the lavender with the flowers facing down, under the pear trees. There is shade there, and the air moves.',
          'At home, any airy place out of direct sun will do: a porch, an attic, a pantry with a window. Keep the bunches small, so that air can pass between the stems, and bring them in if rain or a damp night is on the way.',
        ],
      },
      {
        title: 'How long it takes',
        text: ['Here it takes between 7 days and 3 weeks, depending on the weather and the variety. It is ready when the stems snap and the flowers come away easily.'],
      },
      {
        title: 'How to store it',
        text: ['In a closed jar or a small cloth bag, away from light and damp.'],
      },
    ],
  },
};

export const storyEn = {
  title: 'A garden with Ukrainian roots',
  teaser: [
    'For many years, lavender was only a distant image, seen from a fifth floor in Kyiv.',
    'Today I am creating my own small lavender garden in Portugal.',
  ],
  paragraphs: [
    'I am Ukrainian and I live in Portugal. For many years, lavender was only a distant image: purple fields somewhere in Provence, seen from a fifth-floor flat in Kyiv.',
    'Today I am creating my own small lavender garden in Portugal. Ervas do Sol was born from that old dream and from the wish to return to what is real: to the soil, the scent of plants, the seasons and the small stories that grow slowly.',
  ],
};

export const photoAltsEn = {
  hero: 'Lavender opening in a garden bed, in the sun',
  aromas: 'Leaning lavender stems, with a tree and the sky behind',
  sabores: 'Three freshly picked tomatoes in the palm of a hand',
  historia: 'Lavender opening, lit from behind',
  sobre: 'Purple lavender spikes against trees and a blue sky',
  jardim: 'A row of lavender in flower in front of tall trees',
  lavanda: 'Bee on a lavender spike',
  aromaticas: 'Mound of thyme in flower beside a stone',
  legumes: 'Ripe tomatoes in a hand, close up',
  tomilho: 'Thyme stems with small lilac flowers',
  hortensia: 'Pink hydrangea among green leaves',
  botao: 'Lavender still in bud beside green trees',
  doisCortes: 'Lavender stems opening in a garden bed',
  artigoSecar: 'Bunches of lavender hanging from a pear branch, flowers facing down',
  abelhas: 'Bee on a lavender spike',
  colher: 'Wicker basket full of freshly cut lavender',
  galeria1: 'Lavender beside an earth path',
  galeria2: 'Lavender plant in the shade, with tall grass behind',
  galeria3: 'Thyme lit from the side, with a shrub behind',
  galeria4: 'Lavender buds beginning to colour',
  galeria5: 'Lavender leaning over warm soil',
};
