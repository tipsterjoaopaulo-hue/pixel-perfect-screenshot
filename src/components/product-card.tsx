import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Heart, Shirt, MessageCircle } from 'lucide-react';
import { badgeLabel, type Product } from '@/data/products';
import { useStore } from './store-context';

export function ProductVisual({ product, large = false }: { product: Product; large?: boolean }) {
  return (
    <div className={`product-visual ${large ? 'large' : ''}`}>
      {product.image ? (
        <img src={product.image} alt={product.name} loading={large ? 'eager' : 'lazy'} fetchPriority={large ? 'high' : 'auto'} width="700" height="812" />
      ) : (
        <>
          <span className="visual-watermark" aria-hidden="true">PV</span>
          <div className="placeholder-team">
            <Shirt strokeWidth={0.75} />
            <span>{product.team}</span>
            <small>O PRÓXIMO MANTO É SEU.</small>
          </div>
          <span className="photo-pending">FOTO EM BREVE</span>
        </>
      )}
    </div>
  );
}

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { favorites, toggleFavorite } = useStore();
  const favorite = favorites.includes(product.id);
  return (
    <article className="product-card" style={{ animationDelay: `${Math.min(index, 11) * 65}ms` }}>
      <div className="card-image">
        <Link to="/peca/$id" params={{ id: product.id }} aria-label={`Ver ${product.name}`}>
          <ProductVisual product={product} />
        </Link>
        <span className={`product-badge ${product.special ? '' : 'neutral'}`}>{badgeLabel(product)}</span>
        <button
          className={`favorite-button ${favorite ? 'selected' : ''}`}
          aria-label={`${favorite ? 'Remover' : 'Adicionar'} ${product.name} ${favorite ? 'dos' : 'aos'} favoritos`}
          aria-pressed={favorite}
          onClick={() => toggleFavorite(product.id)}
        >
          <Heart size={19} fill={favorite ? 'currentColor' : 'none'} />
        </button>
      </div>
      <Link to="/peca/$id" params={{ id: product.id }} className="card-info">
        <small>{product.team} <span> / </span> {product.type}</small>
        <h3>{product.name}<ArrowUpRight size={17} /></h3>
        <p><MessageCircle size={14} />Preço no WhatsApp</p>
        <span className="availability">Disponibilidade a confirmar</span>
      </Link>
    </article>
  );
}
