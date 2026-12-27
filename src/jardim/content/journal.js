// Diário do jardim. Só devem entrar aqui registos verdadeiros.
// Colheita à mão e secagem debaixo das pereiras: confirmado pela autora.
// Com draft: true, uma entrada aparece apenas com site.preview = true.
// article: liga a entrada a um artigo de articles.js.
// Data opcional, em AAAA-MM-DD. A lista mostra primeiro as entradas com data mais recente.
export const journalTypes = {
  jardim: 'No jardim',
  plantar: 'Plantar',
  colher: 'Colher',
  preparar: 'Preparar',
};

export const journal = [
  {
    id: 'secar-lavanda', type: 'colher', date: '2026-12-27', photo: 'colher',
    article: 'como-colher-e-secar-lavanda',
    title: 'Como colher e secar lavanda',
    text: 'Quando cortar, como pendurar e quanto tempo esperar, tal como fazemos debaixo das pereiras.',
  },
  {
    id: 'dois-cortes', type: 'colher', date: null, photo: 'doisCortes',
    title: 'Dois cortes no mesmo ano',
    text: 'Em 2026, a Hidcote deu duas colheitas: a primeira no fim de maio, a última em meados de setembro.',
  },
  {
    id: 'tomilho', type: 'jardim', date: null, photo: 'tomilho',
    title: 'O tomilho em flor',
    text: 'Um tufo baixo, de folhas debruadas a claro e pequenas flores lilases.',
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
    id: 'botao', type: 'jardim', date: null, photo: 'botao',
    title: 'Antes de abrir',
    text: 'A lavanda ainda em botão, quase toda verde.',
  },
];
