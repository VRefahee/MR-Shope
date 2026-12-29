window.MRShope = window.MRShope || {};

window.MRShope.garmentIcon = function (cat, primaryColor, artType) {
  const fill = primaryColor || '#16302B';
  const accent = '#B09362';
  const shirt = '#FAF8F4';

  if (artType === 'suit' || cat === 'men' && !artType) {
    return '<svg viewBox="0 0 180 220" style="width:74%;height:78%;" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="90" cy="204" rx="52" ry="6" fill="rgba(0,0,0,0.08)"/>' +
      '<path d="M56 38 L78 24 L102 24 L124 38 L146 68 L136 122 L120 116 L124 192 L92 192 L90 120 L88 192 L56 192 L60 116 L44 122 L34 68 Z" fill="' + fill + '"/>' +
      '<path d="M78 24 L90 78 L102 24 Z" fill="' + shirt + '"/>' +
      '<path d="M78 24 L90 78 L68 62 Z" fill="rgba(255,255,255,0.12)"/>' +
      '<path d="M102 24 L90 78 L112 62 Z" fill="rgba(255,255,255,0.12)"/>' +
      '<rect x="103" y="64" width="14" height="4" fill="' + accent + '"/>' +
      '<circle cx="90" cy="96" r="2.2" fill="' + accent + '"/><circle cx="90" cy="112" r="2.2" fill="' + accent + '"/>' +
      '<line x1="90" y1="120" x2="90" y2="192" stroke="rgba(0,0,0,0.22)" stroke-width="1.5"/>' +
      '</svg>';
  }
  if (artType === 'coat') {
    return '<svg viewBox="0 0 180 220" style="width:74%;height:78%;" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="90" cy="204" rx="54" ry="6" fill="rgba(0,0,0,0.08)"/>' +
      '<path d="M54 30 L78 18 L102 18 L126 30 L148 70 L136 130 L124 126 L130 198 L50 198 L56 126 L44 130 L32 70 Z" fill="' + fill + '"/>' +
      '<path d="M78 18 L90 72 L102 18 Z" fill="' + shirt + '"/>' +
      '<path d="M64 118 H116" stroke="' + accent + '" stroke-width="2" opacity="0.8"/>' +
      '<circle cx="80" cy="92" r="2.4" fill="' + accent + '"/><circle cx="100" cy="92" r="2.4" fill="' + accent + '"/>' +
      '<circle cx="80" cy="108" r="2.4" fill="' + accent + '"/><circle cx="100" cy="108" r="2.4" fill="' + accent + '"/>' +
      '<line x1="90" y1="72" x2="90" y2="198" stroke="rgba(0,0,0,0.22)" stroke-width="1.4"/>' +
      '</svg>';
  }
  if (artType === 'shirt') {
    return '<svg viewBox="0 0 180 220" style="width:74%;height:78%;" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="90" cy="196" rx="44" ry="5" fill="rgba(0,0,0,0.07)"/>' +
      '<path d="M58 40 L76 26 L104 26 L122 40 L146 74 L132 100 L118 92 L118 186 H62 V92 L48 100 L34 74 Z" fill="' + fill + '"/>' +
      '<path d="M76 26 L90 48 L104 26 L98 20 H82 Z" fill="rgba(255,255,255,0.22)"/>' +
      '<line x1="90" y1="48" x2="90" y2="186" stroke="rgba(255,255,255,0.25)" stroke-width="1.2"/>' +
      '<circle cx="90" cy="68" r="1.8" fill="' + accent + '"/><circle cx="90" cy="90" r="1.8" fill="' + accent + '"/><circle cx="90" cy="112" r="1.8" fill="' + accent + '"/>' +
      '<rect x="100" y="76" width="14" height="14" fill="none" stroke="' + accent + '" stroke-width="1" opacity="0.7"/>' +
      '</svg>';
  }
  if (artType === 'maxi' || artType === 'dress') {
    return '<svg viewBox="0 0 180 220" style="width:74%;height:78%;" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="90" cy="204" rx="58" ry="6" fill="rgba(0,0,0,0.08)"/>' +
      '<path d="M68 24 L90 36 L112 24 L120 48 L106 76 L142 198 H38 L74 76 L60 48 Z" fill="' + fill + '"/>' +
      '<path d="M74 76 H106" stroke="' + accent + '" stroke-width="3"/>' +
      '<path d="M80 79 L62 198 M90 79 V198 M100 79 L118 198 M85 79 L76 198 M95 79 L104 198" stroke="rgba(255,255,255,0.16)" stroke-width="1.2"/>' +
      '</svg>';
  }
  if (artType === 'skirtset') {
    return '<svg viewBox="0 0 180 220" style="width:74%;height:78%;" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="90" cy="204" rx="50" ry="6" fill="rgba(0,0,0,0.08)"/>' +
      '<path d="M56 32 L78 22 L102 22 L124 32 L140 66 L128 98 L116 92 L114 114 H66 L64 92 L52 98 L40 66 Z" fill="' + fill + '"/>' +
      '<path d="M78 22 L90 60 L102 22 Z" fill="' + shirt + '"/>' +
      '<path d="M66 118 H114 L128 196 H52 Z" fill="' + fill + '" opacity="0.92"/>' +
      '<line x1="66" y1="118" x2="114" y2="118" stroke="' + accent + '" stroke-width="2.5"/>' +
      '<circle cx="90" cy="78" r="2.2" fill="' + accent + '"/><circle cx="90" cy="94" r="2.2" fill="' + accent + '"/>' +
      '</svg>';
  }
  if (artType === 'kidset') {
    return '<svg viewBox="0 0 180 220" style="width:72%;height:76%;" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="90" cy="200" rx="44" ry="5" fill="rgba(0,0,0,0.07)"/>' +
      '<path d="M60 36 L78 26 L102 26 L120 36 L138 66 L126 84 L116 78 L116 116 H64 V78 L54 84 L42 66 Z" fill="' + shirt + '" stroke="' + fill + '" stroke-width="1.5"/>' +
      '<path d="M64 120 H116 L122 192 H94 L90 144 L86 192 H58 Z" fill="' + fill + '"/>' +
      '<line x1="64" y1="122" x2="116" y2="122" stroke="' + accent + '" stroke-width="2"/>' +
      '<circle cx="90" cy="54" r="2" fill="' + fill + '"/><circle cx="90" cy="74" r="2" fill="' + fill + '"/>' +
      '</svg>';
  }
  return '<svg viewBox="0 0 180 220" style="width:70%;height:74%;" xmlns="http://www.w3.org/2000/svg">' +
    '<ellipse cx="90" cy="196" rx="40" ry="5" fill="rgba(0,0,0,0.06)"/>' +
    '<path d="M64 42 Q90 54 116 42 L138 72 L126 92 L114 84 L116 156 L100 188 H88 L90 156 L80 188 H68 L64 156 L66 84 L54 92 L42 72 Z" fill="' + fill + '"/>' +
    '<circle cx="90" cy="86" r="2.2" fill="' + accent + '"/><circle cx="90" cy="108" r="2.2" fill="' + accent + '"/><circle cx="90" cy="130" r="2.2" fill="' + accent + '"/>' +
    '<path d="M74 44 Q90 56 106 44" stroke="' + accent + '" stroke-width="2" fill="none"/>' +
    '</svg>';
};

