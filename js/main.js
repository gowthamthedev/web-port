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

  // Terminal: type the code in, run one line, then leave a blinking cursor.
  (function terminal() {
    var box = document.querySelector('.code');
    if (!box) return;
    var code = box.querySelector('pre code');
    var run = box.querySelector('.code__run');
    var caret = document.createElement('span');
    caret.className = 'caret';

    if (reduce.matches) { caret.classList.add('blink'); run.appendChild(caret); return; }

    var codeNodes = Array.prototype.slice.call(code.childNodes);
    var runNodes = Array.prototype.slice.call(run.childNodes);
    box.style.minHeight = box.offsetHeight + 'px'; // no jump while it fills in
    code.textContent = '';
    run.textContent = '';
    run.style.visibility = 'hidden';
    code.appendChild(caret);

    // Flatten the original markup into steps: open an element, or type one character.
    function steps(nodes, out) {
      nodes.forEach(function (n) {
        if (n.nodeType === 3) {
          n.textContent.split('').forEach(function (ch) { out.push({ ch: ch }); });
        } else if (n.nodeName === 'BR') {
          out.push({ br: true });
        } else {
          out.push({ open: n.cloneNode(false) });
          steps(Array.prototype.slice.call(n.childNodes), out);
          out.push({ close: true });
        }
      });
      return out;
    }

    function play(target, list, speed, done) {
      var stack = [target];
      var i = 0;
      function tick() {
        if (i >= list.length) { done(); return; }
        var s = list[i++];
        var top = stack[stack.length - 1];
        var wait = speed();
        if (s.open) { top.appendChild(s.open); stack.push(s.open); wait = 0; }
        else if (s.close) { stack.pop(); wait = 0; }
        else if (s.br) { top.appendChild(document.createElement('br')); wait = 260; }
        else {
          var last = top.lastChild;
          if (last && last.nodeType === 3) last.textContent += s.ch;
          else top.appendChild(document.createTextNode(s.ch));
          if (s.ch === '\n') wait = 90;
        }
        // keep the cursor right after the newest character
        var deepest = stack[stack.length - 1];
        deepest.appendChild(caret);
        if (wait) setTimeout(tick, wait); else tick();
      }
      tick();
    }

    function typeSpeed() { return 8 + Math.random() * 16; }

    // The command is typed; its result (after the <br>) appears at once, like a real console.
    var cut = runNodes.findIndex(function (n) { return n.nodeName === 'BR'; });
    var command = runNodes.slice(0, cut);
    var result = runNodes.slice(cut);

    function start() {
      play(code, steps(codeNodes, []), typeSpeed, function () {
        setTimeout(function () {
          run.style.visibility = '';
          play(run, steps(command, []), function () { return 40 + Math.random() * 35; }, function () {
            setTimeout(function () {
              result.forEach(function (n) { run.appendChild(n); });
              run.appendChild(caret);
              caret.classList.add('blink');
            }, 380);
          });
        }, 500);
      });
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { io.disconnect(); setTimeout(start, 450); }
      }, { threshold: 0.4 });
      io.observe(box);
    } else {
      start();
    }
  })();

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
