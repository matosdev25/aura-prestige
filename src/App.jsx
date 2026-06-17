import { useEffect, useRef, useState } from 'react';
import { autos, categories, propiedades, yates } from './data/listings';

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Autos', href: '#autos' },
  { label: 'Yates', href: '#yates' },
  { label: 'Propiedades', href: '#propiedades' },
  { label: 'Contacto', href: '#contacto' }
];

function Logo() {
  return (
    <a className="brand" href="#inicio" aria-label="AURA PRESTIGE inicio">
      <img
        className="brand__image"
        src="/assets/aura/brand/aura-isotipo.png"
        alt="AURA PRESTIGE"
      />
    </a>
  );
}

function FooterLogo() {
  return (
    <a className="footer-brand" href="#inicio" aria-label="AURA PRESTIGE inicio">
      <img
        className="footer-brand__image"
        src="/assets/aura/brand/aura-logo-completo.png"
        alt="AURA PRESTIGE Luxury Real Estate International Sales"
      />
    </a>
  );
}

function Header() {
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Principal">
        <Logo />
        <div className="nav-links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <a className="button button--gold nav-cta" href="#contacto">
          Contactar asesor
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__media" />
      <div className="hero__overlay" />
      <div className="container hero__content">
        <p className="eyebrow">AURA PRESTIGE COLLECTION</p>
        <h1>
          <span>Luxury Assets.</span>
          <span>International</span>
          <span>Prestige.</span>
        </h1>
        <p className="hero__lead">
          Autos de lujo, yates y propiedades exclusivas para clientes que buscan alto nivel, privacidad y distincion.
        </p>
        <div className="hero__actions">
          <a className="button button--gold" href="#autos">
            Explorar catalogo
          </a>
          <a className="button button--ghost" href="#contacto">
            Contactar asesor
          </a>
        </div>
      </div>
    </section>
  );
}

