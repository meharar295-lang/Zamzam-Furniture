'use strict';

(function () {
  const PRODUCTS = [
    {
      id: 'sovereign-wingback',
      skuBase: 'ZZ-LV-101',
      name: 'Sovereign Velvet Wingback',
      category: 'Living',
      shortTag: 'Signature Piece',
      leadTime: '3–4 Weeks',
      dimensions: 'W 86 × D 92 × H 118 cm',
      materials: 'Kiln-dried walnut, brushed antique gold leaf, silk-mohair velvet',
      description:
        'Modeled directly after our house crest, the Sovereign Wingback unites deep diamond tufting with hand-carved cabriole walnut rails gilded in matte antique brass.',
      craftNote:
        'Individually carved cabriole legs with mortise-and-tenon joinery and hand-tied coil springs.',
      imageUrl: './assets/sovereign-wingback.jpg',
      finishes: [
        { id: 'navy-gold', label: 'Midnight Velvet / Antique Gold', swatchHex: '#132B4F', skuSuffix: 'NVG' },
        { id: 'emerald-brass', label: 'Emerald Velvet / Brushed Brass', swatchHex: '#1A3B34', skuSuffix: 'EMB' },
        { id: 'ivory-walnut', label: 'Alabaster Bouclé / Smoked Walnut', swatchHex: '#E8E2D5', skuSuffix: 'IVW' },
      ],
    },
    {
      id: 'crescent-boucle-sofa',
      skuBase: 'ZZ-LV-108',
      name: 'Crescent Fluted Sofa',
      category: 'Living',
      shortTag: 'Best Seller',
      leadTime: '4–5 Weeks',
      dimensions: 'W 238 × D 98 × H 78 cm',
      materials: 'Belgian wool bouclé, fluted American walnut plinth, solid brass feet',
      description:
        'An enveloping curved three-seater anchored by a ribbon of vertical fluted walnut and delicate tapered brass legs. Engineered for deep conversational comfort.',
      craftNote:
        'High-resilience layered feather-down core wrapped in stain-resistant architectural bouclé.',
      imageUrl: './assets/crescent-sofa.jpg',
      finishes: [
        { id: 'alabaster', label: 'Alabaster Bouclé / Smoked Walnut', swatchHex: '#EFEAE0', skuSuffix: 'ALB' },
        { id: 'navy-velvet', label: 'Obsidian Navy Velvet / Walnut', swatchHex: '#14243B', skuSuffix: 'NVY' },
        { id: 'slate-linen', label: 'Warm Slate Linen / Natural Walnut', swatchHex: '#5D646E', skuSuffix: 'SLT' },
      ],
    },
    {
      id: 'marquina-dining-table',
      skuBase: 'ZZ-DN-204',
      name: 'Marquina Twin-Pedestal Table',
      category: 'Dining',
      shortTag: 'Limited Run',
      leadTime: '5–6 Weeks',
      dimensions: 'W 240 × D 110 × H 76 cm',
      materials: 'Honed Nero Marquina marble, solid fluted walnut cylinders, brass collars',
      description:
        'Sculptural Spanish Nero Marquina marble with crisp mineral veining balanced atop twin fluted walnut pedestals. Comfortably seats eight guests.',
      craftNote:
        'Sealed matte stone finish resists heat rings while retaining natural tactile cool sheen.',
      imageUrl: './assets/marquina-dining.jpg',
      finishes: [
        { id: 'nero-walnut', label: 'Nero Marquina / Fluted Walnut', swatchHex: '#1C1E22', skuSuffix: 'NRW' },
        { id: 'calacatta-ebony', label: 'Calacatta Viola / Ebonized Oak', swatchHex: '#D8CFC9', skuSuffix: 'CVE' },
      ],
    },
    {
      id: 'atelier-channel-bed',
      skuBase: 'ZZ-BD-302',
      name: 'Nocturne Channeled Bed',
      category: 'Bedroom',
      shortTag: 'Showroom Favorite',
      leadTime: '2–3 Weeks',
      dimensions: 'W 202 × D 224 × H 142 cm (King)',
      materials: 'Midnight slate performance velvet, solid brass border inlay, walnut frame',
      description:
        'Tall architectural vertical channels framed in satin-brushed brass bring serene suite presence to the primary bedroom.',
      craftNote:
        'Acoustic-dampened headboard panel with hidden steel interlocking rails for silent support.',
      imageUrl: './assets/nocturne-bed.jpg',
      finishes: [
        { id: 'slate-brass', label: 'Midnight Slate / Satin Brass', swatchHex: '#1C2838', skuSuffix: 'SLB' },
        { id: 'sand-brass', label: 'Oat Linen / Satin Brass', swatchHex: '#CFC6B8', skuSuffix: 'SNB' },
      ],
    },
    {
      id: 'ribbed-walnut-credenza',
      skuBase: 'ZZ-ST-401',
      name: 'Mezzanine Ribbed Credenza',
      category: 'Storage',
      shortTag: 'Signature Piece',
      leadTime: '3–4 Weeks',
      dimensions: 'W 195 × D 48 × H 82 cm',
      materials: 'Solid walnut tambour doors, honed black marble top, solid brass pulls',
      description:
        'Four soft-close fluted walnut doors beneath a single mitered marble slab, fitted with custom knurled brass pulls and interior velvet-lined trays.',
      craftNote:
        'Concealed cord routing channels make this equally suited for formal dining or media salons.',
      imageUrl: './assets/mezzanine-credenza.jpg',
      finishes: [
        { id: 'smoked-walnut', label: 'Smoked Walnut / Nero Marble', swatchHex: '#4E3629', skuSuffix: 'SMW' },
        { id: 'ebony-brass', label: 'Ebonized Ash / Dark Marble', swatchHex: '#1F2024', skuSuffix: 'EBB' },
      ],
    },
    {
      id: 'plinth-coffee-table',
      skuBase: 'ZZ-LV-115',
      name: 'Vesper Beveled Coffee Table',
      category: 'Living',
      leadTime: '2 Weeks',
      dimensions: 'W 135 × D 80 × H 36 cm',
      materials: 'Solid oiled American walnut, recessed brass shadow reveal',
      description:
        'A low geometric monolith featuring chamfered canted edges and a delicate recessed brass shadow line across stone floors and woven rugs.',
      craftNote:
        'Hand-rubbed hardwax oil preserves open walnut grain with effortless daily upkeep.',
      imageUrl: './assets/vesper-coffee-table.jpg',
      finishes: [
        { id: 'oiled-walnut', label: 'Oiled Walnut', swatchHex: '#5A3E2D', skuSuffix: 'OLW' },
        { id: 'espresso-oak', label: 'Espresso Oak', swatchHex: '#2B211C', skuSuffix: 'ESO' },
      ],
    },
    {
      id: 'solstice-floor-lamp',
      skuBase: 'ZZ-AC-504',
      name: 'Solstice Brass Floor Lamp',
      category: 'Accents',
      shortTag: 'Atelier Series',
      leadTime: '1–2 Weeks',
      dimensions: 'Ø 38 × H 164 cm',
      materials: 'Unlacquered brushed brass stem, pleated ivory linen drum shade, marble base',
      description:
        'Warm ambient column lighting anchored by a lathe-turned Nero marble cylinder and crisp tactile brass pull switch.',
      craftNote: 'Fitted with warm ambient dimmable LED filament lighting.',
      imageUrl: './assets/solstice-floor-lamp.jpg',
      finishes: [
        { id: 'aged-brass', label: 'Antique Brass / Ivory Linen', swatchHex: '#B6934C', skuSuffix: 'AGB' },
        { id: 'bronze-linen', label: 'Burnished Bronze / Parchment', swatchHex: '#5C4A38', skuSuffix: 'BRP' },
      ],
    },
    {
      id: 'pavilion-console-desk',
      skuBase: 'ZZ-ST-412',
      name: 'Pavilion Writing Desk',
      category: 'Storage',
      leadTime: '3–4 Weeks',
      dimensions: 'W 152 × D 68 × H 75 cm',
      materials: 'Full-grain navy leather blotter, dark walnut drawers, brass stretcher',
      description:
        'Designed for private studies and executive libraries with three dovetailed drawers, concealed cable management, and an inlaid navy leather writing surface.',
      craftNote:
        'Soft-closing bronze slides rated for decades of daily architectural use.',
      imageUrl: './assets/pavilion-desk.jpg',
      finishes: [
        { id: 'walnut-navy', label: 'Dark Walnut / Navy Leather', swatchHex: '#182A44', skuSuffix: 'WNL' },
        { id: 'walnut-cognac', label: 'Dark Walnut / Saddle Leather', swatchHex: '#7B4E2D', skuSuffix: 'WCL' },
      ],
    },
    {
      id: 'arch-gallery-mirror',
      skuBase: 'ZZ-AC-519',
      name: 'Aurelia Arched Gallery Mirror',
      category: 'Accents',
      leadTime: '1–2 Weeks',
      dimensions: 'W 88 × D 4 × H 196 cm',
      materials: 'Hand-welded slim brass frame, low-iron silvered beveled glass',
      description:
        'Full-length floor or wall-mounted arch mirror proportioned to expand natural gallery light across foyers and dressing suites.',
      craftNote:
        'Includes concealed French cleat hardware and brass anti-tip floor anchors.',
      imageUrl: './assets/aurelia-mirror.jpg',
      finishes: [
        { id: 'satin-brass', label: 'Satin Antique Brass', swatchHex: '#C9A456', skuSuffix: 'SAB' },
        { id: 'obsidian-steel', label: 'Blackened Steel', swatchHex: '#252A34', skuSuffix: 'OBS' },
      ],
    },
  ];

  const GALLERY_ITEMS = [
    {
      title: 'Royal Majlis Reception Lounge',
      subtitle: 'Midnight navy tufted modular seating · Custom walnut tables',
      imageUrl: './assets/gallery-majlis.jpg',
    },
    {
      title: 'Fluted Walnut Dressing Suite',
      subtitle: 'Built-to-measure cabinetry · Velvet ottoman bench',
      imageUrl: './assets/gallery-dressing.jpg',
    },
    {
      title: 'Architectural Living Salon',
      subtitle: 'Smoked walnut sofa · Brass accents & dark slate flooring',
      imageUrl: './assets/hero-royal-salon.jpg',
    },
  ];

  const ARROW_SVG =
    '<svg class="icon" style="width:14px;height:14px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

  // Set current year dynamically
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Smooth scrolling & mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const iconOpen = document.getElementById('icon-menu-open');
  const iconClose = document.getElementById('icon-menu-close');

  function setMobileMenuOpen(open) {
    if (!mobileNav || !mobileMenuBtn || !iconOpen || !iconClose) return;
    mobileNav.classList.toggle('hidden', !open);
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileMenuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    iconOpen.classList.toggle('hidden', open);
    iconClose.classList.toggle('hidden', !open);
  }

  function scrollToSection(sectionId) {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function () {
      const isClosed = mobileNav.classList.contains('hidden');
      setMobileMenuOpen(isClosed);
    });
  }

  document.querySelectorAll('[data-scroll]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = link.getAttribute('data-scroll');
      if (targetId) scrollToSection(targetId);
    });
  });

  // Image error fallback helper
  function attachImageFallback(imgEl, name, sku) {
    imgEl.addEventListener('error', function () {
      const wrapper = imgEl.parentElement;
      if (!wrapper) return;
      const fallback = document.createElement('div');
      fallback.className = 'img-fallback';
      const title = document.createElement('p');
      title.className = 'img-fallback-title';
      title.textContent = name;
      fallback.appendChild(title);
      if (sku) {
        const code = document.createElement('p');
        code.className = 'img-fallback-sku';
        code.textContent = sku;
        fallback.appendChild(code);
      }
      imgEl.replaceWith(fallback);
    });
  }

  // Render Collection Cards
  const productsGrid = document.getElementById('products-grid');
  const filterBar = document.getElementById('filter-bar');

  function renderProducts(category) {
    if (!productsGrid) return;
    const filtered =
      category === 'All'
        ? PRODUCTS
        : PRODUCTS.filter(function (p) {
            return p.category === category;
          });

    productsGrid.innerHTML = '';

    filtered.forEach(function (product) {
      const article = document.createElement('article');
      article.className = 'product-card';

      const imgBtn = document.createElement('button');
      imgBtn.type = 'button';
      imgBtn.className = 'product-img-btn';
      imgBtn.setAttribute('aria-label', 'View details for ' + product.name);
      const img = document.createElement('img');
      img.src = product.imageUrl;
      img.alt = product.name;
      img.loading = 'lazy';
      img.referrerPolicy = 'no-referrer';
      attachImageFallback(img, product.name, product.skuBase);
      imgBtn.appendChild(img);
      imgBtn.addEventListener('click', function () {
        openProductModal(product);
      });

      const body = document.createElement('div');
      body.className = 'product-body';

      const meta = document.createElement('div');
      meta.className = 'product-meta';
      meta.innerHTML =
        '<span>' +
        product.category +
        '</span><span aria-hidden="true">·</span><span>' +
        product.leadTime +
        '</span>' +
        (product.shortTag
          ? '<span aria-hidden="true">·</span><span class="product-meta-tag">' +
            product.shortTag +
            '</span>'
          : '');

      const titleBtn = document.createElement('button');
      titleBtn.type = 'button';
      titleBtn.className = 'product-title-btn';
      const title = document.createElement('h3');
      title.className = 'product-title';
      title.textContent = product.name;
      titleBtn.appendChild(title);
      titleBtn.addEventListener('click', function () {
        openProductModal(product);
      });

      const desc = document.createElement('p');
      desc.className = 'product-desc';
      desc.textContent = product.description;

      const footer = document.createElement('div');
      footer.className = 'product-footer';

      const swatches = document.createElement('div');
      swatches.className = 'swatches';
      product.finishes.forEach(function (f) {
        const dot = document.createElement('span');
        dot.className = 'swatch-dot';
        dot.title = f.label;
        dot.style.backgroundColor = f.swatchHex;
        swatches.appendChild(dot);
      });
      const count = document.createElement('span');
      count.className = 'swatch-count';
      count.textContent = product.finishes.length + ' finishes';
      swatches.appendChild(count);

      const detailsBtn = document.createElement('button');
      detailsBtn.type = 'button';
      detailsBtn.className = 'card-link-btn';
      detailsBtn.innerHTML = '<span>View Details</span>' + ARROW_SVG;
      detailsBtn.addEventListener('click', function () {
        openProductModal(product);
      });

      footer.appendChild(swatches);
      footer.appendChild(detailsBtn);

      body.appendChild(meta);
      body.appendChild(titleBtn);
      body.appendChild(desc);
      body.appendChild(footer);

      article.appendChild(imgBtn);
      article.appendChild(body);
      productsGrid.appendChild(article);
    });
  }

  if (filterBar) {
    filterBar.addEventListener('click', function (e) {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      const category = btn.getAttribute('data-category') || 'All';
      filterBar.querySelectorAll('.filter-btn').forEach(function (b) {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });
      renderProducts(category);
    });
  }

  renderProducts('All');

  // Product Detail Modal
  const productModal = document.getElementById('product-modal');
  const productModalCard = document.getElementById('product-modal-card');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalKasurBtn = document.getElementById('modal-kasur-btn');
  const modalImg = document.getElementById('modal-product-img');
  const modalMeta = document.getElementById('modal-product-meta');
  const modalTitle = document.getElementById('modal-product-title');
  const modalLead = document.getElementById('modal-product-lead');
  const modalDesc = document.getElementById('modal-product-desc');
  const modalFinishName = document.getElementById('modal-finish-name');
  const modalFinishBtns = document.getElementById('modal-finish-buttons');
  const modalDimensions = document.getElementById('modal-spec-dimensions');
  const modalMaterials = document.getElementById('modal-spec-materials');
  const modalCraft = document.getElementById('modal-spec-craft');

  function updateModalFinish(product, finish) {
    const fullSku = product.skuBase + '-' + finish.skuSuffix;
    if (modalMeta) modalMeta.textContent = fullSku + ' · ' + product.category;
    if (modalFinishName) modalFinishName.textContent = finish.label;
    if (modalFinishBtns) {
      modalFinishBtns.querySelectorAll('.finish-btn').forEach(function (btn) {
        btn.classList.toggle('selected', btn.getAttribute('data-finish-id') === finish.id);
      });
    }
  }

  function openProductModal(product) {
    if (!productModal || !modalImg) return;
    const defaultFinish = product.finishes[0];
    modalImg.src = product.imageUrl;
    modalImg.alt = product.name;
    if (modalTitle) modalTitle.textContent = product.name;
    if (modalLead) modalLead.textContent = 'Made to order · Typical lead time: ' + product.leadTime;
    if (modalDesc) modalDesc.textContent = product.description;
    if (modalDimensions) modalDimensions.textContent = product.dimensions;
    if (modalMaterials) modalMaterials.textContent = product.materials;
    if (modalCraft) modalCraft.textContent = product.craftNote;

    if (modalFinishBtns) {
      modalFinishBtns.innerHTML = '';
      product.finishes.forEach(function (f) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'finish-btn';
        btn.setAttribute('data-finish-id', f.id);
        const dot = document.createElement('span');
        dot.className = 'swatch-dot';
        dot.style.backgroundColor = f.swatchHex;
        const label = document.createElement('span');
        label.textContent = f.label;
        btn.appendChild(dot);
        btn.appendChild(label);
        btn.addEventListener('click', function () {
          updateModalFinish(product, f);
        });
        modalFinishBtns.appendChild(btn);
      });
    }

    updateModalFinish(product, defaultFinish);
    productModal.classList.remove('hidden');
    document.body.classList.add('modal-open');
  }

  function closeProductModal() {
    if (!productModal) return;
    productModal.classList.add('hidden');
    if (lightboxModal && lightboxModal.classList.contains('hidden')) {
      document.body.classList.remove('modal-open');
    }
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProductModal);
  if (productModal) {
    productModal.addEventListener('click', function (e) {
      if (e.target === productModal) closeProductModal();
    });
  }
  if (productModalCard) {
    productModalCard.addEventListener('click', function (e) {
      e.stopPropagation();
    });
  }
  if (modalKasurBtn) {
    modalKasurBtn.addEventListener('click', function () {
      closeProductModal();
      scrollToSection('showroom');
    });
  }

  // Gallery Lightbox Modal
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxCard = document.getElementById('lightbox-card');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxSubtitle = document.getElementById('lightbox-subtitle');

  function openLightbox(index) {
    const item = GALLERY_ITEMS[index];
    if (!item || !lightboxModal || !lightboxImg) return;
    lightboxImg.src = item.imageUrl;
    lightboxImg.alt = item.title;
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxSubtitle) lightboxSubtitle.textContent = item.subtitle;
    lightboxModal.classList.remove('hidden');
    document.body.classList.add('modal-open');
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.add('hidden');
    if (productModal && productModal.classList.contains('hidden')) {
      document.body.classList.remove('modal-open');
    }
  }

  document.querySelectorAll('[data-gallery-index]').forEach(function (card) {
    card.addEventListener('click', function () {
      const idx = Number(card.getAttribute('data-gallery-index'));
      if (!Number.isNaN(idx)) openLightbox(idx);
    });
  });

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener('click', function (e) {
      if (e.target === lightboxModal) closeLightbox();
    });
  }
  if (lightboxCard) {
    lightboxCard.addEventListener('click', function (e) {
      e.stopPropagation();
    });
  }

  // Escape key closes open modals or mobile nav
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeLightbox();
      closeProductModal();
      setMobileMenuOpen(false);
    }
  });
})();
