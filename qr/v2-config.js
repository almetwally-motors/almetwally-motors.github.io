/* =========================================================================
   METWALY MOTORS — brand landing page config
   كل حاجة بتتغير من هنا. الرابط والـQR ما بيتغيروش لو البيانات اتغيرت.
   أي لينك سوشيال فاضي ("") = الكارت بيتشال تلقائيًا.
   ========================================================================= */
window.MM_CONFIG = {
  brand: {
    name: { ar: "المتولي موتورز", en: "Metwaly Motors" },
    tagline: { ar: "جودة | ثقة | شفافية", en: "Quality | Trust | Transparency" },
    logo: "assets/img/logo.png",
    logoWidth: 2770, logoHeight: 892
  },

  phones: ["01224688008", "01061797076"],
  whatsapp: "201224688008",

  socials: {
    facebook:  "https://www.facebook.com/ELMetwaly00",
    tiktok:    "",                                       // مستني تأكيد محمد إن الحساب شغال
    website:   "https://almetwally-motors.github.io/app/" // الموقع القديم للمعرض
  },

  location: {
    address: { ar: "الصوفية — مركز أولاد صقر — الشرقية", en: "El-Soufia — Awlad Saqr — Sharqia" },
    mapsLink: "https://maps.app.goo.gl/3wWiVsw9fw3supMM7",
    lat: 30.922509, lng: 31.762983
  },

  /* العربية في الهيرو: عنصر براند مش عربية للبيع.
     لازم صورة من غير بادج ماركة ومن غير لوحة ومن غير اسم موديل.
     المصدر: (لسه بيتغيّر — لازم استوديو فضي سيدان بدون بادج)
     License: ... */
  hero: {
    image: "assets/img/hero-wide.jpg",
    imageMobile: "assets/img/hero-tall.jpg",
    credit: { author: "", source: "", license: "" }
  },

  /* ٣٦٠: مسار واحد يستقبل الفريمات.
     frames: "assets/360/{n}.jpg" + frameCount + pad.
     frames = null يعني مفيش فريمات → منصة + شارة + أيقونة، من غير دوران وهمي. */
  viewer: {
    frames: null,
    frameCount: 0,
    pad: 3,
    autoSpin: false
  },

  about: {
    paragraph: {
      ar: "شريكك الموثوق في اختيار عربية تستاهل. بنختار كل عربية بعناية، وبنقولك حالتها بالتفصيل قبل ما تدفع جنيه، وبنقف معاك بعد البيع.",
      en: "Your trusted partner in finding the right car. Every car is hand-picked, its full condition is spelled out before you pay, and we stay with you after the sale."
    }
  }
};
