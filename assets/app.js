/* ===========================================================
   Barbaric — lógica compartida
   i18n ES/EN, nav móvil, abierto/cerrado, WhatsApp, carta,
   galería/lightbox, reveal, mapa con consentimiento.
   =========================================================== */
(function () {
  'use strict';

  var PHONE = '+34607554921';
  var WA = '34607554921';
  var INSTAGRAM = 'https://www.instagram.com/barbaric.ptx/';
  var THEFORK = 'https://widget.thefork.com/es/d3dd6805-f2de-4cf3-9fc5-17adaba8cf93/homepage/f3ede207-afe4-4458-b092-6d1ceaeb86ad';
  var GMAPS_URL = 'https://www.google.com/maps?cid=3468230175916507312';

  /* Horario real (0=domingo … 6=sábado). Fuente: Instagram @barbaric.ptx ("M - S 20:00/00:00")
     confirmado con Google Maps (miércoles 20:00–24:00). Cerrado domingo y lunes. */
  var HORARIO = {
    0: [],
    1: [],
    2: [['20:00', '24:00']],
    3: [['20:00', '24:00']],
    4: [['20:00', '24:00']],
    5: [['20:00', '24:00']],
    6: [['20:00', '24:00']]
  };

  /* ---------------- i18n ---------------- */
  var DICT = {
    es: {
      'nav.inicio': 'Inicio', 'nav.carta': 'Carta', 'nav.galeria': 'Galería',
      'nav.resenas': 'Reseñas', 'nav.contacto': 'Contacto',
      'cta.carta': 'Ver la carta', 'cta.reservar': 'Reservar', 'cta.wa': 'WhatsApp',
      'cta.llamar': 'Llamar', 'cta.comollegar': 'Cómo llegar', 'cta.verResenas': 'Ver reseñas',
      'cta.verGaleria': 'Ver la galería', 'cta.verCarta': 'Ver la carta completa',

      'hero.kicker': 'Bar de vinos naturales · Valencia',
      'hero.sub': 'Cocina de mercado con guiños asiáticos y mexicanos, y una selección de vinos naturales curada al detalle. Barra abierta con o sin reserva.',

      'home.v1.n': 'Cocina de mercado', 'home.v1.p': 'Carta corta que cambia cada mes según la compra del día.',
      'home.v2.n': 'Vinos naturales', 'home.v2.p': 'Selección propia de pequeños productores, sin química de más.',
      'home.v3.n': 'Barra abierta', 'home.v3.p': 'Con reserva o walk-in, de martes a sábado.',

      'home.dishes.kick': 'De la cocina', 'home.dishes.title': 'Algunos platos de la casa',
      'home.dishes.d1': 'De la barra', 'home.dishes.d2': 'Cocina de brasa',
      'home.dishes.d3': 'Producto de mercado', 'home.dishes.d4': 'Brasa y fuego',
      'home.dishes.d5': 'De temporada', 'home.dishes.d6': 'Dulce de la casa',

      'home.rev.kick': 'Valoración', 'home.rev.title': 'Lo que dicen en Google',
      'home.rev.count': 'en Google Maps',

      'home.loc.kick': 'Dónde estamos', 'home.loc.title': 'Te esperamos en Jesús, Valencia',
      'home.loc.text': 'Calle de Santander, 8. Reserva por teléfono, WhatsApp o TheFork.',

      'page.carta.title': 'Nuestra carta', 'page.carta.sub': 'Cocina de mercado. Elige una categoría.',
      'carta.note': 'Precios con IVA incluido. La carta es de mercado y puede cambiar según temporada y disponibilidad; los vinos se confirman en la barra del día.',
      'carta.tab.all': 'Todo',

      'page.galeria.title': 'Galería', 'page.galeria.sub': 'El local, la barra y nuestros platos.',
      'page.resenas.title': 'Reseñas', 'page.resenas.sub': 'Nuestra valoración real en Google Maps.',
      'resenas.gmaps': 'Ver reseñas en Google Maps',
      'resenas.honest': 'Google no permite mostrar aquí el texto de las reseñas individuales sin iniciar sesión. Puedes leerlas todas en el enlace de arriba.',
      'press.kick': 'En prensa', 'press.text': 'La guía gastronómica Ojo al Plato describe una comida en Barbaric como una sucesión de sorpresas, plato a plato.',

      'page.contacto.title': 'Contacto', 'page.contacto.sub': 'Dónde encontrarnos, horario y reservas.',
      'contacto.datos': 'Datos de contacto', 'contacto.dir': 'Dirección', 'contacto.tel': 'Teléfono',
      'contacto.ig': 'Instagram', 'contacto.horario': 'Horario',
      'contacto.mapaTxt': 'El mapa se carga desde Google Maps. Al activarlo aceptas sus cookies.',
      'contacto.verMapa': 'Ver el mapa',
      'reserva.title': 'Reserva tu mesa', 'reserva.sub': 'Gestionamos las reservas a través de TheFork. También puedes escribirnos por WhatsApp o venir sin reserva.',
      'reserva.cta': 'Reservar en TheFork', 'reserva.ctaTab': 'Abrir en una pestaña nueva',
      'reserva.fallback': 'Si el formulario no aparece, hay que autorizar este dominio en TheFork Manager (Configuración → Módulo de reservas → Homepage). Mientras tanto, reserva con el botón de arriba.',

      'status.open': 'Abierto ahora', 'status.closeAt': 'Abierto · cierra a las {h}',
      'status.closed': 'Cerrado', 'status.opensToday': 'Cerrado · abre hoy a las {h}',
      'status.opensTomorrow': 'Cerrado · abre mañana a las {h}', 'status.opensDay': 'Cerrado · abre {d} a las {h}',

      'foot.tagline': 'Bar de vinos naturales y cocina de mercado en el barrio de Jesús, Valencia.',
      'foot.visit': 'Visítanos', 'foot.menu': 'Navegación', 'foot.legal': 'Datos legales (NIF / razón social) pendientes antes de publicar.',
      'days.long': ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
      'days.tbl': ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
      'closedWord': 'Cerrado'
    },
    en: {
      'nav.inicio': 'Home', 'nav.carta': 'Menu', 'nav.galeria': 'Gallery',
      'nav.resenas': 'Reviews', 'nav.contacto': 'Contact',
      'cta.carta': 'View the menu', 'cta.reservar': 'Reserve', 'cta.wa': 'WhatsApp',
      'cta.llamar': 'Call', 'cta.comollegar': 'Get directions', 'cta.verResenas': 'Read reviews',
      'cta.verGaleria': 'View the gallery', 'cta.verCarta': 'See the full menu',

      'hero.kicker': 'Natural wine bar · Valencia',
      'hero.sub': 'Market-driven cooking with Asian and Mexican touches, and a carefully curated natural wine list. Open bar, with or without a booking.',

      'home.v1.n': 'Market cooking', 'home.v1.p': 'A short menu that changes every month with the daily market.',
      'home.v2.n': 'Natural wines', 'home.v2.p': 'Our own selection from small producers, with minimal intervention.',
      'home.v3.n': 'Open bar', 'home.v3.p': 'With a booking or walk-in, Tuesday to Saturday.',

      'home.dishes.kick': 'From the kitchen', 'home.dishes.title': 'A few house dishes',
      'home.dishes.d1': 'From the bar', 'home.dishes.d2': 'Wood-fire cooking',
      'home.dishes.d3': 'Market produce', 'home.dishes.d4': 'Fire and embers',
      'home.dishes.d5': 'Seasonal picks', 'home.dishes.d6': 'House dessert',

      'home.rev.kick': 'Rating', 'home.rev.title': 'What people say on Google',
      'home.rev.count': 'on Google Maps',

      'home.loc.kick': 'Where we are', 'home.loc.title': 'We are waiting for you in Jesús, Valencia',
      'home.loc.text': 'Calle de Santander, 8. Book by phone, WhatsApp or TheFork.',

      'page.carta.title': 'Our menu', 'page.carta.sub': 'Market-driven cooking. Pick a category.',
      'carta.note': 'Prices include VAT. The menu follows the market and may change with the season and availability; wines are confirmed at the daily bar list.',
      'carta.tab.all': 'All',

      'page.galeria.title': 'Gallery', 'page.galeria.sub': 'The venue, the bar and our dishes.',
      'page.resenas.title': 'Reviews', 'page.resenas.sub': 'Our real rating on Google Maps.',
      'resenas.gmaps': 'See reviews on Google Maps',
      'resenas.honest': 'Google does not allow us to display individual review text here without signing in. You can read them all at the link above.',
      'press.kick': 'In the press', 'press.text': 'Food guide Ojo al Plato describes a meal at Barbaric as a string of surprises, dish after dish.',

      'page.contacto.title': 'Contact', 'page.contacto.sub': 'Where to find us, opening hours and bookings.',
      'contacto.datos': 'Contact details', 'contacto.dir': 'Address', 'contacto.tel': 'Phone',
      'contacto.ig': 'Instagram', 'contacto.horario': 'Opening hours',
      'contacto.mapaTxt': 'The map loads from Google Maps. By enabling it you accept its cookies.',
      'contacto.verMapa': 'Show the map',
      'reserva.title': 'Book your table', 'reserva.sub': 'We manage bookings through TheFork. You can also write to us on WhatsApp or just walk in.',
      'reserva.cta': 'Book on TheFork', 'reserva.ctaTab': 'Open in a new tab',
      'reserva.fallback': "If the form doesn't appear, this domain needs to be authorised in TheFork Manager (Settings → Booking module → Homepage). Meanwhile, book with the button above.",

      'status.open': 'Open now', 'status.closeAt': 'Open · closes at {h}',
      'status.closed': 'Closed', 'status.opensToday': 'Closed · opens today at {h}',
      'status.opensTomorrow': 'Closed · opens tomorrow at {h}', 'status.opensDay': 'Closed · opens {d} at {h}',

      'foot.tagline': 'Natural wine bar and market cooking in the Jesús neighbourhood, Valencia.',
      'foot.visit': 'Visit us', 'foot.menu': 'Navigation', 'foot.legal': 'Legal details (tax ID / company name) pending before going live.',
      'days.long': ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      'days.tbl': ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      'closedWord': 'Closed'
    }
  };

  /* -------- CARTA (carta real del local, foto del PDF facilitada por el cliente, IVA incluido) -------- */
  var MENU = [
    { cat: 'entrantes', es: 'Entrantes', en: 'Starters', items: [
      { es: ['Pan', ''], en: ['Bread', ''], price: '2,5€' },
      { es: ['Pan y mantequilla de la semana', ''], en: ["Bread and this week's butter", ''], price: '6€' },
      { es: ['Aceitunas ahumadas aliñadas', ''], en: ['Smoked, dressed olives', ''], price: '3€' },
      { es: ['Ostra frita', 'Mango, tamarindo y Carolina Reaper.'], en: ['Fried oyster', 'Mango, tamarind and Carolina Reaper.'], price: '5€' },
      { es: ['Flor de calabacín frita', 'Espinaca-ricotta y garum.'], en: ['Fried courgette flower', 'Spinach-ricotta and garum.'], price: '4,5€' },
      { es: ['Lengua en escabeche', 'Hinojo y napicol.'], en: ['Pickled tongue', 'Fennel and napicol.'], price: '8€' }
    ]},
    { cat: 'platos', es: 'Platos', en: 'Mains', items: [
      { es: ['Flatbread', 'XO de conejo y alficoz encurtido.'], en: ['Flatbread', 'Rabbit XO sauce and pickled alficoz cucumber.'], price: '16€' },
      { es: ['Tatin de endibia', 'Con crème fraîche.'], en: ['Endive tatin', 'With crème fraîche.'], price: '16€' },
      { es: ['Köfta de cordero', 'Labneh y pimiento encurtido.'], en: ['Lamb köfta', 'Labneh and pickled pepper.'], price: '18€' },
      { es: ['Ventresca de atún', 'Berenjena frita y charcutiere.'], en: ['Tuna belly', 'Fried aubergine and charcutière sauce.'], price: '27€' },
      { es: ['Clóchinas', 'Vin jaune, cacahuetes y mayo.'], en: ['Clóchinas mussels', 'Vin jaune, peanuts and mayo.'], price: '17€' },
      { es: ['Piombi carbonata', ''], en: ['Piombi carbonata', ''], price: '16€' }
    ]},
    { cat: 'dulces', es: 'Dulces', en: 'Desserts', items: [
      { es: ['Helado de leche ahumada', 'Fresas y saúco.'], en: ['Smoked milk ice cream', 'Strawberries and elderflower.'], price: '7,5€' },
      { es: ['Gofre de zanahoria', 'Chocolate chipotle, nata de jengibre y caramelo shiokoji.'], en: ['Carrot waffle', 'Chipotle chocolate, ginger cream and shiokoji caramel.'], price: '8€' }
    ]},
    { cat: 'vinos', es: 'Vinos naturales', en: 'Natural wines', items: [
      { es: ['Vinos naturales de pequeños productores', 'España, Francia y algo más.'], en: ['Natural wines from small producers', 'Spain, France and beyond.'] },
      { es: ['Vermut rojo de la casa', 'Elaboración propia.'], en: ['House red vermouth', 'Own recipe.'] },
      { es: ['Copas y botellas', 'La selección cambia según la barra del día.'], en: ['By the glass or bottle', 'The selection changes with the daily bar list.'] }
    ]}
  ];

  /* -------- GALERÍA (fotos reales de Google Maps e Instagram @barbaric.ptx) -------- */
  var GALLERY = [
    { file: 'fachada-local', alt: 'Fachada y entrada de Barbaric' },
    { file: 'mural-barbaric', alt: 'Mural Barbaric en el comedor' },
    { file: 'vino-decantado', alt: 'Vino decantado en sala' },
    { file: 'chef-cocina', alt: 'El chef en la cocina de Barbaric' },
    { file: 'estanteria-vinos', alt: 'Estantería con botellas de vino natural' },
    { file: 'vinos-calle', alt: 'Selección de vinos naturales' },
    { file: 'tartara-emplatado', alt: 'Emplatado de tartar en la barra' },
    { file: 'pollo-frito', alt: 'Pollo frito con patatas' },
    { file: 'sandwich-cebolla', alt: 'Club sándwich con aros de cebolla' },
    { file: 'brasa-habas', alt: 'Habas a la brasa' },
    { file: 'guisantes-caviar', alt: 'Guisantes frescos y caviar' },
    { file: 'ajo-silvestre', alt: 'Ajo silvestre de temporada' },
    { file: 'postre-crema', alt: 'Postre de crema con crumble' },
    { file: 'postre-copa', alt: 'Postre servido en copa' },
    { file: 'copa-vino-mesa', alt: 'Copa de vino blanco en mesa' },
    { file: 'vinos-barra', alt: 'Botellas de vino en la barra' },
    { file: 'vinos-rojo', alt: 'Botellas de vino natural' },
    { file: 'armario-vinos', alt: 'Armario de vinos de Barbaric' },
    { file: 'ambiente-bodega', alt: 'Ambiente de la bodega de Barbaric' },
    { file: 'platos-vintage', alt: 'Vajilla vintage de la casa' },
    { file: 'mesa-cenital', alt: 'Mesa servida vista cenital' },
    { file: 'copas-reserva', alt: 'Copas de vino y tarjeta de reserva' },
    { file: 'nevera-barbaric', alt: 'Nevera de vinos con la marca Barbaric' }
  ];

  /* ---------------- utilidades ---------------- */
  function t(key) {
    var d = DICT[LANG] || DICT.es;
    return (key in d) ? d[key] : key;
  }
  function toMin(s) { var p = s.split(':'); return (+p[0]) * 60 + (+p[1]); }

  var LANG = localStorage.getItem('lang');
  if (!LANG) {
    LANG = (navigator.language || 'es').toLowerCase().indexOf('en') === 0 ? 'en' : 'es';
  }

  /* ---------------- estado abierto/cerrado ---------------- */
  function estado() {
    var now = new Date(), d = now.getDay(), cur = now.getHours() * 60 + now.getMinutes();
    var turnos = HORARIO[d] || [], i, a, b;
    for (i = 0; i < turnos.length; i++) {
      a = toMin(turnos[i][0]); b = toMin(turnos[i][1]);
      if (cur >= a && cur < b) return { open: true, msg: t('status.closeAt').replace('{h}', turnos[i][1]) };
    }
    for (var off = 0; off < 8; off++) {
      var dd = (d + off) % 7, ts = HORARIO[dd] || [];
      for (i = 0; i < ts.length; i++) {
        var open = toMin(ts[i][0]);
        if (off === 0 && cur >= open) continue;
        if (off === 0) return { open: false, msg: t('status.opensToday').replace('{h}', ts[i][0]) };
        if (off === 1) return { open: false, msg: t('status.opensTomorrow').replace('{h}', ts[i][0]) };
        return { open: false, msg: t('status.opensDay').replace('{d}', t('days.long')[dd]).replace('{h}', ts[i][0]) };
      }
    }
    return { open: false, msg: t('status.closed') };
  }

  /* ---------------- render i18n ---------------- */
  function applyI18n() {
    document.documentElement.lang = LANG;
    var nodes = document.querySelectorAll('[data-i18n]');
    nodes.forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.lang === LANG ? 'true' : 'false');
    });
    renderMenu(); updateStatus();
  }
  function setLang(l) { LANG = l; localStorage.setItem('lang', l); applyI18n(); }

  /* ---------------- estado UI ---------------- */
  function updateStatus() {
    var e = estado();
    var box = document.getElementById('fStatus');
    if (box) {
      box.querySelector('.dot').className = 'dot ' + (e.open ? 'is-open' : 'is-closed');
      box.querySelector('.txt').textContent = e.open ? t('status.open') + ' · ' + e.msg.replace(/^.*·\s*/, '') : e.msg;
    }
    var d = new Date().getDay();
    document.querySelectorAll('.hours tr').forEach(function (tr) {
      var day = +tr.dataset.day;
      tr.classList.toggle('today', day === d);
      var cells = tr.children;
      cells[0].textContent = t('days.tbl')[day];
      var turnos = HORARIO[day];
      if (!turnos || !turnos.length) { cells[1].textContent = t('closedWord'); tr.classList.add('is-closed'); }
      else { cells[1].textContent = turnos.map(function (x) { return x[0] + '–' + x[1]; }).join(' · '); tr.classList.remove('is-closed'); }
    });
  }

  /* ---------------- carta ---------------- */
  function renderMenu() {
    var root = document.getElementById('menuRoot'); if (!root) return;
    var tabs = document.getElementById('menuTabs');
    if (tabs && !tabs.dataset.built) {
      var html = '<button data-cat="all" aria-pressed="true" data-i18n="carta.tab.all">' + t('carta.tab.all') + '</button>';
      MENU.forEach(function (c) { html += '<button data-cat="' + c.cat + '">' + c[LANG] + '</button>'; });
      tabs.innerHTML = html; tabs.dataset.built = '1';
      tabs.addEventListener('click', function (ev) {
        var b = ev.target.closest('button'); if (!b) return;
        tabs.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        var cat = b.dataset.cat;
        root.querySelectorAll('.menu-cat').forEach(function (s) {
          s.style.display = (cat === 'all' || s.dataset.cat === cat) ? '' : 'none';
        });
        if (cat !== 'all') { var tgt = root.querySelector('.menu-cat[data-cat="' + cat + '"]'); if (tgt) tgt.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      });
    } else if (tabs) {
      tabs.querySelectorAll('button').forEach(function (b) {
        if (b.dataset.cat === 'all') { b.textContent = t('carta.tab.all'); return; }
        var c = MENU.filter(function (m) { return m.cat === b.dataset.cat; })[0]; if (c) b.textContent = c[LANG];
      });
    }
    var out = '';
    MENU.forEach(function (c) {
      out += '<div class="menu-cat" data-cat="' + c.cat + '"><h2>' + c[LANG] + '</h2><div class="menu-list">';
      c.items.forEach(function (it) {
        var d = it[LANG];
        out += '<div class="menu-item"><div class="mi-top"><span class="mi-name">' + d[0] + '</span>' +
          (it.price ? '<span class="mi-price">' + it.price + '</span>' : '') + '</div>' +
          (d[1] ? '<span class="mi-desc">' + d[1] + '</span>' : '') + '</div>';
      });
      out += '</div></div>';
    });
    root.innerHTML = out;
  }

  /* ---------------- galería ---------------- */
  function renderGallery() {
    var root = document.getElementById('galleryRoot'); if (!root) return;
    var out = '';
    GALLERY.forEach(function (g) {
      out += '<a href="assets/img/' + g.file + '.webp"><img src="assets/img/' + g.file + '.webp" alt="' + g.alt + '" loading="lazy" width="900" height="1150"></a>';
    });
    root.innerHTML = out;
  }

  /* ---------------- nav móvil ---------------- */
  function initNav() {
    var nav = document.querySelector('.nav');
    var burger = document.getElementById('burger');
    var mobile = document.getElementById('mobile');
    var hero = document.querySelector('.hero');
    function onScroll() { if (nav) nav.classList.toggle('scrolled', window.scrollY > 40); }
    if (!hero && nav) nav.classList.add('solid');
    window.addEventListener('scroll', onScroll); onScroll();
    if (burger && mobile) {
      burger.addEventListener('click', function () {
        var open = mobile.classList.toggle('open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.body.style.overflow = open ? 'hidden' : '';
      });
      mobile.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          mobile.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = '';
        });
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && mobile.classList.contains('open')) {
          mobile.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = '';
        }
      });
    }
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.dataset.lang); });
    });
  }

  /* ---------------- lightbox ---------------- */
  function initLightbox() {
    var g = document.getElementById('galleryRoot'); if (!g) return;
    var lb = document.getElementById('lightbox'); if (!lb) return;
    var img = lb.querySelector('img'); var idx = 0, links = [];
    function refreshLinks() { links = [].slice.call(g.querySelectorAll('a')); }
    function show(i) { idx = (i + links.length) % links.length; img.src = links[idx].getAttribute('href'); }
    function open(i) { show(i); lb.classList.add('open'); document.body.style.overflow = 'hidden'; }
    function close() { lb.classList.remove('open'); document.body.style.overflow = ''; }
    refreshLinks();
    g.addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a) return;
      e.preventDefault(); refreshLinks(); open(links.indexOf(a));
    });
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.lb-prev').addEventListener('click', function () { show(idx - 1); });
    lb.querySelector('.lb-next').addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(idx + 1); if (e.key === 'ArrowLeft') show(idx - 1);
    });
  }

  /* ---------------- mapa con consentimiento ---------------- */
  function initMap() {
    var box = document.getElementById('mapBox'); if (!box) return;
    var SRC = 'https://www.google.com/maps?cid=3468230175916507312&hl=' + LANG + '&output=embed';
    function load() { box.innerHTML = '<iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Barbaric" src="' + SRC + '"></iframe>'; }
    var btn = document.getElementById('loadMap');
    if (btn) btn.addEventListener('click', function () { load(); localStorage.setItem('mapok', '1'); });
    if (localStorage.getItem('mapok')) load();
  }

  /* ---------------- reveal ---------------- */
  function initReveal() {
    var els = document.querySelectorAll('.reveal'); if (!els.length) return;
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { threshold: .14 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------------- init ---------------- */
  document.addEventListener('DOMContentLoaded', function () {
    var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
    initNav();
    renderGallery();
    applyI18n();
    initLightbox();
    initMap();
    initReveal();
    setInterval(updateStatus, 60000);
  });

  window.Barbaric = { setLang: setLang, PHONE: PHONE, WA: WA, INSTAGRAM: INSTAGRAM, THEFORK: THEFORK, GMAPS_URL: GMAPS_URL };
})();
