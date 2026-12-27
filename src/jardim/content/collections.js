// Coleções e produtos. Sem preços nem stock: os produtos futuros têm status 'soon' (Em breve).
export const statusLabels = { soon: 'Em breve' };

export const collections = [
  {
    slug: 'aromas',
    name: 'Aromas do Jardim',
    summary: 'Lavanda, ramos secos, saquinhos perfumados e ervas aromáticas.',
    intro: 'O que o jardim deixa no ar, e o que se guarda para perfumar a casa quando a estação acaba.',
    photo: 'aromas',
    items: [
      { name: 'Lavanda', text: 'Em molhos, para perfumar uma sala, uma gaveta ou uma mesa.', photo: 'lavanda', status: 'soon' },
      { name: 'Ramos secos', text: 'Flores e folhas do jardim, secas com tempo e compostas à mão.', photo: 'ramos', status: 'soon' },
      { name: 'Saquinhos de lavanda', text: 'Pequenos saquinhos de flor seca, para guardar entre a roupa.', photo: 'saquinhos', status: 'soon' },
      { name: 'Ervas aromáticas', text: 'Para a cozinha e para a casa, conforme o que a estação dá.', photo: 'aromaticas', status: 'soon' },
    ],
  },
  {
    slug: 'sabores',
    name: 'Sabores do Jardim',
    summary: 'Infusões, alecrim, fruta desidratada, legumes, doces, molhos e conservas.',
    intro: 'A colheita passa pela cozinha: seca-se, coze-se devagar, enche-se o frasco e espera-se.',
    photo: 'sabores',
    items: [
      { name: 'Infusões de ervas', text: 'Folhas e flores secas, para uma chávena sem pressa.', photo: 'infusoes', status: 'soon' },
      { name: 'Alecrim', text: 'Seco em raminhos, para o forno, o pão e as batatas.', photo: 'alecrim', status: 'soon' },
      { name: 'Fruta desidratada', text: 'Rodelas de fruta da época, secas lentamente.', photo: 'fruta', status: 'soon' },
      { name: 'Legumes', text: 'O que a horta dá em cada estação.', photo: 'legumes', status: 'soon' },
      { name: 'Doces', text: 'Fruta, açúcar e tempo, em pequenas quantidades.', photo: 'doces', status: 'soon' },
      { name: 'Molhos', text: 'Feitos em casa, para ter sempre à mão.', photo: 'molhos', status: 'soon' },
      { name: 'Conservas da estação', text: 'Um pouco do verão guardado para os meses frios.', photo: 'conservas', status: 'soon' },
    ],
  },
  {
    slug: 'presentes',
    name: 'Presentes do Sol',
    summary: 'Caixas de presente de cada estação e lembranças inspiradas na região.',
    intro: 'Um pouco do jardim para oferecer, escolhido e embrulhado à mão.',
    photo: 'presentes',
    items: [
      { name: 'Caixas da estação', text: 'Aromas e sabores da mesma altura do ano, juntos numa caixa.', photo: 'caixas', status: 'soon' },
      { name: 'Presentes da região', text: 'Lembranças inspiradas em Leiria e no que cresce à sua volta.', photo: 'locais', status: 'soon' },
    ],
  },
];
