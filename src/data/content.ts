import type { Locale } from "@/context/LanguageContext";

export interface PackageItem {
  id: string;
  countryCode: "EG" | "SA" | "US";
  currency: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  price: string;
  isPopular: boolean;
  features: { en: string[]; ar: string[] };
}

export interface CreationItem {
  id: string;
  title: { en: string; ar: string };
  brand: string;
  categoryId: string;
  thumbnail: string;
  duration: string;
  metrics: { en: string; ar: string };
  /** Link to the live Instagram Reel on @postandtoast.ugc */
  instagramUrl?: string;
  /** Drop any Vimeo video ID here to embed real video playback directly in the reel modal */
  vimeoId?: string;
}

export interface TestimonialItem {
  id: string;
  name: { en: string; ar: string };
  role: { en: string; ar: string };
  company: string;
  quote: { en: string; ar: string };
}

export interface StepItem {
  title: { en: string; ar: string };
  description: { en: string; ar: string };
}

export interface FaqItem {
  question: { en: string; ar: string };
  answer: { en: string; ar: string };
}

export const countries = [
  { code: "EG" as const, flag: "🇪🇬", name: { en: "Egypt", ar: "مصر" }, currency: "EGP", hasPackages: true },
  { code: "SA" as const, flag: "🇸🇦", name: { en: "KSA", ar: "السعودية" }, currency: "SAR", hasPackages: true },
  { code: "US" as const, flag: "🇺🇸", name: { en: "USA & Global", ar: "أمريكا وعالمياً" }, currency: "USD", hasPackages: false },
];

export const categories = [
  { id: "all", label: { en: "All", ar: "الكل" } },
  { id: "beauty", label: { en: "Beauty & Cosmetics", ar: "التجميل والعناية" } },
  { id: "food", label: { en: "Food & Drink", ar: "الأطعمة والمشروبات" } },
  { id: "fashion", label: { en: "Fashion", ar: "الأزياء" } },
  { id: "apps", label: { en: "Apps & Services", ar: "التطبيقات والخدمات" } },
  { id: "wellness", label: { en: "Fitness & Wellness", ar: "اللياقة والصحة" } },
  { id: "retail", label: { en: "Home & Retail", ar: "المنزل والتجزئة" } },
];

export const trustedClients = [
  { name: "TAL2EMA", tag: "FoodTech" },
  { name: "ZERO CARB", tag: "Nutrition" },
  { name: "RAW SKIN", tag: "Beauty" },
  { name: "RABBIT MART", tag: "Q-Commerce" },
  { name: "VELVET ROAST", tag: "Specialty Coffee" },
  { name: "MKANAK", tag: "PropTech" },
  { name: "ALMENTOR", tag: "EdTech" },
  { name: "KINETIC LAB", tag: "Athleisure" },
  { name: "LUNA CARE", tag: "Skincare" },
  { name: "NOOR HOME", tag: "Lifestyle" },
];

export const heroReels = [
  {
    id: "hero-1",
    image: "/images/ig/ig-08.jpg",
    brand: "ALY FAROUK",
    metric: "+3.4x ROAS",
  },
  {
    id: "hero-2",
    image: "/images/ig/ig-02.jpg",
    brand: "ZEINA ARAFA",
    metric: "-48% CPA",
  },
  {
    id: "hero-3",
    image: "/images/ig/ig-07.jpg",
    brand: "CREW SHOOT",
    metric: "182% CTR",
  },
  {
    id: "hero-4",
    image: "/images/ig/ig-09.jpg",
    brand: "BOBANA CARE",
    metric: "1.2M Views",
  },
  {
    id: "hero-5",
    image: "/images/ig/ig-12.jpg",
    brand: "DAILY FUEL",
    metric: "+4.1x ROAS",
  },
  {
    id: "hero-6",
    image: "/images/ig/ig-10.jpg",
    brand: "GRILL HOUSE",
    metric: "-52% CPC",
  },
];