window.MRShope.renderProductCard = function (p) {
  const t = window.MRShope.t;
  const lang = window.MRShope.state.lang;
  const isWished = window.MRShope.state.wishlist.indexOf(p.id) > -1;
  const discount = p.oldPrice ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;

  return '' +
    '<article class="prod-card">' +
      '<div class="prod-visual">' +
        '<div class="prod-badges">' +
          (discount > 0 ? '<span class="badge badge-sale">-' + discount + '% ' + t('saleBadge') + '</span>' : '') +
          (p.isNew ? '<span class="badge badge-emerald">' + t('newBadge') + '</span>' : '') +
          '<span class="badge badge-outline">' + t('b2bBadge') + '</span>' +
        '</div>' +
        '<button class="prod-wish-btn ' + (isWished ? 'active' : '') + '" onclick="window.MRShope.toggleWish(\'' + p.id + '\')" aria-label="Wishlist">' + (isWished ? '♥' : '♡') + '</button>' +
        (p.image
          ? '<a href="#/product/' + p.id + '" class="prod-photo-link" aria-label="' + p.title[lang] + '"><img class="prod-photo" src="' + p.image + '" alt="' + p.title[lang] + '" loading="lazy" /></a>'
          : '<a href="#/product/' + p.id + '" class="garment-frame" aria-label="' + p.title[lang] + '">' +
              '<span class="garment-code">' + p.sku + '</span>' +
              window.MRShope.garmentIcon(p.category, p.colors[0], p.artType) +
              '<span class="garment-tag">' + p.fabric[lang] + '</span>' +
            '</a>') +
      '</div>' +
      '<div class="prod-body">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">' +
          '<span class="prod-cat" style="margin:0;">' + p.sub[lang] + '</span>' +
          '<span style="font-size:11px;color:#8A6D3B;">★ ' + (p.rating || '4.9') + ' <span style="color:var(--muted);">(' + (p.reviews || 42) + ')</span></span>' +
        '</div>' +
        '<a href="#/product/' + p.id + '" class="prod-title">' + p.title[lang] + '</a>' +
        '<div class="swatches">' + p.colors.map(function (c) { return '<span class="swatch" style="background:' + c + '"></span>'; }).join('') + '</div>' +
        '<span class="prod-meta">' + p.sizes.join(' · ') + '</span>' +
        '<div class="prod-footer">' +
          '<div>' +
            (p.oldPrice ? '<span class="price-old">' + window.MRShope.formatPrice(p.oldPrice) + '</span>' : '') +
            '<span class="price-now">' + window.MRShope.formatPrice(p.price) + ' <span class="price-unit">' + t('currency') + '</span></span>' +
          '</div>' +
          '<button class="btn btn-sm btn-outline-emerald" onclick="window.MRShope.addToCart(\'' + p.id + '\')">' + t('quickAdd') + '</button>' +
        '</div>' +
      '</div>' +
    '</article>';
};

