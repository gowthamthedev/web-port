// Small, dependency-free interactions: nav state, mobile menu, word rotator, scroll reveal.
(function () {
  document.documentElement.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Nav border once the page scrolls
  var nav = document.querySelector('.nav');
  function onScroll() { nav.classList.toggle('is-scrolled', window.scrollY > 8); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  var toggle = document.querySelector('.nav__toggle');
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  document.querySelectorAll('.nav__links a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Hero word rotator: letters rise in one by one, like the video portfolio's hero
  var rot = document.querySelector('.rotator');
  if (rot && !reduce && rot.animate) {
    var words = rot.dataset.words.split(',');
    var i = 0;
    function show(word, out) {
      rot.textContent = '';
      var chars = word.split('').map(function (c) {
        var s = document.createElement('span');
        s.className = 'ch';
        s.textContent = c;
        rot.appendChild(s);
        return s;
      });
      chars.forEach(function (s, k) {
        s.animate(
          [{ transform: 'translateY(0.5em)', opacity: 0, filter: 'blur(6px)' },
           { transform: 'none', opacity: 1, filter: 'blur(0)' }],
          { duration: 620, delay: k * 38, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'both' }
        );
      });
      // Safety net: if the browser paused animations (hidden tab), land on the visible word anyway
      setTimeout(function () {
        chars.forEach(function (s) { s.getAnimations().forEach(function (a) { a.finish(); }); });
      }, 1100);
      return chars;
    }
    var current = show(words[0]);
    setInterval(function () {
      if (document.hidden) return;
      var leaving = current;
      leaving.forEach(function (s, k) {
        s.animate(
          [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-0.4em)', opacity: 0 }],
          { duration: 300, delay: k * 18, easing: 'cubic-bezier(0.7, 0, 0.84, 0)', fill: 'forwards' }
        );
      });
      setTimeout(function () {
        i = (i + 1) % words.length;
        current = show(words[i]);
      }, 300 + leaving.length * 18);
    }, 2800);
  }

  // Reveal sections as they scroll into view
  var items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }
})();
