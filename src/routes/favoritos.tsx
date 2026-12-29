import { createFileRoute, Link } from '@tanstack/react-router';
import { Heart, ArrowRight } from 'lucide-react';
import { useStore } from '@/components/store-context';
import { products } from '@/data/products';
import { ProductCard } from '@/components/product-card';
import { pageMeta } from '@/lib/meta';
export const Route = createFileRoute('/favoritos')({ head: () => pageMeta('Favoritos', 'Guarde os mantos que combinam com você e encontre suas peças favoritas.'), component: Favorites });
function Favorites() { const { favorites } = useStore(); const selected = products.filter(p => favorites.includes(p.id)); return <main className="container favorites-page"><div className="breadcrumb"><Link to="/">Início</Link><span>/</span>Favoritos</div><span className="eyebrow">OS MANTOS QUE FICAM NA MEMÓRIA</span><h1>SEUS FAVORITOS<span>.</span></h1><p className="page-subtitle">Uma seleção com a sua identidade. {selected.length > 0 && `${selected.length} ${selected.length === 1 ? 'peça salva' : 'peças salvas'}.`}</p>{selected.length ? <div className="product-grid">{selected.map(p => <ProductCard product={p} key={p.id} />)}</div> : <div className="empty-state"><Heart size={44} strokeWidth={1} /><h2>Tem um manto esperando por você.</h2><p>Toque no coração das peças para reunir seus favoritos aqui.</p><Link className="primary-button" to="/catalogo">Explorar catálogo <ArrowRight size={18} /></Link></div>}</main>; }
