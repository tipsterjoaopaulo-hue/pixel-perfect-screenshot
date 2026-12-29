// CATÁLOGO EDITÁVEL: substitua os exemplos pelos produtos reais neste arquivo.
// image: URL da foto real. sizes: grade de cada peça (a confirmar).
// Não adicione preço ou estoque sem os dados reais da loja.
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
  story: string;
  special: boolean;
}
// Grades demonstrativas: edite sizes em cada produto quando forem confirmadas.
export const products: Product[] = [
  { id: 'flamengo-urubu-de-lima', name: 'Flamengo Urubu de Lima', team: 'Flamengo', season: 'Edição comemorativa', type: 'Especial', categories: ['Edições especiais', 'Clubes brasileiros'], sizes: ['P', 'M', 'G', 'GG'], image: '', story: 'Uma edição que remete à conquista rubro-negra em Lima.', special: true },
  { id: 'palmeiras-terceira-azul', name: 'Palmeiras terceira azul', team: 'Palmeiras', season: 'Edição especial', type: 'Terceira', categories: ['Edições especiais', 'Clubes brasileiros'], sizes: ['P', 'M', 'G', 'GG'], image: '', story: 'Uma versão azul para quem vê o manto além das cores de sempre.', special: true },
  { id: 'argentina-especial-messi', name: 'Argentina especial Messi', team: 'Argentina', season: 'Edição especial', type: 'Especial', categories: ['Edições especiais', 'Seleções'], sizes: ['P', 'M', 'G', 'GG'], image: '', story: 'Uma edição dedicada ao nome que marcou uma geração.', special: true },
  { id: 'vasco-cirio-de-nazare', name: 'Vasco Círio de Nazaré', team: 'Vasco', season: 'Edição especial', type: 'Especial', categories: ['Edições especiais', 'Clubes brasileiros'], sizes: ['P', 'M', 'G', 'GG'], image: '', story: 'Futebol e tradição se encontram em uma homenagem ao Círio de Nazaré.', special: true },
  { id: 'cruzeiro-terceira-2026', name: 'Cruzeiro terceira 2026', team: 'Cruzeiro', season: '2026', type: 'Terceira', categories: ['Lançamentos', 'Clubes brasileiros'], sizes: ['P', 'M', 'G', 'GG'], image: '', story: '', special: false },
  { id: 'brasil-2026', name: 'Brasil 2026', team: 'Brasil', season: '2026', type: 'Casa', categories: ['Lançamentos', 'Seleções'], sizes: ['P', 'M', 'G', 'GG'], image: '', story: '', special: false },
  { id: 'chelsea', name: 'Chelsea — novo manto', team: 'Chelsea', season: 'Temporada a confirmar', type: 'Casa', categories: ['Lançamentos', 'Europa'], sizes: ['P', 'M', 'G', 'GG'], image: '', story: '', special: false },
  { id: 'espanha-retro-2010', name: 'Espanha retrô 2010', team: 'Espanha', season: '2010', type: 'Casa', categories: ['Retrô', 'Seleções'], sizes: ['P', 'M', 'G', 'GG'], image: '', story: 'Uma referência à seleção que conquistou o mundo em 2010.', special: false },
  { id: 'real-madrid', name: 'Real Madrid — novo manto', team: 'Real Madrid', season: 'Temporada a confirmar', type: 'Casa', categories: ['Lançamentos', 'Europa'], sizes: ['P', 'M', 'G', 'GG'], image: '', story: '', special: false },
  { id: 'barcelona', name: 'Barcelona — novo manto', team: 'Barcelona', season: 'Temporada a confirmar', type: 'Casa', categories: ['Lançamentos', 'Europa'], sizes: ['P', 'M', 'G', 'GG'], image: '', story: '', special: false },
  { id: 'corinthians', name: 'Corinthians — novo manto', team: 'Corinthians', season: 'Temporada a confirmar', type: 'Casa', categories: ['Lançamentos', 'Clubes brasileiros'], sizes: ['P', 'M', 'G', 'GG'], image: '', story: '', special: false },
  { id: 'sao-paulo', name: 'São Paulo — novo manto', team: 'São Paulo', season: 'Temporada a confirmar', type: 'Casa', categories: ['Lançamentos', 'Clubes brasileiros'], sizes: ['P', 'M', 'G', 'GG'], image: '', story: '', special: false },
];
export function getProduct(id: string) { return products.find(p => p.id === id); }
export function validCategory(value: string): Category | '' { return categories.find(c => c === value) ?? ''; }
export function filterProducts(query: string, category: string) {
  const q = query.slice(0, 80).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const safe = validCategory(category);
  return products.filter(p => (!safe || p.categories.includes(safe)) && `${p.team} ${p.name}`.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().includes(q));
}
