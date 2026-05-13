/**
 * MEERA INDUSTRIES — PRODUCT PAGE SCRIPT
 * Renders all page sections from SITE_CONFIG and wires up interactivity:
 *   • Sticky header (scroll direction detection)
 *   • Product image carousel with lens zoom
 *   • FAQ accordion
 *   • Manufacturing process step tabs
 *   • Mobile navigation drawer
 *   • Catalogue email form
 */

/* ─── Inline SVG icon library ───────────────────────── */
const ICONS = {
  chemical: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M9 3h6v6l2 6H7l2-6V3z"/><line x1="9" y1="3" x2="15" y2="3"/>
    <path d="M7.5 15c.83 1.5 3 2 4.5 2s3.67-.5 4.5-2"/></svg>`,

  flexibility: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 12c0-4.4 3.6-8 8-8 2.8 0 5.3 1.5 6.7 3.7"/>
    <path d="M20 12c0 4.4-3.6 8-8 8-2.8 0-5.3-1.5-6.7-3.7"/>
    <polyline points="16 8 19 5 22 8"/><polyline points="8 16 5 19 2 16"/></svg>`,

  fusion: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 22a8 8 0 0 0 8-8c0-4-4-8-8-12C8 6 4 10 4 14a8 8 0 0 0 8 8z"/>
    <path d="M12 22V12"/></svg>`,

  cost: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <line x1="12" y1="1" x2="12" y2="23"/>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,

  eco: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M17 8C8 10 5.9 16.17 3.82 19.34L5.71 21l1-1c2-2 3.5-3 5.29-3C15 17 19 13 19 6c0 0-2 0-2 2z"/>
    <path d="M6 20c2-4 5-6 9-6"/></svg>`,

  certified: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="8" r="6"/>
    <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/>
    <polyline points="9 12 11 14 15 10"/></svg>`,

  chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="6 9 12 15 18 9"/></svg>`,

  arrowLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,

  arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,

  arrowRightSm: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <line x1="3" y1="8" x2="13" y2="8"/><polyline points="9 4 13 8 9 12"/></svg>`,

  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,

  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 11.9 19.79 19.79 0 0 1 1.07 3.26 2 2 0 0 1 3.04 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6.29 6.29l1.27-1.26a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,

  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/></svg>`,

  mapPin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/></svg>`,

  ship: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M2 21c.6.5 1.2 1 2.5 1C7 22 7 20 9.5 20s2.5 2 5 2 2.5-2 5-2c1.3 0 1.9.5 2.5 1"/>
    <path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4a11.6 11.6 0 0 0 1.62 6"/>
    <path d="M2 14l9-4 9 4"/><path d="M12 10V2"/><path d="M12 2l3 3"/><path d="M12 2l-3 3"/></svg>`,

  return: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="1 4 1 10 7 10"/>
    <path d="M3.51 15a9 9 0 1 0 .49-4.95"/></svg>`,
};

/* ═══════════════════════════════════════════════════════
   RENDER HELPERS
═══════════════════════════════════════════════════════ */
function el(tag, attrs = {}, ...children) {
  const elem = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'className') elem.className = v;
    else if (k === 'html') elem.innerHTML = v;
    else elem.setAttribute(k, v);
  });
  children.forEach(c => {
    if (c === null || c === undefined) return;
    if (typeof c === 'string') elem.appendChild(document.createTextNode(c));
    else elem.appendChild(c);
  });
  return elem;
}

/* ═══════════════════════════════════════════════════════
   RENDER: STICKY HEADER
═══════════════════════════════════════════════════════ */
function renderStickyHeader() {
  const cfg   = SITE_CONFIG;
  const brand = cfg.brand;
  const root  = document.getElementById('sticky-header');

  const logoHtml = brand.logoSrc
    ? `<img src="${brand.logoSrc}" alt="${brand.name}" class="nav__logo-img" />`
    : `<span style="font-size:1.1rem;font-weight:800;color:var(--color-navy)">${brand.name}</span>`;

  root.innerHTML = `
    <div class="container sticky-header__inner">
      <a href="#" class="sticky-header__logo" aria-label="${brand.name} home">${logoHtml}</a>
      <div class="sticky-header__product">
        <span class="sticky-header__name">${cfg.hero.title}</span>
        <span class="sticky-header__price">${cfg.hero.priceRange.min} – ${cfg.hero.priceRange.max}</span>
      </div>
      <div class="sticky-header__actions">
        <a href="${cfg.hero.buttons[1].href}" class="btn btn--outline" style="padding:0.5rem 1rem;font-size:0.8rem">
          View Specs
        </a>
        <button class="btn btn--primary" style="padding:0.5rem 1rem;font-size:0.8rem"
                data-modal-open="callback">
          Get Custom Quote
        </button>
      </div>
    </div>`;
}

/* ═══════════════════════════════════════════════════════
   RENDER: MAIN NAV
═══════════════════════════════════════════════════════ */
function renderNav() {
  const cfg = SITE_CONFIG;
  const root = document.getElementById('main-nav');

  const linksHtml = cfg.nav.links
    .map(l => `<li><a href="${l.href}">${l.label}</a></li>`)
    .join('');

  const mobileLinksHtml = cfg.nav.links
    .map(l => `<a href="${l.href}">${l.label}</a>`)
    .join('');

  const logoHtml = cfg.brand.logoSrc
    ? `<img src="${cfg.brand.logoSrc}" alt="${cfg.brand.name}" class="nav__logo-img" />`
    : `<div class="nav__logo-icon" aria-hidden="true">${cfg.brand.name[0]}</div><span>${cfg.brand.name}</span>`;

  root.innerHTML = `
    <div class="container nav__inner">
      <a href="#" class="nav__logo" aria-label="${cfg.brand.name} home">
        ${logoHtml}
      </a>
      <ul class="nav__links" role="list">${linksHtml}</ul>
      <a href="${cfg.nav.ctaBtn.href}" class="btn btn--primary nav__cta">${cfg.nav.ctaBtn.label}</a>
      <button class="nav__hamburger" id="navHamburger" aria-label="Open menu" aria-expanded="false" aria-controls="navDrawer">
        <span></span><span></span><span></span>
      </button>
    </div>
    <!-- Mobile drawer -->
    <div id="navDrawer" class="nav__mobile-drawer" role="dialog" aria-label="Navigation menu">
      <button class="nav__mobile-close" id="navDrawerClose" aria-label="Close menu">✕</button>
      ${mobileLinksHtml}
      <a href="${cfg.nav.ctaBtn.href}" class="btn btn--primary">${cfg.nav.ctaBtn.label}</a>
    </div>`;
}

/* ═══════════════════════════════════════════════════════
   RENDER: BREADCRUMB
═══════════════════════════════════════════════════════ */
function renderBreadcrumb() {
  const cfg = SITE_CONFIG;
  const root = document.getElementById('breadcrumb-bar');
  const items = cfg.breadcrumb
    .map((b, i) => {
      if (i === cfg.breadcrumb.length - 1)
        return `<span class="breadcrumb__current">${b.label}</span>`;
      return `<a href="${b.href}">${b.label}</a>
              <span class="breadcrumb__sep" aria-hidden="true">›</span>`;
    })
    .join('');
  root.innerHTML = `<div class="container"><nav class="breadcrumb" aria-label="Breadcrumb">${items}</nav></div>`;
}

/* ═══════════════════════════════════════════════════════
   RENDER: HERO + CAROUSEL
═══════════════════════════════════════════════════════ */
function renderHero() {
  const cfg = SITE_CONFIG.hero;
  const root = document.getElementById('hero');

  /* --- Certification badges --- */
  const certsHtml = cfg.certifications
    .map(c => `<span class="cert-badge">${c.label}</span>`)
    .join('');

  /* --- Feature checklist --- */
  const featuresHtml = cfg.features
    .map(f => `<li class="hero__feature-item">${f}</li>`)
    .join('');

  /* --- Thumbnails --- */
  const thumbsHtml = cfg.images
    .map((img, i) => `
      <button class="carousel__thumb ${i === 0 ? 'is-active' : ''}"
              data-index="${i}"
              aria-label="View image ${i + 1}: ${img.alt}"
              aria-pressed="${i === 0}">
        <img src="${img.thumb}" alt="${img.alt}" loading="lazy" />
      </button>`
    ).join('');

  /* --- Bottom cert badges line --- */
  const certBadgesLine = `Certifications: <strong>${cfg.certBadges.join(', ')}</strong>`;

  /* --- Buttons: primary opens callback modal, outline scrolls to specs --- */
  const buttonsHtml = cfg.buttons.map(b => {
    if (b.type === 'primary')
      return `<button class="btn btn--primary btn--lg" data-modal-open="callback">${b.label}</button>`;
    return `<a href="${b.href}" class="btn btn--outline btn--lg">${b.label}</a>`;
  }).join('');

  root.innerHTML = `
    <div class="container">
      <div class="hero__grid">

        <!-- LEFT: Carousel -->
        <div class="carousel" id="productCarousel">
          <div class="carousel__zoom-wrapper" id="carouselZoomWrapper">
            <img
              id="mainCarouselImg"
              class="carousel__main-img"
              src="${cfg.images[0].thumb || cfg.images[0].src}"
              alt="${cfg.images[0].alt}"
              draggable="false"
            />
            <div class="zoom-lens" id="zoomLens" aria-hidden="true"></div>
          </div>
          <!-- Zoom result panel (shown on hover desktop) -->
          <div class="zoom-result" id="zoomResult" aria-hidden="true" role="img" aria-label="Zoomed product view"></div>

          <button class="carousel__arrow carousel__arrow--prev" id="carouselPrev" aria-label="Previous image">
            ${ICONS.arrowLeft}
          </button>
          <button class="carousel__arrow carousel__arrow--next" id="carouselNext" aria-label="Next image">
            ${ICONS.arrowRight}
          </button>

          <div class="carousel__thumbs" role="list" aria-label="Product image thumbnails">
            ${thumbsHtml}
          </div>
        </div>

        <!-- RIGHT: Product info -->
        <div class="hero__info">
          <div class="hero__certs" aria-label="Product certifications">
            ${certsHtml}
          </div>

          <h1 class="hero__title">${cfg.title}</h1>

          <ul class="hero__features" aria-label="Key features">
            ${featuresHtml}
          </ul>

          <div class="hero__price-block">
            <p class="hero__price-label">Price Range</p>
            <p class="hero__price-value">${cfg.priceRange.min} – ${cfg.priceRange.max}</p>
          </div>

          <div class="hero__meta">
            <span class="hero__meta-item">
              <span class="meta-icon" aria-hidden="true">${ICONS.ship}</span>
              Shipping: ${cfg.shipping}
            </span>
            <span class="hero__meta-item">
              <span class="meta-icon" aria-hidden="true">${ICONS.return}</span>
              Returns: ${cfg.returns}
            </span>
          </div>

          <p class="hero__cert-line">${certBadgesLine}</p>

          <div class="hero__buttons">
            ${buttonsHtml}
          </div>
        </div>
      </div>
    </div>`;
}

/* ═══════════════════════════════════════════════════════
   RENDER: TRUSTED BY
═══════════════════════════════════════════════════════ */
function renderTrustedBy() {
  const cfg = SITE_CONFIG.trustedBy;
  const root = document.getElementById('trusted-by');

  /* Duplicate logos for a seamless single-track marquee.
     Animation translates the track by -50%, so the second copy
     fills the gap before the loop resets — no visible jump. */
  const half = cfg.logos
    .map(l => `<div class="trusted__logo-item"><img src="${l.src}" alt="${l.name}" loading="lazy" /></div>`)
    .join('');
  const logosHtml = half + half; // two copies in one track

  root.innerHTML = `
    <div class="container">
      <p class="trusted__title">${cfg.title}</p>
      <div class="trusted__logos" aria-label="Companies that trust Meera Industries" aria-live="off">
        <div class="trusted__track" aria-hidden="true">${logosHtml}</div>
      </div>
    </div>`;
}

/* ═══════════════════════════════════════════════════════
   RENDER: TECHNICAL SPECIFICATIONS
═══════════════════════════════════════════════════════ */
function renderTechSpecs() {
  const cfg = SITE_CONFIG.techSpecs;
  const root = document.getElementById('tech-specs');

  const rowsHtml = cfg.rows
    .map(r => `
      <tr>
        <td class="specs__param">${r.param}</td>
        <td class="specs__value">${r.spec}</td>
      </tr>`)
    .join('');

  root.innerHTML = `
    <div class="container">
      <div class="specs__header">
        <h2 class="section-title">${cfg.title}</h2>
        <p class="section-subtitle">${cfg.subtitle}</p>
      </div>
      <div class="specs__table-wrap">
        <table class="specs__table" aria-label="Technical specifications">
          <thead>
            <tr>
              <th scope="col">PARAMETER</th>
              <th scope="col">SPECIFICATION</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
      <div class="specs__download">
        <a href="${cfg.downloadBtn.href}" class="btn btn--outline-light btn--lg" download>
          ${ICONS.download}
          ${cfg.downloadBtn.label}
        </a>
      </div>
    </div>`;
}

/* ═══════════════════════════════════════════════════════
   RENDER: BUILT TO LAST – FEATURES
═══════════════════════════════════════════════════════ */
function renderBuiltToLast() {
  const cfg = SITE_CONFIG.builtToLast;
  const root = document.getElementById('built-to-last');

  const cardsHtml = cfg.features.map(f => `
    <article class="feature-card">
      <div class="feature-card__icon" style="background:${f.iconColor}18; color:${f.iconColor}">
        ${ICONS[f.iconKey] || ''}
      </div>
      <h3 class="feature-card__title">${f.title}</h3>
      <p class="feature-card__desc">${f.desc}</p>
    </article>`
  ).join('');

  root.innerHTML = `
    <div class="container">
      <div class="features__header">
        <h2 class="section-title">${cfg.title}</h2>
        <p class="section-subtitle">${cfg.subtitle}</p>
      </div>
      <div class="features__grid">${cardsHtml}</div>
      <div class="features__cta">
        <button class="btn btn--primary btn--lg" data-modal-open="callback">${cfg.cta.label}</button>
      </div>
    </div>`;
}

/* ═══════════════════════════════════════════════════════
   RENDER: FAQ
═══════════════════════════════════════════════════════ */
function renderFaq() {
  const cfg = SITE_CONFIG.faq;
  const root = document.getElementById('faq');

  const faqItemsHtml = cfg.items.map((item, i) => `
    <div class="faq__item">
      <button class="faq__question" aria-expanded="false" aria-controls="faq-answer-${i}" id="faq-q-${i}">
        ${item.q}
        <span class="faq__chevron" aria-hidden="true">${ICONS.chevronDown}</span>
      </button>
      <div class="faq__answer" id="faq-answer-${i}" role="region" aria-labelledby="faq-q-${i}">
        <p>${item.a}</p>
      </div>
    </div>`
  ).join('');

  const cb = cfg.catalogueBox;
  root.innerHTML = `
    <div class="container">
      <div class="faq__layout">
        <div class="faq__main">
          <h2 class="faq__title">${cfg.title}</h2>
          <div class="faq__list" role="list">${faqItemsHtml}</div>
        </div>
        <aside class="catalogue-box" aria-label="Request product catalogue">
          <h3 class="catalogue-box__title">${cb.label}</h3>
          <p class="catalogue-box__sub">${cb.sublabel}</p>
          <button class="btn btn--primary catalogue-box__btn" data-modal-open="catalogue">
            ${cb.btnLabel}
          </button>
        </aside>
      </div>
    </div>`;
}

/* ═══════════════════════════════════════════════════════
   RENDER: APPLICATIONS
   Infinite-scroll marquee carousel with bg-image overlay cards
═══════════════════════════════════════════════════════ */
function renderApplications() {
  const cfg = SITE_CONFIG.applications;
  const root = document.getElementById('applications');

  /* Duplicate cards for seamless single-track marquee */
  const half = cfg.items.map(item => `
    <article class="app-card" style="background-image:url('${item.image}')" aria-label="${item.title}">
      <div class="app-card__overlay" aria-hidden="true"></div>
      <div class="app-card__content">
        <h3 class="app-card__title">${item.title}</h3>
        <p class="app-card__desc">${item.desc}</p>
      </div>
    </article>`
  ).join('');
  const cardsHtml = half + half;

  root.innerHTML = `
    <div class="container">
      <div class="applications__header">
        <h2 class="section-title">${cfg.title}</h2>
        <p class="section-subtitle">${cfg.subtitle}</p>
      </div>
    </div>
    <div class="apps-carousel-wrap" aria-label="Industry applications" aria-live="off">
      <div class="apps-track" aria-hidden="true">${cardsHtml}</div>
    </div>`;
}

/* ═══════════════════════════════════════════════════════
   RENDER: MANUFACTURING PROCESS
═══════════════════════════════════════════════════════ */
function renderManufacturing() {
  const cfg = SITE_CONFIG.manufacturing;
  const root = document.getElementById('manufacturing');

  const stepBtns = cfg.steps
    .map((s, i) => `
      <button class="process__step-btn ${i === 0 ? 'is-active' : ''}"
              data-step="${i}"
              aria-selected="${i === 0}"
              role="tab"
              aria-controls="process-panel-${i}">
        ${s.label}
      </button>`)
    .join('');

  const stepPanels = cfg.steps
    .map((s, i) => `
      <div class="process__content ${i === 0 ? 'is-active' : ''}"
           id="process-panel-${i}"
           role="tabpanel"
           aria-labelledby="process-tab-${i}"
           ${i !== 0 ? 'hidden' : ''}>
        <div class="process__content-img-wrap">
          <img src="${s.image}" alt="${s.title}" class="process__content-img" loading="lazy" />
        </div>
        <div class="process__content-text">
          <span class="process__content-badge">Step ${i + 1} of ${cfg.steps.length}</span>
          <h3 class="process__content-title">${s.title}</h3>
          <p class="process__content-body">${s.body}</p>
          <ul class="process__bullets">
            ${s.bullets.map(b => `<li class="process__bullet">${b}</li>`).join('')}
          </ul>
        </div>
      </div>`)
    .join('');

  root.innerHTML = `
    <div class="container">
      <div class="manufacturing__header">
        <h2 class="section-title">${cfg.title}</h2>
        <p class="section-subtitle">${cfg.subtitle}</p>
      </div>
      <div class="process__steps-bar" role="tablist" aria-label="Manufacturing process steps">
        ${stepBtns}
      </div>
      <div class="process__panels">${stepPanels}</div>
    </div>`;
}

/* ═══════════════════════════════════════════════════════
   RENDER: TESTIMONIALS
   Infinite-scroll marquee carousel
═══════════════════════════════════════════════════════ */
function renderTestimonials() {
  const cfg = SITE_CONFIG.testimonials;
  const root = document.getElementById('testimonials');

  /* Duplicate cards for seamless single-track marquee */
  const half = cfg.items.map(t => `
    <article class="testimonial-card">
      <div class="testimonial-card__quote-icon" aria-hidden="true">"</div>
      <p class="testimonial-card__text">${t.quote}</p>
      <div class="testimonial-card__author">
        <img src="${t.avatar}" alt="${t.name}" class="testimonial-card__avatar" loading="lazy" />
        <div>
          <p class="testimonial-card__name">${t.name}</p>
          <p class="testimonial-card__role">${t.role}</p>
        </div>
      </div>
    </article>`
  ).join('');
  const cardsHtml = half + half;

  root.innerHTML = `
    <div class="container">
      <div class="testimonials__header">
        <h2 class="section-title">${cfg.title}</h2>
        <p class="section-subtitle">${cfg.subtitle}</p>
      </div>
    </div>
    <div class="testimonials-carousel-wrap" aria-label="Customer testimonials" aria-live="off">
      <div class="testimonials-track" aria-hidden="true">${cardsHtml}</div>
    </div>`;
}

/* ═══════════════════════════════════════════════════════
   RENDER: PORTFOLIO
═══════════════════════════════════════════════════════ */
function renderPortfolio() {
  const cfg = SITE_CONFIG.portfolio;
  const root = document.getElementById('portfolio');

  const cardsHtml = cfg.items.map(item => `
    <article class="portfolio-card">
      <div class="portfolio-card__img-wrap">
        <img src="${item.image}" alt="${item.title}" class="portfolio-card__img" loading="lazy" />
      </div>
      <div class="portfolio-card__body">
        <h3 class="portfolio-card__title">${item.title}</h3>
        <p class="portfolio-card__desc">${item.desc}</p>
        <a href="${item.link}" class="portfolio-card__link">
          Learn More ${ICONS.arrowRightSm}
        </a>
      </div>
    </article>`
  ).join('');

  const nf = cfg.notFound;
  root.innerHTML = `
    <div class="container">
      <div class="portfolio__header">
        <h2 class="section-title">${cfg.title}</h2>
        <p class="section-subtitle">${cfg.subtitle}</p>
      </div>
      <div class="portfolio__grid">${cardsHtml}</div>
      <div class="not-found-banner" role="complementary">
        <div class="not-found-banner__text">
          <h3>${nf.text}</h3>
          <p>${nf.subtext}</p>
        </div>
        <button class="btn btn--outline-light btn--lg" data-modal-open="callback">${nf.btnLabel}</button>
      </div>
    </div>`;
}

/* ═══════════════════════════════════════════════════════
   RENDER: RESOURCES
═══════════════════════════════════════════════════════ */
function renderResources() {
  const cfg = SITE_CONFIG.resources;
  const root = document.getElementById('resources');

  const itemsHtml = cfg.items.map(r => `
    <div class="resource-item">
      <div class="resource-item__info">
        <div class="resource-item__icon" aria-hidden="true">PDF</div>
        <div>
          <p class="resource-item__label">${r.label}</p>
          <p class="resource-item__type">
            <span aria-hidden="true">${ICONS.download}</span>
            ${r.type} Document
          </p>
        </div>
      </div>
      <a href="${r.href}" class="resource-item__download" download aria-label="Download ${r.label}">
        ${ICONS.download}
        Download PDF
      </a>
    </div>`
  ).join('');

  root.innerHTML = `
    <div class="container">
      <div class="resources__header">
        <h2 class="section-title">${cfg.title}</h2>
        <p class="section-subtitle">${cfg.subtitle}</p>
      </div>
      <div class="resources__list">${itemsHtml}</div>
    </div>`;
}

/* ═══════════════════════════════════════════════════════
   RENDER: CONTACT CTA
═══════════════════════════════════════════════════════ */
function renderContactCta() {
  const cfg = SITE_CONFIG.contactCta;
  const root = document.getElementById('contact-cta');

  const fieldsHtml = cfg.form.fields.map(f => `
    <div class="form-field">
      <label for="ctaField_${f.name}">${f.label}</label>
      <input
        id="ctaField_${f.name}"
        type="${f.type}"
        name="${f.name}"
        placeholder="${f.placeholder}"
        autocomplete="${f.type === 'email' ? 'email' : f.name === 'phone' ? 'tel' : f.name}"
      />
    </div>`
  ).join('');

  root.innerHTML = `
    <div class="container">
      <div class="contact-cta__grid">
        <div class="contact-cta__info">
          <h2 class="section-title" style="font-size:2rem">${cfg.title}</h2>
          <p class="contact-cta__subtitle">${cfg.subtitle}</p>
          <p class="contact-cta__direct">
            ${cfg.directCallLabel}
            <a href="tel:${cfg.phone.replace(/\s/g,'')}">${cfg.phone}</a>.
            ${cfg.emailLabel}
            <a href="mailto:${cfg.email}">${cfg.email}</a>
          </p>
          <div class="contact-cta__actions">
            <button class="btn btn--outline-light btn--lg" data-modal-open="callback">${cfg.ctaBtn.label}</button>
          </div>
        </div>
        <div class="contact-form" role="form" aria-label="Request a custom quote">
          <form novalidate onsubmit="return false;">
            <div class="contact-form__fields">${fieldsHtml}</div>
            <button type="submit" class="btn btn--primary btn--lg">${cfg.form.submitBtn}</button>
          </form>
        </div>
      </div>
    </div>`;
}

/* ═══════════════════════════════════════════════════════
   RENDER: FOOTER
═══════════════════════════════════════════════════════ */
function renderFooter() {
  const cfg = SITE_CONFIG.footer;
  const brand = SITE_CONFIG.brand;
  const root = document.getElementById('site-footer');

  /* Build column HTML for each column type */
  const colsHtml = cfg.columns.map(col => {
    if (col.links) {
      const linksHtml = col.links.map(l => `<a href="${l.href}">${l.label}</a>`).join('');
      return `
        <div class="footer__col">
          <h3 class="footer__col-title">${col.title}</h3>
          <nav class="footer__links" aria-label="${col.title}">${linksHtml}</nav>
        </div>`;
    }
    /* Contact column */
    const emailsHtml = col.emails
      .map(e => `<a href="${e.href}" class="footer__contact-item">
                  <span aria-hidden="true">${ICONS.mail}</span>${e.label}</a>`)
      .join('');

    const socialsHtml = col.socialLinks
      .map(s => `<a href="${s.href}" class="footer__social-link" aria-label="${s.name} page">
                  ${s.name.substring(0, 2)}</a>`)
      .join('');

    return `
      <div class="footer__col">
        <h3 class="footer__col-title">${col.title}</h3>
        <address style="font-style:normal">
          <p class="footer__address">
            <span aria-hidden="true" style="vertical-align:middle;display:inline-block;width:16px;height:16px;margin-right:4px">${ICONS.mapPin}</span>
            ${col.address}
          </p>
          <a href="tel:${col.phone.replace(/[\s\-]/g,'')}" class="footer__contact-item">
            <span aria-hidden="true">${ICONS.phone}</span>${col.phone}
          </a>
          ${emailsHtml}
        </address>
        <div class="footer__social" style="margin-top:1.25rem" aria-label="Social media links">${socialsHtml}</div>
      </div>`;
  }).join('');

  const legalHtml = cfg.legal.map(l => `<a href="${l.href}">${l.label}</a>`).join('');

  root.innerHTML = `
    <div class="container">
      <div class="footer__top">
        <div class="footer__brand">
          ${brand.logoSrc
            ? `<img src="${brand.logoSrc}" alt="${brand.name}" class="footer__brand-logo-img" />`
            : `<span class="footer__brand-logo">${brand.name}</span>`}
          <p class="footer__brand-tagline">${brand.tagline}</p>
        </div>
        ${colsHtml}
      </div>
      <div class="footer__bottom">
        <p class="footer__copyright">${cfg.copyright}</p>
        <nav class="footer__legal" aria-label="Legal links">${legalHtml}</nav>
      </div>
    </div>`;
}

/* ═══════════════════════════════════════════════════════
   INTERACTIVITY: STICKY HEADER
   • Shows when scrolling DOWN past the hero section
   • Hides when scrolling UP
═══════════════════════════════════════════════════════ */
function initStickyHeader() {
  const stickyEl = document.getElementById('sticky-header');
  const heroEl   = document.getElementById('hero');
  let lastScrollY = window.scrollY;

  function onScroll() {
    const currentY   = window.scrollY;
    const heroBottom = heroEl.offsetTop + heroEl.offsetHeight;
    const scrollingDown = currentY > lastScrollY;

    if (currentY > heroBottom && scrollingDown) {
      /* Scrolled past first fold while moving down → show */
      stickyEl.classList.add('is-visible');
      stickyEl.removeAttribute('aria-hidden');
    } else if (!scrollingDown || currentY <= heroBottom) {
      /* Scrolling up, or back in the first fold → hide */
      stickyEl.classList.remove('is-visible');
      stickyEl.setAttribute('aria-hidden', 'true');
    }
    lastScrollY = currentY;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ═══════════════════════════════════════════════════════
   INTERACTIVITY: IMAGE CAROUSEL
   • Prev / Next arrows
   • Thumbnail click
   • Keyboard navigation
   • Lens zoom on hover (desktop only)
═══════════════════════════════════════════════════════ */
function initCarousel() {
  const images   = SITE_CONFIG.hero.images;
  let activeIdx  = 0;

  const mainImg   = document.getElementById('mainCarouselImg');
  const thumbsEl  = document.querySelector('.carousel__thumbs');
  const prevBtn   = document.getElementById('carouselPrev');
  const nextBtn   = document.getElementById('carouselNext');
  const zoomWrap  = document.getElementById('carouselZoomWrapper');
  const zoomLens  = document.getElementById('zoomLens');
  const zoomResult = document.getElementById('zoomResult');

  /* Returns the image src to display in the main carousel slot.
     Prefers the local thumb path over a remote placeholder. */
  function displaySrc(idx) {
    const img = images[idx];
    return img.thumb || img.src;
  }

  function goTo(idx) {
    activeIdx = (idx + images.length) % images.length;
    const newSrc = displaySrc(activeIdx);

    /* Swap image with a quick fade */
    mainImg.style.opacity = '0';
    mainImg.src = newSrc;
    mainImg.alt = images[activeIdx].alt;

    /* Restore opacity once loaded (or immediately if already cached) */
    mainImg.onload  = () => { mainImg.style.opacity = '1'; };
    mainImg.onerror = () => { mainImg.style.opacity = '1'; };
    if (mainImg.complete) mainImg.style.opacity = '1';

    /* Update active thumbnail highlight */
    thumbsEl.querySelectorAll('.carousel__thumb').forEach((tb, i) => {
      tb.classList.toggle('is-active', i === activeIdx);
      tb.setAttribute('aria-pressed', i === activeIdx ? 'true' : 'false');
    });

    /* Reset zoom panel */
    zoomLens.style.display  = 'none';
    zoomResult.style.display = 'none';
  }

  prevBtn.addEventListener('click', () => goTo(activeIdx - 1));
  nextBtn.addEventListener('click', () => goTo(activeIdx + 1));

  /* Thumbnail click */
  thumbsEl.addEventListener('click', e => {
    const btn = e.target.closest('.carousel__thumb');
    if (btn) goTo(Number(btn.dataset.index));
  });

  /* Keyboard navigation on carousel */
  document.getElementById('productCarousel').addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(activeIdx - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(activeIdx + 1); }
  });

  /* ── Lens Zoom (desktop only, width > 768px) ── */
  function isMobile() { return window.innerWidth <= 768; }

  zoomWrap.addEventListener('mouseenter', () => {
    if (isMobile()) return;
    zoomLens.style.display = 'block';
    zoomResult.style.display = 'block';
  });

  zoomWrap.addEventListener('mouseleave', () => {
    zoomLens.style.display = 'none';
    zoomResult.style.display = 'none';
  });

  zoomWrap.addEventListener('mousemove', e => {
    if (isMobile()) return;

    /* Use the wrapper's bounding rect — the lens is positioned inside it */
    const rect  = zoomWrap.getBoundingClientRect();
    const lensW = zoomLens.offsetWidth  || 140;
    const lensH = zoomLens.offsetHeight || 140;
    const wrapW = zoomWrap.offsetWidth;
    const wrapH = zoomWrap.offsetHeight;

    /* Cursor position relative to the wrapper top-left */
    let x = e.clientX - rect.left - lensW / 2;
    let y = e.clientY - rect.top  - lensH / 2;

    /* Keep lens fully inside the wrapper */
    x = Math.max(0, Math.min(x, wrapW - lensW));
    y = Math.max(0, Math.min(y, wrapH - lensH));

    zoomLens.style.left = x + 'px';
    zoomLens.style.top  = y + 'px';

    /* Scale ratios: zoom result window ÷ lens size = magnification */
    const resultW = zoomResult.offsetWidth  || 420;
    const resultH = zoomResult.offsetHeight || 340;
    const cx = resultW / lensW;
    const cy = resultH / lensH;

    /* Use the same image that is currently displayed in the carousel */
    zoomResult.style.backgroundImage    = `url(${displaySrc(activeIdx)})`;
    zoomResult.style.backgroundSize     = `${wrapW * cx}px ${wrapH * cy}px`;
    zoomResult.style.backgroundPosition = `-${x * cx}px -${y * cy}px`;
  });
}

/* ═══════════════════════════════════════════════════════
   INTERACTIVITY: FAQ ACCORDION
   One item open at a time
═══════════════════════════════════════════════════════ */
function initFaq() {
  const faqList = document.querySelector('.faq__list');
  if (!faqList) return;

  faqList.addEventListener('click', e => {
    const btn = e.target.closest('.faq__question');
    if (!btn) return;

    const isOpen    = btn.classList.contains('is-open');
    const answer    = document.getElementById(btn.getAttribute('aria-controls'));

    /* Close all open items */
    faqList.querySelectorAll('.faq__question.is-open').forEach(q => {
      q.classList.remove('is-open');
      q.setAttribute('aria-expanded', 'false');
      const ans = document.getElementById(q.getAttribute('aria-controls'));
      if (ans) ans.classList.remove('is-open');
    });

    /* Open clicked item if it was closed */
    if (!isOpen && answer) {
      btn.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      answer.classList.add('is-open');
    }
  });
}

/* ═══════════════════════════════════════════════════════
   INTERACTIVITY: MANUFACTURING PROCESS TABS
═══════════════════════════════════════════════════════ */
function initProcessTabs() {
  const stepsBar = document.querySelector('.process__steps-bar');
  if (!stepsBar) return;

  stepsBar.addEventListener('click', e => {
    const btn = e.target.closest('.process__step-btn');
    if (!btn) return;

    const idx = Number(btn.dataset.step);

    /* Update buttons */
    stepsBar.querySelectorAll('.process__step-btn').forEach((b, i) => {
      b.classList.toggle('is-active', i === idx);
      b.setAttribute('aria-selected', i === idx ? 'true' : 'false');
    });

    /* Update panels */
    document.querySelectorAll('.process__content').forEach((panel, i) => {
      const active = i === idx;
      panel.classList.toggle('is-active', active);
      if (active) panel.removeAttribute('hidden');
      else panel.setAttribute('hidden', '');
    });

    /* Scroll step button into view on mobile */
    btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  });
}

/* ═══════════════════════════════════════════════════════
   INTERACTIVITY: MOBILE NAV
═══════════════════════════════════════════════════════ */
function initMobileNav() {
  const hamburger = document.getElementById('navHamburger');
  const drawer    = document.getElementById('navDrawer');
  const closeBtn  = document.getElementById('navDrawerClose');
  if (!hamburger || !drawer) return;

  function openDrawer() {
    hamburger.classList.add('is-open');
    drawer.classList.add('is-open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    hamburger.classList.remove('is-open');
    drawer.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () =>
    drawer.classList.contains('is-open') ? closeDrawer() : openDrawer()
  );
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

  /* Close on nav link click */
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));

  /* Close on Escape key */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
  });
}

/* ═══════════════════════════════════════════════════════
   RENDER: MODALS
   Injects both modal dialogs into <body>.
   Triggered via data-modal-open="<id>" on any element.
═══════════════════════════════════════════════════════ */
function renderModals() {
  const cfgM = SITE_CONFIG.modals;

  /* ── Catalogue modal ── */
  const cat = cfgM.catalogue;
  const catFieldsHtml = cat.fields.map(f => `
    <div class="modal__field">
      <label class="modal__label">
        ${f.label}
        ${f.required      ? `<span class="modal__required">*</span>` : ''}
        ${f.optionalLabel ? `<span class="modal__optional">${f.optionalLabel}</span>` : ''}
      </label>
      <input
        class="modal__input"
        type="${f.type}"
        name="${f.name}"
        placeholder="${f.placeholder}"
        ${f.required ? 'required' : ''}
        autocomplete="${f.type === 'email' ? 'email' : 'off'}"
      />
    </div>`
  ).join('');

  /* ── Callback modal ── */
  const cb = cfgM.callback;
  const cbFieldsHtml = cb.fields.map(f => `
    <div class="modal__field">
      <input
        class="modal__input"
        type="${f.type}"
        name="${f.name}"
        placeholder="${f.placeholder}"
        ${f.required ? 'required' : ''}
        autocomplete="${f.type === 'email' ? 'email' : 'off'}"
      />
    </div>`
  ).join('');

  const modalsHtml = `
    <!-- ── Catalogue modal ── -->
    <div id="modal-catalogue" class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-cat-title">
      <div class="modal__overlay" data-modal-close="catalogue"></div>
      <div class="modal__box">
        <div class="modal__header">
          <h2 class="modal__title" id="modal-cat-title">${cat.title}</h2>
          <button class="modal__close" data-modal-close="catalogue" aria-label="Close modal">&#x2715;</button>
        </div>
        <div class="modal__body">
          <form id="formCatalogue" novalidate onsubmit="return false;">
            ${catFieldsHtml}
          </form>
        </div>
        <div class="modal__footer">
          <button type="button" class="modal__btn-catalogue" id="btnCatalogueSubmit">${cat.submitBtn}</button>
        </div>
      </div>
    </div>

    <!-- ── Callback / lead form modal ── -->
    <div id="modal-callback" class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-cb-title">
      <div class="modal__overlay" data-modal-close="callback"></div>
      <div class="modal__box">
        <div class="modal__header">
          <h2 class="modal__title" id="modal-cb-title">${cb.title}</h2>
          <button class="modal__close" data-modal-close="callback" aria-label="Close modal">&#x2715;</button>
        </div>
        <div class="modal__body">
          <form id="formCallback" novalidate onsubmit="return false;">
            ${cbFieldsHtml}
            <!-- Phone row with country-code prefix -->
            <div class="modal__phone-row">
              <span class="modal__phone-prefix">
                ${cb.phonePrefix}
                ${ICONS.chevronDown}
              </span>
              <input
                class="modal__phone-input"
                type="tel"
                name="phone"
                placeholder="${cb.phonePlaceholder}"
                autocomplete="tel"
              />
            </div>
          </form>
        </div>
        <div class="modal__footer">
          <button type="button" class="modal__btn-submit" id="btnCallbackSubmit">${cb.submitBtn}</button>
        </div>
      </div>
    </div>`;

  document.body.insertAdjacentHTML('beforeend', modalsHtml);
}

/* ═══════════════════════════════════════════════════════
   INTERACTIVITY: MODALS
   • data-modal-open="<id>"  — opens a modal
   • data-modal-close="<id>" — closes a modal (overlay + × btn)
   • Escape key closes all open modals
   • Catalogue submit button activates on email input
═══════════════════════════════════════════════════════ */
function initModals() {
  function openModal(id) {
    const modal = document.getElementById(`modal-${id}`);
    if (!modal) return;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    /* Focus first input for accessibility */
    const first = modal.querySelector('input');
    if (first) requestAnimationFrame(() => first.focus());
  }

  function closeModal(id) {
    const modal = document.getElementById(`modal-${id}`);
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  /* Event delegation — handles open, close-btn, overlay clicks */
  document.addEventListener('click', e => {
    const openTrigger  = e.target.closest('[data-modal-open]');
    const closeTrigger = e.target.closest('[data-modal-close]');

    if (openTrigger) {
      e.preventDefault();
      openModal(openTrigger.dataset.modalOpen);
      return;
    }
    if (closeTrigger) {
      closeModal(closeTrigger.dataset.modalClose);
      return;
    }
  });

  /* Escape key */
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.modal.is-open').forEach(m => {
      closeModal(m.id.replace('modal-', ''));
    });
  });

  /* Catalogue: light up "Download Brochure" once email is typed */
  const catEmail  = document.querySelector('#formCatalogue input[type="email"]');
  const catSubmit = document.getElementById('btnCatalogueSubmit');
  if (catEmail && catSubmit) {
    catEmail.addEventListener('input', () => {
      catSubmit.classList.toggle('is-ready', catEmail.value.includes('@'));
    });
    catSubmit.addEventListener('click', () => {
      if (!catEmail.value.includes('@')) { catEmail.focus(); return; }
      /* TODO: wire up actual form submission here */
      catSubmit.textContent = 'Sent! ✓';
      catSubmit.disabled = true;
    });
  }

  /* Callback: submit */
  const cbSubmit = document.getElementById('btnCallbackSubmit');
  if (cbSubmit) {
    cbSubmit.addEventListener('click', () => {
      const form = document.getElementById('formCallback');
      const required = form ? form.querySelectorAll('[required]') : [];
      let valid = true;
      required.forEach(inp => {
        if (!inp.value.trim()) { inp.focus(); valid = false; }
      });
      if (!valid) return;
      /* TODO: wire up actual form submission here */
      cbSubmit.textContent = 'Submitted! ✓';
      cbSubmit.disabled = true;
    });
  }
}

/* ═══════════════════════════════════════════════════════
   BOOT — render all sections then wire up behaviour
═══════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  /* 1. Render all sections from config */
  renderStickyHeader();
  renderNav();
  renderBreadcrumb();
  renderHero();
  renderTrustedBy();
  renderTechSpecs();
  renderBuiltToLast();
  renderFaq();
  renderApplications();
  renderManufacturing();
  renderTestimonials();
  renderPortfolio();
  renderResources();
  renderContactCta();
  renderFooter();

  /* 2. Inject modal HTML */
  renderModals();

  /* 3. Wire up interactive features */
  initStickyHeader();
  initCarousel();
  initFaq();
  initModals();
  initProcessTabs();
  initMobileNav();
});
