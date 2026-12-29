window.MRShope = window.MRShope || {};

window.MRShope.CATEGORIES = [
  { id: 'men', num: '01', count: 310, name: { fa: 'مردانه', en: 'Men', ar: 'رجالي', 'zh-CN': '男装' }, desc: { fa: 'کت و شلوار، پیراهن، تیشرت، شلوار', en: 'Suits, shirts, tees & trousers', ar: 'بدلات، قمصان، بناطيل', 'zh-CN': '西装、衬衫、T恤、长裤' } },
  { id: 'women', num: '02', count: 385, name: { fa: 'زنانه', en: 'Women', ar: 'نسائي', 'zh-CN': '女装' }, desc: { fa: 'کت و دامن، لباس بلند چین‌دار، شومیز', en: 'Skirt sets, pleated dresses, blouses', ar: 'أطقم تنورة، فساتين طويلة', 'zh-CN': '套裙、百褶长裙、衬衣' } },
  { id: 'boys', num: '03', count: 195, name: { fa: 'پسرانه', en: 'Boys', ar: 'أولادي', 'zh-CN': '男童' }, desc: { fa: 'سن ۲ تا ۱۴ سال با قد دقیق', en: 'Ages 2–14 with exact height', ar: 'العمر ٢–١٤ سنة والطول', 'zh-CN': '2–14岁按身高选码' } },
  { id: 'girls', num: '04', count: 210, name: { fa: 'دخترانه', en: 'Girls', ar: 'بناتي', 'zh-CN': '女童' }, desc: { fa: 'پیراهن مجلسی، ست راحتی، قد دقیق', en: 'Occasion dresses & sets', ar: 'فساتين مناسبات وأطقم', 'zh-CN': '礼服裙与日常套装' } },
  { id: 'baby', num: '05', count: 140, name: { fa: 'نوزادی', en: 'Baby', ar: 'رضع', 'zh-CN': '婴幼' }, desc: { fa: 'نخی ضدحساسیت، ۰ تا ۲۴ ماه', en: 'Soft cotton, 0–24 months', ar: 'قطن ناعم، ٠–٢٤ شهر', 'zh-CN': '亲肤纯棉，0–24个月' } }
];

