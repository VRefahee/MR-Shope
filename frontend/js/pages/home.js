window.MRShope = window.MRShope || {};
window.MRShope.pages = window.MRShope.pages || {};

window.MRShope.pages.home = function () {
  const t = window.MRShope.t;
  const lang = window.MRShope.state.lang;
  const products = window.MRShope.PRODUCTS;
  const saleProducts = products.filter(function (p) { return p.oldPrice; });

  return '' +
    '<div class="hero-grid">' +
      '<div class="hero-copy">' +
        '<span class="eyebrow">' + t('heroEyebrow') + '</span>' +
        '<h1>' + t('heroTitle') + '</h1>' +
        '<p>' + t('heroDesc') + '</p>' +
        '<div class="hero-ctas">' +
          '<a href="#/shop" class="btn btn-emerald">' + t('heroCta1') + '</a>' +
          '<a href="#/wholesale" class="btn btn-outline">' + t('heroCta2') + '</a>' +
        '</div>' +
        '<div class="hero-metrics">' +
          '<div><strong>+1,200</strong><span>' + t('stat1') + '</span></div>' +
          '<div><strong>5</strong><span>' + t('stat2') + '</span></div>' +
          '<div><strong>24/7</strong><span>' + t('stat3') + '</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="hero-visual">' +
        '<div class="editorial-card">' +
          '<span class="badge badge-sale editorial-sale-tag">' + t('heroSaleBadge') + '</span>' +
          '<img src="assets/mr-shope-logo-v2.jpg" alt="MR-SHOPE Heritage Crest" />' +
          '<h2>MR-SHOPE</h2>' +
          '<p>' + t('heroCardSub') + '</p>' +
        '</div>' +
        '<div class="editorial-strip">' +
          '<div class="mini-info"><b>' + t('strip1T') + '</b><span>' + t('strip1D') + '</span></div>' +
          '<div class="mini-info burgundy"><b>' + t('strip2T') + '</b><span>' + t('strip2D') + '</span></div>' +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="heritage-ribbon">' +
      '<div class="container heritage-ribbon-inner">' +
        '<span>' + (lang === 'fa' ? 'تولید مستقیم کارخانه' : lang === 'ar' ? 'من المصنع مباشرة' : lang === 'zh-CN' ? '工厂直营' : 'Factory Direct') + '</span>' +
        '<span class="ribbon-diamond"></span>' +
        '<span>' + (lang === 'fa' ? 'تضمین اصالت و کیفیت دوخت' : lang === 'ar' ? 'ضمان أصالة وجودة الخياطة' : lang === 'zh-CN' ? '匠心剪裁品质保证' : 'Certified Tailoring Quality') + '</span>' +
        '<span class="ribbon-diamond"></span>' +
        '<span>' + (lang === 'fa' ? 'ارسال سریع به سراسر کشور' : lang === 'ar' ? 'شحن سريع لجميع المناطق' : lang === 'zh-CN' ? '全国极速配送' : 'Fast Nationwide Shipping') + '</span>' +
        '<span class="ribbon-diamond"></span>' +
        '<span>' + (lang === 'fa' ? 'فروش عمده با چک صیادی' : lang === 'ar' ? 'بيع بالجملة مع شيك موثق' : lang === 'zh-CN' ? '批发支持核验支票' : 'Verified Wholesale Check') + '</span>' +
      '</div>' +
    '</div>' +

    '<section class="section">' +
      '<div class="container">' +
        '<div class="section-head">' +
          '<div><h2>' + t('catsTitle') + '</h2><p>' + t('catsDesc') + '</p></div>' +
          '<a href="#/shop" class="section-link">' + t('viewAll') + '</a>' +
        '</div>' +
        '<div class="cat-grid">' +
          window.MRShope.CATEGORIES.map(function (c) {
            return '<a href="#/shop?cat=' + c.id + '" class="cat-card">' +
              '<div><span class="cat-num">' + c.num + '</span><h3>' + c.name[lang] + '</h3><p>' + c.desc[lang] + '</p></div>' +
              '<span class="cat-more">' + t('explore') + '</span>' +
            '</a>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</section>' +

    '<section class="section section-white">' +
      '<div class="container">' +
        '<div class="section-head">' +
          '<div><h2>' + t('featuredTitle') + '</h2><p>' + t('featuredDesc') + '</p></div>' +
          '<a href="#/shop" class="section-link">' + t('viewAll') + '</a>' +
        '</div>' +
        '<div class="prod-grid">' +
          products.slice(0, 8).map(window.MRShope.renderProductCard).join('') +
        '</div>' +
      '</div>' +
    '</section>' +

    '<section class="section-emerald">' +
      '<div class="container">' +
        '<div class="b2b-grid" style="padding:0;">' +
          '<div style="background:#FAF8F4; color:#141918; padding:34px 36px; border:1px solid #B09362; border-inline-start:4px solid #5C1A1B;">' +
            '<span class="badge badge-sale" style="margin-bottom:12px;">' + t('b2bTag') + '</span>' +
            '<h2 style="font-size:24px; color:#16302B; margin-bottom:10px;">' + t('b2bTitle') + '</h2>' +
            '<p style="font-size:13.5px; color:#4A4A45; margin-bottom:22px;">' + t('b2bDesc') + '</p>' +
            '<a href="#/wholesale" class="btn btn-emerald">' + t('b2bCta') + '</a>' +
          '</div>' +
          '<div style="background:rgba(16,35,31,0.55); color:#FAF8F4; padding:32px; display:flex; flex-direction:column; justify-content:center; gap:16px; border:1px solid #B09362;">' +
            '<div style="border-bottom:1px solid rgba(176,147,98,0.35); padding-bottom:14px;"><b style="color:#CBB389; display:block;">' + t('s1t') + '</b><span style="font-size:12.5px;color:#E9E2D4;">' + t('s1d') + '</span></div>' +
            '<div style="border-bottom:1px solid rgba(176,147,98,0.35); padding-bottom:14px;"><b style="color:#CBB389; display:block;">' + t('s2t') + '</b><span style="font-size:12.5px;color:#E9E2D4;">' + t('s2d') + '</span></div>' +
            '<div><b style="color:#CBB389; display:block;">' + t('s3t') + '</b><span style="font-size:12.5px;color:#E9E2D4;">' + t('s3d') + '</span></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>' +

    '<div class="sale-ribbon">' +
      '<div class="container">' +
        (lang === 'fa' ? '◆ &nbsp; حراج ویژه فصل مستر شاپ — تخفیف‌های محدود تا ۳۰٪ روی مدل‌های منتخب &nbsp; ◆' : lang === 'ar' ? '◆ &nbsp; عروض الموسم الخاصة — خصومات حتى ٣٠٪ &nbsp; ◆' : lang === 'zh-CN' ? '◆ &nbsp; 换季精选特惠 — 最高立减 30% &nbsp; ◆' : '◆ &nbsp; MR-SHOPE SEASONAL ARCHIVE — UP TO 30% OFF SELECTED PIECES &nbsp; ◆') +
      '</div>' +
    '</div>' +

    '<section class="section">' +
      '<div class="container">' +
        '<div class="section-head">' +
          '<div><h2>' + t('saleTitle') + '</h2><p>' + t('saleDesc') + '</p></div>' +
          '<a href="#/shop?sale=1" class="section-link">' + t('navSale') + '</a>' +
        '</div>' +
        '<div class="prod-grid">' +
          saleProducts.slice(0, 4).map(window.MRShope.renderProductCard).join('') +
        '</div>' +
      '</div>' +
    '</section>' +

    '<section class="section section-surface">' +
      '<div class="container">' +
        '<div class="b2b-grid" style="padding:0;">' +
          '<div class="panel" style="margin:0;">' +
            '<span class="badge badge-gold" style="margin-bottom:10px;">CUSTOMER AI STYLIST</span>' +
            '<h3 style="border:none; padding:0; font-size:20px;">' + t('aiCustomerTitle') + '</h3>' +
            '<p style="font-size:13.5px; color:var(--muted); margin-bottom:20px;">' + t('aiCustomerDesc') + '</p>' +
            '<a href="#/ai" class="btn btn-outline-emerald">' + t('aiCustomerBtn') + '</a>' +
          '</div>' +
          '<div class="panel" style="margin:0;">' +
            '<span class="badge badge-emerald" style="margin-bottom:10px;">ADMIN OPERATIONS AI</span>' +
            '<h3 style="border:none; padding:0; font-size:20px;">' + t('aiAdminTitle') + '</h3>' +
            '<p style="font-size:13.5px; color:var(--muted); margin-bottom:20px;">' + t('aiAdminDesc') + '</p>' +
            '<a href="#/admin" class="btn btn-emerald">' + t('aiAdminBtn') + '</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>' +

    '<section class="section">' +
      '<div class="container">' +
        '<div class="eco-strip">' +
          '<div class="eco-item"><strong>SnappPay</strong><span>4-Installment BNPL Ready</span></div>' +
          '<div class="eco-item"><strong>Torob API</strong><span>/api/integrations/torob</span></div>' +
          '<div class="eco-item"><strong>IPG & Card</strong><span>ZarinPal / Zibal / Transfer</span></div>' +
          '<div class="eco-item"><strong>Sayad Check</strong><span>B2B OCR & Status Inquiry</span></div>' +
          '<div class="eco-item"><strong>AI Translation</strong><span>FA · EN · AR · 中文</span></div>' +
        '</div>' +
      '</div>' +
    '</section>';
};
