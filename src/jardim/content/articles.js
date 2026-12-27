// Artigos do diário. Cada um tem a sua página em /diario/<slug>
// e precisa também de um título e de uma descrição em seo.js.
export const articles = [
  {
    slug: 'como-colher-e-secar-lavanda',
    title: 'Como colher e secar lavanda',
    date: '2026-12-27',
    photo: 'colher',
    lead: 'No Ervas do Sol, a lavanda é colhida à mão e seca ao ar livre, no jardim, debaixo das pereiras. É assim que fazemos, e é simples de repetir em casa.',
    summary: [
      ['Hora', 'De manhã, com sol, depois de o orvalho secar'],
      ['Corte', 'À mão, com tesoura de poda'],
      ['Secagem', 'À sombra, com as flores viradas para baixo'],
      ['Tempo', 'De 7 dias a 3 semanas'],
    ],
    sections: [
      {
        title: 'Quando colher a lavanda',
        text: [
          'Tudo depende da variedade e do tempo. Algumas lavandas podem dar mais do que um corte na mesma estação, com um pouco de sorte. Em 2026, a nossa Hidcote deu dois.',
        ],
        table: {
          caption: 'As nossas colheitas em 2026',
          rows: [
            ['Hidcote, primeiro corte', 'fim de maio'],
            ['Lavandim', 'meados de junho a meados de julho'],
            ['Hidcote, segundo corte', 'meados de setembro'],
          ],
        },
        after: ['O melhor momento do dia é a manhã, quando o orvalho já secou e está sol. As flores devem estar secas ao toque.'],
      },
      {
        title: 'Como cortar',
        text: ['Corto com tesoura de poda. Corte acima da parte lenhosa e deixe algumas folhas verdes na planta, para que volte a rebentar.'],
      },
      {
        title: 'Como secar',
        photo: 'artigoSecar',
        text: [
          'Penduro a lavanda com as flores viradas para baixo, debaixo das pereiras. Ali há sombra e o ar corre.',
          'Em casa, qualquer sítio arejado e sem sol direto serve: um alpendre, um sótão, uma despensa com janela. Junte poucos caules de cada vez, para o ar passar entre eles, e recolha-os se vier chuva ou uma noite húmida.',
        ],
      },
      {
        title: 'Quanto tempo demora',
        text: ['Aqui demora entre 7 dias e 3 semanas, conforme o tempo e a variedade. Está pronta quando os caules partem com um estalido e as flores se soltam com facilidade.'],
      },
      {
        title: 'Como guardar',
        text: ['Num frasco fechado ou num saquinho de pano, longe da luz e da humidade.'],
      },
    ],
  },
];