export const creationsData: CreationItem[] = [
  {
    id: "cr-1",
    title: { en: "Crispy Dip Car Taste Test", ar: "تجربة الصوص المقرمش من السيارة" },
    brand: "ZEINA ARAFA",
    categoryId: "food",
    thumbnail: "/images/ig/ig-02.jpg",
    duration: "0:28",
    metrics: { en: "3.8x ROAS · Food UGC", ar: "عائد 3.8x · محتوى مطاعم" },
    instagramUrl: "https://www.instagram.com/zeinasjourney/reel/DeUtglGsKbR/",
  },
  {
    id: "cr-2",
    title: { en: "Streetwear Walk-Out Reel", ar: "إعلان أزياء كاجوال في الشمس" },
    brand: "ALY FAROUK",
    categoryId: "fashion",
    thumbnail: "/images/ig/ig-08.jpg",
    duration: "0:24",
    metrics: { en: "2.9% CTR · Fashion UGC", ar: "نسبة نقر 2.9% · أزياء" },
    instagramUrl: "https://www.instagram.com/alyfaroukk/reel/DbDVpOzsNvr/",
  },
  {
    id: "cr-3",
    title: { en: "Summer Dessert Kiosk Crew", ar: "تغطية فرع الآيس كريم مع الأصدقاء" },
    brand: "ALY FAROUK",
    categoryId: "food",
    thumbnail: "/images/ig/ig-07.jpg",
    duration: "0:26",
    metrics: { en: "-46% CPA · F&B Launch", ar: "خفض التكلفة 46% · إطلاق منتج" },
    instagramUrl: "https://www.instagram.com/alyfaroukk/reel/DcZC-7zMhPH/",
  },
  {
    id: "cr-4",
    title: { en: "Bobana Hydration Hair Routine", ar: "روتين ترطيب الشعر مع بوبانا" },
    brand: "BOBANA",
    categoryId: "beauty",
    thumbnail: "/images/ig/ig-09.jpg",
    duration: "0:31",
    metrics: { en: "+165% CTR · Beauty UGC", ar: "زيادة النقر 165% · عناية" },
    instagramUrl: "https://www.instagram.com/zeinasjourney/reel/DZk6KHgIn3W/",
  },
  {
    id: "cr-5",
    title: { en: "Doxy Daze Box Unboxing", ar: "فتح صندوق دوكسي دايز" },
    brand: "DOXY DAZE",
    categoryId: "retail",
    thumbnail: "/images/ig/ig-04.jpg",
    duration: "0:29",
    metrics: { en: "3.5x ROAS · Unboxing", ar: "عائد 3.5x · فتح صندوق" },
    instagramUrl: "https://www.instagram.com/zeinasjourney/reel/DdjKcH7IhKh/",
  },
  {
    id: "cr-6",
    title: { en: "Upside-Down Ice Cream Hook", ar: "تحدي قلب كوب الآيس كريم" },
    brand: "AHMED MAMDOUH",
    categoryId: "food",
    thumbnail: "/images/ig/ig-05.jpg",
    duration: "0:21",
    metrics: { en: "-41% CPA · Viral Hook", ar: "خفض التكلفة 41% · خطاف سريع" },
    instagramUrl: "https://www.instagram.com/do7aa.bs/reel/Dct781Ggf3H/",
  },
  {
    id: "cr-7",
    title: { en: "Sizzling Brass Grill Platter", ar: "مشويات وحواوشي على الفحم" },
    brand: "ADHAM ELSAYED",
    categoryId: "food",
    thumbnail: "/images/ig/ig-10.jpg",
    duration: "0:25",
    metrics: { en: "4.1x ROAS · Dining UGC", ar: "عائد 4.1x · مطاعم" },
    instagramUrl: "https://www.instagram.com/adhambinahmed/reel/DZaJVswtgxr/",
  },
  {
    id: "cr-8",
    title: { en: "Daily Fitness Routine Shaker", ar: "روتينك اليومي للياقة والتمرين" },
    brand: "POST & TOAST",
    categoryId: "wellness",
    thumbnail: "/images/ig/ig-12.jpg",
    duration: "0:27",
    metrics: { en: "4.2x ROAS · Wellness", ar: "عائد 4.2x · لياقة وصحة" },
    instagramUrl: "https://www.instagram.com/postandtoast.ugc/reel/DXTqyLPiIsC/",
  },
  {
    id: "cr-9",
    title: { en: "Curly Hair Styling Tutorial", ar: "توتوريال تصفيف الشعر الكيرلي" },
    brand: "ZEINA ARAFA",
    categoryId: "beauty",
    thumbnail: "/images/ig/ig-06.jpg",
    duration: "0:32",
    metrics: { en: "3.2x ROAS · Haircare", ar: "عائد 3.2x · عناية بالشعر" },
    instagramUrl: "https://www.instagram.com/zeinasjourney/reel/Dcani3kIATB/",
  },
  {
    id: "cr-10",
    title: { en: "Creator Street Skit & Mic", ar: "اسكتش إبداعي مع صناع المحتوى" },
    brand: "POST & TOAST",
    categoryId: "apps",
    thumbnail: "/images/ig/ig-11.jpg",
    duration: "0:23",
    metrics: { en: "2.6x Leads · Brand Skit", ar: "2.6x عملاء · إعلان ترفيهي" },
    instagramUrl: "https://www.instagram.com/postandtoast.ugc/reel/DZQcMpioXvF/",
  },
  {
    id: "cr-11",
    title: { en: "UGC For Your Brand Intro", ar: "محتوى UGC لعلامتك مع بوست آند توست" },
    brand: "POST & TOAST",
    categoryId: "apps",
    thumbnail: "/images/ig/ig-03.jpg",
    duration: "0:30",
    metrics: { en: "Featured · Agency Reel", ar: "مميز · ريل الوكالة" },
    instagramUrl: "https://www.instagram.com/postandtoast.ugc/reel/DdoQtUbiPWf/",
  },
];

