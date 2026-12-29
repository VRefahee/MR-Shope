window.MRShope = window.MRShope || {};
window.MRShope.pages = window.MRShope.pages || {};

window.MRShope.sendAiMsg = function (preset) {
  const input = document.getElementById('ai-chat-input');
  const text = (preset || (input && input.value) || '').trim();
  if (!text) return;
  const lang = window.MRShope.state.lang;
  window.MRShope.state.chatHistory.push({ role: 'user', text: { fa: text, en: text, ar: text, 'zh-CN': text } });

  let reply = {
    fa: 'پیشنهاد هوشمند مستر شاپ: بر اساس نیاز شما، می‌توانید از فیلترهای سن و قد در صفحه فروشگاه استفاده کنید. اگر قد کودک حدود ۱۱۰ سانت است، سایز ۱۱۰ یا ۱۱۶ انتخاب مطمئن‌تری خواهد بود.',
    en: 'MR-SHOPE AI Suggestion: For height ~110 cm, size 110 or 116 offers the best tailored drape. You can also check our Wholesale Portal for B2B pack pricing.',
    ar: 'اقتراح مستر شاپ الذكي: لطول ١١٠ سم تقريباً يُنصح بمقاس ١١٠ أو ١١٦. يمكنك أيضاً تصفح بوابة الجملة لأسعار العبوات.',
    'zh-CN': 'MR-SHOPE AI 建议：身高约 110cm 推荐选择 110 或 116 码。如需门店批发，请访问批发中心查看阶梯报价。'
  };
  if (text.indexOf('چک') > -1 || text.toLowerCase().indexOf('check') > -1 || text.toLowerCase().indexOf('b2b') > -1) {
    reply = {
      fa: 'پرداخت با چک صیادی فقط برای سفارش‌های عمده (B2B) فعال است. وارد بخش «پرتال خرید عمده» شوید، تصویر چک را آپلود کنید تا OCR شناسه ۱۶ رقمی را بخواند و پس از استعلام وضعیت سفید، تایید ادمین صادر می‌شود.',
      en: 'Sayad check payments are unlocked exclusively for Wholesale (B2B) orders. Upload your check in the Wholesale Portal for AI OCR extraction and credit status verification.',
      ar: 'الدفع بالشيك متاح حصرياً لطلبات الجملة. ارفع صورة الشيك في بوابة الجملة للفحص الذكي والموافقة.',
      'zh-CN': '支票结算仅限 B2B 批发订单。请在批发中心上传支票图片进行 OCR 识别和信用状态核验。'
    };
  }

  window.MRShope.state.chatHistory.push({ role: 'bot', text: reply });
  if (input) input.value = '';
  window.MRShope.route();
};

window.MRShope.pages.ai = function () {
  const lang = window.MRShope.state.lang;
  const prompts = {
    fa: ['برای دختر ۵ ساله با قد ۱۱۰ چه سایزی خوبه؟', 'با کت و شلوار زمردی چه پیراهنی ست می‌شود؟', 'شرایط خرید عمده با چک صیادی چیست؟', 'پرداخت قسطی اسنپ‌پی چطور کار می‌کند؟'],
    en: ['Best size for a 5-year-old (110 cm)?', 'What pairs well with the emerald suit?', 'How does B2B wholesale check payment work?', 'How do SnappPay installments work?'],
    ar: ['ما المقاس المناسب لطفلة ٥ سنوات (١١٠ سم)؟', 'ماذا يناسب البدلة الزمردية؟', 'ما شروط الشراء بالجملة بالشيك؟', 'كيف يعمل التقسيط؟'],
    'zh-CN': ['5岁身高110cm建议选什么码？', '墨绿西装适合搭配什么衬衫？', '批发支票核验流程是什么？', '支持哪些支付方式？']
  }[lang];

  return '' +
    '<div class="page-head">' +
      '<div class="container">' +
        '<div class="breadcrumb"><a href="#/">MR-SHOPE</a> / <span>Customer AI</span></div>' +
        '<h1>' + window.MRShope.t('aiCustomerTitle') + '</h1>' +
        '<p>' + window.MRShope.t('aiCustomerDesc') + '</p>' +
      '</div>' +
    '</div>' +
    '<div class="container">' +
      '<div class="ai-shell">' +
        '<aside class="ai-sidebar">' +
          '<h4 style="font-size:12.5px;color:var(--emerald);margin-bottom:12px;">Quick Prompts</h4>' +
          prompts.map(function (q) {
            return '<button class="prompt-btn" onclick="window.MRShope.sendAiMsg(\'' + q.replace(/'/g, "\\'") + '\')">' + q + '</button>';
          }).join('') +
        '</aside>' +
        '<div class="ai-chat-area">' +
          '<div class="ai-messages">' +
            window.MRShope.state.chatHistory.map(function (m) {
              return '<div class="msg ' + m.role + '">' + (m.text[lang] || m.text.fa) + '</div>';
            }).join('') +
          '</div>' +
          '<div class="ai-composer">' +
            '<input id="ai-chat-input" class="input" placeholder="..." onkeydown="if(event.key===\'Enter\') window.MRShope.sendAiMsg()" />' +
            '<button class="btn btn-emerald" onclick="window.MRShope.sendAiMsg()">Send</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
};
