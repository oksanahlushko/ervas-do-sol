// Diário do jardim. Só devem entrar aqui registos verdadeiros.
// Colheita à mão e secagem debaixo das pereiras: confirmado pela autora.
// Com draft: true, uma entrada aparece apenas com site.preview = true.
// Data opcional, em AAAA-MM-DD. A lista mostra primeiro as entradas com data mais recente.
export const journalTypes = {
  jardim: 'No jardim',
  plantar: 'Plantar',
  colher: 'Colher',
  preparar: 'Preparar',
};

export const journal = [
  {
    id: 'tomilho', type: 'jardim', date: null, photo: 'tomilho',
    title: 'O tomilho em flor',
    text: 'Um tufo baixo, de folhas debruadas a claro e pequenas flores lilases.',
  },
  {
    id: 'colher-a-mao', type: 'colher', date: null, photo: 'colher',
    title: 'Colher à mão',
    text: 'A lavanda é colhida à mão, quando as flores estão no ponto certo de aroma.',
  },
  {
    id: 'abelhas', type: 'jardim', date: null, photo: 'abelhas',
    title: 'As abelhas na lavanda',
    text: 'Quando a lavanda abre, as abelhas andam de espiga em espiga.',
  },
  {
    id: 'hortensia', type: 'jardim', date: null, photo: 'hortensia',
    title: 'Hortênsias ao sol',
    text: 'Flores cor-de-rosa entre folhas largas.',
  },
  {
    id: 'secar-devagar', type: 'preparar', date: null, photo: 'preparar',
    title: 'Secar debaixo das pereiras',
    text: 'Depois de colhida, a lavanda seca devagar num sítio arejado, debaixo das pereiras.',
  },
  {
    id: 'botao', type: 'jardim', date: null, photo: 'botao',
    title: 'Antes de abrir',
    text: 'A lavanda ainda em botão, quase toda verde.',
  },
];
