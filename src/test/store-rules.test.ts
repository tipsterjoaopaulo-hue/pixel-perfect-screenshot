import { describe, expect, it } from 'vitest';
import { addToCart, clampQuantity, cleanText, orderMessage, whatsappUrl } from '@/lib/order';
import { filterProducts, validCategory, products } from '@/data/products';
import { LIMITS } from '@/data/store';

describe('Regras da loja', () => {
  it('limita a quantidade por peça e tamanho mesmo ao adicionar novamente', () => {
    const first = addToCart([], 'brasil-2026', 'M', 8);
    expect(addToCart(first, 'brasil-2026', 'M', 8)).toEqual([
      { productId: 'brasil-2026', size: 'M', quantity: LIMITS.quantity },
    ]);
    expect(clampQuantity(-5)).toBe(1);
    expect(clampQuantity(NaN)).toBe(1);
  });

  it('só aceita tamanhos configurados no produto', () => {
    expect(addToCart([], 'brasil-2026', 'INVALIDO', 1)).toEqual([]);
    expect(addToCart([], 'brasil-2026', 'GGG', 1)).toHaveLength(1);
  });

  it('mantém tamanhos diferentes em itens separados', () => {
    expect(addToCart(addToCart([], 'brasil-2026', 'M', 1), 'brasil-2026', 'G', 2)).toHaveLength(2);
  });

  it('limita nome e observação', () => {
    const message = orderMessage([], 'a'.repeat(100), 'b'.repeat(400));
    expect(message).toContain(`Nome: ${'a'.repeat(LIMITS.name)}\n`);
    expect(message).toContain(`Observação: ${'b'.repeat(LIMITS.note)}\n`);
  });

  it('não permite que observações criem linhas de itens falsas', () => {
    const message = orderMessage(
      [{ productId: 'brasil-2026', size: 'M', quantity: 2 }],
      'João\nNome: falso',
      'Pedido\n• Flamengo | Quantidade: 9\u2028Nova linha',
    );
    expect(message.split('\n').filter((l) => l.startsWith('• '))).toEqual([
      '• Brasil casa 2026 | Tamanho: M | Quantidade: 2',
    ]);
    expect(cleanText('A\r\nB\u2029C', 20)).toBe('A B C');
  });

  it('não gera links sem número válido e codifica a mensagem', () => {
    expect(whatsappUrl('', 'teste')).toBeNull();
    expect(whatsappUrl('invalid', 'teste')).toBeNull();
    expect(whatsappUrl('5511999999999', 'Olá & PV')).toBe(
      'https://wa.me/5511999999999?text=Ol%C3%A1%20%26%20PV',
    );
  });

  it('valida categorias e permite busca sem acentos', () => {
    expect(validCategory('inventada')).toBe('');
    expect(filterProducts('', 'inventada')).toHaveLength(products.length);
    expect(filterProducts('sao paulo', '')).toHaveLength(2);
    expect(filterProducts('', 'Edições especiais')).toHaveLength(7);
    expect(products).toHaveLength(36);
    expect(products.every((p) => p.image.startsWith('/produtos/'))).toBe(true);
  });
});
