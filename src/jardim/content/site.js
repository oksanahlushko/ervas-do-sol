// Definições gerais. É aqui que se muda o Instagram, o WhatsApp e a navegação.
export const site = {
  home: '/',
  name: 'Ervas do Sol',
  slogan: 'Do jardim, com tempo e carinho.',
  place: 'Leiria, Portugal',
  intro:
    'Um pequeno jardim em Leiria, onde se planta, se colhe e se prepara ao ritmo das estações.',

  instagram: {
    handle: '@ervasdosol.pt',
    url: 'https://www.instagram.com/ervasdosol.pt/',
  },

  // number: com indicativo, só algarismos. Para esconder o contacto: enabled: false.
  whatsapp: {
    enabled: true,
    number: '351928305600',
    display: '+351 928 305 600',
    message: 'Olá! Gostava de saber mais sobre o Ervas do Sol.',
  },

  // Só em local (npm run dev) ou com VITE_PREVIEW=true: mostra rascunhos,
  // que fotografia falta em cada lugar e a página /sistema. No site publicado fica desligado.
  preview: import.meta.env.DEV || import.meta.env.VITE_PREVIEW === 'true',
};

export const nav = [
  { label: 'O Jardim', to: '/diario' },
  { label: 'Aromas', to: '/aromas' },
  { label: 'Sabores', to: '/sabores' },
  { label: 'Presentes', to: '/presentes' },
  { label: 'Sobre mim', to: '/sobre-mim' },
];

/** Devolve o link do WhatsApp, ou null enquanto não estiver configurado. */
export function whatsappLink({ enabled, number, message } = site.whatsapp) {
  const digits = String(number).replace(/\D/g, '');
  if (!enabled || digits.length < 11) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
