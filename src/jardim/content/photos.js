// Registo de fotografias.
// Para usar uma fotografia: guardar o ficheiro em public/jardim/ e trocar photo(...) por
// own('jardim/lavanda.jpg', 'descrição', '50% 40%'). A etiqueta "Ilustração provisória" desaparece sozinha.
//   alt    descrição da fotografia, para quem não a vê
//   brief  que fotografia deve entrar aqui
//   focus  ponto a manter visível no recorte, ex.: '50% 30%'
//   print  ilustração usada enquanto não há fotografia
const photo = (brief, plant, tone, seed = 1) => ({
  src: null, alt: '', brief, focus: '50% 50%', print: { plant, tone, seed },
});

// Fotografia da autora, já existente na pasta public.
const own = (file, alt, focus = '50% 50%') => ({
  src: import.meta.env.BASE_URL + file, alt, focus,
});

export const photos = {
  hero: own('jardim/lavanda-canteiro.jpg', 'Lavanda a abrir num canteiro do jardim, ao sol', '50% 40%'),
  aromas: own('jardim/lavanda-ceu.jpg', 'Hastes de lavanda inclinadas, com uma árvore e o céu ao fundo', '50% 62%'),
  sabores: own('jardim/tomates.jpg', 'Três tomates acabados de colher na palma da mão', '50% 66%'),
  presentes: photo('caixa de presente com um ramo do jardim', 'parcel', 'lavender', 5),
  historia: own('photo5.jpg', 'Lavanda a abrir, em contraluz', '50% 45%'),
  sobre: own('jardim/lavanda-azul.jpg', 'Espigas de lavanda roxas contra árvores e céu azul', '50% 70%'),
  jardim: own('photo4.jpg', 'Uma fila de lavanda em flor diante de árvores altas', '50% 70%'),

  lavanda: own('beemain.jpg', 'Abelha pousada numa espiga de lavanda', '60% 45%'),
  ramos: photo('ramos secos', 'bouquet', 'lavender', 7),
  saquinhos: photo('saquinhos de lavanda', 'sachet', 'olive', 2),
  aromaticas: own('jardim/tomilho-pedra.jpg', 'Tufo de tomilho em flor junto a uma pedra', '50% 45%'),

  infusoes: photo('infusão com ervas do jardim', 'daisy', 'olive', 3),
  alecrim: photo('ramos de alecrim', 'rosemary', 'pale', 4),
  fruta: photo('rodelas de fruta desidratada', 'citrus', 'lavender', 6),
  legumes: own('jardim/tomates-perto.jpg', 'Tomates maduros na mão, de perto'),
  doces: photo('frascos de doce', 'jars', 'lavender', 9),
  molhos: photo('molhos caseiros', 'tomato', 'olive', 11),
  conservas: photo('conservas da estação', 'jars', 'pale', 14),

  caixas: photo('caixa de presente da estação', 'parcel', 'olive', 3),
  locais: photo('presentes inspirados na região', 'olive', 'pale', 6),

  tomilho: own('jardim/tomilho-flor.jpg', 'Hastes de tomilho com pequenas flores lilases', '50% 75%'),
  hortensia: own('jardim/hortensia.jpg', 'Hortênsia cor-de-rosa entre folhas verdes', '50% 60%'),
  botao: own('jardim/lavanda-botao.jpg', 'Lavanda ainda em botão junto a árvores verdes', '40% 60%'),
  doisCortes: own('jardim/lavanda-hastes.jpg', 'Hastes de lavanda a abrir, num canteiro do jardim', '50% 40%'),
  artigoSecar: own('jardim/lavanda-pereira.jpg', 'Molhos de lavanda pendurados num ramo de pereira, com as flores para baixo', '50% 100%'),
  abelhas: own('beemain.jpg', 'Abelha pousada numa espiga de lavanda', '60% 45%'),
  colher: own('quintabee.jpg', 'Cesto de vime cheio de lavanda acabada de colher', '50% 62%'),

  galeria1: own('jardim/lavanda-caminho.jpg', 'Lavanda à beira de um caminho de terra', '60% 50%'),
  galeria2: own('jardim/lavanda-sombra.jpg', 'Pé de lavanda à sombra, com erva alta atrás', '50% 45%'),
  galeria3: own('jardim/tomilho-luz.jpg', 'Tomilho iluminado de lado, com um arbusto ao fundo', '55% 55%'),
  galeria4: own('jardim/lavanda-abrir.jpg', 'Botões de lavanda a ganhar cor', '50% 65%'),
  galeria5: own('jardim/lavanda-terra.jpg', 'Lavanda inclinada sobre a terra quente', '50% 60%'),
};

/** Imagens da galeria em /jardim/diario, pela ordem em que aparecem. */
export const gallery = ['galeria1', 'galeria2', 'galeria3', 'galeria4', 'galeria5'];
