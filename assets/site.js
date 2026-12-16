/* Shared page behaviour: top menu, current-section highlight, reveal on scroll, "On this page" highlight. */
(function () {
  'use strict';
  var bar = document.querySelector('.topbar');
  if (bar) {
    var btn = bar.querySelector('.menu');
    var setOpen = function (o) {
      bar.classList.toggle('open', o);
      btn.setAttribute('aria-expanded', o ? 'true' : 'false');
      document.body.style.overflow = o ? 'hidden' : '';
    };
    btn.addEventListener('click', function () { setOpen(!bar.classList.contains('open')); });
    bar.querySelectorAll('nav a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && bar.classList.contains('open')) { setOpen(false); btn.focus(); }
    });
    window.matchMedia('(min-width: 1101px)').addEventListener('change', function (m) { if (m.matches) setOpen(false); });
  }

  // Menu links to sections on this page, and the "On this page" list, follow the scroll position
  function spyOn(links, attr) {
    var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
    if (!targets.some(Boolean)) return;
    function spy() {
      var y = window.scrollY + 140, cur = -1;
      targets.forEach(function (t, i) { if (t && t.getBoundingClientRect().top + window.scrollY <= y) cur = i; });
      links.forEach(function (a, i) { if (i === cur) a.setAttribute('aria-current', attr); else a.removeAttribute('aria-current'); });
      if (bar) bar.classList.toggle('scrolled', window.scrollY > 8);
    }
    window.addEventListener('scroll', spy, { passive: true }); spy();
  }
  if (bar) {
    spyOn([].slice.call(bar.querySelectorAll('nav a[href^="#"]')), 'true');
    var onScroll = function () { bar.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }
  spyOn([].slice.call(document.querySelectorAll('.toc a')), 'true');

  // Tables: copy each column heading onto its cells, so phones can show the rows as labelled cards
  document.querySelectorAll('.tscroll table').forEach(function (t) {
    var heads = [].slice.call(t.querySelectorAll('thead th')).map(function (th) { return th.textContent.trim(); });
    if (!heads.length) return;
    t.querySelectorAll('tbody tr').forEach(function (tr) {
      [].slice.call(tr.children).forEach(function (td, i) { if (heads[i]) td.setAttribute('data-label', heads[i]); });
    });
    t.classList.add('stack');
  });

  // Reveal on scroll
  var els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add('in'); }); }
})();