window.MRShope.renderChrome = function () {
  const t = window.MRShope.t;
  const lang = window.MRShope.state.lang;
  const count = window.MRShope.cartCount();

  const header = document.getElementById('site-header');
  if (header) {
    header.innerHTML = '' +
      '<div class="announcement">' + t('announcement') + '</div>' +
      '<div class="site-header">' +
        '<div class="container">' +
          '<div class="header-main">' +
            '<nav>' +
              '<a href="#/shop" class="mobile-menu-btn">' + t('navShop') + '</a>' +
              '<ul class="header-nav">' +
                '<li><a href="#/shop?cat=men">' + t('navMen') + '</a></li>' +
                '<li><a href="#/shop?cat=women">' + t('navWomen') + '</a></li>' +
                '<li><a href="#/shop?cat=boys">' + (lang === 'fa' ? 'بچگانه' : lang === 'ar' ? 'أطفال' : lang === 'zh-CN' ? '童装' : 'Kids') + '</a></li>' +
                '<li><a href="#/shop?cat=baby">' + (lang === 'fa' ? 'نوزادی' : lang === 'ar' ? 'رضع' : lang === 'zh-CN' ? '婴幼' : 'Baby') + '</a></li>' +
              '</ul>' +
            '</nav>' +
            '<a href="#/" class="wordmark">' +
              '<span class="wordmark-en">MR-SHOPE</span>' +
              '<span class="wordmark-divider">' +
                '<span class="wordmark-line"></span>' +
                '<span class="wordmark-diamond"></span>' +
                '<span class="wordmark-line alt"></span>' +
              '</span>' +
              '<span class="wordmark-fa">' + t('brandSub') + '</span>' +
            '</a>' +
            '<div class="header-actions">' +
              '<div class="lang-switcher" role="group" aria-label="Language">' +
                ['fa', 'en', 'ar', 'zh-CN'].map(function (code, i) {
                  const label = code === 'zh-CN' ? '中文' : code.toUpperCase();
                  return (i > 0 ? '<span class="lang-dot">·</span>' : '') +
                    '<button class="lang-btn ' + (lang === code ? 'active' : '') + '" onclick="window.MRShope.setLang(\'' + code + '\')">' + label + '</button>';
                }).join('') +
              '</div>' +
              '<a href="#/auth" class="header-link-btn">' + t('navLogin') + '</a>' +
              '<a href="#/cart" class="header-cart-btn">' + t('cart') + ' (' + count + ')</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="header-subnav">' +
          '<div class="container">' +
            '<div class="subnav-inner">' +
              '<div class="subnav-links">' +
                '<a href="#/shop">' + t('navNew') + '</a>' +
                '<a href="#/shop?cat=men">' + t('navSuits') + '</a>' +
                '<a href="#/shop?cat=women">' + t('navSkirts') + '</a>' +
                '<a href="#/ai">' + (lang === 'fa' ? 'راهنمای سن و قد' : lang === 'ar' ? 'دليل العمر والطول' : lang === 'zh-CN' ? '年龄身高指南' : 'Size Guide') + '</a>' +
                '<a href="#/wholesale" class="nav-b2b">' + t('navB2B') + '</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.innerHTML = '' +
      '<div class="site-footer">' +
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div>' +
              '<div class="footer-logo-row">' +
                '<img src="assets/mr-shope-logo-v2.jpg" alt="MR-SHOPE Logo" />' +
                '<span class="footer-brand-name">MR-SHOPE</span>' +
              '</div>' +
              '<p style="font-size:12.5px; color:rgba(234,227,213,0.8); max-width:340px;">' + t('footerDesc') + '</p>' +
              '<div class="trust-slots">' +
                '<span class="trust-box">eNamad Ready</span>' +
                '<span class="trust-box">SnappPay</span>' +
                '<span class="trust-box">Torob API</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<h4>' + t('footerCat') + '</h4>' +
              '<ul>' +
                '<li><a href="#/shop?cat=men">' + t('navMen') + '</a></li>' +
                '<li><a href="#/shop?cat=women">' + t('navWomen') + '</a></li>' +
                '<li><a href="#/shop?cat=boys">' + t('navKids') + '</a></li>' +
                '<li><a href="#/shop?sale=1">' + t('navSale') + '</a></li>' +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h4>' + t('footerPay') + '</h4>' +
              '<ul>' +
                '<li><a href="#/cart">' + t('cart') + ' (IPG / Card)</a></li>' +
                '<li><a href="#/wholesale">' + t('navB2B') + '</a></li>' +
                '<li><a href="#/ai">' + t('navAI') + '</a></li>' +
                '<li><a href="#/admin">' + t('navAdmin') + '</a></li>' +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h4>' + t('footerContact') + '</h4>' +
              '<ul>' +
                '<li>support@mr-shope.ir</li>' +
                '<li>FA · EN · AR · 中文</li>' +
                '<li><a href="#/auth">' + t('navLogin') + '</a></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>' + t('footerCopy') + '</span>' +
            '<span>Emerald #16302B · Burgundy #5C1A1B · Gold #B09362</span>' +
          '</div>' +
        '</div>' +
      '</div>';
  }
};
