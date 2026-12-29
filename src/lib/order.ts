import { getProduct } from '@/data/products';
import { LIMITS } from '@/data/store';
export interface CartItem { productId: string; size: string; quantity: number }
export function clampQuantity(value: number) { return Number.isFinite(value) ? Math.min(LIMITS.quantity, Math.max(1, Math.floor(value))) : 1; }
export function cleanText(value: string, max: number) { return value.replace(/[\r\n\u2028\u2029\x00-\x1f\x7f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max); }
export function addToCart(items: CartItem[], productId: string, size: string, quantity: number): CartItem[] {
  const p = getProduct(productId);
  if (!p || !p.sizes.includes(size)) return items;
  const existing = items.find(i => i.productId === productId && i.size === size);
  if (existing) return items.map(i => i === existing ? { ...i, quantity: clampQuantity(i.quantity + quantity) } : i);
  return [...items, { productId, size, quantity: clampQuantity(quantity) }];
}
export function orderMessage(items: CartItem[], name: string, note: string) {
  const lines = items.flatMap(i => {
    const p = getProduct(i.productId);
    return p && p.sizes.includes(i.size) ? [`• ${p.name} | Tamanho: ${i.size} | Quantidade: ${clampQuantity(i.quantity)}`] : [];
  });
  return ['Olá, PV Imports! Quero consultar este pedido:', '', `Nome: ${cleanText(name, LIMITS.name) || 'Não informado'}`, '', ...lines, '', `Observação: ${cleanText(note, LIMITS.note) || 'Sem observação'}`, '', 'Por favor, confirme os preços e a disponibilidade das peças.'].join('\n');
}
export function whatsappUrl(number: string, message: string) { return /^\d{10,15}$/.test(number) ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : null; }