window.MRShope.PRODUCTS = [
  {
    id: 'mr-101', sku: 'MR-MN-101', category: 'men', artType: 'suit',
    image: 'https://placehold.co/800x1067/16302B/FFFFFF?text=Suit+Model',
    isNew: true, b2bPack: 6, ageGroup: 'adult', heightRange: '170-195',
    rating: '4.9', reviews: 184, sold: '۱,۲۴۰+',
    fabric: { fa: 'پشم مرینوس و ویسکوز', en: 'Merino Wool Blend', ar: 'صوف ميرينو', 'zh-CN': '美利奴羊毛混纺' },
    title: { fa: 'کت و شلوار پشمی برش اسلیم زمردی', en: 'Emerald Slim-Fit Wool Suit', ar: 'بدلة صوف قصة سليم زمردية', 'zh-CN': '墨绿修身羊毛两件套西装' },
    sub: { fa: 'مردانه · دوخت رسمی', en: 'Men · Formal', ar: 'رجالي · رسمي', 'zh-CN': '男装 · 商务' },
    price: 6850000, oldPrice: null, wholesaleUnit: 4900000,
    sizes: ['46', '48', '50', '52', '54', '56'],
    colors: ['#16302B', '#141414', '#243145'],
    colorNames: ['زمردی تیره', 'مشکی', 'سرمه‌ای'], stock: 42
  },
  {
    id: 'mr-102', sku: 'MR-WM-102', category: 'women', artType: 'maxi',
    image: 'https://placehold.co/800x1067/5C1A1B/FFFFFF?text=Dress+Model',
    isNew: false, b2bPack: 6, ageGroup: 'adult', heightRange: '158-178',
    rating: '4.8', reviews: 267, sold: '۲,۱۱۰+',
    fabric: { fa: 'کرپ حریر درجه یک', en: 'Premium Silk Crepe', ar: 'كريب حرير فاخر', 'zh-CN': '高定雪纺绉纱' },
    title: { fa: 'پیراهن بلند چین‌دار شرابی مجلسی', en: 'Burgundy Pleated Maxi Dress', ar: 'فستان طويل عنابي بكسرات', 'zh-CN': '勃艮第酒红百褶长裙' },
    sub: { fa: 'زنانه · مجلسی', en: 'Women · Occasion', ar: 'نسائي · سهرات', 'zh-CN': '女装 · 礼服' },
    price: 3150000, oldPrice: 4200000, wholesaleUnit: 2250000,
    sizes: ['36', '38', '40', '42', '44', '46'],
    colors: ['#5C1A1B', '#16302B', '#D6CBBA'],
    colorNames: ['شرابی تیره', 'زمردی', 'عاجی'], stock: 36
  },
  {
    id: 'mr-103', sku: 'MR-WM-103', category: 'women', artType: 'skirtset',
    image: 'https://placehold.co/800x1067/B09362/FFFFFF?text=Skirt+Set+Model',
    isNew: true, b2bPack: 6, ageGroup: 'adult', heightRange: '155-175',
    rating: '4.9', reviews: 142, sold: '۸۹۰+',
    fabric: { fa: 'گاباردین کتان لطیف', en: 'Soft Cotton Gabardine', ar: 'غاباردين قطني', 'zh-CN': '精梳棉华达呢' },
    title: { fa: 'ست کت و دامن کلاسیک خانه مد', en: 'Heritage Tailored Jacket & Skirt Set', ar: 'طقم جاكيت وتنورة كلاسيكي', 'zh-CN': '经典剪裁西装外套套裙' },
    sub: { fa: 'زنانه · کلاسیک', en: 'Women · Classic', ar: 'نسائي · كلاسيكي', 'zh-CN': '女装 · 经典' },
    price: 4900000, oldPrice: null, wholesaleUnit: 3500000,
    sizes: ['36', '38', '40', '42', '44'],
    colors: ['#B09362', '#16302B', '#1A1A1A'],
    colorNames: ['طلایی مات', 'زمردی', 'مشکی'], stock: 28
  },
  {
    id: 'mr-104', sku: 'MR-BY-104', category: 'boys', artType: 'kidset',
    image: 'https://placehold.co/800x1067/16302B/FFFFFF?text=Boys+Model',
    isNew: false, b2bPack: 8, ageGroup: '3-8', heightRange: '98-128',
    rating: '4.8', reviews: 98, sold: '۷۴۰+',
    fabric: { fa: 'کتان نخی ۱۰۰٪ ضدحساسیت', en: '100% Organic Cotton Twill', ar: 'قطن طبيعي ١٠٠٪', 'zh-CN': '100% 有机斜纹棉' },
    title: { fa: 'ست پیراهن و شلوار کتان پسرانه', en: 'Boys Cotton Shirt & Trouser Set', ar: 'طقم قميص وبنطال ولادي', 'zh-CN': '男童纯棉衬衫长裤套装' },
    sub: { fa: 'پسرانه · ۳ تا ۸ سال', en: 'Boys · 3–8 yrs', ar: 'أولادي · ٣–٨ سنوات', 'zh-CN': '男童 · 3–8岁' },
    price: 1400000, oldPrice: 1650000, wholesaleUnit: 980000,
    sizes: ['98', '104', '110', '116', '122', '128'],
    colors: ['#16302B', '#5C1A1B', '#DFD6C7'],
    colorNames: ['زمردی', 'شرابی', 'کرم'], stock: 64
  },
  {
    id: 'mr-105', sku: 'MR-GR-105', category: 'girls', artType: 'dress',
    image: 'https://placehold.co/800x1067/5C1A1B/FFFFFF?text=Girls+Dress+Model',
    isNew: true, b2bPack: 8, ageGroup: '2-5', heightRange: '92-116',
    rating: '4.9', reviews: 121, sold: '۹۲۰+',
    fabric: { fa: 'پوپلین نخی و آستر پنبه', en: 'Cotton Poplin', ar: 'بوبلين قطني', 'zh-CN': '纯棉府绸' },
    title: { fa: 'پیراهن چین‌دار مجلسی دخترانه', en: 'Girls Pleated Occasion Dress', ar: 'فستان بناتي بكسرات للمناسبات', 'zh-CN': '女童百褶礼服连衣裙' },
    sub: { fa: 'دخترانه · ۲ تا ۵ سال', en: 'Girls · 2–5 yrs', ar: 'بناتي · ٢–٥ سنوات', 'zh-CN': '女童 · 2–5岁' },
    price: 1290000, oldPrice: null, wholesaleUnit: 890000,
    sizes: ['92', '98', '104', '110', '116'],
    colors: ['#5C1A1B', '#16302B', '#EFE8DC'],
    colorNames: ['شرابی', 'زمردی', 'عاجی'], stock: 50
  },
  {
    id: 'mr-106', sku: 'MR-BB-106', category: 'baby', artType: 'baby',
    image: 'https://placehold.co/800x1067/6C8377/FFFFFF?text=Baby+Model',
    isNew: true, b2bPack: 12, ageGroup: '0-2', heightRange: '56-86',
    rating: '5.0', reviews: 215, sold: '۱,۹۸۰+',
    fabric: { fa: 'پنبه سوپرپنبه‌ای ضدحساسیت', en: 'Hypoallergenic Combed Cotton', ar: 'قطن مضاد للحساسية', 'zh-CN': '亲肤精梳棉' },
    title: { fa: 'ست ۵ تکه سرهمی نوزادی ارگانیک', en: '5-Piece Organic Newborn Set', ar: 'طقم مواليد قطن ٥ قطع', 'zh-CN': '5件套有机新生儿连体衣' },
    sub: { fa: 'نوزادی · ۰ تا ۲۴ ماه', en: 'Baby · 0–24 mo', ar: 'رضع · ٠–٢٤ شهر', 'zh-CN': '婴幼 · 0–24个月' },
    price: 980000, oldPrice: 1200000, wholesaleUnit: 670000,
    sizes: ['56', '62', '68', '74', '80', '86'],
    colors: ['#6C8377', '#E5D9C8', '#9D6D6E'],
    colorNames: ['سبز ملایم', 'شیری', 'رز کهنه'], stock: 90
  },
  {
    id: 'mr-107', sku: 'MR-MN-107', category: 'men', artType: 'shirt',
    image: 'https://placehold.co/800x1067/263A35/FFFFFF?text=Linen+Shirt+Model',
    isNew: false, b2bPack: 10, ageGroup: 'adult', heightRange: '165-195',
    rating: '4.7', reviews: 163, sold: '۱,۴۲۰+',
    fabric: { fa: 'لینن نخ طبیعی', en: 'Natural Linen Cotton', ar: 'كتان طبيعي', 'zh-CN': '天然亚麻混纺' },
    title: { fa: 'پیراهن مردانه لینن یقه کلاسیک', en: 'Classic Collar Linen Shirt', ar: 'قميص كتان رجالي كلاسيكي', 'zh-CN': '经典领天然亚麻衬衫' },
    sub: { fa: 'مردانه · کژوال لوکس', en: 'Men · Smart Casual', ar: 'رجالي · كاجوال أنيق', 'zh-CN': '男装 · 轻商务' },
    price: 1450000, oldPrice: 1850000, wholesaleUnit: 990000,
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['#263A35', '#F3EFE8', '#B6A286'],
    colorNames: ['زمردی', 'سفید', 'خاکی'], stock: 75
  },
  {
    id: 'mr-108', sku: 'MR-WM-108', category: 'women', artType: 'suit',
    image: 'https://placehold.co/800x1067/1B1B1B/FFFFFF?text=Women+Suit+Model',
    isNew: true, b2bPack: 6, ageGroup: 'adult', heightRange: '155-178',
    rating: '4.9', reviews: 109, sold: '۶۷۰+',
    fabric: { fa: 'کرپ مازراتی بافت‌دار', en: 'Textured Crepe', ar: 'كريب مازراتي', 'zh-CN': '纹理绉布' },
    title: { fa: 'کت و شلوار زنانه اداری مینیمال', en: 'Minimalist Women Tailored Suit', ar: 'بدلة نسائية رسمية بسيطة', 'zh-CN': '极简通勤女士西装套装' },
    sub: { fa: 'زنانه · رسمی', en: 'Women · Office', ar: 'نسائي · رسمي', 'zh-CN': '女装 · 通勤' },
    price: 5400000, oldPrice: null, wholesaleUnit: 3900000,
    sizes: ['36', '38', '40', '42', '44', '46'],
    colors: ['#1B1B1B', '#16302B', '#5C1A1B'],
    colorNames: ['مشکی', 'زمردی', 'شرابی'], stock: 30
  },
  {
    id: 'mr-109', sku: 'MR-MN-109', category: 'men', artType: 'coat',
    image: 'https://placehold.co/800x1067/3B2621/FFFFFF?text=Coat+Model',
    isNew: true, b2bPack: 6, ageGroup: 'adult', heightRange: '170-198',
    rating: '4.9', reviews: 88, sold: '۴۹۰+',
    fabric: { fa: 'فوتر پشمی ایتالیایی', en: 'Italian Brushed Wool', ar: 'صوف إيطالي فاخر', 'zh-CN': '意大利精纺羊毛呢' },
    title: { fa: 'پالتو مردانه بلند دوخت دست‌دوز', en: 'Double-Breasted Wool Overcoat', ar: 'معطف صوف رجالي طويل', 'zh-CN': '男士双排扣羊毛长款大衣' },
    sub: { fa: 'مردانه · زمستانی لوکس', en: 'Men · Outerwear', ar: 'رجالي · شتوي فاخر', 'zh-CN': '男装 · 大衣' },
    price: 8900000, oldPrice: 10500000, wholesaleUnit: 6400000,
    sizes: ['48', '50', '52', '54', '56'],
    colors: ['#3B2621', '#16302B', '#141414'],
    colorNames: ['قهوه‌ای تیره', 'زمردی', 'مشکی'], stock: 22
  },
  {
    id: 'mr-110', sku: 'MR-WM-110', category: 'women', artType: 'skirtset',
    image: 'https://placehold.co/800x1067/16302B/FFFFFF?text=Midi+Skirt+Model',
    isNew: false, b2bPack: 8, ageGroup: 'adult', heightRange: '155-178',
    rating: '4.8', reviews: 134, sold: '۱,۰۵۰+',
    fabric: { fa: 'ساتن مات ابریشم‌نما', en: 'Matte Silk-Touch Satin', ar: 'ساتان مطفي فاخر', 'zh-CN': '哑光真丝感缎面' },
    title: { fa: 'دامن بلند پلیسه با شومیز عاجی', en: 'Pleated Midi Skirt & Ivory Blouse', ar: 'تنورة طويلة بكسرات وبلوزة عاجية', 'zh-CN': '高定百褶半身裙搭象牙白衬衣' },
    sub: { fa: 'زنانه · نیمه‌رسمی', en: 'Women · Daywear', ar: 'نسائي · يومي أنيق', 'zh-CN': '女装 · 日常优雅' },
    price: 2750000, oldPrice: null, wholesaleUnit: 1920000,
    sizes: ['36', '38', '40', '42', '44'],
    colors: ['#16302B', '#5C1A1B', '#B09362'],
    colorNames: ['زمردی', 'شرابی', 'طلایی مات'], stock: 48
  },
  {
    id: 'mr-111', sku: 'MR-BY-111', category: 'boys', artType: 'suit',
    image: 'https://placehold.co/800x1067/16302B/FFFFFF?text=Boys+Suit+Model',
    isNew: true, b2bPack: 6, ageGroup: '3-8', heightRange: '104-140',
    rating: '4.9', reviews: 76, sold: '۵۱۰+',
    fabric: { fa: 'فاستونی لطیف تنفسی', en: 'Breathable Fine Twill', ar: 'نسيج فاخر مريح', 'zh-CN': '透气精纺斜纹' },
    title: { fa: 'کت و شلوار مجلسی پسرانه مدل کلاسیک', en: 'Boys Classic Occasion Suit', ar: 'بدلة أولادي كلاسيكية للمناسبات', 'zh-CN': '男童经典礼服西装套装' },
    sub: { fa: 'پسرانه · ۴ تا ۱۰ سال', en: 'Boys · 4–10 yrs', ar: 'أولادي · ٤–١٠ سنوات', 'zh-CN': '男童 · 4–10岁' },
    price: 2850000, oldPrice: 3400000, wholesaleUnit: 1980000,
    sizes: ['104', '110', '116', '122', '128', '134'],
    colors: ['#16302B', '#1D293B', '#5C1A1B'],
    colorNames: ['زمردی', 'سرمه‌ای', 'شرابی'], stock: 34
  },
  {
    id: 'mr-112', sku: 'MR-BB-112', category: 'baby', artType: 'baby',
    image: 'https://placehold.co/800x1067/B09362/FFFFFF?text=Newborn+Model',
    isNew: false, b2bPack: 12, ageGroup: '0-2', heightRange: '56-80',
    rating: '4.9', reviews: 180, sold: '۱,۶۱۰+',
    fabric: { fa: 'بافت پنبه‌ای نرم چهارفصل', en: 'Soft Knit Cotton', ar: 'تريكو قطني ناعم', 'zh-CN': '柔软全棉针织' },
    title: { fa: 'سرهمی بافت کلاه‌دار نوزادی لاکچری', en: 'Knit Hooded Newborn Romper', ar: 'سالوبيت مواليد تريكو ناعم', 'zh-CN': '婴幼儿连帽全棉针织连体衣' },
    sub: { fa: 'نوزادی · ۰ تا ۱۸ ماه', en: 'Baby · 0–18 mo', ar: 'رضع · ٠–١٨ شهر', 'zh-CN': '婴幼 · 0–18个月' },
    price: 890000, oldPrice: null, wholesaleUnit: 610000,
    sizes: ['56', '62', '68', '74', '80'],
    colors: ['#B09362', '#16302B', '#EAE3D6'],
    colorNames: ['شتر‌ی طلایی', 'زمردی', 'عاجی'], stock: 82
  }
];

