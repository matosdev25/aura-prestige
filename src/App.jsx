import { useEffect, useRef, useState } from 'react';
import { autos, categories, propiedades, yates } from './data/listings';
import { languageOptions, translations } from './data/translations';

const navItems = [
  { key: 'home', href: '#inicio' },
  { key: 'cars', href: '#autos' },
  { key: 'yachts', href: '#yates' },
  { key: 'properties', href: '#propiedades' },
  { key: 'contact', href: '#contacto' }
];

const whatsappHref = 'https://wa.me/';

function getStoredLanguage() {
  if (typeof window === 'undefined') {
    return 'es';
  }

  const storedLanguage = window.localStorage.getItem('aura-language');
  return translations[storedLanguage] ? storedLanguage : 'es';
}

function getNavLinks(t) {
  return navItems.map((item) => ({
    ...item,
    label: t.nav[item.key]
  }));
}

function getWhatsAppHref(language) {
  const message = translations[language]?.whatsappMessage || translations.es.whatsappMessage;
  return `${whatsappHref}?text=${encodeURIComponent(message)}`;
}

function localizePrice(price, language) {
  if (language === 'en') {
    return price.replace('Venta:', 'Sale:').replace('Alquiler:', 'Charter:').replace('/dia', '/day');
  }

  if (language === 'zh') {
    return price.replace('Venta:', '出售:').replace('Alquiler:', '租赁:').replace('/dia', '/天');
  }

  return price;
}

function localizeItems(items, descriptions, t, language, names) {
  return items.map((item, index) => ({
    ...item,
    name: names?.[index] || item.name,
    price: localizePrice(item.price, language),
    category: t.assetTypes[item.category] || item.category,
    assetType: item.category,
    description: descriptions?.[index] || item.description
  }));
}

function Logo({ t }) {
  return (
    <a className="brand" href="#inicio" aria-label={`AURA PRESTIGE ${t.nav.home}`}>
      <img
        className="brand__image"
        src="/assets/aura/brand/aura-isotipo.png"
        alt="AURA PRESTIGE"
      />
    </a>
  );
}

function FooterLogo({ t }) {
  return (
    <a className="footer-brand" href="#inicio" aria-label={`AURA PRESTIGE ${t.nav.home}`}>
      <img
        className="footer-brand__image"
        src="/assets/aura/brand/aura-logo-completo.png"
        alt="AURA PRESTIGE Luxury Real Estate International Sales"
      />
    </a>
  );
}

