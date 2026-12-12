// Inline formulas wider than the text column get their own scrollbar
// instead of overflowing the page.
window.MathJax = {
  startup: {
    pageReady: function () {
      return MathJax.startup.defaultPageReady().then(function () {
        function flagWide() {
          document.querySelectorAll('.prose mjx-container:not([display])').forEach(function (el) {
            el.classList.remove('is-wide');
            el.classList.toggle('is-wide', el.offsetWidth > el.parentElement.clientWidth);
          });
        }
        flagWide();
        window.addEventListener('resize', flagWide);
      });
    }
  }
};
