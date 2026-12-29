window.MRShope = window.MRShope || {};
window.MRShope.pages = window.MRShope.pages || {};

window.MRShope.updateFilter = function (key, val) {
  window.MRShope.state.filters[key] = val;
  window.MRShope.route();
};

window.MRShope.resetFilters = function () {
  window.MRShope.state.filters = { category: 'all', age: 'all', saleOnly: false, sort: 'featured', search: '' };
  window.MRShope.route();
};

window.MRShope.pages.shop = function (query) {
  const f = window.MRShope.state.filters;
  const lang = window.MRShope.state.lang;
  const t = window.MRShope.t;

  if (query && query.cat) f.category = query.cat;
  if (query && query.sale === '1') f.saleOnly = true;

  let list = window.MRShope.PRODUCTS.filter(function (p) {
    if (f.category !== 'all' && p.category !== f.category) return false;
    if (f.age !== 'all' && p.ageGroup !== f.age) return false;
    if (f.saleOnly && !p.oldPrice) return false;
    if (f.search && (p.title[lang] + ' ' + p.sku).toLowerCase().indexOf(f.search.toLowerCase()) === -1) return false;
    return true;
  });

  if (f.sort === 'price_asc') list.sort(function (a, b) { return a.price - b.price; });
  if (f.sort === 'price_desc') list.sort(function (a, b) { return b.price - a.price; });

  const labels = {
    fa: { title: 'فروشگاه و کاتالوگ مستر شاپ', desc: 'فیلتر دقیق بر اساس دسته‌بندی، رده سنی، قد، تخفیف و جستجو', all: 'همه', cat: 'دسته‌بندی', age: 'رده سنی و قد', sale: 'فقط تخفیف‌دارها', search: 'جستجوی مدل یا کد کالا...', sort: 'مرتب‌سازی', count: 'محصول یافت شد', reset: 'پاک‌کردن فیلترها' },
    en: { title: 'MR-SHOPE Apparel Catalog', desc: 'Filter precisely by category, age group, height, and seasonal discounts', all: 'All', cat: 'Category', age: 'Age & Height', sale: 'Sale Items Only', search: 'Search style or SKU...', sort: 'Sort', count: 'items found', reset: 'Reset Filters' },
    ar: { title: 'متجر وكتالوج مستر شاپ', desc: 'تصفية دقيقة حسب القسم والعمر والطول والتخفيضات', all: 'الكل', cat: 'القسم', age: 'العمر والطول', sale: 'التخفيضات فقط', search: 'ابحث عن الموديل أو الرمز...', sort: 'ترتيب', count: 'منتج', reset: 'إعادة ضبط' },
    'zh-CN': { title: 'MR-SHOPE 服饰目录', desc: '按分类、年龄段、身高及折扣精准筛选', all: '全部', cat: '分类', age: '年龄与身高', sale: '仅看折扣', search: '搜索款式或货号...', sort: '排序', count: '件商品', reset: '重置筛选' }
  }[lang];

  return '' +
    '<div class="page-head">' +
      '<div class="container">' +
        '<div class="breadcrumb"><a href="#/">MR-SHOPE</a> / <span>' + t('navShop') + '</span></div>' +
        '<h1>' + labels.title + '</h1>' +
        '<p>' + labels.desc + '</p>' +
      '</div>' +
    '</div>' +
    '<div class="container">' +
      '<div class="shop-layout">' +
        '<aside class="filter-panel">' +
          '<div class="filter-group">' +
            '<h4>' + labels.cat + '</h4>' +
            '<label class="filter-opt"><span><input type="radio" name="cat" ' + (f.category === 'all' ? 'checked' : '') + ' onchange="window.MRShope.updateFilter(\'category\',\'all\')" />' + labels.all + '</span></label>' +
            window.MRShope.CATEGORIES.map(function (c) {
              return '<label class="filter-opt"><span><input type="radio" name="cat" ' + (f.category === c.id ? 'checked' : '') + ' onchange="window.MRShope.updateFilter(\'category\',\'' + c.id + '\')" />' + c.name[lang] + '</span></label>';
            }).join('') +
          '</div>' +
          '<div class="filter-group">' +
            '<h4>' + labels.age + '</h4>' +
            [['all', labels.all], ['adult', 'Adult (155–195 cm)'], ['3-8', '3–8 yrs (98–128 cm)'], ['2-5', '2–5 yrs (92–116 cm)'], ['0-2', '0–24 mo (56–86 cm)']].map(function (opt) {
              return '<label class="filter-opt"><span><input type="radio" name="age" ' + (f.age === opt[0] ? 'checked' : '') + ' onchange="window.MRShope.updateFilter(\'age\',\'' + opt[0] + '\')" />' + opt[1] + '</span></label>';
            }).join('') +
          '</div>' +
          '<div class="filter-group">' +
            '<label class="filter-opt"><span><input type="checkbox" ' + (f.saleOnly ? 'checked' : '') + ' onchange="window.MRShope.updateFilter(\'saleOnly\', this.checked)" /><strong style="color:var(--burgundy);">' + labels.sale + '</strong></span></label>' +
          '</div>' +
          '<div class="filter-group">' +
            '<button class="btn btn-sm btn-outline btn-block" onclick="window.MRShope.resetFilters()">' + labels.reset + '</button>' +
          '</div>' +
        '</aside>' +
        '<div>' +
          '<div class="shop-toolbar">' +
            '<input class="input" style="max-width:260px;" value="' + f.search + '" placeholder="' + labels.search + '" oninput="window.MRShope.updateFilter(\'search\', this.value)" />' +
            '<div style="display:flex; align-items:center; gap:12px;">' +
              '<span style="font-size:12px; color:var(--muted);">' + list.length + ' ' + labels.count + '</span>' +
              '<select class="select" style="width:auto;" onchange="window.MRShope.updateFilter(\'sort\', this.value)">' +
                '<option value="featured" ' + (f.sort === 'featured' ? 'selected' : '') + '>Featured</option>' +
                '<option value="price_asc" ' + (f.sort === 'price_asc' ? 'selected' : '') + '>Price: Low → High</option>' +
                '<option value="price_desc" ' + (f.sort === 'price_desc' ? 'selected' : '') + '>Price: High → Low</option>' +
              '</select>' +
            '</div>' +
          '</div>' +
          '<div class="prod-grid shop-grid-3">' +
            (list.length ? list.map(window.MRShope.renderProductCard).join('') : '<div class="panel" style="grid-column:1/-1;text-align:center;">No matching apparel items.</div>') +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
};