window.MRShope.ADMIN_ORDERS = [
  { id: 'ORD-9842', customer: 'بوتیک رویال (شیراز)', type: 'B2B', method: 'چک صیادی', amount: 148500000, status: 'UNDER_REVIEW', date: '۱۴۰۵/۱۰/۰۷' },
  { id: 'ORD-9841', customer: 'سارا محمدی', type: 'B2C', method: 'اسنپ‌پی', amount: 3150000, status: 'PAID', date: '۱۴۰۵/۱۰/۰۷' },
  { id: 'ORD-9840', customer: 'امیرحسین رضایی', type: 'B2C', method: 'کارت‌به‌کارت', amount: 6850000, status: 'RECEIPT_PENDING', date: '۱۴۰۵/۱۰/۰۷' },
  { id: 'ORD-9839', customer: 'فروشگاه مدآرا (اصفهان)', type: 'B2B', method: 'چک صیادی', amount: 214000000, status: 'APPROVED', date: '۱۴۰۵/۱۰/۰۶' },
  { id: 'ORD-9838', customer: 'نگار احمدی', type: 'B2C', method: 'درگاه بانکی', amount: 1400000, status: 'SHIPPED', date: '۱۴۰۵/۱۰/۰۶' }
];

window.MRShope.SAYAD_QUEUE = [
  { id: 'CHK-441', sayadId: '4109-8823-7741-5502', shop: 'بوتیک رویال (شیراز)', issuer: 'مهدی کریمی', amount: 148500000, due: '۱۴۰۵/۱۱/۳۰', color: 'سفید', status: 'PENDING' },
  { id: 'CHK-440', sayadId: '5021-3349-1180-9941', shop: 'فروشگاه مدآرا (اصفهان)', issuer: 'حسین طاهری', amount: 214000000, due: '۱۴۰۵/۱۲/۱۵', color: 'سفید', status: 'APPROVED' },
  { id: 'CHK-439', sayadId: '7712-0041-6620-3189', shop: 'گالری شیک (تبریز)', issuer: 'پدرام نوری', amount: 89000000, due: '۱۴۰۵/۱۱/۲۰', color: 'زرد', status: 'REJECTED' }
];
