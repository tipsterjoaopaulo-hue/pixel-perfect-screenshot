import { createFileRoute, Link, notFound, type ErrorComponentProps } from '@tanstack/react-router';
import { useState } from 'react';
import { Heart, Minus, Plus, ShoppingBag, ArrowLeft, MessageCircle, Info } from 'lucide-react';
import { badgeLabel, getProduct, products } from '@/data/products';
import { LIMITS } from '@/data/store';
import { ProductVisual, ProductCard } from '@/components/product-card';
import { useStore } from '@/components/store-context';
import { pageMeta } from '@/lib/meta';

export const Route = createFileRoute('/peca/$id')({
  loader: ({ params }) => {
    const p = getProduct(params.id);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) =>
    pageMeta(
      loaderData?.name ?? 'Peça não encontrada',
      loaderData
        ? `${loaderData.name}. Escolha seu tamanho e consulte preço e disponibilidade pelo WhatsApp.`
        : 'Encontre seu próximo manto na PV Imports.',
    ),
  component: ProductPage,
  notFoundComponent: () => (
    <div className="container empty-state">
      <h1>Peça não encontrada.</h1>
      <Link to="/catalogo" className="primary-button">Voltar ao catálogo</Link>
    </div>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <div className="container empty-state">
      <h1>Não foi possível abrir esta peça.</h1>
      <p>{error instanceof Error ? error.message : 'Tente novamente.'}</p>
      <Link to="/catalogo">Voltar ao catálogo</Link>
    </div>
  ),
});

function ProductPage() {
  const product = Route.useLoaderData();
  return <ProductDetails key={product.id} productId={product.id} />;
}

function ProductDetails({ productId }: { productId: string }) {
  const product = getProduct(productId)!;
  const { add, favorites, toggleFavorite } = useStore();
  const [size, setSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');
  const favorite = favorites.includes(product.id);
  const related = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const score = (p: typeof a) =>
        (p.team === product.team ? 2 : 0) +
        p.categories.filter((c) => product.categories.includes(c)).length;
      return score(b) - score(a);
    })
    .slice(0, 4);

  return (
    <main className="container product-page">
      <div className="breadcrumb">
        <Link to="/catalogo"><ArrowLeft size={14} />Catálogo</Link>
        <span>/</span>{product.team}
      </div>
      <div className="product-detail-grid">
        <div>
          <div className="detail-image">
            <ProductVisual product={product} large />
            <span className="detail-image-note">PV IMPORTS / {product.team.toUpperCase()}</span>
          </div>
          {product.detail && (
            <figure style={{ margin: '14px 0 0' }}>
              <img src={product.detail} alt={`Detalhe de ${product.name} no perfil da PV Imports`} width="700" height="812" loading="lazy" style={{ width: '100%', height: 'auto', aspectRatio: '1 / 1.16', objectFit: 'cover', borderRadius: 4, border: '1px solid var(--border)', display: 'block' }} />
              <figcaption style={{ color: 'var(--muted-foreground)', fontSize: 9, letterSpacing: 1.5, marginTop: 8 }}>DETALHE DA PEÇA NO PERFIL @PVIMPORTS__</figcaption>
            </figure>
          )}
        </div>
        <div className="product-details">
          <span className={`product-badge ${product.special ? '' : 'neutral'}`}>{badgeLabel(product)}</span>
          <div className="detail-title">
            <h1>{product.name}</h1>
            <button
              className={`icon-button ${favorite ? 'selected' : ''}`}
              aria-label={favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
              aria-pressed={favorite}
              onClick={() => toggleFavorite(product.id)}
            >
              <Heart fill={favorite ? 'currentColor' : 'none'} size={23} />
            </button>
          </div>
          <p className="product-season">{product.team} <span> / </span>{product.season} <span> / </span>{product.type}</p>
          {product.story && <p className="product-story">{product.story}</p>}
          <div className="detail-price">
            <h2><MessageCircle size={21} />Preço no WhatsApp</h2>
            <p>Disponibilidade a confirmar</p>
          </div>
          <div className="size-heading">
            <h3>Escolha o tamanho</h3>
            <span>Grade a confirmar</span>
          </div>
          <div className="sizes" role="group" aria-label="Tamanho">
            {product.sizes.map((s) => (
              <button
                key={s}
                className={size === s ? 'selected-size' : ''}
                aria-pressed={size === s}
                onClick={() => { setSize(s); setError(''); }}
              >
                {s}
              </button>
            ))}
          </div>
          <p className="size-note">Tamanhos e medidas serão confirmados no atendimento.</p>
          <div className="quantity-row">
            <h3>Quantidade</h3>
            <div className="quantity">
              <button aria-label="Diminuir quantidade" disabled={quantity <= 1} onClick={() => setQuantity((q) => Math.max(1, q - 1))}><Minus size={15} /></button>
              <span>{quantity}</span>
              <button aria-label="Aumentar quantidade" disabled={quantity >= LIMITS.quantity} onClick={() => setQuantity((q) => Math.min(LIMITS.quantity, q + 1))}><Plus size={15} /></button>
            </div>
          </div>
          {error && <p className="order-warning" role="alert">{error}</p>}
          <button
            className="primary-button add-to-bag"
            onClick={() => {
              if (!size) { setError('Escolha um tamanho para adicionar à sacola.'); return; }
              add(product.id, size, quantity);
            }}
          >
            <ShoppingBag size={19} />Adicionar à sacola
          </button>
          <div className="detail-disclaimer">
            <Info size={17} />
            <p>Adicione suas peças e envie a consulta pelo WhatsApp. Os preços e a disponibilidade são confirmados pela PV Imports.</p>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">OUTRAS HISTÓRIAS PARA VESTIR</span>
            <h2>Seu próximo favorito.</h2>
          </div>
        </div>
        <div className="product-grid">
          {related.map((p, index) => <ProductCard key={p.id} product={p} index={index} />)}
        </div>
      </section>
    </main>
  );
}
