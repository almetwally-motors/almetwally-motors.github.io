/* ==========================================================================
   METWALY MOTORS — إعدادات الموقع (كل اللي بيتعدل موجود هنا)
   Edit this file to update the site. Nothing else needs to change.
   بعد أي تعديل: ارفع الملف ده بس على نفس المكان (GitHub) والموقع بيتحدّث لوحده.
   ========================================================================== */

window.MM_CONFIG = {

  /* ---------- بيانات المعرض / Showroom details ---------- */
  showroom: {
    // رقم التليفون الأساسي (بيستخدم في كارت الاتصال والفوتر)
    phone: "01224688008",
    // أرقام إضافية بتظهر في قسم المكان والفوتر (سيبها [] لو مش عايز)
    phones: ["01224688008", "01061797076"],
    // رقم واتساب بصيغة دولية من غير + (20 = مصر)
    whatsapp: "201224688008",
    whatsappAlt: "201061797076",

    // العنوان زي ما بيتكتب على الخريطة
    address: { ar: "الصوفية — مركز أولاد صقر — الشرقية", en: "El-Soufia, Awlad Saqr, El-Sharqia, Egypt" },

    // لينك الاتجاهات على خرائط جوجل (اللينك الرسمي اللي كان في التطبيق)
    mapsLink: "https://maps.app.goo.gl/3wWiVsw9fw3supMM7",
    // نفس مكان المعرض على الخريطة — بيستخدم للخريطة المدمجة
    lat: 30.922509,
    lng: 31.762983,

    // صفحة الفيسبوك — لسه محتاجين اللينك (سيبها فاضية وهو مش بيظهر خالص)
    facebook: "",
    // مفيش يوتيوب ولا انستجرام للمعرض (حسب كلام محمد) — مش موجودين في الموقع خلاص
  },

  /* ---------- صورة الهيرو / Hero visual ----------
     فيجوال براند مش عربية في الكتالوج: مفيش سعر ولا موديل ولا مسافة، ومش معلّمة كـ"متاحة للبيع".
     المصدر: Pexels — رخصة Pexels (استخدام تجاري مجاني، attribution مش مطلوب بس بنكتبه للأمانة)
       صاحب الصورة: Helmy Zairy
       صفحة الصورة: https://www.pexels.com/photo/8442905/
       الرخصة: https://www.pexels.com/license/
     لو حبيت تغيّرها: حط الصورة في  وعدّل المسار + الكريدت هنا. */
  hero: {
    credit: {
      name: "Helmy Zairy / Pexels",
      licenseLabel: "Pexels License",
      url: "https://www.pexels.com/photo/8442905/",
      licenseUrl: "https://www.pexels.com/license/"
    }
  },

  /* ---------- عارض ٣٦٠° / 360 viewer ----------
     دلوقتي مفيش فريمات للعربيات، فالعرض بيظهر كـ"قريباً" (مش بيتظاهر إنه 360).
     أول ما الفريمات تيجي:
       1) اعمل فولدر 360/<اسم-العربية>/ فيه الفريمات: frame-001.jpg, frame-002.jpg ...
       2) حط هنا:
          frames: "360/lancer/frame-{n}.jpg"
          frameCount: 36
     العارض بيلف بالسحب على الموبايل والماوس لوحده. */
  viewer: {
    frames: null,
    frameCount: 0,
    pad: 3,
    autoSpin: true
  },

  /* ---------- العربيات / Cars ----------
     status: "available" = ظاهرة في الموقع | "sold" = مخفية
     price: سيبها null لو السعر على واتساب (زي سياستكم دلوقتي)، أو اكتب رقم بالجنيه
     photos: مسارات الصور بالنسبة للموقع نفسه */
  cars: [
    {
      id: "lancer-2006",
      status: "available",
      name: { ar: "ميتسوبيشي لانسر بومة", en: "Mitsubishi Lancer" },
      trim: { ar: "سوبر أكشن", en: "Super Action" },
      year: 2006,
      km: 102000,
      gearbox: { ar: "أوتوماتيك", en: "Automatic" },
      color: { ar: "فضي", en: "Silver" },
      price: null,
      photos: [
        "car-lancer-1.jpg",
        "car-lancer-2.jpg",
        "car-lancer-3.jpg"
      ],
      specs: {
        ar: [
          "فتحة سقف",
          "برا وجوا حالة الزيرو — مش محتاجة أي مصاريف",
          "طقم كاوتش 2026",
          "عفشة وأتيال زيرو",
          "صالون جديد",
          "أنوار LED + كشافات",
          "رخصة 3 سنين — مرور أولاد صقر",
          "تاني يد من المالك",
          "متاح كشف في المكان اللي تحبه"
        ],
        en: [
          "Sunroof",
          "Excellent inside and out — no work needed",
          "2026 tyres",
          "New suspension and arms",
          "New interior",
          "LED lights and fog lamps",
          "Licence valid 3 years",
          "Second owner",
          "Inspection available wherever you prefer"
        ]
      }
    }
  ],

  /* ---------- نصوص الواتساب الجاهزة / WhatsApp presets ---------- */
  waMessage: {
    general: {
      ar: "السلام عليكم، أنا وصلت لموقع المتولي موتورز من الـQR وكنت عايز أعرف أكتر عن العربيات المتاحة.",
      en: "Hello Metwaly Motors, I found your QR code and would like to know more about your available cars."
    },
    car: {
      ar: "السلام عليكم، مهتم بعربية {car} موديل {year} — ممكن أعرف تفاصيل أكتر؟",
      en: "Hello, I'm interested in the {car} {year} — could you tell me more?"
    },
    sell: {
      ar: "طلب بيع عربية — المتولي موتورز",
      en: "Sell my car — Metwaly Motors"
    }
  }
};
