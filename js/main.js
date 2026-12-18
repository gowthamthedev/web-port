// Small, dependency-free interactions: nav state, mobile menu, word rotator.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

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
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  nav.addEventListener('focusout', function (e) {
    if (e.relatedTarget && !nav.contains(e.relatedTarget)) setMenu(false);
  });

  // Keep the headline stable when motion is disabled or the hero is off screen.
  var rot = document.querySelector('.rotator');
  if (!rot || !rot.animate) return;
  var words = rot.dataset.words.split(',');
  var index = 0;
  var timer;

  function advance() {
    if (document.hidden || rot.getBoundingClientRect().bottom < 0) return;
    index = (index + 1) % words.length;
    rot.textContent = '';
    words[index].split('').forEach(function (letter, i) {
      var span = document.createElement('span');
      span.className = 'ch';
      span.textContent = letter;
      rot.appendChild(span);
      span.animate([
        { transform: 'translateY(.22em)', opacity: 0 },
        { transform: 'none', opacity: 1 }
      ], { duration: 320, delay: i * 24, easing: 'ease-out', fill: 'backwards' });
    });
  }

  function syncMotion() {
    clearInterval(timer);
    index = 0;
    rot.textContent = words[0];
    if (!reduce.matches) timer = setInterval(advance, 4000);
  }
  syncMotion();
  reduce.addEventListener('change', syncMotion);
})();
