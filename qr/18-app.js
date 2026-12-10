/* ============ METWALY MOTORS — app ============ */
(function () {
  'use strict';
  var CFG = window.MM_CONFIG || {};
  var S = CFG.showroom || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var LANG = (function () { try { return localStorage.getItem('mm-lang') === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; } })();

  /* ---------------- strings ---------------- */
  var I18N = {
    ar: {
      'a11y.skip': 'تخطى للمحتوى',
      'nav.cars': 'العربيات', 'nav.contact': 'تواصل', 'nav.sell': 'بيع عربيتك', 'nav.visit': 'المكان',
      'hero.eyebrow': 'المتولي موتورز — أولاد صقر',
      'hero.title': 'عربيتك الجاية<br>تبدأ من هنا',
      'pillars.a': 'جودة', 'pillars.b': 'ثقة', 'pillars.c': 'شفافية',
      'hero.cta1': 'كلمنا واتساب', 'hero.cta2': 'شوف العربيات',
      'viewer.chip': 'عرض ٣٦٠° — قريباً',
      'hero.scroll': 'اتفضل تحت',
      'contact.label': 'تواصل معانا',
      'contact.title': 'اختار الطريقة اللي تريحك',
      'contact.call.t': 'اتصل بينا', 'contact.call.d': 'اتصال مباشر بالمعرض',
      'contact.wa.t': 'كلمنا واتساب', 'contact.wa.d': 'رد سريع على استفساراتك',
      'contact.fb.t': 'صفحتنا على فيسبوك', 'contact.fb.d': 'آخر العربيات والصور',
      'contact.loc.t': 'مكان المعرض', 'contact.loc.d': 'افتح الاتجاهات على الخريطة',
      'cars.label': 'المعروض', 'cars.title': 'شوف عربياتنا',
      'cars.sub': 'عربيات مختارة بعناية، وبنقولك حالتها بالتفصيل قبل ما تشتري.',
      'cars.more': 'المعروض بيتغيّر باستمرار. قولنا بتدور على إيه ونسجّله لك.',
      'cars.moreBtn': 'قولنا بتدور على إيه',
      'cars.empty': 'مفيش عربيات متاحة دلوقتي. كلمنا ونسجّل طلبك، وأول ما توصل حاجة تناسبك نبلغك.',
      'car.available': 'متاحة الآن',
      'car.year': 'سنة', 'car.km': 'كم', 'car.gear': 'ناقل', 'car.color': 'لون',
      'car.priceOn': 'السعر على واتساب',
      'car.details': 'التفاصيل', 'car.ask': 'استفسر واتساب',
      'car.specs': 'مواصفات وحالة',
      'car.note': 'الأسعار والتفاصيل بتتأكد على واتساب قبل أي اتفاق.',
      'sell.label': 'بيع عربيتك', 'sell.title': 'بتفكر تبيع عربيتك؟',
      'sell.sub': 'سيبنا نساعدك توصل للمشتري المناسب.',
      'sell.cta': 'بيع عربيتك معانا',
      'why.label': 'ليه المتولي موتورز', 'why.title': 'التفاصيل اللي بتفرق',
      'why.1.t': 'عربيات مختارة بعناية', 'why.1.d': 'بنختار كل عربية بنفسنا، ونرفض اللي مش على المستوى.',
      'why.2.t': 'شفافية في حالة العربية', 'why.2.d': 'بنفحص العربية ونقولك كل حاجة فيها قبل ما تشتري — مفيش مفاجآت بعد كده.',
      'why.3.t': 'تجربة تليق بيك', 'why.3.d': 'من أول اتصال لحد ما تستلم، بتتعامل مع ناس بتسمعك وبتحترم وقتك.',
      'visit.label': 'مكان المعرض', 'visit.title': 'تعالى شوفها بنفسك',
      'visit.dir': 'الاتجاهات على الخريطة', 'visit.call': 'اتصل', 'visit.mapBtn': 'افتح الخريطة',
      'ftr.contact': 'تواصل', 'ftr.wa': 'واتساب على 01224688008', 'ftr.loc': 'المعرض', 'ftr.dir': 'الاتجاهات',
      'ftr.links': 'روابط',
      'menu.title': 'القائمة',
      'form.title': 'بيع عربيتك معانا',
      'form.name': 'الاسم', 'form.phone': 'رقم الموبايل', 'form.car': 'ماركة وموديل العربية',
      'form.year': 'سنة الصنع', 'form.km': 'الكيلومترات', 'form.notes': 'تفاصيل إضافية',
      'form.photos': 'صور العربية (اختياري)', 'form.photosHint': 'لحد ٦ صور', 'form.choose': 'اختار صور',
      'form.submit': 'ابعت على واتساب',
      'form.note': 'الرسالة بتتجهز وبتفتح واتساب المعرض جاهزة للإرسال.',
      'form.err': 'كمّل الاسم والموبايل وبيانات العربية الأول.',
      'form.sending': 'جاري تجهيز الرسالة…',
      'bar.call': 'اتصال', 'bar.wa': 'واتساب',
      'credit': 'صورة الهيرو: {name} — {license}'
    },
    en: {
      'a11y.skip': 'Skip to content',
      'nav.cars': 'Cars', 'nav.contact': 'Contact', 'nav.sell': 'Sell your car', 'nav.visit': 'Location',
      'hero.eyebrow': 'Metwaly Motors — Awlad Saqr',
      'hero.title': 'YOUR NEXT CAR<br>STARTS HERE',
      'pillars.a': 'Quality', 'pillars.b': 'Trust', 'pillars.c': 'Transparency',
      'hero.cta1': 'Chat on WhatsApp', 'hero.cta2': 'See the cars',
      'viewer.chip': '360° VIEW — COMING SOON',
      'hero.scroll': 'Scroll',
      'contact.label': 'Get in touch',
      'contact.title': 'Pick what works for you',
      'contact.call.t': 'Call our showroom', 'contact.call.d': 'Straight to the showroom',
      'contact.wa.t': 'Chat with us', 'contact.wa.d': 'Quick answers on WhatsApp',
      'contact.fb.t': 'Our Facebook page', 'contact.fb.d': 'Latest cars and photos',
      'contact.loc.t': 'Visit our showroom', 'contact.loc.d': 'Open directions on the map',
      'cars.label': 'Inventory', 'cars.title': 'Explore our collection',
      'cars.sub': 'Hand-picked cars, with the full condition spelled out before you buy.',
      'cars.more': 'The stock changes often. Tell us what you are after and we will keep it in mind.',
      'cars.moreBtn': 'Tell us what you need',
      'cars.empty': 'No cars listed right now. Message us and we will let you know as soon as something fits.',
      'car.available': 'Available now',
      'car.year': 'Year', 'car.km': 'km', 'car.gear': 'Gearbox', 'car.color': 'Colour',
      'car.priceOn': 'Price on WhatsApp',
      'car.details': 'View details', 'car.ask': 'Ask on WhatsApp',
      'car.specs': 'Specs and condition',
      'car.note': 'Prices and details are confirmed on WhatsApp before anything is agreed.',
      'sell.label': 'Sell your car', 'sell.title': 'Thinking about selling your car?',
      'sell.sub': 'Let us help you find the right buyer.',
      'sell.cta': 'Sell your car with us',
      'why.label': 'Why Metwaly Motors', 'why.title': 'The details that matter',
      'why.1.t': 'Carefully selected cars', 'why.1.d': 'We pick every car ourselves and turn down anything that is not up to standard.',
      'why.2.t': 'Transparency in vehicle condition', 'why.2.d': 'We inspect the car and tell you everything before you buy. No surprises afterwards.',
      'why.3.t': 'A trustworthy experience', 'why.3.d': 'From the first call to handover, you deal with people who listen and respect your time.',
      'visit.label': 'Showroom', 'visit.title': 'Come see it yourself',
      'visit.dir': 'Get directions', 'visit.call': 'Call', 'visit.mapBtn': 'Open the map',
      'ftr.contact': 'Contact', 'ftr.wa': 'WhatsApp 01224688008', 'ftr.loc': 'Showroom', 'ftr.dir': 'Directions',
      'ftr.links': 'Links',
      'menu.title': 'Menu',
      'form.title': 'Sell your car with us',
      'form.name': 'Name', 'form.phone': 'Mobile number', 'form.car': 'Make and model',
      'form.year': 'Year', 'form.km': 'Mileage', 'form.notes': 'More details',
      'form.photos': 'Car photos (optional)', 'form.photosHint': 'Up to 6 photos', 'form.choose': 'Choose photos',
      'form.submit': 'Send on WhatsApp',
      'form.note': 'The message is prepared and opens the showroom WhatsApp, ready to send.',
      'form.err': 'Fill in your name, mobile and the car details first.',
      'form.sending': 'Preparing the message…',
      'bar.call': 'Call', 'bar.wa': 'WhatsApp',
      'credit': 'Hero photo: {name} — {license}'
    }
  };
  function t(key) { return (I18N[LANG] && I18N[LANG][key]) || (I18N.ar[key] || key); }
  function pick(v) {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    return v[LANG] || v.ar || v.en || '';
  }
  function fmtNum(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function waLink(text) { return 'https://wa.me/' + (S.whatsapp || '') + '?text=' + encodeURIComponent(text || ''); }
  function telLink(num) { return 'tel:' + String(num || '').replace(/\s+/g, ''); }
  function waMsg(kind, vars) {
    var m = (CFG.waMessage && CFG.waMessage[kind]) || {};
    var s = pick(m) || '';
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  }

  /* ---------------- i18n apply ---------------- */
  function applyLang() {
    document.documentElement.lang = LANG;
    document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.className = LANG === 'en' ? 'is-en' : '';
    $$('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n'), v = t(k);
      if (v.indexOf('<br>') > -1) el.innerHTML = v; else el.textContent = v;
    });
    var lb = $('[data-lang-label]'); if (lb) lb.textContent = LANG === 'ar' ? 'EN' : 'ع';
    document.title = LANG === 'ar' ? 'المتولي موتورز | عربيتك الجاية تبدأ من هنا' : 'Metwaly Motors | Your next car starts here';
  }

  /* ---------------- contact cards ---------------- */
  function icon(name) {
    var d = {
      phone: '<path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 006 6l1.5-2 4 1.5v3a2 2 0 01-2.2 2A16.5 16.5 0 014.5 5.7 2 2 0 016.5 3.5z"/>',
      wa: '<path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm5.3 14.1c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .1-1.7-.1a12 12 0 01-5.9-5.2c-.4-.7-.8-1.6-.8-2.4 0-.8.4-1.4.8-1.8.2-.2.4-.3.6-.3h.5c.2 0 .4 0 .6.4l.8 1.9c.1.2 0 .4-.1.6l-.4.5c-.1.2-.3.3-.1.6a8.4 8.4 0 003.7 3.2c.3.1.5.1.7-.1l.8-.9c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.2.4.4 0 .2 0 .8-.1 1.2z"/>',
      fb: '<path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.25-1.5 1.55-1.5H16.7V4.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V14h2.7v8z"/>',
      pin: '<path d="M12 21s7-5.6 7-11a7 7 0 10-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.6" fill="none" stroke="currentColor" stroke-width="1.6"/>'
    };
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (d[name] || '') + '</svg>';
  }
  function renderContact() {
    var box = $('#contactCards'); if (!box) return;
    var items = [
      { cls: 'card--call', ic: 'phone', href: telLink(S.phone), t: t('contact.call.t'), d: S.phone, ext: false },
      { cls: 'card--wa', ic: 'wa', href: waLink(waMsg('general')), t: t('contact.wa.t'), d: S.phone, ext: true },
      { cls: 'card--fb', ic: 'fb', href: S.facebook || '', t: t('contact.fb.t'), d: LANG === 'ar' ? 'Facebook' : 'Facebook', ext: true, skipIfEmpty: true },
      { cls: 'card--loc', ic: 'pin', href: S.mapsLink || '', t: t('contact.loc.t'), d: pick(S.address), ext: true }
    ];
    box.innerHTML = items.filter(function (it) { return !(it.skipIfEmpty && !it.href); }).map(function (it) {
      return '<a class="card ' + it.cls + '" href="' + esc(it.href) + '"' + (it.ext ? ' target="_blank" rel="noopener"' : '') + '>' +
        '<span class="card__ico card__ico--line">' + icon(it.ic) + '</span>' +
        '<span class="card__txt"><span class="card__t">' + esc(it.t) + '</span><span class="card__d">' + esc(it.d) + '</span></span>' +
        '<span class="card__arrow"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></span>' +
        '</a>';
    }).join('');
  }

  /* ---------------- cars ---------------- */
  function availableCars() {
    return (CFG.cars || []).filter(function (c) { return c && c.status !== 'sold'; });
  }
  function renderCars() {
    var grid = $('#carsGrid'), more = $('#carsMore'); if (!grid) return;
    var cars = availableCars();
    grid.classList.toggle('grid--single', cars.length === 1);
    if (!cars.length) {
      grid.innerHTML = '<p class="cars__empty">' + esc(t('cars.empty')) + '</p>';
      return;
    }
    grid.innerHTML = cars.map(function (c, i) {
      var price = (c.price == null || c.price === '') ? esc(t('car.priceOn')) : fmtNum(c.price) + ' <span>EGP</span>';
      var photo = (c.photos && c.photos[0]) || '';
      return '<article class="car">' +
        '<div class="car__media">' + (photo ? '<img src="' + esc(photo) + '" alt="' + esc(pick(c.name)) + '" loading="' + (i === 0 ? 'eager' : 'lazy') + '" decoding="async" width="619" height="1100">' : '') +
        '<span class="car__badge"><i></i>' + esc(t('car.available')) + '</span></div>' +
        '<div class="car__body">' +
        '<div><h3 class="car__name">' + esc(pick(c.name)) + '</h3><p class="car__trim">' + esc(pick(c.trim)) + '</p></div>' +
        '<div class="chips">' +
        '<span class="chip">' + esc(t('car.year')) + ' ' + esc(c.year) + '</span>' +
        (c.km ? '<span class="chip">' + esc(fmtNum(c.km)) + ' ' + esc(t('car.km')) + '</span>' : '') +
        (c.gearbox ? '<span class="chip">' + esc(pick(c.gearbox)) + '</span>' : '') +
        (c.color ? '<span class="chip">' + esc(pick(c.color)) + '</span>' : '') +
        '</div>' +
        '<p class="car__price"><b>' + price + '</b></p>' +
        '<div class="car__act">' +
        '<button class="btn btn--ghost" type="button" data-car="' + i + '">' + esc(t('car.details')) + '</button>' +
        '<a class="btn btn--primary" target="_blank" rel="noopener" href="' + esc(waLink(waMsg('car', { car: pick(c.name), year: c.year }))) + '">' + esc(t('car.ask')) + '</a>' +
        '</div></div></article>';
    }).join('');
    $$('[data-car]', grid).forEach(function (b) {
      b.addEventListener('click', function () { openCar(availableCars()[+b.getAttribute('data-car')]); });
    });
    if (more) more.hidden = false;
  }
  function openCar(c) {
    if (!c) return;
    var body = $('#carModalBody');
    var price = (c.price == null || c.price === '') ? esc(t('car.priceOn')) : fmtNum(c.price) + ' EGP';
    var photos = (c.photos || []).map(function (p, i) {
      return '<img src="' + esc(p) + '" alt="' + esc(pick(c.name)) + ' — ' + (i + 1) + '" loading="lazy" decoding="async">';
    }).join('');
    var specs = (c.specs && (c.specs[LANG] || c.specs.ar)) || [];
    body.innerHTML =
      '<div class="cm__gallery">' + photos + '</div>' +
      '<h3 class="cm__name">' + esc(pick(c.name)) + '</h3>' +
      '<p class="cm__trim">' + esc(pick(c.trim)) + '</p>' +
      '<div class="chips cm__chips">' +
      '<span class="chip">' + esc(t('car.year')) + ' ' + esc(c.year) + '</span>' +
      (c.km ? '<span class="chip">' + esc(fmtNum(c.km)) + ' ' + esc(t('car.km')) + '</span>' : '') +
      (c.gearbox ? '<span class="chip">' + esc(pick(c.gearbox)) + '</span>' : '') +
      (c.color ? '<span class="chip">' + esc(pick(c.color)) + '</span>' : '') +
      '</div>' +
      '<p class="cm__price">' + price + '</p>' +
      (specs.length ? '<ul class="cm__specs">' + specs.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' : '') +
      '<div class="cm__act">' +
      '<a class="btn btn--primary" target="_blank" rel="noopener" href="' + esc(waLink(waMsg('car', { car: pick(c.name), year: c.year }))) + '">' + esc(t('car.ask')) + '</a>' +
      '<a class="btn btn--ghost" href="' + esc(telLink(S.phone)) + '">' + esc(t('visit.call')) + '</a>' +
      '</div><p class="cm__note">' + esc(t('car.note')) + '</p>';
    openSheet('#carModal');
  }

  /* ---------------- visit + footer ---------------- */
  function renderStatic() {
    var addr = pick(S.address);
    ['#visitAddr', '#ftrAddr'].forEach(function (sel) { var el = $(sel); if (el) el.textContent = addr; });
    var phones = (S.phones && S.phones.length ? S.phones : [S.phone]).filter(Boolean);
    var vp = $('#visitPhones');
    if (vp) vp.innerHTML = phones.map(function (p) {
      return '<a href="' + esc(telLink(p)) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 006 6l1.5-2 4 1.5v3a2 2 0 01-2.2 2A16.5 16.5 0 014.5 5.7 2 2 0 016.5 3.5z"/></svg>' + esc(p) + '</a>';
    }).join('');
    var fp = $('#ftrPhones');
    if (fp) fp.innerHTML = phones.map(function (p) { return '<a href="' + esc(telLink(p)) + '">' + esc(p) + '</a>'; }).join('');
    ['#visitDir', '#ftrDir'].forEach(function (sel) { var el = $(sel); if (el) el.href = S.mapsLink || '#'; });
    ['#visitCall', '#barCall'].forEach(function (sel) { var el = $(sel); if (el) el.href = telLink(S.phone); });
    ['#heroWa', '#barWa', '#ftrWa', '#carsWa'].forEach(function (sel) {
      var el = $(sel); if (!el) return;
      el.href = waLink(sel === '#carsWa' ? waMsg('general') : waMsg('general'));
    });
    var fb = $('#ftrFb');
    if (fb) { if (S.facebook) { fb.href = S.facebook; fb.hidden = false; } else { fb.hidden = true; } }
    var waLabel = $('#ftrWa');
    if (waLabel && S.phone) waLabel.textContent = (LANG === 'ar' ? 'واتساب على ' : 'WhatsApp ') + S.phone;
    // hero credit
    var cr = CFG.hero && CFG.hero.credit;
    if (cr) {
      var txt = t('credit').split('{name}').join(cr.name || '').split('{license}').join(cr.licenseLabel || '');
      var html = esc(txt);
      if (cr.url) html = '<a href="' + esc(cr.url) + '" target="_blank" rel="noopener nofollow">' + html + '</a>';
      ['#heroCredit', '#ftrCredit'].forEach(function (sel) { var el = $(sel); if (el) el.innerHTML = html; });
    }
  }

  /* ---------------- 360 viewer ----------------
     Real viewer: loads a frame sequence from config and rotates on drag/touch.
     With no frames configured it stays an honest static presentation (no fake rotation). */
  function pad(n, w) { var s = String(n); while (s.length < w) s = '0' + s; return s; }
  function initViewer() {
    var host = $('#viewer'), box = $('#viewerFrames'), chip = $('#viewerChip'), img = $('#heroImg');
    var v = CFG.viewer || {};
    if (!host || !box) return;
    if (!v.frames || !v.frameCount) return;

    var urls = [], i;
    for (i = 1; i <= v.frameCount; i++) urls.push(v.frames.replace('{n}', pad(i, v.pad || 3)));
    var loaded = 0, ready = false;

    urls.forEach(function (u) {
      var im = new Image();
      im.onload = im.onerror = function () { if (++loaded === urls.length) go(); };
      im.src = u;
    });

    function go() {
      ready = true;
      box.innerHTML = '<img class="frame" src="' + esc(urls[0]) + '" alt="" aria-hidden="true">';
      box.hidden = false;
      if (img) img.style.opacity = '0';
      if (chip) chip.hidden = true;
      host.classList.add('is-live');
      var frame = box.firstChild, cur = 0, target = 0, drag = false, sx = 0, s0 = 0, vel = 0, raf = null, auto = true;

      function set(n) {
        cur = ((n % urls.length) + urls.length) % urls.length;
        frame.src = urls[cur];
      }
      function tick() {
        if (Math.abs(vel) > 0.2) { target += vel; vel *= 0.94; set(Math.round(target)); raf = requestAnimationFrame(tick); }
        else { raf = null; }
      }
      function down(e) {
        drag = true; auto = false; sx = (e.touches ? e.touches[0].clientX : e.clientX); s0 = target;
        host.classList.add('is-grabbing'); if (raf) { cancelAnimationFrame(raf); raf = null; }
      }
      function move(e) {
        if (!drag) return;
        var x = (e.touches ? e.touches[0].clientX : e.clientX);
        var d = (x - sx) * (document.documentElement.dir === 'rtl' ? 1 : -1);
        target = s0 + d / 6; set(Math.round(target));
        if (e.cancelable && e.type === 'touchmove') e.preventDefault();
      }
      function up() {
        if (!drag) return;
        drag = false; host.classList.remove('is-grabbing');
        vel = 0; raf = requestAnimationFrame(tick);
      }
      host.addEventListener('mousedown', down);
      window.addEventListener('mousemove', move);
      window.addEventListener('mouseup', up);
      host.addEventListener('touchstart', down, { passive: true });
      host.addEventListener('touchmove', move, { passive: false });
      host.addEventListener('touchend', up);
      host.setAttribute('tabindex', '0');
      host.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { target -= 1; set(Math.round(target)); }
        if (e.key === 'ArrowRight') { target += 1; set(Math.round(target)); }
      });
      if (v.autoSpin !== false) {
        var n = 0, iv = setInterval(function () {
          if (!auto || n > 26) { clearInterval(iv); return; }
          target += 1; set(Math.round(target)); n++;
        }, 60);
        host.addEventListener('pointerdown', function () { clearInterval(iv); });
      }
    }
  }

  /* ---------------- sheets ---------------- */
  var openSheetEl = null;
  function openSheet(sel) {
    var el = $(sel); if (!el) return;
    el.hidden = false; openSheetEl = el;
    document.body.style.overflow = 'hidden';
    var panel = el.querySelector('.sheet__panel');
    if (panel && panel.focus) setTimeout(function () { try { panel.focus({ preventScroll: true }); } catch (e) {} }, 60);
  }
  function closeSheet() {
    if (!openSheetEl) return;
    openSheetEl.hidden = true; openSheetEl = null;
    document.body.style.overflow = '';
  }

  /* ---------------- sell form ---------------- */
  function initForm() {
    var form = $('#sellForm'); if (!form) return;
    var previews = $('#previews'), err = $('#formErr'), fileInput = form.querySelector('input[type=file]');
    var files = [];
    if (fileInput) fileInput.addEventListener('change', function () {
      files = Array.prototype.slice.call(fileInput.files || []).slice(0, 6);
      var fn = $('#fileName');
      if (fn) fn.textContent = files.length ? (LANG === 'ar' ? files.length + ' صور مختارة' : files.length + ' selected') : t('form.choose');
      previews.innerHTML = '';
      files.forEach(function (f) {
        var u = URL.createObjectURL(f);
        var im = document.createElement('img'); im.src = u; im.alt = '';
        previews.appendChild(im);
      });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = {};
      ['name', 'phone', 'car', 'year', 'km', 'notes'].forEach(function (k) { var el = form.elements[k]; d[k] = el ? el.value.trim() : ''; });
      if (!d.name || !d.phone || !d.car || !d.year) { err.hidden = false; err.textContent = t('form.err'); return; }
      err.hidden = true;
      var L = LANG === 'ar'
        ? ['طلب بيع عربية — المتولي موتورز', 'الاسم: ' + d.name, 'الموبايل: ' + d.phone, 'العربية: ' + d.car, 'سنة الصنع: ' + d.year, 'الكيلومترات: ' + d.km]
        : ['Sell my car — Metwaly Motors', 'Name: ' + d.name, 'Mobile: ' + d.phone, 'Car: ' + d.car, 'Year: ' + d.year, 'Mileage: ' + d.km];
      if (d.notes) L.push((LANG === 'ar' ? 'تفاصيل: ' : 'Details: ') + d.notes);
      var text = L.join('\n');

      if (files.length && navigator.canShare && navigator.canShare({ files: files })) {
        navigator.share({ files: files, text: text }).catch(function () { window.open(waLink(text), '_blank'); });
      } else {
        window.open(waLink(text), '_blank');
      }
      closeSheet();
      form.reset(); previews.innerHTML = ''; files = [];
    });
  }

  /* ---------------- map ---------------- */
  function initMap() {
    var btn = $('#mapLoad'); if (!btn) return;
    btn.addEventListener('click', function () {
      if (!S.lat || !S.lng) { window.open(S.mapsLink || '#', '_blank'); return; }
      var box = $('#mapBox');
      var f = document.createElement('iframe');
      f.src = 'https://www.google.com/maps?q=' + S.lat + ',' + S.lng + '&z=16&output=embed';
      f.loading = 'lazy'; f.title = 'Metwaly Motors — map';
      f.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
      box.innerHTML = ''; box.appendChild(f);
    });
  }

  /* ---------------- chrome: header, reveal, menu ---------------- */
  function initChrome() {
    var hdr = $('#hdr');
    function onScroll() { if (hdr) hdr.classList.toggle('is-solid', window.scrollY > 30); }
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      $$('.reveal').forEach(function (el) { io.observe(el); });
    } else { $$('.reveal').forEach(function (el) { el.classList.add('in'); }); }

    var menuBtn = $('#menuBtn');
    if (menuBtn) menuBtn.addEventListener('click', function () {
      openSheet('#menuSheet'); menuBtn.setAttribute('aria-expanded', 'true');
    });
    $$('[data-close]').forEach(function (el) { el.addEventListener('click', function () { closeSheet(); if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false'); }); });
    $$('#menuSheet a').forEach(function (a) { a.addEventListener('click', function () { closeSheet(); if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false'); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });

    var so = $('#sellOpen'); if (so) so.addEventListener('click', function () { openSheet('#sellModal'); });

    var lb = $('#langBtn');
    if (lb) lb.addEventListener('click', function () {
      LANG = LANG === 'ar' ? 'en' : 'ar';
      try { localStorage.setItem('mm-lang', LANG); } catch (e) {}
      renderAll();
      document.dispatchEvent(new Event('mm:lang'));
    });
  }

  /* ---------------- boot ---------------- */
  function renderAll() {
    applyLang();
    renderContact();
    renderCars();
    renderStatic();
  }
  function boot() {
    renderAll();
    initViewer();
    initChrome();
    initForm();
    initMap();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
