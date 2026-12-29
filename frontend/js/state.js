window.MRShope = window.MRShope || {};

window.MRShope.state = {
  lang: 'fa',
  cart: [
    { id: 'mr-101', qty: 1, size: '50', color: '#16302B', mode: 'retail' },
    { id: 'mr-102', qty: 1, size: '40', color: '#5C1A1B', mode: 'retail' }
  ],
  wishlist: ['mr-103'],
  checkoutMode: 'retail', // 'retail' | 'wholesale' (toggleable for demo)
  paymentMethod: 'ipg',   // 'ipg' | 'card' | 'snapp' | 'check'
  adminTab: 'dashboard',
  filters: {
    category: 'all',
    age: 'all',
    saleOnly: false,
    sort: 'featured',
    search: ''
  },
  sayadStep: 1,
  sayadChecks: JSON.parse(JSON.stringify(window.MRShope.SAYAD_QUEUE)),
  chatHistory: [
    {
      role: 'bot',
      text: {
        fa: 'سلام! من دستیار هوشمند و استایلیست مستر شاپ هستم. می‌توانید سن و قد را بگویید تا سایز دقیق را پیشنهاد دهم، یا درباره ست‌کردن لباس‌ها و خرید عمده با چک صیادی بپرسید.',
        en: 'Hello! I am the MR-SHOPE AI Stylist & Support assistant. Share an age and height for exact sizing advice, outfit matching, or wholesale check questions.',
        ar: 'مرحباً! أنا مساعد الأناقة الذكي في مستر شاپ. أخبرني بالعمر والطول لاقتراح المقاس الدقيق أو استفسر عن الشراء بالجملة والشيك.',
        'zh-CN': '您好！我是 MR-SHOPE 的 AI 穿搭与客服助手。告诉我年龄和身高即可获得精准尺码推荐、穿搭建议或批发支票规则说明。'
      }
    }
  ]
};

window.MRShope.toast = function (message, tone) {
  let stack = document.getElementById('toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.id = 'toast-stack';
    stack.className = 'toast-stack';
    document.body.appendChild(stack);
  }
  const el = document.createElement('div');
  el.className = 'toast' + (tone === 'burgundy' ? ' burgundy' : '');
  el.innerHTML = '<span>' + message + '</span><button onclick="this.parentElement.remove()" style="color:#fff;font-size:14px;">×</button>';
  stack.appendChild(el);
  setTimeout(function () { if (el.parentElement) el.remove(); }, 3200);
};

window.MRShope.addToCart = function (productId, size, color, qty, mode) {
  const prod = window.MRShope.PRODUCTS.find(function (p) { return p.id === productId; });
  if (!prod) return;
  const s = size || prod.sizes[0];
  const c = color || prod.colors[0];
  const m = mode || 'retail';
  const existing = window.MRShope.state.cart.find(function (item) {
    return item.id === productId && item.size === s && item.color === c && item.mode === m;
  });
  if (existing) {
    existing.qty += qty || 1;
  } else {
    window.MRShope.state.cart.push({ id: productId, qty: qty || 1, size: s, color: c, mode: m });
  }
  window.MRShope.toast(window.MRShope.t('addedToast') + ' — ' + prod.title[window.MRShope.state.lang]);
  window.MRShope.renderChrome();
};

window.MRShope.toggleWish = function (productId) {
  const list = window.MRShope.state.wishlist;
  const idx = list.indexOf(productId);
  if (idx > -1) list.splice(idx, 1);
  else list.push(productId);
  window.MRShope.route();
};

window.MRShope.cartCount = function () {
  return window.MRShope.state.cart.reduce(function (sum, item) { return sum + item.qty; }, 0);
};

window.MRShope.setLang = function (lang) {
  window.MRShope.state.lang = lang;
  window.MRShope.applyLocale(lang);
  window.MRShope.renderChrome();
  window.MRShope.route();
};
