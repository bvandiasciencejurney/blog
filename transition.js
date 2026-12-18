/**
 * =============================================
 *  BVANDIA PAGE TRANSITION & GLOBAL DARK MODE
 * =============================================
 */

(function () {
  /* ── 0. Terapkan Dark Mode secepat mungkin jika tersimpan ──
     (theme-init.js di <head> sudah melakukannya lebih awal bila terpasang; bagian ini cadangannya) */
  const root = document.documentElement;
  let savedTheme = null;
  try { savedTheme = localStorage.getItem("bv_theme"); } catch (e) {}
  root.classList.add("no-theme-anim");
  if (savedTheme === "dark") {
    root.classList.add("dark-mode");
    document.body.classList.add("dark-mode");
  }
  const enableThemeAnim = () =>
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("no-theme-anim")));
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", enableThemeAnim);
  else enableThemeAnim();

  /* ── 1. Inject CSS Transisi & Dark Mode Global ── */
  const style = document.createElement("style");
  style.textContent = `
    html.dark-mode { background: #0f0f0f; color-scheme: dark; }
    html.no-theme-anim *, html.no-theme-anim *::before, html.no-theme-anim *::after { transition: none !important; }
    html.theme-switching *, html.theme-switching *::before, html.theme-switching *::after {
      transition: background-color .35s ease, color .35s ease, border-color .35s ease,
                  box-shadow .35s ease, fill .35s ease, stroke .35s ease !important;
    }
    #bv-transition {
      position: fixed;
      inset: 0;
      z-index: 99999;
      pointer-events: none;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: #0a0a0a;
      opacity: 0;
      transition: opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    }
    #bv-transition.fade-in  { opacity: 1; pointer-events: all; }
    #bv-transition.fade-out { opacity: 0; pointer-events: none; }

    #bv-transition .bv-logo {
      width: 48px;
      opacity: 0;
      transform: scale(0.85);
      filter: drop-shadow(0 0 18px rgba(242,169,0,0.55));
      transition: opacity 0.18s ease 0.05s, transform 0.18s ease 0.05s;
    }
    #bv-transition.fade-in .bv-logo { opacity: 1; transform: scale(1); }

    #bv-transition .bv-bar-wrap {
      position: absolute;
      bottom: 0; left: 0; right: 0;
      height: 3px;
      background: rgba(255,255,255,0.07);
      overflow: hidden;
    }
    #bv-transition .bv-bar {
      height: 100%;
      width: 0%;
      background: #f2a900;
      transition: width 0.24s cubic-bezier(0.4, 0, 0.2, 1);
    }
    #bv-transition.fade-in .bv-bar { width: 100%; }

    /* ── Tombol Floating Dark Mode ── */
    #dark-toggle {
      position: fixed;
      bottom: 22px;
      right: 22px;
      z-index: 9998;
      width: 46px;
      height: 46px;
      border-radius: 50%;
      border: 2px solid #f2a900;
      background: #141414;
      color: #f2a900;
      font-size: 1.15rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 16px rgba(0,0,0,0.28);
      transition: transform 0.25s ease, background 0.25s ease, color 0.25s ease;
    }
    #dark-toggle:hover {
      background: #f2a900;
      color: #0a0a0a;
      transform: scale(1.08);
    }

    /* ── Tema Gelap Global (Halaman Utama & Artikel) ── */
    body.dark-mode {
      --bg: #0f0f0f;
      --bg-card: #181818;
      --bg-soft: #222222;
      --text: #e2e2e2;
      --text-muted: #a8a8a8;
      --text-dim: #777777;
      --border: rgba(255, 255, 255, 0.08);
      --divider: #2a2a2a;
      background-color: #0f0f0f !important;
      background-image: radial-gradient(#222222 1px, transparent 1px) !important;
      color: #e2e2e2 !important;
    }

    body.dark-mode .intro-text h2,
    body.dark-mode .about-title h2,
    body.dark-mode .section-title,
    body.dark-mode .contact-container h2,
    body.dark-mode .latest-heading,
    body.dark-mode .latest-card-title,
    body.dark-mode .feature-card h3,
    body.dark-mode .article-content h3,
    body.dark-mode .hero h2,
    body.dark-mode .hero-stat strong,
    body.dark-mode .signature {
      color: #f2f2f2 !important;
    }

    body.dark-mode .intro-text p,
    body.dark-mode .about-text p,
    body.dark-mode .article-content p,
    body.dark-mode .pullquote p,
    body.dark-mode blockquote,
    body.dark-mode .about-card .caption,
    body.dark-mode .pillar-item span,
    body.dark-mode .hero-typewriter {
      color: #bdbdbd !important;
    }

    body.dark-mode .feature-card,
    body.dark-mode .latest-card,
    body.dark-mode .article-card,
    body.dark-mode .pullquote,
    body.dark-mode .about-card,
    body.dark-mode .pillar-item,
    body.dark-mode .contact,
    body.dark-mode .contact-container,
    body.dark-mode .hero-stats {
      background: #181818 !important;
      border-color: #2b2b2b !important;
      color: #e0e0e0 !important;
    }

    body.dark-mode .hero {
      background: #121212 !important;
      border-bottom-color: #242424 !important;
    }
    body.dark-mode .hero-stat {
      border-right-color: #2b2b2b !important;
    }

    body.dark-mode .stats-container {
      background: linear-gradient(135deg, rgba(24,24,24,0.92), rgba(36,28,12,0.92)) !important;
    }

    body.dark-mode .filter-btn {
      background: #181818 !important;
      border-color: #333 !important;
      color: #ccc !important;
    }
    body.dark-mode .filter-btn.active {
      background: #f2a900 !important;
      border-color: #f2a900 !important;
      color: #0a0a0a !important;
    }

    body.dark-mode .read-more {
      color: #f2f2f2 !important;
    }
    body.dark-mode .read-more:hover {
      color: #f2a900 !important;
    }

    body.dark-mode .social-links a {
      background: #1e1e1e !important;
      border-color: #333 !important;
      color: #ddd !important;
    }
  `;
  document.head.appendChild(style);

  /* ── 2. Buat elemen overlay transisi ── */
  const overlay = document.createElement("div");
  overlay.id = "bv-transition";
  overlay.innerHTML = `
    <img class="bv-logo" src="logo.svg" alt="">
    <div class="bv-bar-wrap"><div class="bv-bar"></div></div>
  `;
  document.body.appendChild(overlay);

  /* ── 3. Buat tombol Dark Mode (kecuali di 404 yang sudah gelap) ── */
  if (!document.querySelector(".error-code")) {
    const toggleBtn = document.createElement("button");
    toggleBtn.id = "dark-toggle";
    toggleBtn.setAttribute("aria-label", "Ganti Tema Gelap/Terang");
    toggleBtn.title = "Ganti Tema";

    const updateIcon = () => {
      const isDark = document.body.classList.contains("dark-mode");
      toggleBtn.innerHTML = isDark
        ? '<i class="fas fa-sun"></i>'
        : '<i class="fas fa-moon"></i>';
    };
    updateIcon();

    toggleBtn.addEventListener("click", () => {
      /* animasi halus hanya berlaku saat tombol ini ditekan */
      root.classList.add("theme-switching");
      const dark = !document.body.classList.contains("dark-mode");
      document.body.classList.toggle("dark-mode", dark);
      root.classList.toggle("dark-mode", dark);
      try { localStorage.setItem("bv_theme", dark ? "dark" : "light"); } catch (e) {}
      updateIcon();
      clearTimeout(window.__bvThemeTimer);
      window.__bvThemeTimer = setTimeout(() => root.classList.remove("theme-switching"), 500);
    });

    document.body.appendChild(toggleBtn);
  }

  /* ── 4. Helpers transisi cepat (240ms) ── */
  function fadeIn(cb) {
    overlay.classList.add("fade-in");
    overlay.classList.remove("fade-out");
    setTimeout(cb, 240);
  }

  function fadeOut() {
    overlay.classList.remove("fade-in");
    overlay.classList.add("fade-out");
  }

  window.addEventListener("pageshow", () => {
    requestAnimationFrame(() => {
      overlay.classList.remove("fade-in");
      overlay.classList.add("fade-out");
    });
  });

  document.addEventListener("click", function (e) {
    const anchor = e.target.closest("a[href]");
    if (!anchor) return;

    const href = anchor.getAttribute("href");
    if (
      !href ||
      href.startsWith("http") ||
      href.startsWith("//") ||
      href.startsWith("#") ||
      href.startsWith("mailto") ||
      href.startsWith("tel") ||
      anchor.target === "_blank"
    ) return;

    e.preventDefault();
    fadeIn(() => {
      window.location.href = href;
    });
  });

  window.addEventListener("popstate", () => {
    fadeOut();
  });

  /* ── 5. Menu yang bisa digeser: tampilkan menu aktif di tengah, beri petunjuk tepi ── */
  document.querySelectorAll("nav").forEach((nav) => {
    const update = () => {
      const max = nav.scrollWidth - nav.clientWidth;
      nav.classList.toggle("more-left", nav.scrollLeft > 2);
      nav.classList.toggle("more-right", nav.scrollLeft < max - 2);
    };
    const center = () => {
      const a = nav.querySelector("a.active");
      if (a && nav.scrollWidth > nav.clientWidth) {
        nav.scrollLeft += a.getBoundingClientRect().left - nav.getBoundingClientRect().left
                          - (nav.clientWidth - a.offsetWidth) / 2;
      }
      update();
    };
    nav.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", center);
    window.addEventListener("load", center);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(center);
    center();
  });
})();
