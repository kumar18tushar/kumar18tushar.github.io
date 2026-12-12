// Slide-out menu: button, swipe, overlay click or Esc.
(function () {
  var root = document.documentElement;
  var menu = document.getElementById('side-menu');
  var page = document.getElementById('page');
  var button = document.getElementById('menu-button');
  var overlay = document.getElementById('menu-overlay');

  function setOpen(open) {
    if (open === root.classList.contains('menu-open')) return;
    root.classList.toggle('menu-open', open);
    button.setAttribute('aria-expanded', open);
    menu.inert = !open;
    overlay.hidden = !open;
    (open ? menu.querySelector('a') : button).focus({ preventScroll: true });
  }

  button.addEventListener('click', function () { setOpen(true); });
  overlay.addEventListener('click', function () { setOpen(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });

  // Swipe right from the left edge to open, swipe left to close.
  var start = null;
  document.addEventListener('touchstart', function (e) {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (!start) return;
    var dx = e.changedTouches[0].clientX - start.clientX;
    var dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > 2 * Math.abs(dy)) {
      if (dx > 0 && start.clientX < 60) setOpen(true);
      if (dx < 0) setOpen(false);
    }
    start = null;
  });
})();