function LanguageSelector({ language, onLanguageChange, variant = 'desktop', onSelect }) {
  const [isOpen, setIsOpen] = useState(false);
  const currentLanguage = languageOptions.find((option) => option.code === language) || languageOptions[0];

  const handleSelect = (code) => {
    onLanguageChange(code);
    setIsOpen(false);
    onSelect?.();
  };

  return (
    <div className={`language-selector language-selector--${variant}`}>
      <button
        type="button"
        className="language-selector__button"
        aria-label={translations[language].nav.language}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
      >
        <span>{currentLanguage.flag}</span>
        <strong>{currentLanguage.shortLabel}</strong>
      </button>
      <div className={`language-selector__menu${isOpen ? ' is-open' : ''}`}>
        {languageOptions.map((option) => (
          <button
            key={option.code}
            type="button"
            className={option.code === language ? 'is-active' : ''}
            onClick={() => handleSelect(option.code)}
          >
            <span>{option.flag}</span>
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Header({ t, language, onLanguageChange, whatsappLink }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = getNavLinks(t);

  useEffect(() => {
    document.body.classList.toggle('mobile-menu-open', isMenuOpen);
    return () => document.body.classList.remove('mobile-menu-open');
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label={t.nav.principal}>
        <Logo t={t} />
        <div className="nav-links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <LanguageSelector language={language} onLanguageChange={onLanguageChange} />
        <a className="button button--gold nav-cta" href="#contacto">
          {t.nav.advisor}
        </a>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={isMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <span />
          <span />
        </button>
      </nav>
      <div className={`mobile-menu-layer${isMenuOpen ? ' is-open' : ''}`} onClick={closeMenu} role="presentation">
        <div id="mobile-menu" className="mobile-menu-panel" onClick={(event) => event.stopPropagation()}>
          <div className="mobile-menu-panel__head">
            <Logo t={t} />
            <button className="mobile-menu-close" type="button" onClick={closeMenu} aria-label={t.nav.closeMenu}>
              ×
            </button>
          </div>
          <LanguageSelector language={language} onLanguageChange={onLanguageChange} variant="mobile" onSelect={closeMenu} />
          <div className="mobile-menu-links">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
          </div>
          <a className="button button--gold mobile-menu-cta" href={whatsappLink} target="_blank" rel="noreferrer" onClick={closeMenu}>
            {t.nav.advisor}
          </a>
        </div>
      </div>
    </header>
  );
}

function MobileQuickNav({ t }) {
  const navLinks = getNavLinks(t);
  const quickLinks = navLinks.filter((link) => link.href !== '#inicio');

  return (
    <nav className="mobile-quick-nav" aria-label={t.nav.quick}>
      {quickLinks.map((link) => (
        <a key={link.href} href={link.href}>
          {link.label}
        </a>
      ))}
    </nav>
  );
}

function Hero({ t }) {
  return (
    <section id="inicio" className="hero">
      <div className="hero__media" />
      <div className="hero__overlay" />
      <div className="container hero__content">
        <p className="eyebrow">{t.hero.eyebrow}</p>
        <h1>
          {t.hero.title.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>
        <p className="hero__lead">
          {t.hero.subtitle}
        </p>
        <div className="hero__actions">
          <a className="button button--gold" href="#autos">
            {t.hero.primaryCta}
          </a>
          <a className="button button--ghost" href="#contacto">
            {t.hero.secondaryCta}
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

function CategoryCard({ category, translation }) {
  return (
    <article className="category-card">
      <div className="card-media category-card__media" style={{ backgroundImage: mediaBackground(category.image) }} />
      <div className="category-card__body">
        <h3>{translation.title}</h3>
        <strong>{translation.featured || category.featured}</strong>
        <span>{translation.meta || category.meta}</span>
        <p>{translation.description}</p>
        <a className="button button--line category-card__cta" href={category.href}>{translation.cta}</a>
      </div>
    </article>
  );
}

function CategoriesSection({ t }) {
  return (
    <section className="section categories" aria-labelledby="categorias-title">
      <div className="container">
        <SectionIntro eyebrow={t.categories.eyebrow} title={t.categories.title} />
        <div className="category-grid">
          {categories.map((category, index) => (
            <CategoryCard key={category.title} category={category} translation={t.categories.items[index]} />
          ))}
        </div>
      </div>
    </section>
  );
}

function mediaBackground(image) {
  return `linear-gradient(180deg, rgba(11, 11, 10, 0.08), rgba(11, 11, 10, 0.62)), url("${image}"), linear-gradient(135deg, #171715 0%, #312a1c 52%, #0b0b0a 100%)`;
}

function ListingCard({ item, onSelect, t }) {
  return (
    <article className="listing-card" onClick={() => onSelect?.(item)} role="button" tabIndex="0">
      <div className="card-media listing-card__media" style={{ backgroundImage: mediaBackground(item.image || item.images?.[0]) }} />
      <div className="listing-card__body">
        <h3>{item.name}</h3>
        <dl>
          <div>
            <dt>{t.listings.price}</dt>
            <dd>{item.price}</dd>
          </div>
          <div>
            <dt>{t.listings.detail}</dt>
            <dd>{item.detail}</dd>
          </div>
        </dl>
        <span className="card-more">{t.listings.viewMore}</span>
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

function ListingCarousel({ id, title, subtitle, items, type, onSelect, t }) {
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
        <div className="carousel-shell" aria-label={`${t.listings.controls} ${title}`}>
          <button type="button" className="carousel-arrow carousel-arrow--prev" onClick={() => scrollToIndex(activeIndex - 1)} aria-label={t.listings.previous}>
            ‹
          </button>
          <div className="carousel-track" ref={trackRef} onScroll={handleScroll} tabIndex="0" aria-label={`${title} ${t.listings.gallery}`}>
            {items.map((item) => (
              <ListingCard key={item.name} item={item} onSelect={onSelect} t={t} />
            ))}
          </div>
          <button type="button" className="carousel-arrow carousel-arrow--next" onClick={() => scrollToIndex(activeIndex + 1)} aria-label={t.listings.next}>
            ›
          </button>
        </div>
        <p className="carousel-hint">{t.listings.swipe}</p>
        <div className="carousel-dots" aria-label={`${t.listings.controls} ${title}`}>
          {items.map((item, index) => (
            <button
              key={item.name}
              type="button"
              className={index === activeIndex ? 'is-active' : ''}
              onClick={() => scrollToIndex(index)}
              aria-label={`${t.listings.see} ${item.name}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function AssetModal({ item, onClose, t }) {
  const [activeImage, setActiveImage] = useState(0);
  const images = item?.images?.length ? item.images : [item?.image].filter(Boolean);
  const detailLabel = item?.assetType === 'Auto' ? t.modal.mileage : t.modal.size;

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
        <button className="asset-modal__close" type="button" onClick={onClose} aria-label={t.modal.close}>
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
                  aria-label={`${t.modal.image} ${index + 1} ${t.modal.of} ${item.name}`}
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
              <dt>{t.modal.category}</dt>
              <dd>{item.category}</dd>
            </div>
          </dl>
          <p>{item.description}</p>
          <a className="button button--gold" href="#contacto" onClick={onClose}>
            {t.modal.request}
          </a>
        </div>
      </div>
    </div>
  );
}

function TrustSection({ t }) {
  return (
    <section className="section trust">
      <div className="container trust__grid">
        <div>
          <p className="eyebrow">{t.trust.eyebrow}</p>
          <h2>{t.trust.title}</h2>
        </div>
        <div>
          <p className="trust__copy">
            {t.trust.copy}
          </p>
          <div className="benefit-grid">
            {t.trust.benefits.map((benefit) => (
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

function FinalCta({ t, whatsappLink }) {
  return (
    <section id="contacto" className="final-cta">
      <div className="container final-cta__content">
        <img
          className="final-cta__logo"
          src="/assets/aura/brand/aura-logo-completo.png"
          alt="AURA PRESTIGE Luxury Real Estate International Sales"
        />
        <h2>{t.finalCta.title}</h2>
        <p>{t.finalCta.copy}</p>
        <a className="button button--gold" href={whatsappLink} target="_blank" rel="noreferrer">
          {t.finalCta.button}
        </a>
      </div>
    </section>
  );
}

function Footer({ t, whatsappLink }) {
  const navLinks = getNavLinks(t);

  return (
    <footer className="site-footer">
      <div className="container footer__grid">
        <div className="footer__brand-column">
          <FooterLogo t={t} />
          <p className="footer__tagline">Luxury Real Estate | International Sales</p>
          <p className="footer__description">
            {t.footer.description}
          </p>
        </div>
        <div className="footer__column">
          <h2>{t.footer.explore}</h2>
          <nav className="footer-links" aria-label={t.footer.explore}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="footer__column">
          <h2>{t.footer.contact}</h2>
          <p>{t.footer.privateAttention}</p>
          <a className="footer__contact" href={whatsappLink} target="_blank" rel="noreferrer">
            {t.footer.advisor}
          </a>
        </div>
        <div className="footer__bottom">
          <p>{t.footer.copyright}</p>
          <span>{t.footer.collection}</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [language, setLanguage] = useState(getStoredLanguage);
  const [selectedItem, setSelectedItem] = useState(null);
  const t = translations[language] || translations.es;
  const whatsappLink = getWhatsAppHref(language);
  const localizedAutos = localizeItems(autos, t.listings.autosDescriptions, t, language);
  const localizedYates = localizeItems(yates, t.listings.yachtsDescriptions, t, language);
  const localizedPropiedades = localizeItems(
    propiedades,
    t.listings.propertiesDescriptions,
    t,
    language,
    t.listings.propertiesNames
  );

  useEffect(() => {
    window.localStorage.setItem('aura-language', language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    setSelectedItem(null);
  }, [language]);

  return (
    <>
      <Header t={t} language={language} onLanguageChange={setLanguage} whatsappLink={whatsappLink} />
      <main>
        <Hero t={t} />
        <MobileQuickNav t={t} />
        <CategoriesSection t={t} />
        <ListingCarousel
          id="autos"
          title={t.listings.carsTitle}
          subtitle={t.listings.carsSubtitle}
          items={localizedAutos}
          type="autos"
          t={t}
          onSelect={setSelectedItem}
        />
        <ListingCarousel
          id="yates"
          title={t.listings.yachtsTitle}
          subtitle={t.listings.yachtsSubtitle}
          items={localizedYates}
          type="yates"
          t={t}
          onSelect={setSelectedItem}
        />
        <ListingCarousel
          id="propiedades"
          title={t.listings.propertiesTitle}
          subtitle={t.listings.propertiesSubtitle}
          items={localizedPropiedades}
          type="propiedades"
          t={t}
          onSelect={setSelectedItem}
        />
        <TrustSection t={t} />
        <FinalCta t={t} whatsappLink={whatsappLink} />
      </main>
      <Footer t={t} whatsappLink={whatsappLink} />
      <AssetModal item={selectedItem} onClose={() => setSelectedItem(null)} t={t} />
    </>
  );
}
