window.MRShope = window.MRShope || {};
window.MRShope.pages = window.MRShope.pages || {};
window.MRShope.pdp = { size: null, color: null, mode: 'retail' };

window.MRShope.selectPdp = function (key, val, id) {
  window.MRShope.pdp[key] = val;
  window.MRShope.route('#/product/' + id);
};

window.MRShope.pages.product = function (id) {
  const prod = window.MRShope.PRODUCTS.find(function (p) { return p.id === id; }) || window.MRShope.PRODUCTS[0];
  const lang = window.MRShope.state.lang;
  const t = window.MRShope.t;

  const size = window.MRShope.pdp.size && prod.sizes.indexOf(window.MRShope.pdp.size) > -1 ? window.MRShope.pdp.size : prod.sizes[0];
  const color = window.MRShope.pdp.color && prod.colors.indexOf(window.MRShope.pdp.color) > -1 ? window.MRShope.pdp.color : prod.colors[0];
  const mode = window.MRShope.pdp.mode;

  const displayPrice = mode === 'wholesale' ? prod.wholesaleUnit * prod.b2bPack : prod.price;
  const installment = Math.round(prod.price / 4);

  const l = {
    fa: { retail: 'تک‌فروشی', b2b: 'پک عمده (' + prod.b2bPack + ' عددی)', size: 'انتخاب سایز / قد', color: 'انتخاب رنگ', fabric: 'جنس پارچه', height: 'بازه قد مناسب', sku: 'کد محصول', snapp: 'خرید اقساطی اسنپ‌پی: ۴ قسط ماهیانه', related: 'مدل‌های مشابه', packNote: 'قیمت هر عدد در پک عمده:' },
    en: { retail: 'Single Retail', b2b: 'Wholesale Pack (' + prod.b2bPack + ' pcs)', size: 'Select Size / Height', color: 'Select Color', fabric: 'Fabric', height: 'Height Range', sku: 'SKU', snapp: 'SnappPay 4 monthly installments of', related: 'Related Silhouettes', packNote: 'Wholesale unit price:' },
    ar: { retail: 'شراء فردي', b2b: 'عبوة جملة (' + prod.b2bPack + ' قطعة)', size: 'اختر المقاس / الطول', color: 'اختر اللون', fabric: 'الخامة', height: 'نطاق الطول', sku: 'رمز المنتج', snapp: 'التقسيط عبر SnappPay: ٤ أقساط بقيمة', related: 'موديلات مشابهة', packNote: 'سعر القطعة بالجملة:' },
    'zh-CN': { retail: '零售单件', b2b: '批发整手 (' + prod.b2bPack + ' 件)', size: '选择尺码 / 身高', color: '选择颜色', fabric: '面料', height: '适用身高', sku: '货号', snapp: 'SnappPay 4期免息，每期', related: '相似款式', packNote: '批发单价：' }
  }[lang];

  return '' +
    '<div class="page-head" style="padding:20px 0;">' +
      '<div class="container">' +
        '<div class="breadcrumb" style="margin:0;"><a href="#/">MR-SHOPE</a> / <a href="#/shop">' + t('navShop') + '</a> / <span>' + prod.title[lang] + '</span></div>' +
      '</div>' +
    '</div>' +
    '<div class="container">' +
      '<div class="pdp-grid">' +
        '<div class="pdp-gallery" style="padding:' + (prod.image ? '0' : '36px') + ';overflow:hidden;">' +
          '<div class="prod-badges">' +
            (prod.oldPrice ? '<span class="badge badge-sale">' + t('saleBadge') + '</span>' : '') +
            '<span class="badge badge-emerald">' + prod.sku + '</span>' +
          '</div>' +
          (prod.image
            ? '<img src="' + prod.image + '" alt="' + prod.title[lang] + '" style="width:100%;height:100%;object-fit:cover;object-position:top center;" />'
            : '<div class="garment-frame" style="padding:36px;">' +
                '<span class="garment-code">MR-SHOPE · ' + prod.category.toUpperCase() + '</span>' +
                window.MRShope.garmentIcon(prod.category, color, prod.artType) +
                '<span class="garment-tag">' + prod.fabric[lang] + '</span>' +
              '</div>') +
        '</div>' +
        '<div class="pdp-info">' +
          '<span class="badge badge-outline">' + prod.sub[lang] + '</span>' +
          '<h1>' + prod.title[lang] + '</h1>' +
          '<div style="display:flex; gap:8px; margin:14px 0;">' +
            '<button class="size-box ' + (mode === 'retail' ? 'active' : '') + '" onclick="window.MRShope.selectPdp(\'mode\',\'retail\',\'' + prod.id + '\')">' + l.retail + '</button>' +
            '<button class="size-box ' + (mode === 'wholesale' ? 'active' : '') + '" onclick="window.MRShope.selectPdp(\'mode\',\'wholesale\',\'' + prod.id + '\')">' + l.b2b + '</button>' +
          '</div>' +
          '<div class="pdp-price-box">' +
            (mode === 'retail' && prod.oldPrice ? '<span class="price-old">' + window.MRShope.formatPrice(prod.oldPrice) + ' ' + t('currency') + '</span>' : '') +
            '<div class="pdp-price-big">' + window.MRShope.formatPrice(displayPrice) + ' <span style="font-size:13px;font-weight:500;color:var(--muted);">' + t('currency') + '</span></div>' +
            (mode === 'wholesale' ? '<div style="font-size:12px;color:var(--burgundy);margin-top:4px;">' + l.packNote + ' ' + window.MRShope.formatPrice(prod.wholesaleUnit) + ' ' + t('currency') + '</div>' : '') +
          '</div>' +
          (mode === 'retail' ? '<div class="snapp-widget"><span><strong>SnappPay</strong> · ' + l.snapp + '</span><strong style="color:var(--emerald);">' + window.MRShope.formatPrice(installment) + ' ' + t('currency') + '</strong></div>' : '') +
          '<div style="font-size:12px;font-weight:700;margin-bottom:8px;">' + l.color + '</div>' +
          '<div class="size-row">' +
            prod.colors.map(function (c, i) {
              return '<button class="color-box ' + (color === c ? 'active' : '') + '" onclick="window.MRShope.selectPdp(\'color\',\'' + c + '\',\'' + prod.id + '\')"><span class="swatch" style="background:' + c + '"></span>' + (prod.colorNames[i] || '') + '</button>';
            }).join('') +
          '</div>' +
          '<div style="font-size:12px;font-weight:700;margin-bottom:8px;">' + l.size + '</div>' +
          '<div class="size-row">' +
            prod.sizes.map(function (s) {
              return '<button class="size-box ' + (size === s ? 'active' : '') + '" onclick="window.MRShope.selectPdp(\'size\',\'' + s + '\',\'' + prod.id + '\')">' + s + '</button>';
            }).join('') +
          '</div>' +
          '<div style="display:flex; gap:10px; margin-top:20px;">' +
            '<button class="btn btn-emerald" style="flex:1;" onclick="window.MRShope.addToCart(\'' + prod.id + '\',\'' + size + '\',\'' + color + '\',' + (mode === 'wholesale' ? prod.b2bPack : 1) + ',\'' + mode + '\')">' + t('addToCart') + '</button>' +
            '<a href="#/ai" class="btn btn-outline-emerald">AI Size Help</a>' +
          '</div>' +
          '<table class="spec-table">' +
            '<tr><td>' + l.sku + '</td><td>' + prod.sku + '</td></tr>' +
            '<tr><td>' + l.fabric + '</td><td>' + prod.fabric[lang] + '</td></tr>' +
            '<tr><td>' + l.height + '</td><td>' + prod.heightRange + ' cm</td></tr>' +
            '<tr><td>B2B MOQ Pack</td><td>' + prod.b2bPack + ' pcs</td></tr>' +
          '</table>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<section class="section section-surface">' +
      '<div class="container">' +
        '<div class="section-head"><h2>' + l.related + '</h2></div>' +
        '<div class="prod-grid">' + window.MRShope.PRODUCTS.filter(function (p) { return p.id !== prod.id; }).slice(0, 4).map(window.MRShope.renderProductCard).join('') + '</div>' +
      '</div>' +
    '</section>';
};
