/* Teduh Kopi — interaksi halaman */
(function () {
  'use strict';

  /* ---------- Google Analytics 4 ----------
     Isi ID pengukuran GA4 di bawah (format G-XXXXXXXXXX).
     Selama masih kosong, skrip GA tidak dimuat dan event hanya dicatat di console. */
  var GA_MEASUREMENT_ID = '';

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  if (GA_MEASUREMENT_ID) {
    var ga = document.createElement('script');
    ga.async = true;
    ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
    document.head.appendChild(ga);
    gtag('js', new Date());
    gtag('config', GA_MEASUREMENT_ID);
  }
  function track(eventName, params) {
    if (GA_MEASUREMENT_ID) gtag('event', eventName, params || {});
    else if (window.console) console.debug('[analytics]', eventName, params || {});
  }

  var rupiah = function (n) { return 'Rp' + Number(n).toLocaleString('id-ID'); };

  document.addEventListener('DOMContentLoaded', function () {
    initHeader();
    initTracking();
    initMenu();
    var tahun = document.getElementById('tahun');
    if (tahun) tahun.textContent = new Date().getFullYear();
  });

  /* ---------- Header: latar saat scroll + hamburger ---------- */
  function initHeader() {
    var header = document.getElementById('header');
    var toggle = header.querySelector('.nav-toggle');
    var nav = document.getElementById('nav-utama');

    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 24); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    function setOpen(open) {
      header.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    }
    toggle.addEventListener('click', function () { setOpen(!header.classList.contains('is-open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
    window.matchMedia('(min-width: 861px)').addEventListener('change', function (mq) { if (mq.matches) setOpen(false); });
  }

  /* ---------- Event klik Petunjuk arah / WhatsApp ---------- */
  function initTracking() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest('[data-track]');
      if (link) track(link.dataset.track, { cabang: link.dataset.cabang });
    });
  }

  /* ---------- Menu interaktif dari data/menu.json ---------- */
  function initMenu() {
    var tabsEl = document.getElementById('menu-tabs');
    var listEl = document.getElementById('menu-list');

    fetch('data/menu.json')
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (data) {
        fillPrices(data.menu);
        buildTabs(data.kategori, data.menu);
      })
      .catch(function () {
        listEl.innerHTML = '<li class="menu-error">Menu belum bisa dimuat. Buka halaman lewat server lokal (lihat README) atau muat ulang.</li>';
      });

    function buildTabs(kategori, menu) {
      tabsEl.innerHTML = '';
      var buttons = kategori.map(function (kat, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'tab';
        b.id = 'tab-' + slug(kat);
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-controls', 'menu-list');
        b.textContent = kat;
        b.addEventListener('click', function () { select(i, true); });
        tabsEl.appendChild(b);
        return b;
      });

      // Navigasi keyboard: panah kiri/kanan, Home, End
      tabsEl.addEventListener('keydown', function (e) {
        var cur = buttons.indexOf(document.activeElement);
        if (cur < 0) return;
        var next = { ArrowRight: cur + 1, ArrowLeft: cur - 1, Home: 0, End: buttons.length - 1 }[e.key];
        if (next === undefined) return;
        e.preventDefault();
        next = (next + buttons.length) % buttons.length;
        buttons[next].focus();
        select(next, true);
      });

      function select(index, fromUser) {
        buttons.forEach(function (b, i) {
          var on = i === index;
          b.setAttribute('aria-selected', String(on));
          b.tabIndex = on ? 0 : -1;
        });
        var kat = kategori[index];
        listEl.setAttribute('aria-labelledby', buttons[index].id);
        render(menu.filter(function (m) { return kat === 'Semua' || m.kategori === kat; }));
        if (fromUser) {
          buttons[index].scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
          track('filter_menu', { kategori: kat });
        }
      }
      select(0, false); // "Semua" terpilih secara bawaan
    }

    function render(items) {
      listEl.innerHTML = '';
      var frag = document.createDocumentFragment();
      items.forEach(function (m, i) {
        var li = document.createElement('li');
        li.className = 'menu-item';
        li.style.animationDelay = (i * 25) + 'ms';

        var main = document.createElement('div');
        main.className = 'menu-item-main';
        var name = document.createElement('div');
        name.className = 'menu-item-name';
        name.textContent = m.nama;
        if (m.label) {
          var lab = document.createElement('span');
          lab.className = 'label label-' + slug(m.label);
          lab.textContent = m.label;
          name.appendChild(lab);
        }
        var desc = document.createElement('div');
        desc.className = 'menu-item-desc';
        desc.textContent = m.deskripsi;
        desc.title = m.deskripsi;
        main.appendChild(name);
        main.appendChild(desc);

        var price = document.createElement('div');
        price.className = 'price';
        price.textContent = rupiah(m.harga);

        li.appendChild(main);
        li.appendChild(price);
        frag.appendChild(li);
      });
      listEl.appendChild(frag);
    }
  }

  /* Harga di hero, menu andalan, dan "mulai Rp…" ikut data/menu.json */
  function fillPrices(menu) {
    var byId = {};
    menu.forEach(function (m) { byId[m.id] = m; });
    document.querySelectorAll('[data-price-of]').forEach(function (el) {
      var m = byId[el.dataset.priceOf];
      if (m) el.textContent = rupiah(m.harga);
    });
    var min = Math.min.apply(null, menu.map(function (m) { return m.harga; }));
    document.querySelectorAll('[data-min-price]').forEach(function (el) {
      el.textContent = 'Rp' + Math.round(min / 1000) + 'rb';
    });
    document.querySelectorAll('[data-min-price-long]').forEach(function (el) {
      el.textContent = rupiah(min);
    });
  }

  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-'); }
})();
