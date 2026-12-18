/* Terapkan tema tersimpan SEBELUM halaman pertama kali digambar, supaya tidak ada kilatan putih. */
(function () {
  try {
    var root = document.documentElement;
    root.classList.add('no-theme-anim');          /* tanpa animasi warna saat memuat halaman */
    var st = document.createElement('style');
    st.id = 'bv-theme-early';
    st.textContent =
      'html.dark-mode{background:#0f0f0f;color-scheme:dark}' +
      'html.no-theme-anim *,html.no-theme-anim *::before,html.no-theme-anim *::after{transition:none!important}';
    document.head.appendChild(st);
    if (localStorage.getItem('bv_theme') === 'dark') {
      root.classList.add('dark-mode');
      var applyBody = function () {
        if (document.body) { document.body.classList.add('dark-mode'); return true; }
        return false;
      };
      if (!applyBody()) {                         /* tambahkan ke <body> begitu elemennya ada */
        var mo = new MutationObserver(function () { if (applyBody()) mo.disconnect(); });
        mo.observe(root, { childList: true });
      }
    }
  } catch (e) {}
})();
