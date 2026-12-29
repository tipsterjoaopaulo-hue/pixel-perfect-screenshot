import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Shirt, Star, Globe2, Shield, History, Flag, Play, ChevronRight } from 'lucide-react';
import { products, categories, getProduct } from '@/data/products';
import { ProductCard } from '@/components/product-card';
import { pageMeta } from '@/lib/meta';

export const Route = createFileRoute('/')({
  head: () => pageMeta('Seu manto novo aqui', 'Camisas de futebol, edições especiais e lançamentos. Encontre seu próximo manto na PV Imports.'),
  component: Index,
});

const icons = [Shirt, Star, Shield, Globe2, Flag, History];

function Index() {
  const hero = getProduct('flamengo-urubu-de-lima-clara');
  const specials = products.filter((p) => p.special);
  const launches = products.filter((p) => p.categories.includes('Lançamentos') && !p.special).slice(0, 8);
  return (
    <main>
      <section className="hero">
        <div className="hero-grid container">
          <div className="hero-copy">
            <div className="eyebrow"><span className="blue-line" />FUTEBOL. ESTILO. IDENTIDADE.</div>
            <h1>SEU MANTO<br />NOVO <span>AQUI.</span></h1>
            <p>Para quem carrega o futebol no peito.<br />Edições especiais e lançamentos que fazem história.</p>
            <Link className="primary-button" to="/catalogo">Encontrar meu manto <ArrowRight size={20} /></Link>
            <div className="hero-note"><span className="tiny-square" />EDIÇÕES ESPECIAIS · LANÇAMENTOS · RETRÔ</div>
          </div>
          <div className="hero-art">
            <span className="hero-backdrop" aria-hidden="true">MANTO</span>
            <div className="hero-cross top" aria-hidden="true">+</div>
            {hero && (
              <Link to="/peca/$id" params={{ id: hero.id }} aria-label={`Conhecer ${hero.name}`} style={{ position: 'relative', display: 'block', width: 'min(375px, 82%)', marginTop: -44 }}>
                <img src="/produtos/detalhe-flamengo-urubu-de-lima-clara.svg" alt="Detalhe da camisa Flamengo Urubu de Lima no perfil da PV Imports" width="700" height="812" fetchPriority="high" style={{ width: '100%', height: 'auto', aspectRatio: '1 / 1.16', objectFit: 'cover', borderRadius: 4, border: '1px solid var(--border)', display: 'block' }} />
                <span className="jersey-label" style={{ marginTop: 10 }}>EDIÇÃO QUE CONTA UMA HISTÓRIA</span>
              </Link>
            )}
            <div className="hero-product-label">
              <div>
                <span className="product-badge">Edição especial</span>
                <h2>URUBU DE LIMA</h2>
                <p>Flamengo · Homenagem às Libertadores de 2019 e 2025</p>
              </div>
              <Link to="/peca/$id" params={{ id: 'flamengo-urubu-de-lima-clara' }} aria-label="Conhecer Flamengo Urubu de Lima" className="hero-product-arrow"><ArrowUpRight size={26} /></Link>
            </div>
            <span className="hero-index">01 <span>/ PV SELECTED</span></span>
          </div>
        </div>
      </section>

      <div className="social-proof">
        <div className="container proof-inner">
          <div><strong>+4</strong><span>anos de mercado</span></div>
          <span className="proof-divider" />
          <div><strong>+ de mil</strong><span>clientes</span></div>
          <p>O futebol conecta. O manto representa.</p>
        </div>
      </div>

      <section className="container section categories-section">
        <div className="section-heading">
          <div><span className="eyebrow">ENCONTRE A SUA IDENTIDADE</span><h2>Qual é o seu jogo?</h2></div>
          <Link to="/catalogo" className="text-link">Ver todo o catálogo <ArrowUpRight size={17} /></Link>
        </div>
        <div className="category-grid">
          {categories.map((c, index) => {
            const Icon = icons[index] ?? Shirt;
            return (
              <Link to="/catalogo" search={{ categoria: c }} className={`category-tile ${index === 0 ? 'featured' : ''}`} key={c}>
                <Icon size={30} strokeWidth={1.3} /><span>{c}</span><ArrowUpRight className="category-arrow" size={16} />
              </Link>
            );
          })}
        </div>
      </section>

      <section className="container section specials-section">
        <div className="section-heading">
          <div><span className="eyebrow">NÃO É SÓ FUTEBOL. É HISTÓRIA.</span><h2>Edições especiais<span className="heading-dot">.</span></h2></div>
          <Link to="/catalogo" search={{ categoria: 'Edições especiais' }} className="text-link">Explorar edições <ArrowUpRight size={17} /></Link>
        </div>
        <div className="product-grid">
          {specials.map((p, index) => <ProductCard product={p} key={p.id} index={index} />)}
        </div>
      </section>

      <section className="container section specials-section">
        <div className="section-heading">
          <div><span className="eyebrow">TEMPORADA NOVA</span><h2>Lançamentos<span className="heading-dot">.</span></h2></div>
          <Link to="/catalogo" search={{ categoria: 'Lançamentos' }} className="text-link">Ver lançamentos <ArrowUpRight size={17} /></Link>
        </div>
        <div className="product-grid">
          {launches.map((p, index) => <ProductCard product={p} key={p.id} index={index} />)}
        </div>
      </section>

      <section className="unboxing-section">
        <div className="container section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">DO PACOTE PARA O PEITO</span>
              <h2>Chegou no pacote<span className="heading-dot">.</span></h2>
              <p>A melhor parte é abrir e conferir cada detalhe dos novos mantos.</p>
            </div>
            <a href="https://www.instagram.com/pvimports__/" target="_blank" rel="noreferrer" className="text-link">Acompanhe no Instagram <ArrowUpRight size={17} /></a>
          </div>
          <div className="unboxing-grid">
            <a className="video-placeholder" href="https://www.instagram.com/reel/DgYj569NnyM/" target="_blank" rel="noreferrer" aria-label="Ver abertura de pacote no Instagram da PV Imports" style={{ display: 'block' }}>
              <img src="/produtos/unboxing-1.svg" alt="Abertura de pacote com camisas na PV Imports" width="900" height="1044" loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              <span className="play-placeholder"><Play size={22} strokeWidth={1.5} /></span>
              <div className="video-caption">
                <span>UNBOXING / PV IMPORTS</span>
                <h3>Cada pacote, uma nova história.</h3>
                <small>Toque para ver a abertura no Instagram.</small>
              </div>
            </a>
            <div className="unboxing-message">
              <span className="eyebrow">A COMUNIDADE PV</span>
              <h3>O SEU TIME.<br />A SUA HISTÓRIA.<br /><span>O SEU MANTO.</span></h3>
              <p>Do primeiro contato até a hora de vestir.<br />Futebol de verdade, em cada detalhe.</p>
              <a href="https://www.instagram.com/pvimports__/" target="_blank" rel="noreferrer">@pvimports__ <ChevronRight size={18} /></a>
              <a href="https://www.instagram.com/reel/DfsAMjARu_M/" target="_blank" rel="noreferrer" style={{ marginLeft: 18 }}>Outro pacote abrindo <ChevronRight size={18} /></a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
