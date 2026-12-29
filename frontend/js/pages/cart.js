window.MRShope = window.MRShope || {};
window.MRShope.pages = window.MRShope.pages || {};

window.MRShope.cartQty = function (idx, delta) {
  const item = window.MRShope.state.cart[idx];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) window.MRShope.state.cart.splice(idx, 1);
  window.MRShope.renderChrome();
  window.MRShope.route();
};

window.MRShope.setPayment = function (method) {
  if (method === 'check' && window.MRShope.state.checkoutMode !== 'wholesale' && window.MRShope.cartCount() < 12) {
    window.MRShope.toast('پرداخت با چک فقط برای سفارش‌های عمده فعال است.', 'burgundy');
    return;
  }
  window.MRShope.state.paymentMethod = method;
  window.MRShope.route();
};

window.MRShope.toggleCheckoutMode = function (mode) {
  window.MRShope.state.checkoutMode = mode;
  if (mode === 'retail' && window.MRShope.state.paymentMethod === 'check') {
    window.MRShope.state.paymentMethod = 'ipg';
  }
  if (mode === 'wholesale') {
    window.MRShope.state.paymentMethod = 'check';
  }
  window.MRShope.route();
};

window.MRShope.pages.cart = function () {
  const st = window.MRShope.state;
  const lang = st.lang;
  const t = window.MRShope.t;
  const isB2B = st.checkoutMode === 'wholesale' || window.MRShope.cartCount() >= 12;

  let subtotal = 0;
  const rows = st.cart.map(function (item, idx) {
    const p = window.MRShope.PRODUCTS.find(function (x) { return x.id === item.id; });
    if (!p) return '';
    const unit = item.mode === 'wholesale' || isB2B ? p.wholesaleUnit : p.price;
    subtotal += unit * item.qty;
    return '' +
      '<div class="cart-item">' +
        '<div class="cart-thumb">' + p.sku + '</div>' +
        '<div>' +
          '<a href="#/product/' + p.id + '" style="font-weight:600;font-size:13.5px;">' + p.title[lang] + '</a>' +
          '<div style="font-size:11.5px;color:var(--muted);margin-top:2px;">Size: ' + item.size + ' · <span class="swatch" style="background:' + item.color + ';width:10px;height:10px;vertical-align:middle;"></span></div>' +
          '<div class="qty-ctrl">' +
            '<button onclick="window.MRShope.cartQty(' + idx + ', -1)">-</button>' +
            '<span>' + item.qty + '</span>' +
            '<button onclick="window.MRShope.cartQty(' + idx + ', 1)">+</button>' +
          '</div>' +
        '</div>' +
        '<div style="text-align:end;">' +
          '<strong style="font-size:14px;">' + window.MRShope.formatPrice(unit * item.qty) + '</strong>' +
          '<div style="font-size:11px;color:var(--muted);">' + t('currency') + '</div>' +
        '</div>' +
      '</div>';
  }).join('');

  const shipping = subtotal === 0 || subtotal >= 2000000 ? 0 : 95000;
  const total = subtotal + shipping;

  const l = {
    fa: { title: 'سبد خرید و تسویه حساب هوشمند', demo: 'حالت نمایش:', retail: 'خریدار شخصی (B2C)', b2b: 'خریدار عمده (B2B)', payTitle: 'روش پرداخت (بر اساس نوع سفارش)', summary: 'خلاصه سفارش', sub: 'جمع کالاها', ship: 'هزینه ارسال', free: 'رایگان', tot: 'مبلغ قابل پرداخت', submit: 'ثبت نهایی سفارش (دمو)', cardBox: 'شماره کارت: ۶۰۳۷-۹۹۷۵-۰۰۰۰-۴۲۱۰ (مستر شاپ) — تصویر فیش پس از واریز آپلود می‌شود.', checkLock: 'قفل شده — فقط برای سفارش‌های عمده (حداقل ۱۲ عدد یا حساب B2B) فعال می‌شود.' },
    en: { title: 'Cart & Smart Checkout', demo: 'Demo Mode:', retail: 'Personal Buyer (B2C)', b2b: 'Wholesale Buyer (B2B)', payTitle: 'Payment Method (Rule-Based)', summary: 'Order Summary', sub: 'Subtotal', ship: 'Shipping', free: 'Free', tot: 'Total Due', submit: 'Place Order (Demo)', cardBox: 'Card Transfer: 6037-9975-0000-4210 (MR-SHOPE) — Upload receipt after transfer.', checkLock: 'Locked — Only unlocked for Wholesale B2B orders (MOQ 12+ pcs).' },
    ar: { title: 'سلة التسوق والدفع الذكي', demo: 'وضع العرض:', retail: 'مشتري فردي (B2C)', b2b: 'مشتري جملة (B2B)', payTitle: 'طريقة الدفع', summary: 'ملخص الطلب', sub: 'المجموع الفرعي', ship: 'الشحن', free: 'مجاني', tot: 'الإجمالي', submit: 'تأكيد الطلب (تجريبي)', cardBox: 'التحويل البنكي: 6037-9975-0000-4210 — قم برفع إيصال التحويل.', checkLock: 'مغلق — متاح فقط لطلبات الجملة الكبيرة.' },
    'zh-CN': { title: '购物袋与智能结算', demo: '演示模式：', retail: '个人顾客 (B2C)', b2b: '批发客户 (B2B)', payTitle: '支付方式（按订单类型自动控制）', summary: '订单汇总', sub: '商品小计', ship: '运费', free: '免运费', tot: '应付总额', submit: '提交订单（演示）', cardBox: '转账卡号：6037-9975-0000-4210（MR-SHOPE）— 请上传转账凭证。', checkLock: '已锁定 — 仅限达到批发门槛的 B2B 订单使用。' }
  }[lang];

  return '' +
    '<div class="page-head">' +
      '<div class="container" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">' +
        '<div>' +
          '<div class="breadcrumb"><a href="#/">MR-SHOPE</a> / <span>' + t('cart') + '</span></div>' +
          '<h1>' + l.title + '</h1>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:8px;">' +
          '<span style="font-size:12px;color:var(--muted);">' + l.demo + '</span>' +
          '<button class="btn btn-sm ' + (!isB2B ? 'btn-emerald' : 'btn-outline') + '" onclick="window.MRShope.toggleCheckoutMode(\'retail\')">' + l.retail + '</button>' +
          '<button class="btn btn-sm ' + (isB2B ? 'btn-burgundy' : 'btn-outline') + '" onclick="window.MRShope.toggleCheckoutMode(\'wholesale\')">' + l.b2b + '</button>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="container">' +
      '<div class="cart-layout">' +
        '<div>' +
          '<div class="panel">' + (rows || '<p style="color:var(--muted);">سبد خرید شما خالی است. <a href="#/shop" style="color:var(--emerald);text-decoration:underline;">مشاهده فروشگاه</a></p>') + '</div>' +
          '<div class="panel">' +
            '<h3>' + l.payTitle + '</h3>' +
            '<div class="pay-method ' + (st.paymentMethod === 'ipg' ? 'active' : '') + '" onclick="window.MRShope.setPayment(\'ipg\')">' +
              '<div><strong>درگاه پرداخت اینترنتی (IPG)</strong><div style="font-size:12px;color:var(--muted);">زرین‌پال / زیبال / سامان (شبیه‌ساز آماده)</div></div>' +
            '</div>' +
            '<div class="pay-method ' + (st.paymentMethod === 'card' ? 'active' : '') + '" onclick="window.MRShope.setPayment(\'card\')">' +
              '<div style="width:100%;"><strong>کارت‌به‌کارت + آپلود فیش</strong>' +
              '<div style="font-size:12px;color:var(--muted);">' + l.cardBox + '</div>' +
              (st.paymentMethod === 'card' ? '<input type="file" class="input" style="margin-top:10px;" />' : '') +
              '</div>' +
            '</div>' +
            '<div class="pay-method ' + (st.paymentMethod === 'snapp' ? 'active' : '') + '" onclick="window.MRShope.setPayment(\'snapp\')">' +
              '<div><strong>اسنپ‌پی (SnappPay) — ۴ قسط بدون کارمزد</strong><div style="font-size:12px;color:var(--muted);">ویژه خرید شخصی</div></div>' +
            '</div>' +
            '<div class="pay-method ' + (st.paymentMethod === 'check' ? 'active' : '') + (!isB2B ? ' locked' : '') + '" onclick="window.MRShope.setPayment(\'check\')">' +
              '<div><strong>پرداخت با چک صیادی (B2B)</strong> ' + (isB2B ? '<span class="badge badge-ok">فعال</span>' : '<span class="badge badge-sale">B2B ONLY</span>') +
              '<div style="font-size:12px;color:var(--muted);">' + (isB2B ? 'اسکن چک، استعلام شناسه ۱۶ رقمی صیادی و تایید ادمین.' : l.checkLock) + '</div>' +
              (isB2B && st.paymentMethod === 'check' ? '<a href="#/wholesale" class="btn btn-sm btn-emerald" style="margin-top:10px;">ورود به فرم اسکن چک صیادی ←</a>' : '') +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<aside>' +
          '<div class="panel" style="border-top:3px solid var(--emerald);">' +
            '<h3>' + l.summary + '</h3>' +
            '<div class="summary-row"><span>' + l.sub + '</span><strong>' + window.MRShope.formatPrice(subtotal) + ' ' + t('currency') + '</strong></div>' +
            '<div class="summary-row"><span>' + l.ship + '</span><strong>' + (shipping === 0 ? l.free : window.MRShope.formatPrice(shipping)) + '</strong></div>' +
            '<div class="summary-row total"><span>' + l.tot + '</span><span>' + window.MRShope.formatPrice(total) + ' ' + t('currency') + '</span></div>' +
            '<button class="btn btn-emerald btn-block" style="margin-top:18px;" onclick="window.MRShope.toast(\'سفارش شما با موفقیت در حالت دمو ثبت شد!\')">' + l.submit + '</button>' +
          '</div>' +
        '</aside>' +
      '</div>' +
    '</div>';
};