export const packagesData: PackageItem[] = [
  // Egypt (EGP)
  {
    id: "eg-starter",
    countryCode: "EG",
    currency: "EGP",
    title: { en: "THE STARTER", ar: "باقة البداية" },
    description: {
      en: "A perfect start for brands exploring high-converting UGC ads",
      ar: "بداية مثالية للعلامات التجارية التي تستكشف إعلانات UGC",
    },
    price: "25,000",
    isPopular: false,
    features: {
      en: [
        "3 high-quality UGC videos",
        "3 handpicked creators",
        "3 conversion-focused scripts",
        "Up to 2 rounds of revisions",
        "Full paid-ads usage rights",
      ],
      ar: [
        "3 فيديوهات UGC عالية الجودة",
        "3 صناع محتوى محترفين",
        "3 نصوص إعلانية مخصصة للتحويل",
        "حتى جولتين من التعديلات",
        "حقوق استخدام كاملة للإعلانات الممولة",
      ],
    },
  },
  {
    id: "eg-growth",
    countryCode: "EG",
    currency: "EGP",
    title: { en: "THE GROWTH", ar: "باقة النمو" },
    description: {
      en: "Ideal for scaling winning hooks & testing creative angles",
      ar: "مثالية لتوسيع نطاق الإعلانات واختبار زوايا إبداعية متنوعة",
    },
    price: "46,000",
    isPopular: true,
    features: {
      en: [
        "6 high-quality UGC videos (1 aesthetic B-roll cut)",
        "6 handpicked creators",
        "6 conversion-focused scripts + hook variations",
        "Up to 2 rounds of revisions",
        "Dedicated creative strategist",
      ],
      ar: [
        "6 فيديوهات UGC عالية الجودة (يشمل فيديو بصري بدون تعليق)",
        "6 صناع محتوى محترفين",
        "6 نصوص إعلانية مخصصة مع تنويعات للخطاف",
        "حتى جولتين من التعديلات",
        "مسؤول استراتيجية إبداعية مخصص",
      ],
    },
  },
  {
    id: "eg-premium",
    countryCode: "EG",
    currency: "EGP",
    title: { en: "THE PREMIUM", ar: "الباقة المتكاملة" },
    description: {
      en: "A full-funnel UGC engine built for maximum ROAS impact",
      ar: "حل محتوى متكامل لتحقيق أقصى عائد على الإنفاق الإعلاني",
    },
    price: "60,000",
    isPopular: false,
    features: {
      en: [
        "9 high-quality UGC videos (1 aesthetic B-roll cut)",
        "9 expert creators matched to your personas",
        "9 tailored scripts + ad-angle matrix",
        "Priority turnaround & raw footage option",
        "Dedicated creative director & QA",
      ],
      ar: [
        "9 فيديوهات UGC عالية الجودة (يشمل فيديو بصري بدون تعليق)",
        "9 صناع محتوى خبراء مطابقين لجمهورك",
        "9 نصوص إعلانية مخصصة وخطة زوايا تسويقية",
        "أولوية في التسليم وخيار اللقطات الخام",
        "مخرج إبداعي مخصص وضمان جودة كامل",
      ],
    },
  },
  // KSA (SAR)
  {
    id: "sa-starter",
    countryCode: "SA",
    currency: "SAR",
    title: { en: "THE STARTER", ar: "باقة البداية" },
    description: {
      en: "A perfect start for brands exploring high-converting UGC ads",
      ar: "بداية مثالية للعلامات التجارية التي تستكشف إعلانات UGC",
    },
    price: "4,500",
    isPopular: false,
    features: {
      en: [
        "3 high-quality UGC videos",
        "3 Saudi & Gulf-native creators",
        "3 conversion-focused scripts",
        "Up to 2 rounds of revisions",
        "Full paid-ads usage rights",
      ],
      ar: [
        "3 فيديوهات UGC عالية الجودة",
        "3 صناع محتوى سعوديين وخليجيين",
        "3 نصوص إعلانية مخصصة للتحويل",
        "حتى جولتين من التعديلات",
        "حقوق استخدام كاملة للإعلانات الممولة",
      ],
    },
  },
  {
    id: "sa-growth",
    countryCode: "SA",
    currency: "SAR",
    title: { en: "THE GROWTH", ar: "باقة النمو" },
    description: {
      en: "Ideal for scaling winning hooks & testing creative angles",
      ar: "مثالية لتوسيع نطاق الإعلانات واختبار زوايا إبداعية متنوعة",
    },
    price: "7,800",
    isPopular: true,
    features: {
      en: [
        "6 high-quality UGC videos (1 aesthetic B-roll cut)",
        "6 handpicked creators",
        "6 conversion-focused scripts + hook variations",
        "Up to 2 rounds of revisions",
        "Dedicated creative strategist",
      ],
      ar: [
        "6 فيديوهات UGC عالية الجودة (يشمل فيديو بصري بدون تعليق)",
        "6 صناع محتوى محترفين",
        "6 نصوص إعلانية مخصصة مع تنويعات للخطاف",
        "حتى جولتين من التعديلات",
        "مسؤول استراتيجية إبداعية مخصص",
      ],
    },
  },
  {
    id: "sa-premium",
    countryCode: "SA",
    currency: "SAR",
    title: { en: "THE PREMIUM", ar: "الباقة المتكاملة" },
    description: {
      en: "A full-funnel UGC engine built for maximum ROAS impact",
      ar: "حل محتوى متكامل لتحقيق أقصى عائد على الإنفاق الإعلاني",
    },
    price: "9,900",
    isPopular: false,
    features: {
      en: [
        "9 high-quality UGC videos (2 aesthetic B-roll cuts)",
        "9 expert creators matched to your personas",
        "9 tailored scripts + ad-angle matrix",
        "Priority turnaround & raw footage option",
        "Dedicated creative director & QA",
      ],
      ar: [
        "9 فيديوهات UGC عالية الجودة (يشمل فيديوهين بصريين بدون تعليق)",
        "9 صناع محتوى خبراء مطابقين لجمهورك",
        "9 نصوص إعلانية مخصصة وخطة زوايا تسويقية",
        "أولوية في التسليم وخيار اللقطات الخام",
        "مخرج إبداعي مخصص وضمان جودة كامل",
      ],
    },
  },
];

export const testimonialsData: TestimonialItem[] = [
  {
    id: "t-1",
    name: { en: "Saifeldin Saeed", ar: "سيف الدين سعيد" },
    role: { en: "CEO, Tal2ema", ar: "الرئيس التنفيذي، تلقيمة" },
    company: "TAL2EMA",
    quote: {
      en: "Working with Post & Toast on our UGC ad campaigns completely shifted our acquisition numbers. Authentic hooks, fast execution, and creatives that actually feel native to the feed.",
      ar: "العمل مع بوست آند توست في حملات إعلانات UGC غيّر أرقام الاستحواذ لدينا بالكامل. خطافات أصيلة وتنفيذ سريع ومحتوى يبدو طبيعياً تماماً للمستخدم.",
    },
  },
  {
    id: "t-2",
    name: { en: "Mohey El Shamy", ar: "محيي الشامي" },
    role: { en: "Marketing Manager, Zero Carb", ar: "مدير التسويق، زيرو كارب" },
    company: "ZERO CARB",
    quote: {
      en: "Post & Toast transformed our paid social strategy. Our cost per click dropped by nearly half in the first three weeks while our CTR hit an all-time high.",
      ar: "حوّلت بوست آند توست استراتيجية الإعلانات الممولة لدينا. انخفضت تكلفة النقرة إلى النصف تقريباً في أول ثلاثة أسابيع مع أعلى معدل نقر حققناه.",
    },
  },
  {
    id: "t-3",
    name: { en: "Nourhan Tarek", ar: "نورهان طارق" },
    role: { en: "Brand Lead, Raw Skin", ar: "مديرة العلامة التجارية، رو سكين" },
    company: "RAW SKIN",
    quote: {
      en: "From creator casting to final edit, we barely had to lift a finger. Every single reel matched our brand voice and turned cold audiences into repeat customers.",
      ar: "من اختيار صناع المحتوى حتى المونتاج النهائي، تولّوا كل التفاصيل باحترافية. كل فيديو عكس هوية علامتنا وحوّل الجمهور الجديد إلى عملاء دائمين.",
    },
  },
  {
    id: "t-4",
    name: { en: "Karim Mansour", ar: "كريم منصور" },
    role: { en: "Growth Director, Velvet Roast", ar: "مدير النمو، فيلفيت روست" },
    company: "VELVET ROAST",
    quote: {
      en: "We tested Post & Toast reels head-to-head against our studio commercials. The UGC creatives outperformed them by 3.4x ROAS on Meta and TikTok.",
      ar: "اختبرنا فيديوهات بوست آند توست مقابل إعلانات الاستوديو التقليدية، وتفوّق محتوى UGC بعائد 3.4 أضعاف على ميتا وتيك توك.",
    },
  },
];

