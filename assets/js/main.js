/* Freccia Mobile — interactions & effects */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- i18n ---------- */
  var DICT = {
    en: {
      'nav.home': 'Home', 'nav.mission': 'Mission', 'nav.direction': 'Direction', 'nav.partners': 'Partners', 'nav.refund': 'Refund Policy', 'nav.privacy': 'Privacy Policy',
      'contact': 'Contact', 'cta.explore': 'Discover Freccia', 'cta.contact': 'Partner with us',
      'mv.title': 'Mission & Vision',
      'mv.lead': 'Freccia embodies the ambition to reach goals with precision and determination. We strive to bring the most cutting-edge technologies and deliver unparalleled experiences to our users.',
      'mv.m': 'Mission', 'mv.mt': 'Elevating the quality of life through smart, simple, and effective solutions.',
      'mv.v': 'Vision', 'mv.vt': "To become Vietnam's leading technology corporation and expand globally. We aim for strong growth not only in the field of applications but also in diverse sectors such as entertainment and business.",
      'dir.title': 'Development<br>Direction',
      'dir.1': 'Aspire to Greater Heights', 'dir.1t': 'Like a tall tree with a multitude of leaves, we thrive not only in the realm of Android applications but also venture into other areas such as gaming and iOS applications. We embrace product diversity and expand across various industries, delivering high-quality, user-friendly solutions that are highly innovative. Additionally, we create job opportunities for hundreds of thousands of individuals.',
      'dir.2': 'Embrace the Sun', 'dir.2t': 'We focus on enhancing production, diversifying our offerings, and expanding not only the quantity and quality of our products but also the size and caliber of our team.',
      'dir.3': 'Establishing Roots', 'dir.3t': 'We began our journey by founding the company and starting with our initial team. We develop applications with a clear and professional workflow. Our market-ready products undergo meticulous planning and rigorous testing, ensuring that we deliver the highest quality solutions.',
      'dir.4': 'Nurturing Growth', 'dir.4t': 'We create simple yet essential applications for daily life, laying a strong foundation for future development.',
      'partners': 'Our Partners',
      'f.links': 'Links', 'f.company': 'FRECCIA MOBILE VIET NAM COMPANY LIMITED', 'f.addr': 'Address:', 'f.tax': 'Tax code:', 'f.rep': 'Representative:', 'f.phone': 'Phone:', 'f.copy': 'Copyright belongs to Freccia.',
      'nf.title': 'Oops, this page doesn\'t exist', 'nf.text': 'The link may have changed or been mistyped. Head back to the home page to keep exploring Freccia.', 'nf.home': 'Back to home'
    }
  };
  var original = {};
  $$('[data-i18n],[data-i18n-html]').forEach(function (el, i) { el.__k = i; original[i] = el.innerHTML; });
  function setLang(lang) {
    var d = DICT[lang];
    $$('[data-i18n],[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n') || el.getAttribute('data-i18n-html');
      if (d && d[key] != null) {
        if (el.hasAttribute('data-i18n-html')) el.innerHTML = d[key]; else el.textContent = d[key];
      } else el.innerHTML = original[el.__k];
    });
    document.documentElement.lang = lang; document.documentElement.setAttribute('data-lang', lang);
    $$('.lang button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-lang') === lang); b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang); });
    try { localStorage.setItem('freccia-lang', lang); } catch (e) {}
    window.dispatchEvent(new Event('resize'));
  }
  $$('.lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); }); });
  var saved = null; try { saved = localStorage.getItem('freccia-lang'); } catch (e) {}
  if (saved === 'en') setLang('en');

  /* ---------- Header / menu / back-to-top ---------- */
  var header = $('#header'), totop = $('#totop');
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 20);
    if (totop) totop.classList.toggle('show', y > 700);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (totop) totop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
  var burger = $('#burger'), nav = $('#nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', open);
    });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }); });
  }
  var yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();

  /* active nav link by section */
  var navLinks = $$('.nav a[href^="#"]');
  if (navLinks.length && 'IntersectionObserver' in window) {
    var secObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach(function (a) { var s = $(a.getAttribute('href')); if (s) secObs.observe(s); });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$('.reveal');
  if (reduce || !('IntersectionObserver' in window)) reveals.forEach(function (el) { el.classList.add('in'); });
  else {
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { ro.observe(el); });
  }

  /* ---------- Card spotlight ---------- */
  $$('.card').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* ---------- Hero parallax ---------- */
  var heroImg = $('#heroImg'), hero = $('.hero');
  if (heroImg && hero && !reduce && window.matchMedia('(pointer:fine)').matches) {
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      heroImg.style.transform = 'translate3d(' + (-x * 24) + 'px,' + (-y * 18) + 'px,0) rotate(' + (x * 1.5) + 'deg)';
    });
    hero.addEventListener('pointerleave', function () { heroImg.style.transform = ''; });
  }

  /* ---------- Particle network ---------- */
  function Particles(canvas, mode) {
    var ctx = canvas.getContext('2d'), w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var pts = [], mouse = { x: -9999, y: -9999 }, running = false, raf = 0;
    var soft = mode === 'soft';
    function size() {
      var r = canvas.getBoundingClientRect(); w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(soft ? 55 : 90, (w * h) / (soft ? 26000 : 15000)));
      pts = [];
      for (var i = 0; i < n; i++) {
        // hero: cluster toward the phone on the right
        var x = soft ? Math.random() * w : w * (0.45 + Math.random() * 0.55);
        pts.push({ x: x, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25, r: Math.random() * 1.6 + 0.6, g: Math.random() < 0.35 });
      }
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      var link = soft ? 120 : 140;
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        var dxm = p.x - mouse.x, dym = p.y - mouse.y, dm = Math.sqrt(dxm * dxm + dym * dym);
        if (dm < 160) {
          ctx.strokeStyle = 'rgba(114,191,68,' + (1 - dm / 160) * 0.6 + ')'; ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < link * link) {
            ctx.strokeStyle = 'rgba(220,240,210,' + (1 - Math.sqrt(d) / link) * (soft ? 0.18 : 0.28) + ')'; ctx.lineWidth = 0.6;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        ctx.fillStyle = p.g ? 'rgba(140,220,90,.95)' : 'rgba(255,255,255,.8)';
        if (p.g) { ctx.shadowColor = '#72BF44'; ctx.shadowBlur = 8; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;
      }
      if (running) raf = requestAnimationFrame(frame);
    }
    size();
    window.addEventListener('resize', function () { size(); if (!running) frame(); });
    var host = canvas.parentElement;
    host.addEventListener('pointermove', function (e) { var r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    host.addEventListener('pointerleave', function () { mouse.x = mouse.y = -9999; });
    if (reduce) { frame(); return; }
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting && !running) { running = true; raf = requestAnimationFrame(frame); }
        else if (!e.isIntersecting && running) { running = false; cancelAnimationFrame(raf); }
      });
    }).observe(canvas);
  }
  $$('canvas[data-particles]').forEach(function (c) { Particles(c, c.getAttribute('data-particles')); });

  /* ---------- Development timeline (scroll-drawn) ---------- */
  var tl = $('#tl'), svg = $('#tlSvg'), root = $('#tlRoot');
  if (tl && svg) {
    var NS = 'http://www.w3.org/2000/svg', segs = [], total = 0;
    function el(n, a) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); return e; }
    function build() {
      $$('.tl__seg,.tl__dot', svg).forEach(function (n) { n.remove(); });
      segs = []; total = 0; tl.style.height = '';
      if (window.innerWidth <= 1100) { update(); return; }
      var cards = $$('.tl__card', tl).map(function (c) { return { x: c.offsetLeft, y: c.offsetTop, w: c.offsetWidth, h: c.offsetHeight }; });
      var R = 16, rootTop = 1060;
      cards.forEach(function (c, i) {
        var dx = c.x + c.w / 2, dy = c.y + c.h + 16, d, next = cards[i + 1];
        if (next) {
          var right = next.x > dx, tx = right ? next.x : next.x + next.w;
          var ty = Math.max(dy + 44, next.y + next.h * 0.45);
          var s = right ? 1 : -1;
          d = 'M' + dx + ' ' + (dy + 12) + ' V' + (ty - R) + ' Q' + dx + ' ' + ty + ' ' + (dx + s * R) + ' ' + ty + ' H' + tx;
        } else {
          var cx = tl.offsetWidth / 2, by = dy + 44; rootTop = Math.max(1060, by + 40);
          var s2 = cx < dx ? -1 : 1;
          d = 'M' + dx + ' ' + (dy + 12) + ' V' + (by - R) + ' Q' + dx + ' ' + by + ' ' + (dx + s2 * R) + ' ' + by + ' H' + (cx - s2 * R) + ' Q' + cx + ' ' + by + ' ' + cx + ' ' + (by + R) + ' V' + (rootTop + 70);
        }
        var path = el('path', { d: d, fill: 'none', stroke: 'url(#tlG)', 'stroke-width': 3, 'stroke-linecap': 'round', 'class': 'tl__seg' });
        svg.appendChild(path);
        var len = path.getTotalLength();
        path.style.strokeDasharray = len; path.style.strokeDashoffset = len;
        var g = el('g', { 'class': 'tl__dot' });
        g.appendChild(el('circle', { cx: dx, cy: dy, r: 10.5, fill: 'none', stroke: '#72BF44', 'stroke-width': 2, 'class': 'pulse' }));
        g.appendChild(el('circle', { cx: dx, cy: dy, r: 10.5, fill: '#000', stroke: '#009444', 'stroke-width': 3 }));
        g.appendChild(el('circle', { cx: dx, cy: dy, r: 6, fill: 'url(#dotG)' }));
        svg.appendChild(g);
        segs.push({ path: path, dot: g, len: len, start: total }); total += len;
      });
      if (root) root.style.top = rootTop + 'px';
      tl.style.height = (rootTop + 160) + 'px';
      update();
    }
    function update() {
      var r = tl.getBoundingClientRect(), vh = window.innerHeight;
      var p = Math.min(1, Math.max(0, (vh * 0.72 - r.top) / (r.height - vh * 0.25)));
      if (reduce) p = 1;
      tl.style.setProperty('--p', p.toFixed(3));
      var drawn = p * total;
      segs.forEach(function (s) {
        var t = Math.min(s.len, Math.max(0, drawn - s.start));
        s.path.style.strokeDashoffset = s.len - t;
        s.dot.classList.toggle('on', drawn >= s.start - 2 && p > 0.02);
      });
      if (root) {
        var last = segs[segs.length - 1];
        var rp = last ? Math.min(1, Math.max(0, (drawn - last.start - last.len * 0.6) / (last.len * 0.4))) : p;
        root.style.setProperty('--root', rp.toFixed(3));
      }
    }
    window.addEventListener('scroll', update, { passive: true });
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(build, 120); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(build); else window.addEventListener('load', build);
    build();
  }

  /* ---------- Policy: TOC scrollspy + progress ---------- */
  var toc = $$('.toc a');
  if (toc.length) {
    function spy() {
      var links = toc.filter(function (a) { return a.offsetParent !== null; });
      var y = window.scrollY + window.innerHeight * 0.3, cur = 0;
      links.forEach(function (a, i) { var h = $(a.getAttribute('href')); if (h && h.getBoundingClientRect().top + window.scrollY <= y) cur = i; });
      links.forEach(function (a, i) { a.classList.toggle('active', i === cur); });
      var bar = $$('.toc__progress span').filter(function (b) { return b.offsetParent !== null; })[0];
      var doc = $$('.doc').filter(function (d) { return d.offsetParent !== null; })[0];
      if (bar && doc) {
        var r = doc.getBoundingClientRect();
        bar.style.width = Math.min(100, Math.max(0, (window.innerHeight * 0.5 - r.top) / r.height * 100)) + '%';
      }
    }
    window.addEventListener('scroll', spy, { passive: true }); window.addEventListener('resize', spy); spy();
  }
})();
