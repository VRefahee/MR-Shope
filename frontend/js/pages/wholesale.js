window.MRShope = window.MRShope || {};
window.MRShope.pages = window.MRShope.pages || {};

window.MRShope.runSayadOcr = function () {
  window.MRShope.state.sayadStep = 2;
  window.MRShope.toast('هوش مصنوعی (OCR) شناسه ۱۶ رقمی صیادی را استخراج کرد.');
  window.MRShope.route();
};

window.MRShope.runSayadInquiry = function () {
  const idInput = document.getElementById('sayad-id-input');
  const statusSelect = document.getElementById('sayad-sim-status');
  const amountInput = document.getElementById('sayad-amount-input');
  const issuerInput = document.getElementById('sayad-issuer-input');
  const statusVal = statusSelect ? statusSelect.value : 'سفید';

  if (statusVal !== 'سفید') {
    window.MRShope.state.sayadStep = 3;
    window.MRShope.toast('وضعیت چک غیرسفید است — خرید عمده تایید نشد.', 'burgundy');
    window.MRShope.route();
    return;
  }

  window.MRShope.state.sayadStep = 4;
  window.MRShope.state.sayadChecks.unshift({
    id: 'CHK-' + Math.floor(450 + Math.random() * 50),
    sayadId: (idInput && idInput.value) || '6104-3379-8841-2090',
    shop: 'فروشگاه جدید (دمو)',
    issuer: (issuerInput && issuerInput.value) || 'علی احمدی',
    amount: Number((amountInput && amountInput.value) || 120000000),
    due: '۱۴۰۵/۱۲/۲۰',
    color: 'سفید',
    status: 'PENDING'
  });
  window.MRShope.toast('چک صیادی وضعیت سفید دارد و به کارتابل ادمین ارسال شد!');
  window.MRShope.route();
};

window.MRShope.pages.wholesale = function () {
  const step = window.MRShope.state.sayadStep;
  const t = window.MRShope.t;

  return '' +
    '<div class="page-head">' +
      '<div class="container">' +
        '<div class="breadcrumb"><a href="#/">MR-SHOPE</a> / <span>' + t('navB2B') + '</span></div>' +
        '<h1>پرتال خرید عمده و اعتبارسنجی چک صیادی (B2B)</h1>' +
        '<p>ویژه مغازه‌داران و بوتیک‌ها — اسکن چک، استخراج هوشمند (OCR)، استعلام وضعیت اعتباری سفید در سامانه صیاد و صدور کد رهگیری سفارش عمده.</p>' +
      '</div>' +
    '</div>' +
    '<div class="container">' +
      '<div class="b2b-grid">' +
        '<div class="panel" style="border-top:3px solid var(--emerald);">' +
          '<h3>شبیه‌ساز ثبت و اعتبارسنجی چک صیادی از راه دور</h3>' +
          '<div class="step-row">' +
            '<div class="step-box ' + (step >= 1 ? (step > 1 ? 'done' : 'active') : '') + '">۱. اسکن چک</div>' +
            '<div class="step-box ' + (step >= 2 ? (step > 2 ? 'done' : 'active') : '') + '">۲. استخراج OCR</div>' +
            '<div class="step-box ' + (step >= 3 ? (step > 3 ? 'done' : 'active') : '') + '">۳. استعلام صیاد</div>' +
            '<div class="step-box ' + (step === 4 ? 'active' : '') + '">۴. کد رهگیری</div>' +
          '</div>' +
          '<div class="dropzone">' +
            '<strong style="display:block;color:var(--emerald);margin-bottom:6px;">آپلود یا عکسبرداری از روی چک صیادی</strong>' +
            '<p style="font-size:12px;color:var(--muted);margin-bottom:12px;">JPG / PNG — هوش مصنوعی شناسه ۱۶ رقمی صیادی، مبلغ و سررسید را می‌خواند</p>' +
            '<button class="btn btn-sm btn-emerald" onclick="window.MRShope.runSayadOcr()">شبیه‌سازی اسکن و OCR هوشمند</button>' +
          '</div>' +
          '<div class="field"><label>شناسه ۱۶ رقمی صیادی</label><input id="sayad-id-input" class="input" value="6104-3379-8841-2090" dir="ltr" /></div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">' +
            '<div class="field"><label>نام صادرکننده چک</label><input id="sayad-issuer-input" class="input" value="علی احمدی" /></div>' +
            '<div class="field"><label>مبلغ چک (تومان)</label><input id="sayad-amount-input" class="input" type="number" value="120000000" dir="ltr" /></div>' +
          '</div>' +
          '<div class="field"><label>شبیه‌سازی رنگ اعتباری در استعلام بانکی</label>' +
            '<select id="sayad-sim-status" class="select">' +
              '<option value="سفید">سفید (بدون سابقه برگشتی — قابل تایید)</option>' +
              '<option value="زرد">زرد (دارای ۱ فقره چک برگشتی — رد می‌شود)</option>' +
              '<option value="قرمز">قرمز (پرریسک — مسدود)</option>' +
            '</select>' +
          '</div>' +
          '<button class="btn btn-burgundy btn-block" onclick="window.MRShope.runSayadInquiry()">استعلام صیاد و ارسال برای تایید ادمین</button>' +
          (step === 4 ? '<div style="margin-top:16px;padding:14px;background:var(--ok-bg);border:1px solid #B7DEC8;color:var(--ok);font-size:12.5px;"><strong>چک وضعیت سفید دارد ✓</strong><br/>کد رهگیری داخلی: <code>MR-CHK-2026-442</code> — این چک اکنون در <a href="#/admin" style="text-decoration:underline;font-weight:700;">کارتابل ادمین</a> قابل بررسی و تایید است.</div>' : '') +
        '</div>' +
        '<div>' +
          '<div class="panel">' +
            '<h3>قوانین دقیق فروش عمده و چک صیادی</h3>' +
            '<ul style="padding-inline-start:18px;font-size:13px;line-height:2;color:var(--ink-soft);">' +
              '<li>پرداخت با چک صرفاً برای سفارش‌های <strong>عمده (B2B)</strong> فعال است.</li>' +
              '<li>خریدار باید چک را با شناسه ۱۶ رقمی در <strong>سامانه صیاد</strong> به نام مستر شاپ ثبت کند.</li>' +
              '<li>برای وصول چک کاغذی در بانک عادی تحویل لاشه فیزیکی (پیک/پست امن) یا استفاده از <strong>چک دیجیتال (چکاد)</strong> لازم است.</li>' +
              '<li>قیمت عمده بسته به تیراژ و پک‌ها (۶، ۸، ۱۲ عددی) به‌صورت پلکانی محاسبه می‌شود.</li>' +
            '</ul>' +
          '</div>' +
          '<div class="panel">' +
            '<h3>نمونه جدول قیمت‌گذاری پلکانی (B2B)</h3>' +
            '<div class="table-wrap"><table class="data-table">' +
              '<thead><tr><th>محصول</th><th>تک‌فروشی</th><th>عمده (پک)</th><th>حداقل پک</th></tr></thead>' +
              '<tbody>' +
                window.MRShope.PRODUCTS.slice(0, 4).map(function (p) {
                  return '<tr><td>' + p.title.fa + '</td><td>' + window.MRShope.formatPrice(p.price) + '</td><td style="color:var(--emerald);font-weight:700;">' + window.MRShope.formatPrice(p.wholesaleUnit) + '</td><td>' + p.b2bPack + ' عدد</td></tr>';
                }).join('') +
              '</tbody>' +
            '</table></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
};
