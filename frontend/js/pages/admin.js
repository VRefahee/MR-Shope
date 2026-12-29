window.MRShope = window.MRShope || {};
window.MRShope.pages = window.MRShope.pages || {};

window.MRShope.setAdminTab = function (tab) {
  window.MRShope.state.adminTab = tab;
  window.MRShope.route();
};

window.MRShope.reviewCheck = function (id, nextStatus) {
  const chk = window.MRShope.state.sayadChecks.find(function (c) { return c.id === id; });
  if (!chk) return;
  chk.status = nextStatus;
  window.MRShope.toast('وضعیت چک ' + id + ' به ' + nextStatus + ' تغییر کرد.', nextStatus === 'REJECTED' ? 'burgundy' : '');
  window.MRShope.route();
};

window.MRShope.simulateAiBulk = function () {
  window.MRShope.toast('هوش مصنوعی ۱۲ محصول جدید را دسته‌بندی، سئو و به ۴ زبان ترجمه کرد!');
};

window.MRShope.pages.admin = function () {
  const tab = window.MRShope.state.adminTab;
  const lang = window.MRShope.state.lang;
  const t = window.MRShope.t;

  const statusBadge = function (s) {
    if (s === 'APPROVED' || s === 'PAID' || s === 'SHIPPED') return '<span class="badge badge-ok">' + s + '</span>';
    if (s === 'REJECTED') return '<span class="badge badge-danger">' + s + '</span>';
    return '<span class="badge badge-warn">' + s + '</span>';
  };

  let content = '';
  if (tab === 'dashboard') {
    content = '' +
      '<div class="kpi-grid">' +
        '<div class="kpi-card"><span>فروش ماهانه (B2C + B2B)</span><strong>۴۸۵M</strong><small>+۲۴٪ نسبت به ماه قبل</small></div>' +
        '<div class="kpi-card burgundy"><span>چک‌های صیادی در انتظار بررسی</span><strong>' + window.MRShope.state.sayadChecks.filter(function (c) { return c.status === 'PENDING'; }).length + '</strong><small>نیاز به بررسی ادمین</small></div>' +
        '<div class="kpi-card"><span>سفارش‌های اسنپ‌پی / درگاه</span><strong>۱۲۸</strong><small>تسویه شده</small></div>' +
        '<div class="kpi-card"><span>مدل‌های فعال در ترب</span><strong>۱,۲۰۴</strong><small>آخرین همگام‌سازی: ۵ دقیقه پیش</small></div>' +
      '</div>' +
      '<div class="panel"><h3>نمودار فروش خرده (سبز زمردی) و عمده (زرشکی شرابی)</h3>' +
        '<div class="bar-chart">' +
          [['مهر', 55, 70], ['آبان', 68, 62], ['آذر', 82, 90], ['دی', 76, 95], ['بهمن', 64, 78], ['اسفند', 94, 88]].map(function (b) {
            return '<div class="bar-col"><div style="display:flex;gap:4px;align-items:flex-end;height:130px;width:100%;"><div class="bar-fill" style="height:' + b[1] + '%"></div><div class="bar-fill b2b" style="height:' + b[2] + '%"></div></div><span>' + b[0] + '</span></div>';
          }).join('') +
        '</div>' +
      '</div>';
  } else if (tab === 'products') {
    content = '' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:10px;">' +
        '<h3>مدیریت محصولات و قیمت خرده / عمده</h3>' +
        '<button class="btn btn-sm btn-emerald" onclick="window.MRShope.simulateAiBulk()">✦ بارگذاری انبوه با هوش مصنوعی</button>' +
      '</div>' +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>SKU</th><th>نام محصول</th><th>خرده</th><th>عمده</th><th>موجودی</th></tr></thead><tbody>' +
        window.MRShope.PRODUCTS.map(function (p) {
          return '<tr><td>' + p.sku + '</td><td>' + p.title[lang] + '</td><td>' + window.MRShope.formatPrice(p.price) + '</td><td>' + window.MRShope.formatPrice(p.wholesaleUnit) + '</td><td>' + p.stock + '</td></tr>';
        }).join('') +
      '</tbody></table></div>';
  } else if (tab === 'orders') {
    content = '' +
      '<h3 style="margin-bottom:14px;">مدیریت سفارش‌ها و فاکتورها</h3>' +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>کد سفارش</th><th>مشتری</th><th>نوع</th><th>روش پرداخت</th><th>مبلغ</th><th>وضعیت</th><th>فاکتور</th></tr></thead><tbody>' +
        window.MRShope.ADMIN_ORDERS.map(function (o) {
          return '<tr><td>' + o.id + '</td><td>' + o.customer + '</td><td><span class="badge ' + (o.type === 'B2B' ? 'badge-sale' : 'badge-outline') + '">' + o.type + '</span></td><td>' + o.method + '</td><td>' + window.MRShope.formatPrice(o.amount) + '</td><td>' + statusBadge(o.status) + '</td><td><button class="btn btn-sm btn-outline" onclick="window.MRShope.toast(\'فاکتور PDF سفارش ' + o.id + ' آماده دانلود است.\')">PDF</button></td></tr>';
        }).join('') +
      '</tbody></table></div>';
  } else if (tab === 'checks') {
    content = '' +
      '<h3 style="margin-bottom:14px;">کارتابل بررسی و تایید چک‌های صیادی (B2B)</h3>' +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>کد</th><th>شناسه صیادی</th><th>مغازه / صادرکننده</th><th>مبلغ</th><th>سررسید</th><th>رنگ استعلام</th><th>وضعیت</th><th>اقدام</th></tr></thead><tbody>' +
        window.MRShope.state.sayadChecks.map(function (c) {
          return '<tr><td>' + c.id + '</td><td dir="ltr">' + c.sayadId + '</td><td>' + c.shop + '<br/><small style="color:var(--muted);">' + c.issuer + '</small></td><td>' + window.MRShope.formatPrice(c.amount) + '</td><td>' + c.due + '</td><td><span class="badge ' + (c.color === 'سفید' ? 'badge-ok' : 'badge-danger') + '">' + c.color + '</span></td><td>' + statusBadge(c.status) + '</td>' +
          '<td style="display:flex;gap:6px;"><button class="btn btn-sm btn-emerald" onclick="window.MRShope.reviewCheck(\'' + c.id + '\',\'APPROVED\')">تایید</button><button class="btn btn-sm btn-burgundy" onclick="window.MRShope.reviewCheck(\'' + c.id + '\',\'REJECTED\')">رد</button></td></tr>';
        }).join('') +
      '</tbody></table></div>';
  } else if (tab === 'ai') {
    content = '' +
      '<div class="b2b-grid" style="padding:0;">' +
        '<div class="panel"><h3>✦ بارگذاری انبوه هوشمند (اکسل / عکس)</h3><p style="font-size:13px;color:var(--muted);margin-bottom:14px;">فایل لیست لباس‌ها یا تصاویر را آپلود کنید تا هوش مصنوعی عنوان سئو، توضیحات، دسته‌بندی و ترجمه ۴ زبان را خودکار بسازد.</p><input type="file" class="input" style="margin-bottom:12px;" /><button class="btn btn-emerald btn-block" onclick="window.MRShope.simulateAiBulk()">شروع پردازش هوشمند</button></div>' +
        '<div class="panel"><h3>✦ مدیر ترجمه خودکار چندزبانه (AI Cache)</h3><div class="table-wrap"><table class="data-table"><thead><tr><th>زبان</th><th>جهت</th><th>وضعیت کش</th></tr></thead><tbody><tr><td>فارسی (fa)</td><td>RTL</td><td><span class="badge badge-ok">100%</span></td></tr><tr><td>English (en)</td><td>LTR</td><td><span class="badge badge-ok">100%</span></td></tr><tr><td>العربية (ar)</td><td>RTL</td><td><span class="badge badge-ok">100%</span></td></tr><tr><td>中文 (zh-CN)</td><td>LTR</td><td><span class="badge badge-ok">100%</span></td></tr></tbody></table></div></div>' +
      '</div>';
  }

  return '' +
    '<div class="page-head" style="padding:24px 0;">' +
      '<div class="container">' +
        '<div class="breadcrumb"><a href="#/">MR-SHOPE</a> / <span>Admin Panel</span></div>' +
        '<h1>' + t('navAdmin') + '</h1>' +
      '</div>' +
    '</div>' +
    '<div class="container" style="padding-inline:0;">' +
      '<div class="admin-layout">' +
        '<aside class="admin-nav">' +
          [['dashboard', 'داشبورد و آمار'], ['products', 'محصولات و موجودی'], ['orders', 'سفارش‌ها و فاکتورها'], ['checks', 'کارتابل چک صیادی'], ['ai', 'دستیار هوش مصنوعی و ترجمه']].map(function (item) {
            return '<button class="admin-nav-btn ' + (tab === item[0] ? 'active' : '') + '" onclick="window.MRShope.setAdminTab(\'' + item[0] + '\')">' + item[1] + '</button>';
          }).join('') +
        '</aside>' +
        '<div class="admin-content">' + content + '</div>' +
      '</div>' +
    '</div>';
};