export const brandJourneySteps: StepItem[] = [
  {
    title: { en: "Package", ar: "اختيار الباقة" },
    description: {
      en: "Choose the package that best fits your campaign goals, or customize one tailored to your brand.",
      ar: "اختر الباقة التي تناسب أهداف حملتك، أو خصّص باقة مصممة بدقة لعلامتك التجارية.",
    },
  },
  {
    title: { en: "Brief", ar: "الموجز الإبداعي" },
    description: {
      en: "Share insights about your products, audience, and unique selling points so we can craft winning ad angles.",
      ar: "شاركنا تفاصيل منتجاتك وجمهورك ونقاط تميزك لنبني قصة إعلانية تعكس قيمتك الحقيقية.",
    },
  },
  {
    title: { en: "Script & Creator Selection", ar: "النصوص واختيار المبدعين" },
    description: {
      en: "We write high-converting scripts and pair them with handpicked creators for your approval before filming.",
      ar: "نكتب نصوصاً إعلانية عالية التحويل ونطابقها مع أنسب صناع المحتوى لاعتمادك قبل التصوير.",
    },
  },
  {
    title: { en: "Production", ar: "الإنتاج والمونتاج" },
    description: {
      en: "Our creators film, edit, and polish every frame into scroll-stopping vertical ad creatives.",
      ar: "يقوم مبدعونا بالتصوير والمونتاج وتنسيق كل لقطة لتحويلها إلى إعلانات جاهزة للإطلاق.",
    },
  },
  {
    title: { en: "Launch & Toast", ar: "الإطلاق والنتائج" },
    description: {
      en: "Post your finished ad creatives across TikTok, Meta, and Reels—and toast to stronger clicks and lower CPAs!",
      ar: "انشر إعلاناتك على تيك توك وميتا وريلز، واحتفل بمعدلات نقر أعلى وتكاليف استحواذ أقل!",
    },
  },
];

export const creatorJourneySteps: StepItem[] = [
  {
    title: { en: "Join the Community", ar: "انضم للمجتمع" },
    description: {
      en: "Complete the short creator application form and showcase your filming style and personality.",
      ar: "أكمل نموذج التسجيل السريع وشاركنا أسلوبك في التصوير ومهاراتك الإبداعية.",
    },
  },
  {
    title: { en: "Get Matched", ar: "الترشيح للعلامات التجارية" },
    description: {
      en: "We match your niche, language, and vibe with top MENA & global brands launching new campaigns.",
      ar: "نطابق مجالك ولغتك وأسلوبك مع أبرز العلامات التجارية التي تطلق حملات جديدة.",
    },
  },
  {
    title: { en: "Receive the Brief", ar: "استلام الموجز والنص" },
    description: {
      en: "Get crystal-clear creative briefs, scripts, and product delivery right to your doorstep.",
      ar: "تحصل على موجز إبداعي واضح ونصوص جاهزة مع توصيل المنتجات مباشرة إلى باب منزلك.",
    },
  },
  {
    title: { en: "Shoot & Deliver", ar: "التصوير والتسليم" },
    description: {
      en: "Film authentic, energetic UGC videos from home on your schedule and upload for quick QA.",
      ar: "صوّر فيديوهات UGC أصيلة ومبدعة من منزلك في الوقت الذي يناسبك وارفعها للمراجعة السريعة.",
    },
  },
  {
    title: { en: "Get Paid Fast", ar: "استلم أرباحك بسرعة" },
    description: {
      en: "No follower minimums required. Earn competitive payouts reliably on every approved campaign.",
      ar: "لا يشترط عدد متابعين كبير. احصل على عوائد مجزية وسريعة فور اعتماد كل حملة.",
    },
  },
];

export const homeFaqs: FaqItem[] = [
  {
    question: { en: "Why Post & Toast?", ar: "لماذا بوست آند توست؟" },
    answer: {
      en: "We don't just create content—we engineer ad creatives that convert. From strategy and scripting to creator casting and final edits, we handle everything end-to-end so your team can focus on scaling.",
      ar: "نحن لا نصنع مجرد محتوى، بل نصمم إعلانات تحقق نتائج حقيقية. من الاستراتيجية والكتابة إلى اختيار المبدعين والمونتاج النهائي، ندير كل شيء لتتفرغ لتنمية أعمالك.",
    },
  },
  {
    question: { en: "How can Post & Toast help my brand grow?", ar: "كيف تساعد بوست آند توست علامتي على النمو؟" },
    answer: {
      en: "We deliver scroll-stopping User-Generated Content built for Meta, TikTok, and Reels that elevates trust, boosts click-through rates, and slashes acquisition costs.",
      ar: "نقدم محتوى UGC أصيل مصمم خصيصاً لمنصات ميتا وتيك توك وريلز لرفع الثقة وزيادة معدلات النقر وتقليل تكلفة الاستحواذ.",
    },
  },
  {
    question: { en: "Can I choose the creators for my campaign?", ar: "هل يمكنني اختيار صناع المحتوى لحملتي؟" },
    answer: {
      en: "Yes! We shortlist curated creators matching your target persona and market, and you approve every creator before production starts.",
      ar: "نعم! نقدم لك قائمة مختارة بعناية من المبدعين المطابقين لجمهورك المستهدف، وتوافق على الاختيار النهائي قبل بدء التصوير.",
    },
  },
  {
    question: { en: "How long does it take to receive my content?", ar: "كم يستغرق استلام الفيديوهات؟" },
    answer: {
      en: "Depending on the package and shipping, delivery typically takes 12–18 business days after brief approval and payment confirmation.",
      ar: "بحسب الباقة وشحن المنتجات، يستغرق التسليم عادةً بين 12 إلى 18 يوم عمل بعد اعتماد الموجز وتأكيد الدفع.",
    },
  },
  {
    question: { en: "Do I get revisions on the content?", ar: "هل تشمل الباقات تعديلات على المحتوى؟" },
    answer: {
      en: "Absolutely. Every package includes up to two rounds of revisions on edits, captions, and pacing to ensure every asset meets your expectations.",
      ar: "بالتأكيد. تشمل كل باقة حتى جولتين من التعديلات على المونتاج والنصوص لضمان مطابقة المحتوى لتوقعاتك بالكامل.",
    },
  },
  {
    question: { en: "Do you work with influencers or UGC creators?", ar: "هل تعملون مع مؤثرين أم صناع محتوى UGC؟" },
    answer: {
      en: "Post & Toast is a performance UGC studio, not a traditional influencer agency. Our creators specialize in direct-response filming, hooks, and authentic storytelling—so you pay for conversion quality, not vanity follower counts.",
      ar: "بوست آند توست وكالة متخصصة في محتوى UGC عالي الأداء وليست وكالة مؤثرين تقليدية. يركز مبدعونا على التصوير الإعلاني المقنع والقصص الأصيلة لتحقيق أعلى عائد.",
    },
  },
  {
    question: { en: "What payment methods do you accept?", ar: "ما هي طرق الدفع المتاحة؟" },
    answer: {
      en: "We accept online card payments, bank transfers (EGP, SAR, USD), and corporate invoicing for agency and enterprise retainers.",
      ar: "نقبل الدفع الإلكتروني بالبطاقات، والتحويلات البنكية (بالجنيه المصري والريال السعودي والدولار)، والفواتير الرسمية للشركات.",
    },
  },
];

