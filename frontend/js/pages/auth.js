window.MRShope = window.MRShope || {};
window.MRShope.pages = window.MRShope.pages || {};

window.MRShope.pages.auth = function () {
  return '' +
    '<div class="container">' +
      '<div class="auth-wrap">' +
        '<div style="text-align:center;margin-bottom:24px;">' +
          '<img src="assets/mr-shope-logo-v2.jpg" alt="MR-SHOPE" style="width:76px;height:76px;margin:0 auto 14px;border:1px solid var(--gold);object-fit:cover;" />' +
          '<h1 style="font-size:22px;color:var(--emerald);">ورود / ثبت‌نام در مستر شاپ</h1>' +
          '<p style="font-size:12.5px;color:var(--muted);margin-top:4px;">ورود سریع با شماره موبایل و کد یک‌بار مصرف (OTP)</p>' +
        '</div>' +
        '<div class="field"><label>شماره موبایل</label><input class="input" dir="ltr" placeholder="0912 000 0000" /></div>' +
        '<button class="btn btn-emerald btn-block" onclick="window.MRShope.toast(\'کد تایید دمو (۱۲۳۴۵) ارسال شد!\')">دریافت کد تایید (OTP)</button>' +
        '<div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--line);font-size:12px;color:var(--muted);text-align:center;">' +
          'مغازه‌دار هستید؟ <a href="#/wholesale" style="color:var(--burgundy);font-weight:700;text-decoration:underline;">ثبت درخواست حساب عمده (B2B)</a>' +
        '</div>' +
      '</div>' +
    '</div>';
};
