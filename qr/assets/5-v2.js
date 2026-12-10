(function () {
  var C = window.MM_CONFIG;
  var LS = 'mm-lang';
  var lang = localStorage.getItem(LS) === 'en' ? 'en' : 'ar';

  var T = {
    ar: {
      'nav.contact': 'تواصل', 'nav.about': 'عن المعرض', 'nav.location': 'مكان المعرض',
      'hero.h1': 'عربيتك الجاية<br>تبدأ من هنا', 'hero.drag': 'اسحب للدوران',
      'brand.tagline': 'جودة | ثقة | شفافية',
      'c.call.t': 'اتصل بينا', 'c.call.s': 'كلّم فريق المعرض',
      'c.wa.t': 'واتساب', 'c.wa.s': 'ابعتلنا دلوقتي',
      'c.fb.t': 'فيسبوك', 'c.fb.s': 'تابع صفحتنا',
      'c.ig.t': 'انستجرام', 'c.ig.s': 'تابعنا',
      'c.tt.t': 'تيك توك', 'c.tt.s': 'شوف فيديوهاتنا',
      'c.yt.t': 'يوتيوب', 'c.yt.s': 'شوف قناتنا',
      'loc.title': 'مكان المعرض', 'loc.sub': 'خُد الاتجاهات',
      'about.title': 'عن المتولي موتورز', 'about.more': 'اعرف أكثر',
      'feat.1': 'عربيات مختارة بعناية', 'feat.2': 'تعاملات شفافة', 'feat.3': 'خدمة عملاء استثنائية',
      'ftr.rights': 'كل الحقوق محفوظة.', 'ftr.call': 'اتصل بينا', 'ftr.wa': 'واتساب', 'ftr.loc': 'مكان المعرض'
    },
    en: {
      'nav.contact': 'Contact', 'nav.about': 'About', 'nav.location': 'Location',
      'hero.h1': 'YOUR NEXT CAR<br>STARTS HERE', 'hero.drag': 'Drag to rotate',
      'brand.tagline': 'Quality | Trust | Transparency',
      'c.call.t': 'Call Us', 'c.call.s': 'Speak with our team',
      'c.wa.t': 'WhatsApp', 'c.wa.s': 'Chat with us',
      'c.fb.t': 'Facebook', 'c.fb.s': 'Follow our page',
      'c.ig.t': 'Instagram', 'c.ig.s': 'Follow us',
      'c.tt.t': 'TikTok', 'c.tt.s': 'Watch our videos',
      'c.yt.t': 'YouTube', 'c.yt.s': 'Watch our channel',
      'loc.title': 'Our Showroom Location', 'loc.sub': 'Get Directions',
      'about.title': 'About Metwaly Motors', 'about.more': 'Learn More',
      'feat.1': 'Carefully Selected Cars', 'feat.2': 'Transparent Deals', 'feat.3': 'Exceptional Customer Service',
      'ftr.rights': 'All Rights Reserved.', 'ftr.call': 'Call Us', 'ftr.wa': 'WhatsApp', 'ftr.loc': 'Our Location'
    }
  };
  function t(k) { return (T[lang] && T[lang][k]) || k; }
  function pick(v) { return v && typeof v === 'object' ? (v[lang] || v.ar || v.en || '') : (v || ''); }
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function waLink(msg) { return 'https://wa.me/' + C.whatsapp + (msg ? '?text=' + encodeURIComponent(msg) : ''); }
  function telLink(p) { return 'tel:' + String(p).replace(/\s/g, ''); }

  var IC = {
    call: '<svg viewBox="0 0 24 24"><path d="M6.6 3.5c.7 0 1.3.4 1.6 1l1 2c.3.6.2 1.4-.3 1.9l-.9.9a12 12 0 0 0 5.7 5.7l.9-.9c.5-.5 1.3-.6 1.9-.3l2 1c.6.3 1 .9 1 1.6v2.1c0 1-.8 1.9-1.9 1.8C10.4 19.8 4.2 13.6 3.6 6.4 3.5 5.4 4.3 4.6 5.3 4.6h1.3Z"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M12 2.6a9.3 9.3 0 0 0-8 14.1L2.6 21.4l4.8-1.3A9.3 9.3 0 1 0 12 2.6Zm0 1.7a7.6 7.6 0 0 1 0 15.2 7.5 7.5 0 0 1-3.8-1l-.4-.2-2.7.7.7-2.6-.2-.4A7.6 7.6 0 0 1 12 4.3Zm-3 3.6c-.2 0-.5.1-.7.3-.3.3-.7.7-.7 1.5s.6 1.7 1 2.2c.5.6 1.9 2.4 4.5 3.2 2.1.7 2.5.5 3 .5.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.9-.4c-.4-.2-.9-.4-1.1-.5-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1-.6-.2-1.6-.6-2.4-1.4-.6-.6-1-1.2-1.1-1.4-.1-.2 0-.3.1-.4l.5-.6c.1-.2.2-.3.3-.5v-.5l-.7-1.6c-.2-.4-.4-.4-.5-.4h-.4Z"/></svg>',
    fb: '<svg viewBox="0 0 24 24"><path d="M14 9V7.2c0-.7.2-1.2 1.3-1.2H17V3.2c-.3 0-1.2-.1-2.2-.1-2.2 0-3.6 1.3-3.6 3.7V9H9v3h2.2v9H14v-9h2.4l.4-3H14Z"/></svg>',
    ig: '<svg viewBox="0 0 24 24"><rect x="3.6" y="3.6" width="16.8" height="16.8" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1.1"/></svg>',
    tt: '<svg viewBox="0 0 24 24"><path d="M14.2 3h2.6a5.2 5.2 0 0 0 4.1 4v2.6a7.8 7.8 0 0 1-4.2-1.3v6.6a5.9 5.9 0 1 1-5.9-5.9c.3 0 .6 0 .9.1v2.7a3.2 3.2 0 1 0 2.3 3.1V3Z"/></svg>',
    yt: '<svg viewBox="0 0 24 24"><rect x="2.6" y="5.6" width="18.8" height="12.8" rx="4"/><path d="M10.6 9.4l4.6 2.6-4.6 2.6V9.4Z" class="cut"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>'
  };

  function card(kind, title, sub, href, opts) {
    opts = opts || {};
    var cls = 'card' + (opts.glow ? ' card--glow' : '');
    var inner = '<span class="card__ic card__ic--' + kind + '">' + IC[kind] + '</span>' +
      '<span class="card__tx"><b>' + esc(title) + '</b><em>' + esc(sub) + '</em></span>';
    return '<a class="' + cls + '" href="' + esc(href) + '"' + (opts.ext ? ' target="_blank" rel="noopener"' : '') + '>' + inner + '</a>';
  }

  function renderCards() {
    var box = $('#cards'); if (!box) return;
    var html = '';
    html += card('call', t('c.call.t'), t('c.call.s'), telLink(C.phones[0]));
    html += card('wa', t('c.wa.t'), t('c.wa.s'), waLink(lang === 'ar' ? 'السلام عليكم، وصلت لموقع المتولي موتورز وعايز أعرف أكتر.' : 'Hello Metwaly Motors, I found your site and would like to know more.'), { glow: true, ext: true });
    if (C.socials.facebook) html += card('fb', t('c.fb.t'), t('c.fb.s'), C.socials.facebook, { ext: true });
    if (C.socials.instagram) html += card('ig', t('c.ig.t'), t('c.ig.s'), C.socials.instagram, { ext: true });
    if (C.socials.tiktok) html += card('tt', t('c.tt.t'), t('c.tt.s'), C.socials.tiktok, { ext: true });
    if (C.socials.youtube) html += card('yt', t('c.yt.t'), t('c.yt.s'), C.socials.youtube, { ext: true });
    box.innerHTML = html;
    var lb = $('#locBar'); if (lb) { lb.href = C.location.mapsLink; lb.target = '_blank'; lb.rel = 'noopener'; }
    var fs = $('#ftrSocial');
    if (fs) {
      var s = '';
      if (C.socials.facebook) s += '<a href="' + esc(C.socials.facebook) + '" target="_blank" rel="noopener" aria-label="Facebook">' + IC.fb + '</a>';
      if (C.socials.instagram) s += '<a href="' + esc(C.socials.instagram) + '" target="_blank" rel="noopener" aria-label="Instagram">' + IC.ig + '</a>';
      if (C.socials.tiktok) s += '<a href="' + esc(C.socials.tiktok) + '" target="_blank" rel="noopener" aria-label="TikTok">' + IC.tt + '</a>';
      if (C.socials.youtube) s += '<a href="' + esc(C.socials.youtube) + '" target="_blank" rel="noopener" aria-label="YouTube">' + IC.yt + '</a>';
      fs.innerHTML = s; fs.hidden = !s;
    }
    var fl = $('#ftrLinks');
    if (fl) fl.innerHTML =
      '<a href="' + esc(telLink(C.phones[0])) + '"><span>' + IC.call + '</span>' + esc(t('ftr.call')) + '</a>' +
      '<a href="' + esc(waLink('')) + '" target="_blank" rel="noopener"><span>' + IC.wa + '</span>' + esc(t('ftr.wa')) + '</a>' +
      '<a href="' + esc(C.location.mapsLink) + '" target="_blank" rel="noopener"><span>' + IC.pin + '</span>' + esc(t('ftr.loc')) + '</a>';
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.classList.toggle('is-en', lang === 'en');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'));
      if (v.indexOf('<br>') > -1) el.innerHTML = v; else el.textContent = v;
    });
    var p = $('#aboutP'); if (p) p.textContent = pick(C.about.paragraph);
    var btn = $('#langBtn'); if (btn) { btn.classList.toggle('is-en', lang === 'en'); }
    var im = $('#stageImg');
    if (im) im.src = (window.innerWidth < 760 && C.hero.imageMobile) ? C.hero.imageMobile : C.hero.image;
    var r = $('.stage__refl img'); if (r) r.src = im ? im.src : r.src;
    document.title = lang === 'ar' ? 'المتولي موتورز | عربيتك الجاية تبدأ من هنا' : 'Metwaly Motors | Your next car starts here';
    renderCards();
  }

  function initViewer() {
    var v = C.viewer || {};
    var stage = $('#stage');
    if (!stage) return;
    if (!v.frames || !v.frameCount) { stage.classList.add('stage--no360'); return; }
    var imgs = [];
    for (var i = 1; i <= v.frameCount; i++) {
      imgs.push(v.frames.replace('{n}', String(i).padStart(v.pad || 3, '0')));
    }
    var pre = new Image(); var loaded = 0;
    imgs.forEach(function (src, idx) {
      var im = new Image(); im.onload = function () { if (++loaded === imgs.length) stage.classList.add('stage--ready'); };
      im.src = src; imgs[idx] = src;
    });
    var img = $('#stageImg'); var cur = 0, dragging = false, startX = 0, startFrame = 0;
    function show(i) { cur = (i + imgs.length) % imgs.length; img.src = imgs[cur]; }
    function down(e) { dragging = true; startX = (e.touches ? e.touches[0].clientX : e.clientX); startFrame = cur; stage.classList.add('is-drag'); }
    function move(e) {
      if (!dragging) return;
      var x = (e.touches ? e.touches[0].clientX : e.clientX);
      var step = Math.round((x - startX) / 8);
      show(startFrame + step);
      if (e.cancelable) e.preventDefault();
    }
    function up() { dragging = false; stage.classList.remove('is-drag'); }
    stage.addEventListener('mousedown', down); window.addEventListener('mousemove', move); window.addEventListener('mouseup', up);
    stage.addEventListener('touchstart', down, { passive: true }); stage.addEventListener('touchmove', move, { passive: false }); stage.addEventListener('touchend', up);
    stage.setAttribute('tabindex', '0');
    stage.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(cur + 1);
      if (e.key === 'ArrowRight') show(cur - 1);
    });
  }

  function initMenu() {
    var b = $('#menuBtn'), m = $('#menu');
    if (!b || !m) return;
    b.addEventListener('click', function () {
      var open = m.hasAttribute('hidden');
      if (open) m.removeAttribute('hidden'); else m.setAttribute('hidden', '');
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      b.classList.toggle('is-open', open);
    });
    m.addEventListener('click', function (e) { if (e.target.tagName === 'A') { m.setAttribute('hidden', ''); b.classList.remove('is-open'); b.setAttribute('aria-expanded', 'false'); } });
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyLang();
    initViewer();
    initMenu();
    var lb = $('#langBtn');
    if (lb) lb.addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      localStorage.setItem(LS, lang);
      applyLang();
    });
  });
})();
