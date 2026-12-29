// CATÁLOGO EDITÁVEL: produtos e fotos reais da prévia neste arquivo.
// image: foto em public/produtos/. sizes: grade de cada peça (a confirmar com a loja).
// Não adicione preço ou estoque sem os dados reais da loja: a prévia usa
// "Preço no WhatsApp" e "Disponibilidade a confirmar" em todas as peças.
export const categories = ['Edições especiais', 'Lançamentos', 'Clubes brasileiros', 'Europa', 'Seleções', 'Retrô'] as const;
export type Category = typeof categories[number];

export interface Product {
  id: string;
  name: string;
  team: string;
  season: string;
  type: 'Casa' | 'Fora' | 'Terceira' | 'Especial';
  categories: Category[];
  sizes: string[];
  image: string;
  detail?: string;
  story: string;
  special: boolean;
}

// Grade demonstrativa configurável: ajuste sizes em cada produto quando a loja confirmar.
const GRADE = ['P', 'M', 'G', 'GG', 'GGG'];
const img = (slug: string) => `/produtos/${slug}.svg`;

export const products: Product[] = [
  // Edições especiais — peças mostradas nos posts da própria PV Imports
  { id: 'flamengo-urubu-de-lima-clara', name: 'Flamengo Urubu de Lima — clara', team: 'Flamengo', season: 'Edição comemorativa', type: 'Especial', categories: ['Edições especiais', 'Clubes brasileiros'], sizes: GRADE, image: img('flamengo-urubu-de-lima-clara'), detail: img('detalhe-flamengo-urubu-de-lima-clara'), story: 'Versão clara da edição que homenageia os títulos da Libertadores de 2019 e 2025, conquistados em Lima, com grafismos inspirados na cultura peruana.', special: true },
  { id: 'flamengo-urubu-de-lima-black', name: 'Flamengo Urubu de Lima — all black', team: 'Flamengo', season: 'Edição comemorativa', type: 'Especial', categories: ['Edições especiais', 'Clubes brasileiros'], sizes: GRADE, image: img('flamengo-urubu-de-lima-black'), detail: img('detalhe-flamengo-urubu-de-lima-black'), story: 'Versão all black da homenagem às conquistas da Libertadores de 2019 e 2025 em Lima, com detalhes em vermelho e grafismos da cultura peruana.', special: true },
  { id: 'palmeiras-terceira-azul', name: 'Palmeiras terceira azul', team: 'Palmeiras', season: 'Edição especial', type: 'Terceira', categories: ['Edições especiais', 'Clubes brasileiros'], sizes: GRADE, image: img('palmeiras-terceira-azul'), detail: img('detalhe-palmeiras-terceira-azul'), story: 'O Verdão vestiu azul para celebrar as raízes italianas do clube e os 20 anos do título da Itália na Copa de 2006, com a histórica Cruz de Savoia no peito.', special: true },
  { id: 'argentina-especial-messi', name: 'Argentina especial Messi', team: 'Argentina', season: 'Edição especial', type: 'Especial', categories: ['Edições especiais', 'Seleções'], sizes: GRADE, image: img('argentina-especial-messi'), detail: img('detalhe-argentina-especial-messi'), story: 'Manto especial em homenagem à trajetória de Lionel Messi, o camisa 10 que marcou uma geração.', special: true },
  { id: 'vasco-cirio-de-nazare', name: 'Vasco Círio de Nazaré', team: 'Vasco', season: 'Edição especial', type: 'Especial', categories: ['Edições especiais', 'Clubes brasileiros'], sizes: GRADE, image: img('vasco-cirio-de-nazare'), detail: img('detalhe-vasco-cirio-de-nazare'), story: 'Edição em homenagem ao Círio de Nazaré, unindo a paixão pelo Gigante da Colina à fé e à tradição do povo paraense.', special: true },
  { id: 'cruzeiro-terceira-2026', name: 'Cruzeiro terceira 2026', team: 'Cruzeiro', season: '2026', type: 'Terceira', categories: ['Edições especiais', 'Lançamentos', 'Clubes brasileiros'], sizes: GRADE, image: img('cruzeiro-terceira-2026'), detail: img('detalhe-cruzeiro-terceira-2026'), story: 'Terceira camisa com gola polo, escudo tradicional e detalhes em azul e amarelo nas mangas, inspirada na história da Raposa e na sua ligação com a Seleção Brasileira.', special: true },
  { id: 'brasil-reserva-2024', name: 'Brasil reserva 2024', team: 'Brasil', season: '2024', type: 'Fora', categories: ['Edições especiais', 'Seleções'], sizes: GRADE, image: img('brasil-reserva-2024'), story: 'A camisa reserva azul da Seleção Brasileira de 2024.', special: true },

  // Lançamentos — clubes brasileiros e Seleção
  { id: 'brasil-2026', name: 'Brasil casa 2026', team: 'Brasil', season: '2026', type: 'Casa', categories: ['Lançamentos', 'Seleções'], sizes: GRADE, image: img('brasil-2026-casa'), story: '', special: false },
  { id: 'flamengo-casa-26-27', name: 'Flamengo casa 26/27', team: 'Flamengo', season: '2026/27', type: 'Casa', categories: ['Lançamentos', 'Clubes brasileiros'], sizes: GRADE, image: img('flamengo-2026-casa'), story: '', special: false },
  { id: 'palmeiras-casa-26-27', name: 'Palmeiras casa 26/27', team: 'Palmeiras', season: '2026/27', type: 'Casa', categories: ['Lançamentos', 'Clubes brasileiros'], sizes: GRADE, image: img('palmeiras-2026-casa'), story: '', special: false },
  { id: 'corinthians', name: 'Corinthians casa 26/27', team: 'Corinthians', season: '2026/27', type: 'Casa', categories: ['Lançamentos', 'Clubes brasileiros'], sizes: GRADE, image: img('corinthians-2026-casa'), story: '', special: false },
  { id: 'sao-paulo', name: 'São Paulo casa 26/27', team: 'São Paulo', season: '2026/27', type: 'Casa', categories: ['Lançamentos', 'Clubes brasileiros'], sizes: GRADE, image: img('sao-paulo-2026-casa'), story: '', special: false },
  { id: 'atletico-mg-casa', name: 'Atlético-MG casa', team: 'Atlético-MG', season: '2025/26', type: 'Casa', categories: ['Lançamentos', 'Clubes brasileiros'], sizes: GRADE, image: img('atletico-mg-2026-casa'), story: '', special: false },
  { id: 'santos-casa-26-27', name: 'Santos casa 26/27', team: 'Santos', season: '2026/27', type: 'Casa', categories: ['Lançamentos', 'Clubes brasileiros'], sizes: GRADE, image: img('santos-2026-casa'), story: '', special: false },
  { id: 'gremio-casa-2026', name: 'Grêmio casa 2026', team: 'Grêmio', season: '2026', type: 'Casa', categories: ['Lançamentos', 'Clubes brasileiros'], sizes: GRADE, image: img('gremio-2026-casa'), story: '', special: false },
  { id: 'botafogo-casa-26-27', name: 'Botafogo casa 26/27', team: 'Botafogo', season: '2026/27', type: 'Casa', categories: ['Lançamentos', 'Clubes brasileiros'], sizes: GRADE, image: img('botafogo-2026-casa'), story: '', special: false },
  { id: 'vasco-casa-26-27', name: 'Vasco casa 26/27', team: 'Vasco', season: '2026/27', type: 'Casa', categories: ['Lançamentos', 'Clubes brasileiros'], sizes: GRADE, image: img('vasco-2026-casa'), story: '', special: false },

  // Europa
  { id: 'chelsea', name: 'Chelsea casa 25/26', team: 'Chelsea', season: '2025/26', type: 'Casa', categories: ['Lançamentos', 'Europa'], sizes: GRADE, image: img('chelsea-25-26-casa'), story: '', special: false },
  { id: 'real-madrid', name: 'Real Madrid casa 26/27', team: 'Real Madrid', season: '2026/27', type: 'Casa', categories: ['Lançamentos', 'Europa'], sizes: GRADE, image: img('real-madrid-26-27-casa'), story: '', special: false },
  { id: 'barcelona', name: 'Barcelona casa 26/27', team: 'Barcelona', season: '2026/27', type: 'Casa', categories: ['Lançamentos', 'Europa'], sizes: GRADE, image: img('barcelona-26-27-casa'), story: '', special: false },
  { id: 'manchester-city-casa-26-27', name: 'Manchester City casa 26/27', team: 'Manchester City', season: '2026/27', type: 'Casa', categories: ['Lançamentos', 'Europa'], sizes: GRADE, image: img('manchester-city-26-27-casa'), story: '', special: false },
  { id: 'arsenal-casa-26-27', name: 'Arsenal casa 26/27', team: 'Arsenal', season: '2026/27', type: 'Casa', categories: ['Lançamentos', 'Europa'], sizes: GRADE, image: img('arsenal-26-27-casa'), story: '', special: false },
  { id: 'liverpool-casa-26-27', name: 'Liverpool casa 26/27', team: 'Liverpool', season: '2026/27', type: 'Casa', categories: ['Lançamentos', 'Europa'], sizes: GRADE, image: img('liverpool-26-27-casa'), story: '', special: false },
  { id: 'psg-casa-26-27', name: 'PSG casa 26/27', team: 'PSG', season: '2026/27', type: 'Casa', categories: ['Lançamentos', 'Europa'], sizes: GRADE, image: img('psg-26-27-casa'), story: '', special: false },
  { id: 'bayern-casa-26-27', name: 'Bayern de Munique casa 26/27', team: 'Bayern de Munique', season: '2026/27', type: 'Casa', categories: ['Lançamentos', 'Europa'], sizes: GRADE, image: img('bayern-26-27-casa'), story: '', special: false },
  { id: 'milan-casa-26-27', name: 'Milan casa 26/27', team: 'Milan', season: '2026/27', type: 'Casa', categories: ['Lançamentos', 'Europa'], sizes: GRADE, image: img('milan-26-27-casa'), story: '', special: false },
  { id: 'juventus-casa-26-27', name: 'Juventus casa 26/27', team: 'Juventus', season: '2026/27', type: 'Casa', categories: ['Lançamentos', 'Europa'], sizes: GRADE, image: img('juventus-26-27-casa'), story: '', special: false },
  { id: 'manchester-united-casa-26-27', name: 'Manchester United casa 26/27', team: 'Manchester United', season: '2026/27', type: 'Casa', categories: ['Lançamentos', 'Europa'], sizes: GRADE, image: img('manchester-united-26-27-casa'), story: '', special: false },
  { id: 'napoli-casa-26-27', name: 'Napoli casa 26/27', team: 'Napoli', season: '2026/27', type: 'Casa', categories: ['Lançamentos', 'Europa'], sizes: GRADE, image: img('napoli-26-27-casa'), story: '', special: false },

  // Retrô
  { id: 'espanha-retro-2010', name: 'Espanha retrô 2010', team: 'Espanha', season: '2010', type: 'Casa', categories: ['Retrô', 'Seleções'], sizes: GRADE, image: img('espanha-retro-2010'), story: 'A camisa da geração dourada espanhola, campeã da Copa do Mundo de 2010 na final contra a Holanda.', special: false },
  { id: 'brasil-retro-1994-fora', name: 'Brasil retrô fora 1994', team: 'Brasil', season: '1994', type: 'Fora', categories: ['Retrô', 'Seleções'], sizes: GRADE, image: img('brasil-1994-fora-retro'), story: '', special: false },
  { id: 'portugal-retro-2016-fora', name: 'Portugal retrô fora 2016', team: 'Portugal', season: '2016', type: 'Fora', categories: ['Retrô', 'Seleções'], sizes: GRADE, image: img('portugal-2016-fora-retro'), story: '', special: false },
  { id: 'corinthians-retro-1999-fora', name: 'Corinthians retrô fora 1999/00', team: 'Corinthians', season: '1999/00', type: 'Fora', categories: ['Retrô', 'Clubes brasileiros'], sizes: GRADE, image: img('corinthians-1999-fora-retro'), story: '', special: false },
  { id: 'santos-retro-2012-fora', name: 'Santos retrô fora 2012/13', team: 'Santos', season: '2012/13', type: 'Fora', categories: ['Retrô', 'Clubes brasileiros'], sizes: GRADE, image: img('santos-2012-fora-retro'), story: '', special: false },
  { id: 'sao-paulo-retro-2006-casa', name: 'São Paulo retrô casa 2006', team: 'São Paulo', season: '2006', type: 'Casa', categories: ['Retrô', 'Clubes brasileiros'], sizes: GRADE, image: img('sao-paulo-2006-casa-retro'), story: '', special: false },
  { id: 'barcelona-retro-2003-fora', name: 'Barcelona retrô fora 2003/04', team: 'Barcelona', season: '2003/04', type: 'Fora', categories: ['Retrô', 'Europa'], sizes: GRADE, image: img('barcelona-2003-fora-retro'), story: '', special: false },
];

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}

export function validCategory(value: string): Category | '' {
  return categories.find((c) => c === value) ?? '';
}

export function badgeLabel(product: Product): string {
  if (product.special) return 'Edição especial';
  if (product.categories.includes('Retrô')) return 'Retrô';
  if (product.categories.includes('Lançamentos')) return 'Lançamento';
  return product.categories[0] ?? 'PV Imports';
}

const normalize = (value: string) =>
  value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function filterProducts(query: string, category: string) {
  const q = normalize(query.slice(0, 80)).trim();
  const safe = validCategory(category);
  return products.filter(
    (p) =>
      (!safe || p.categories.includes(safe)) &&
      normalize(`${p.team} ${p.name} ${p.season}`).includes(q),
  );
}
