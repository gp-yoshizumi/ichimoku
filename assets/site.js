/* 一木会 ホームページ — 共通の動き（上の帯・メニュー・ふわっと出す） */
(function () {
  var head = document.querySelector('.site-head');
  var nav = document.querySelector('.nav');
  var btn = document.querySelector('.menu-btn');
  var always = head && head.hasAttribute('data-solid'); // 下の階層のページでも、はじめは透明。スクロールで白くする

  function onScroll() {
    if (!head) return;
    var open = nav && nav.classList.contains('open');
    head.classList.toggle('solid', window.scrollY > 40 || open || false);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      onScroll();
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); onScroll(); }
    });
  }

  // 画面に入ったら、ふわっと出す
  var items = document.querySelectorAll('.rise');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  // 年（いちばん下の ©）
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
  void always;
})();