export const creatorFaqs: FaqItem[] = [
  {
    question: { en: "Do I need a large follower count to join?", ar: "هل أحتاج إلى عدد كبير من المتابعين للانضمام؟" },
    answer: {
      en: "Not at all! UGC is about camera presence, lighting, and storytelling—not follower count. You never even have to post the ads on your personal profile unless agreed separately.",
      ar: "إطلاقاً! محتوى UGC يعتمد على حضورك أمام الكاميرا والإضاءة وسرد القصة وليس عدد المتابعين، ولا يُطلب منك نشر الإعلانات على حسابك الشخصي.",
    },
  },
  {
    question: { en: "What equipment do I need?", ar: "ما المعدات التي أحتاجها؟" },
    answer: {
      en: "A modern smartphone with a crisp camera, good natural lighting or a basic ring light, and a clean shooting space are all you need to get started.",
      ar: "هاتف ذكي بكاميرا جيدة، وإضاءة طبيعية أو إضاءة حلقية بسيطة، ومساحة تصوير مرتبة تكفي تماماً للبدء.",
    },
  },
  {
    question: { en: "How and when do creators get paid?", ar: "كيف ومتى يحصل صناع المحتوى على مستحقاتهم؟" },
    answer: {
      en: "Payouts are sent via bank transfer or local instant payment wallets shortly after your final video passes quality review.",
      ar: "يتم تحويل الأرباح عبر التحويل البنكي أو المحافظ الإلكترونية المعتمدة فور اجتياز الفيديو للمراجعة النهائية.",
    },
  },
  {
    question: { en: "Can I collaborate in both English and Arabic?", ar: "هل يمكنني تقديم المحتوى بالعربية والإنجليزية معاً؟" },
    answer: {
      en: "Yes! Bilingual creators (Egyptian Arabic, Gulf Arabic, Levantine, and English) are in high demand across our MENA and international brand roster.",
      ar: "نعم! نرحب جداً بصناع المحتوى ثنائيي اللغة (المصرية، الخليجية، الشامية، والإنجليزية) حيث يزداد الطلب عليهم بشكل مستمر.",
    },
  },
];

