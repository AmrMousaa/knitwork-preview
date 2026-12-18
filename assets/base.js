// Knit Network redesign: shared behaviour (menu sheet, phone action bar, hero entrance).
(function () {
  var root = document.documentElement;
  requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add('is-entered'); }); });

  var toggle = document.querySelector('.nav__toggle');
  var sheet = document.getElementById('sheet');
  if (toggle && sheet) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      var en = document.documentElement.lang === 'en';
    toggle.setAttribute('aria-label', open ? (en ? 'Close menu' : 'إغلاق القائمة') : (en ? 'Open menu' : 'فتح القائمة'));
      sheet.classList.toggle('is-open', open);
      sheet.inert = !open;
      document.body.style.overflow = open ? 'hidden' : '';
    };
    sheet.inert = true;
    toggle.addEventListener('click', function () { setOpen(toggle.getAttribute('aria-expanded') !== 'true'); });
    sheet.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    // Escape closes an open menu and hands focus back to the button that opened it
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || toggle.getAttribute('aria-expanded') !== 'true') return;
      setOpen(false); toggle.focus();
    });
  }

  // The bar appears once the hero's main button is off screen, and hides while
  // another button doing the same thing is on screen (the close).
  var bar = document.querySelector('.actionbar');
  if (bar && 'IntersectionObserver' in window) {
    var watched = document.querySelectorAll('[data-same-action]');
    var visible = new Set();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.isIntersecting ? visible.add(en.target) : visible.delete(en.target); });
      var on = visible.size === 0 && window.scrollY > 200;
      if (!on && bar.contains(document.activeElement)) return;
      bar.classList.toggle('is-on', on);
      bar.inert = !on;
    });
    watched.forEach(function (el) { io.observe(el); });
    bar.inert = true;
    window.addEventListener('scroll', function () { if (window.scrollY <= 200) { bar.classList.remove('is-on'); bar.inert = true; } }, { passive: true });
  }
})();