function SectionIntro({ eyebrow, title, children }) {
  return (
    <div className="section-intro">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

function CategoryCard({ category }) {
  return (
    <article className="category-card">
      <div className="card-media category-card__media" style={{ backgroundImage: mediaBackground(category.image) }} />
      <div className="category-card__body">
        <h3>{category.title}</h3>
        <strong>{category.featured}</strong>
        <span>{category.meta}</span>
        <p>{category.description}</p>
        <a href={category.href}>{category.cta}</a>
      </div>
    </article>
  );
}

function CategoriesSection() {
  return (
    <section className="section categories" aria-labelledby="categorias-title">
      <div className="container">
        <SectionIntro eyebrow="Activos premium" title="Un showroom privado para cada estilo de vida" />
        <div className="category-grid">
          {categories.map((category) => (
            <CategoryCard key={category.title} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}

function mediaBackground(image) {
  return `linear-gradient(180deg, rgba(11, 11, 10, 0.08), rgba(11, 11, 10, 0.62)), url("${image}"), linear-gradient(135deg, #171715 0%, #312a1c 52%, #0b0b0a 100%)`;
}

function ListingCard({ item, onSelect }) {
  return (
    <article className="listing-card" onClick={() => onSelect?.(item)} role="button" tabIndex="0">
      <div className="card-media listing-card__media" style={{ backgroundImage: mediaBackground(item.image || item.images?.[0]) }} />
      <div className="listing-card__body">
        <h3>{item.name}</h3>
        <dl>
          <div>
            <dt>Precio</dt>
            <dd>{item.price}</dd>
          </div>
          <div>
            <dt>Detalle</dt>
            <dd>{item.detail}</dd>
          </div>
        </dl>
        <span className="card-more">Ver más</span>
      </div>
    </article>
  );
}

function ListingSection({ id, title, description, items, action, onSelect }) {
  return (
    <section id={id} className="section listing-section">
      <div className="container">
        <SectionIntro title={title}>{description}</SectionIntro>
        <div className="listing-grid">
          {items.map((item) => (
            <ListingCard key={item.name} item={item} onSelect={onSelect} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ListingCarousel({ id, title, subtitle, items, type, action, onSelect }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = (index) => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const nextIndex = Math.max(0, Math.min(index, items.length - 1));
    const card = track.children[nextIndex];

    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
      setActiveIndex(nextIndex);
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const firstCard = track.children[0];
    const gap = 22;
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width + gap : 1;
    const nextIndex = Math.round(track.scrollLeft / cardWidth);
    setActiveIndex(Math.max(0, Math.min(nextIndex, items.length - 1)));
  };

  return (
    <section id={id} className={`section listing-carousel listing-carousel--${type}`}>
      <div className="container">
        <div className="carousel-head">
          <SectionIntro title={title}>{subtitle}</SectionIntro>
        </div>
        <div className="carousel-shell" aria-label={`Controles de ${title}`}>
          <button type="button" className="carousel-arrow carousel-arrow--prev" onClick={() => scrollToIndex(activeIndex - 1)} aria-label="Auto anterior">
            ‹
          </button>
          <div className="carousel-track" ref={trackRef} onScroll={handleScroll} tabIndex="0" aria-label={`${title} galeria`}>
            {items.map((item) => (
              <ListingCard key={item.name} item={item} onSelect={onSelect} />
            ))}
          </div>
          <button type="button" className="carousel-arrow carousel-arrow--next" onClick={() => scrollToIndex(activeIndex + 1)} aria-label="Auto siguiente">
            ›
          </button>
        </div>
        <div className="carousel-dots" aria-label={`Indicadores de ${title}`}>
          {items.map((item, index) => (
            <button
              key={item.name}
              type="button"
              className={index === activeIndex ? 'is-active' : ''}
              onClick={() => scrollToIndex(index)}
              aria-label={`Ver ${item.name}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function AssetModal({ item, onClose }) {
  const [activeImage, setActiveImage] = useState(0);
  const images = item?.images?.length ? item.images : [item?.image].filter(Boolean);
  const detailLabel = item?.category === 'Auto' ? 'Kilometraje' : 'Dimensiones';

  useEffect(() => {
    if (!item) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  useEffect(() => {
    setActiveImage(0);
  }, [item]);

  if (!item) {
    return null;
  }

  return (
    <div className="asset-modal" onClick={onClose} role="presentation">
      <div className="asset-modal__dialog" role="dialog" aria-modal="true" aria-label={item.name} onClick={(event) => event.stopPropagation()}>
        <button className="asset-modal__close" type="button" onClick={onClose} aria-label="Cerrar">
          ×
        </button>
        <div className="asset-modal__gallery">
          <div className="asset-modal__image" style={{ backgroundImage: mediaBackground(images[activeImage]) }} />
          {images.length > 1 && (
            <div className="asset-modal__thumbs">
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  className={index === activeImage ? 'is-active' : ''}
                  style={{ backgroundImage: mediaBackground(image) }}
                  onClick={() => setActiveImage(index)}
                  aria-label={`Imagen ${index + 1} de ${item.name}`}
                />
              ))}
            </div>
          )}
        </div>
        <div className="asset-modal__info">
          <p className="eyebrow">{item.category}</p>
          <h2>{item.name}</h2>
          <p className="asset-modal__price">{item.price}</p>
          <dl>
            <div>
              <dt>{detailLabel}</dt>
              <dd>{item.detail}</dd>
            </div>
            <div>
              <dt>Categoria</dt>
              <dd>{item.category}</dd>
            </div>
          </dl>
          <p>{item.description}</p>
          <a className="button button--gold" href="#contacto" onClick={onClose}>
            Solicitar informacion
          </a>
        </div>
      </div>
    </div>
  );
}

function TrustSection() {
  const benefits = ['Atencion confidencial', 'Inventario exclusivo', 'Asesoria personalizada', 'Conexion internacional'];

  return (
    <section className="section trust">
      <div className="container trust__grid">
        <div>
          <p className="eyebrow">Private Advisory</p>
          <h2>Una experiencia privada, segura y personalizada</h2>
        </div>
        <div>
          <p className="trust__copy">
            En AURA PRESTIGE conectamos clientes selectos con activos de alto valor, cuidando cada detalle del
            proceso: presentacion, asesoria, negociacion y acompanamiento personalizado.
          </p>
          <div className="benefit-grid">
            {benefits.map((benefit) => (
              <div className="benefit" key={benefit}>
                <span />
                {benefit}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section id="contacto" className="final-cta">
      <div className="container final-cta__content">
        <img
          className="final-cta__logo"
          src="/assets/aura/brand/aura-logo-completo.png"
          alt="AURA PRESTIGE Luxury Real Estate International Sales"
        />
        <h2>¿Buscas adquirir, vender o alquilar un activo de lujo?</h2>
        <p>Conversa con un asesor de AURA PRESTIGE y recibe atencion personalizada.</p>
        <a className="button button--gold" href="https://wa.me/" target="_blank" rel="noreferrer">
          Contactar por WhatsApp
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer__grid">
        <div className="footer__brand-column">
          <FooterLogo />
          <p className="footer__tagline">Luxury Real Estate | International Sales</p>
          <p className="footer__description">
            Autos de lujo, yates y propiedades exclusivas para clientes que buscan alto nivel, privacidad y distincion.
          </p>
        </div>
        <div className="footer__column">
          <h2>Explorar</h2>
          <nav className="footer-links" aria-label="Footer">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="footer__column">
          <h2>Contacto</h2>
          <p>Atencion privada y personalizada</p>
          <a className="footer__contact" href="https://wa.me/" target="_blank" rel="noreferrer">
            Contactar asesor
          </a>
        </div>
        <div className="footer__bottom">
          <p>© 2026 AURA PRESTIGE. Todos los derechos reservados.</p>
          <span>Luxury Assets Collection</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <CategoriesSection />
        <ListingCarousel
          id="autos"
          title="Autos de lujo"
          subtitle="Una seleccion exclusiva de vehiculos premium disponibles para clientes que buscan potencia, elegancia y prestigio."
          items={autos}
          type="autos"
          action="Solicitar informacion"
          onSelect={setSelectedItem}
        />
        <ListingCarousel
          id="yates"
          title="Yates en venta y alquiler"
          subtitle="Embarcaciones premium para inversion, escapadas privadas, eventos exclusivos y experiencias memorables."
          items={yates}
          type="yates"
          action="Consultar disponibilidad"
          onSelect={setSelectedItem}
        />
        <ListingCarousel
          id="propiedades"
          title="Propiedades exclusivas"
          subtitle="Residencias, apartamentos, casas de playa y fincas seleccionadas para clientes de alto perfil."
          items={propiedades}
          type="propiedades"
          action="Agendar visita"
          onSelect={setSelectedItem}
        />
        <TrustSection />
        <FinalCta />
      </main>
      <Footer />
      <AssetModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
}