export const uiCopy = {
  en: {
    nav: {
      about: "About us",
      packages: "Our Packages",
      creators: "For Creators",
      ourWork: "Our Work",
      bookMeeting: "Book a meeting",
      becomeCreator: "Become a creator",
      switchLang: "العربية",
    },
    hero: {
      title: "UGC Ads That Deliver More Clicks, Lower Costs, & Real Results!",
      subtitle: "Trigger the power of scroll-stopping UGC Ads.",
      cta: "GET STARTED",
      secondaryCta: "EXPLORE WORK",
    },
    clients: {
      title: "Trusted By",
      subtitle: "Over +100 Brands",
    },
    subHero: {
      badge: "Smart Marketing",
      title: "Attract & Convert Competitor Traffic with Authentic UGC",
      description:
        "Your products deserve the spotlight! The right UGC strategy elevates your brand, drives higher conversions, and builds instant buyer trust.",
      cta: "GET STARTED",
      points: [
        "350+ UGC Pieces Created — performance-tested ad creatives",
        "250+ Vetted Creators — handpicked across MENA & global niches",
        "150% Average Lift in Click-Through Rates",
        "50% Lower Cost Per Click vs. traditional studio ads",
      ],
    },
    creations: {
      title: "Explore Our Creations",
      description: "Browse the UGC ad reels we've brought to life for fast-growing brands like yours.",
      viewAll: "View All Work",
      watchReel: "Play Preview",
      closeModal: "Close preview",
    },
    howItWorks: {
      title: "Your Content Journey!",
      description: "Our five-step production engine delivers UGC ads that convert.",
      cta: "GET STARTED",
    },
    packages: {
      title: "Packages & Services",
      description: "Choose the package that fits your growth goals—or let us tailor a custom sprint.",
      popular: "Most Popular",
      cta: "GET STARTED",
      customTitle: "Need a Custom Global / US Campaign?",
      customDescription:
        "We produce high-volume English & multilingual UGC retainers for US, UK, and international e-commerce brands. Book a strategy call for tailored pricing.",
      customCta: "BOOK A STRATEGY CALL",
    },
    feedback: {
      title: "What Brands Say",
      description: "Real results from founders and growth teams who toast to better ROAS with us.",
    },
    creatorBanner: {
      title: "Are you a creator?",
      subtitle: "Turn your creativity into cash!",
      description: "Join our curated community of UGC creators and partner with leading brands from home.",
      cta: "GET STARTED",
    },
    faq: {
      title: "FAQ",
      description: "Got questions about our services, revisions, or turnaround? We've got clear answers.",
    },
    contact: {
      title: "We'd love to hear from you",
      subtitle: "Contact us regarding any campaign inquiries, custom packages, or partnerships.",
      name: "Full Name",
      email: "Work Email",
      phone: "Phone / WhatsApp",
      subject: "Subject",
      message: "Message",
      namePlaceholder: "Your name",
      emailPlaceholder: "you@company.com",
      phonePlaceholder: "+20 100 000 0000",
      subjectPlaceholder: "UGC Campaign Inquiry",
      messagePlaceholder: "Tell us about your brand, products, and goals...",
      submit: "SEND MESSAGE",
      sending: "SENDING...",
      successTitle: "Message received!",
      successBody: "Thanks for reaching out to Post & Toast. Our team will get back to you within 24 hours.",
      errorBody: "Please complete all required fields with a valid email address.",
    },
    footer: {
      home: "Home",
      about: "About Us",
      ourWork: "Our Work",
      packages: "Pricing",
      faqs: "FAQs",
      creators: "Become a Creator",
      contact: "Contact Us",
      privacy: "Privacy & Policy",
      terms: "Terms & Conditions",
      followUs: "Follow us",
      companyCol: "Company",
      exploreCol: "Explore",
      legalCol: "Legal",
      copyright: `© ${new Date().getFullYear()} Post & Toast Studio. All rights reserved.`,
    },
    aboutPage: {
      heroTitle: "About Us",
      heroDesc:
        "Welcome to Post & Toast, where authentic User-Generated Content transforms how ambitious brands connect, engage, and convert their audiences across every social feed.",
      subHeroTitle: "Lead the trends with Post & Toast!",
      subHeroDesc:
        "Our studio is your dedicated engine for scroll-stopping, data-backed video creatives that make your brand impossible to ignore.",
      mainCards: [
        {
          title: "Performance UGC",
          description:
            "End-to-end scripted, cast, and edited vertical video ads engineered specifically for paid social conversion.",
        },
        {
          title: "Campaign Activation",
          description:
            "Multi-angle creative matrices built to test hooks, defeat ad fatigue, and scale winning campaigns fast.",
        },
      ],
      highlights: [
        "Strategic Growth: Empowering brands with conversion-first storytelling that lowers CPA.",
        "Customized Campaigns: Every script, hook, and creator persona tailored to your exact product.",
        "Seamless Execution: Zero operational headaches—we manage casting, shipping, filming, and QA.",
        "Bilingual Mastery: Native Arabic & English production across Egypt, KSA, GCC, and global markets.",
      ],
      visionTitle: "Vision",
      visionDesc:
        "To redefine digital storytelling across MENA and beyond—setting the gold standard for authentic, high-performing creator-led advertising.",
      missionTitle: "Mission",
      missionDesc:
        "We empower ambitious brands with data-driven UGC strategies that boost visibility, deepen buyer trust, and deliver measurable revenue growth.",
      reachOutTitle: "Take Your Brand to the Next Level!",
      reachOutDesc:
        "Partner with Post & Toast and launch authentic creatives that outperform traditional ads. Ready to post & toast to better results?",
      reachOutCta: "GET STARTED",
    },
    creatorPage: {
      heroTitle: "Are you a creator?",
      heroSubtitle: "Turn your creativity into cash!",
      heroDesc:
        "Join our vibrant community of UGC creators and collaborate with top e-commerce, beauty, tech, and lifestyle brands.",
      heroCta: "JOIN NOW",
      whyTitle: "Why Become a UGC Creator?",
      whyItems: [
        {
          title: "Get Paid for Your Creativity",
          description: "Monetize your filming, speaking, and storytelling skills—no massive following needed.",
        },
        {
          title: "Work with Leading Brands",
          description: "Build a standout commercial portfolio collaborating with fast-growing regional and global brands.",
        },
        {
          title: "Flexible Remote Schedule",
          description: "Film from your own space on your own timetable while receiving free products to test and showcase.",
        },
        {
          title: "Creative Support & Growth",
          description: "Receive clear scripts, creative direction, and constructive feedback that levels up your craft.",
        },
      ],
      journeyTitle: "Your Journey as a Creator with Us",
      journeyDesc: "Becoming a Post & Toast creator is simple, transparent, and rewarding.",
      journeyCta: "JOIN NOW!",
    },
    workPage: {
      heroTitle: "UGC That Delivers Results",
      heroDesc:
        "Explore a curated showcase of vertical ad reels we've produced across beauty, F&B, apps, fashion, wellness, and retail.",
      loadMore: "Load More",
      empty: "No reels found in this category yet.",
    },
    creatorsForm: {
      heading: "Tell us more about yourself",
      subtitle: "Fill out your creator profile below. Our casting team reviews every application within 3 business days.",
      name: "Full Name",
      mobile: "Mobile / WhatsApp Number",
      email: "Email Address",
      location: "Location (City, Country)",
      age: "Age",
      gender: "Gender",
      male: "Male",
      female: "Female",
      languages: "Preferred Language(s)",
      instagram: "Instagram Link",
      noInstagram: "I don't have an Instagram account",
      tiktok: "TikTok Link",
      noTiktok: "I don't have a TikTok account",
      publicNote: "Your profile should be public so our team can review your camera presence.",
      prevUgc: "Have you previously created UGC for brands?",
      liveEvents: "Are you available for live events or in-person shoots if requested?",
      kids: "Do you have kids who could appear in family-focused videos?",
      locationMedia: "Upload a sample photo or short video of your usual filming setup",
      uploadHint: "Click to upload image or video (JPG, PNG, MP4 — max 25MB)",
      yes: "Yes",
      no: "No",
      termsPrefix: "I agree to the",
      termsLink: "Terms & Conditions",
      submit: "SUBMIT APPLICATION",
      submitting: "SUBMITTING...",
    },
    checkoutForm: {
      heading: "Fill out your business data",
      subtitle: "Lock in your package and our creative strategist will reach out to kick off your brief & onboarding.",
      selectedPackage: "Selected Package",
      changePackage: "Change package",
      name: "Contact Name",
      phone: "Phone / WhatsApp",
      website: "Business Website or Instagram",
      email: "Business Email",
      notes: "Campaign Goals (Optional)",
      submit: "CONFIRM & PROCEED",
      submitting: "PROCESSING...",
    },
    statusPages: {
      requestTitle: "Congratulations! You're all set",
      requestBody:
        "We've received your creator application at Post & Toast. Our casting team will review your details and reach out on WhatsApp or email soon.",
      paymentTitle: "Thank you for choosing Post & Toast!",
      paymentBody:
        "Your package request has been confirmed. Our creative strategist will reach out shortly to kick off your campaign brief and creator selection.",
      backHome: "Back to home page",
    },
  },
  ar: {
    nav: {
      about: "من نحن",
      packages: "باقاتنا",
      creators: "لصناع المحتوى",
      ourWork: "أعمالنا",
      bookMeeting: "احجز اجتماعاً",
      becomeCreator: "كن صانع محتوى",
      switchLang: "English",
    },
    hero: {
      title: "إعلانات UGC تحقق نتائج حقيقية — نقرات أكثر، وتكاليف أقل!",
      subtitle: "أطلق قوة إعلانات المحتوى الأصيل لعلامتك التجارية.",
      cta: "ابدأ الآن",
      secondaryCta: "شاهد أعمالنا",
    },
    clients: {
      title: "موثوق من قبل",
      subtitle: "أكثر من +100 علامة تجارية",
    },
    subHero: {
      badge: "تسويق ذكي",
      title: "اجذب وحوّل جمهور منافسيك عبر محتوى UGC أصيل",
      description:
        "منتجاتك تستحق الصدارة! استراتيجية UGC المدروسة ترفع وعي علامتك التجارية، تضاعف التحويلات، وتبني ثقة فورية مع العملاء.",
      cta: "ابدأ الآن",
      points: [
        "أكثر من 350 فيديو UGC تم إنتاجه لتحقيق أعلى أداء إعلاني",
        "أكثر من 250 صانع محتوى محترف ومختار بعناية",
        "زيادة بمعدل 150% في نسبة النقر على الإعلانات (CTR)",
        "خفض تكلفة النقرة بنسبة 50% مقارنة بالإعلانات التقليدية",
      ],
    },
    creations: {
      title: "استكشف إبداعاتنا",
      description: "تصفح فيديوهات الـ UGC التي أنتجناها لعلامات تجارية سريعة النمو مثل علامتك.",
      viewAll: "عرض كل الأعمال",
      watchReel: "معاينة الفيديو",
      closeModal: "إغلاق المعاينة",
    },
    howItWorks: {
      title: "رحلة صناعة محتواك!",
      description: "خطواتنا الخمس المدروسة تصنع محتوى إعلانياً يحقق أعلى تحويلات.",
      cta: "ابدأ الآن",
    },
    packages: {
      title: "الباقات والخدمات",
      description: "اختر الباقة الأنسب لأهداف نموك، أو دعنا نصمم لك باقة مخصصة بالكامل.",
      popular: "الأكثر طلباً",
      cta: "ابدأ الآن",
      customTitle: "تحتاج حملة مخصصة للأسواق العالمية أو الأمريكية؟",
      customDescription:
        "ننتج حملات UGC مستمرة باللغتين الإنجليزية والعربية لعلامات التجارة الإلكترونية العالمية. احجز مكالمة استراتيجية لتسعير مخصص.",
      customCta: "احجز مكالمة استراتيجية",
    },
    feedback: {
      title: "آراء عملائنا",
      description: "نتائج حقيقية من مؤسسين ومديري تسويق حققوا أعلى عائد إعلاني معنا.",
    },
    creatorBanner: {
      title: "هل أنت صانع محتوى؟",
      subtitle: "حوّل إبداعك إلى دخل حقيقي!",
      description: "انضم إلى مجتمع صناع المحتوى لدينا وتعاون مع أبرز العلامات التجارية من منزلك.",
      cta: "ابدأ الآن",
    },
    faq: {
      title: "الأسئلة الشائعة",
      description: "لديك استفسار حول خدماتنا أو آلية العمل؟ جمعنا لك الإجابات الأكثر شيوعاً.",
    },
    contact: {
      title: "يسعدنا التواصل معك",
      subtitle: "تواصل معنا لأي استفسارات أو طلبات باقات مخصصة أو شراكات إبداعية.",
      name: "الاسم الكامل",
      email: "البريد الإلكتروني",
      phone: "رقم الهاتف / واتساب",
      subject: "الموضوع",
      message: "الرسالة",
      namePlaceholder: "اكتب اسمك",
      emailPlaceholder: "you@company.com",
      phonePlaceholder: "+20 100 000 0000",
      subjectPlaceholder: "استفسار عن حملة UGC",
      messagePlaceholder: "أخبرنا عن علامتك التجارية ومنتجاتك وأهدافك...",
      submit: "إرسال الرسالة",
      sending: "جاري الإرسال...",
      successTitle: "تم استلام رسالتك بنجاح!",
      successBody: "شكراً لتواصلك مع بوست آند توست. سيتواصل معك فريقنا خلال 24 ساعة.",
      errorBody: "يرجى إكمال جميع الحقول المطلوبة ببريد إلكتروني صحيح.",
    },
    footer: {
      home: "الرئيسية",
      about: "من نحن",
      ourWork: "أعمالنا",
      packages: "الباقات",
      faqs: "الأسئلة الشائعة",
      creators: "كن صانع محتوى",
      contact: "تواصل معنا",
      privacy: "سياسة الخصوصية",
      terms: "الشروط والأحكام",
      followUs: "تابعنا",
      companyCol: "الشركة",
      exploreCol: "استكشف",
      legalCol: "قانوني",
      copyright: `© ${new Date().getFullYear()} بوست آند توست للتسويق الإبداعي. جميع الحقوق محفوظة.`,
    },
    aboutPage: {
      heroTitle: "من نحن",
      heroDesc:
        "مرحباً بك في بوست آند توست، حيث يُعيد المحتوى الأصيل (UGC) تعريف الطريقة التي تتواصل بها العلامات التجارية الطموحة مع جمهورها وتحقق بها مبيعات حقيقية.",
      subHeroTitle: "قُد الترند مع بوست آند توست!",
      subHeroDesc:
        "منصتنا هي بوابتك لإنتاج إعلانات فيديو مؤثرة ومدعومة بالبيانات تجعل علامتك التجارية تتألق وتتفوق في العالم الرقمي.",
      mainCards: [
        {
          title: "إعلانات UGC عالية الأداء",
          description:
            "فيديوهات عمودية متكاملة من الفكرة والكتابة واختيار المبدعين حتى المونتاج النهائي لتحقيق أعلى تحويلات.",
        },
        {
          title: "تفعيل الحملات الإعلانية",
          description:
            "مصفوفات إبداعية متعددة الزوايا لاختبار الخطافات والتغلب على إرهاق الإعلانات وتوسيع الحملات الناجحة بسرعة.",
        },
      ],
      highlights: [
        "نمو استراتيجي: تمكين العلامات التجارية بقصص إعلانية تركز على التحويل وتخفض تكلفة الاستحواذ.",
        "حملات مخصصة: كل نص وخطاف وصانع محتوى يتم اختياره خصيصاً ليتماشى مع منتجك وجمهورك.",
        "تنفيذ سلس بالكامل: نتولى اختيار المبدعين والشحن والتصوير ومراقبة الجودة دون أي عبء عليك.",
        "إتقان ثنائي اللغة: إنتاج احترافي بالعربية والإنجليزية لأسواق مصر والسعودية والخليج والعالم.",
      ],
      visionTitle: "رؤيتنا",
      visionDesc:
        "إعادة تعريف السرد الرقمي في الشرق الأوسط والعالم، ووضع المعيار الذهبي للإعلانات الأصيلة التي يقودها صناع المحتوى.",
      missionTitle: "رسالتنا",
      missionDesc:
        "تمكين العلامات التجارية الطموحة باستراتيجيات UGC قائمة على البيانات لتعزيز الانتشار، وتعميق ثقة العملاء، وتحقيق نمو ملموس في المبيعات.",
      reachOutTitle: "ارتقِ بعلامتك التجارية إلى المستوى التالي!",
      reachOutDesc:
        "شاركنا النجاح وأطلق محتوى إعلانياً أصيلاً يتفوق على الإعلانات التقليدية. مستعد لنحتفل بنتائجك القادمة؟",
      reachOutCta: "ابدأ الآن",
    },
    creatorPage: {
      heroTitle: "هل أنت صانع محتوى؟",
      heroSubtitle: "حوّل إبداعك إلى دخل حقيقي!",
      heroDesc:
        "انضم إلى مجتمعنا المتميز من صناع محتوى UGC وتعاون مع أبرز العلامات التجارية في التجميل والأغذية والتطبيقات والأزياء.",
      heroCta: "انضم الآن",
      whyTitle: "لماذا تصبح صانع محتوى UGC؟",
      whyItems: [
        {
          title: "اربح من إبداعك",
          description: "حوّل شغفك بالتصوير وسرد القصص إلى مصدر دخل مجزٍ دون الحاجة لعدد متابعين ضخم.",
        },
        {
          title: "تعاون مع علامات رائدة",
          description: "ابنِ معرض أعمال احترافي بالتعاون مع أبرز العلامات التجارية سريعة النمو إقليمياً وعالمياً.",
        },
        {
          title: "مرونة كاملة في الوقت",
          description: "صوّر من منزلك وفق جدولك الخاص مع استلام المنتجات لتجربتها وعرضها بأسلوبك.",
        },
        {
          title: "دعم وتطوير مستمر",
          description: "احصل على نصوص واضحة وتوجيه إبداعي وملاحظات بنّاءة تطوّر مهاراتك مع كل حملة.",
        },
      ],
      journeyTitle: "رحلتك كصانع محتوى معنا",
      journeyDesc: "الانضمام إلى مجتمع بوست آند توست بسيط وشفاف ومجزٍ.",
      journeyCta: "انضم الآن!",
    },
    workPage: {
      heroTitle: "محتوى UGC يحقق نتائج حقيقية",
      heroDesc:
        "استعرض مجموعة مختارة من فيديوهات الإعلانات العمودية التي أنتجناها لعملائنا في مختلف القطاعات.",
      loadMore: "عرض المزيد",
      empty: "لا توجد فيديوهات في هذا القسم حالياً.",
    },
    creatorsForm: {
      heading: "أخبرنا المزيد عن نفسك",
      subtitle: "أكمل بياناتك أدناه وسيقوم فريق اختيار المبدعين بمراجعة طلبك خلال 3 أيام عمل.",
      name: "الاسم الكامل",
      mobile: "رقم الهاتف / واتساب",
      email: "البريد الإلكتروني",
      location: "الموقع (المدينة، الدولة)",
      age: "العمر",
      gender: "الجنس",
      male: "ذكر",
      female: "أنثى",
      languages: "اللغات المفضلة للتصوير",
      instagram: "رابط حساب إنستغرام",
      noInstagram: "ليس لدي حساب إنستغرام",
      tiktok: "رابط حساب تيك توك",
      noTiktok: "ليس لدي حساب تيك توك",
      publicNote: "يجب أن يكون الحساب عاماً ليتمكن فريقنا من تقييم أسلوبك أمام الكاميرا.",
      prevUgc: "هل سبق لك صناعة محتوى UGC لعلامات تجارية؟",
      liveEvents: "هل أنت متاح للتصوير الميداني أو الفعاليات المباشرة عند الطلب؟",
      kids: "هل لديك أطفال يمكنهم الظهور في فيديوهات عائلية؟",
      locationMedia: "أرفق صورة أو فيديو قصير لمكان التصوير المعتاد لديك",
      uploadHint: "اضغط لرفع صورة أو فيديو (JPG, PNG, MP4 — حتى 25 ميجابايت)",
      yes: "نعم",
      no: "لا",
      termsPrefix: "أوافق على",
      termsLink: "الشروط والأحكام",
      submit: "إرسال الطلب",
      submitting: "جاري الإرسال...",
    },
    checkoutForm: {
      heading: "أكمل بيانات عملك",
      subtitle: "أكّد باقتك وسيتواصل معك مسؤول الاستراتيجية الإبداعية فوراً لبدء الموجز واختيار المبدعين.",
      selectedPackage: "الباقة المختارة",
      changePackage: "تغيير الباقة",
      name: "الاسم الكامل",
      phone: "رقم الهاتف / واتساب",
      website: "موقع الشركة أو حساب إنستغرام",
      email: "البريد الإلكتروني للعمل",
      notes: "أهداف الحملة (اختياري)",
      submit: "تأكيد والمتابعة",
      submitting: "جاري التأكيد...",
    },
    statusPages: {
      requestTitle: "تهانينا! تم تسجيل طلبك بنجاح",
      requestBody:
        "استلمنا طلب انضمامك إلى مجتمع صناع المحتوى في بوست آند توست. سيراجع فريقنا بياناتك ويتواصل معك قريباً.",
      paymentTitle: "شكراً لاختيارك بوست آند توست!",
      paymentBody:
        "تم تأكيد طلب باقتك بنجاح. سيتواصل معك فريقنا الإبداعي قريباً للبدء في الموجز واختيار المبدعين لحملتك.",
      backHome: "العودة إلى الصفحة الرئيسية",
    },
  },
} as const;

export function getCopy(locale: Locale) {
  return uiCopy[locale];
}
