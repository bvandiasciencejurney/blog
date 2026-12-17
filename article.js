// ── READING PROGRESS BAR
window.addEventListener('scroll', () => {
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  document.getElementById('reading-progress').style.width = ((scrollTop / scrollHeight) * 100) + '%';
});

// ── READING TIME
document.addEventListener('DOMContentLoaded', () => {
  const prose = document.getElementById('article-prose');
  if (prose) {
    const words = prose.innerText.trim().split(/\s+/).length;
    document.getElementById('reading-time').textContent = Math.ceil(words / 200);
  }
});

// ── AUTO GENERATE TOC (DESKTOP & MOBILE)
document.addEventListener('DOMContentLoaded', () => {
  const headings = document.querySelectorAll('.prose h2');
  const tocList = document.getElementById('toc-list');
  const mobileToc = document.getElementById('mobile-toc');
  const mobileTocList = document.getElementById('mobile-toc-list');

  if (!headings.length) {
    mobileToc?.remove();
    return;
  }

  headings.forEach(h => {
    if (!h.id) {
      h.id = h.textContent.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    }
    const itemHTML = `<a href="#${h.id}">${h.textContent}</a>`;

    if (tocList) {
      const li = document.createElement('li');
      li.innerHTML = itemHTML;
      tocList.appendChild(li);
    }

    if (mobileTocList) {
      const liMobile = document.createElement('li');
      liMobile.innerHTML = itemHTML;
      mobileTocList.appendChild(liMobile);
    }
  });

  // Tutup accordion TOC mobile setelah link diklik
  mobileTocList?.addEventListener('click', e => {
    if (e.target.tagName === 'A' && mobileToc) {
      mobileToc.removeAttribute('open');
    }
  });

  // TOC active highlight on scroll
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const id = entry.target.getAttribute('id');
      const link = tocList?.querySelector(`a[href="#${id}"]`);
      if (link) link.classList.toggle('active', entry.isIntersecting);
    });
  }, { rootMargin: '-20% 0% -70% 0%' });

  headings.forEach(h => observer.observe(h));
});

// ── SCROLL REVEAL
document.addEventListener('DOMContentLoaded', () => {
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });
  reveals.forEach(el => revealObserver.observe(el));

  // Fallback agar elemen tidak pernah tersangkut transparan di layar kecil
  setTimeout(() => {
    reveals.forEach(el => el.classList.add('visible'));
  }, 1000);
});

// ── HAMBURGER MENU
document.getElementById('hamburger')?.addEventListener('click', () => {
  document.getElementById('main-nav').classList.toggle('open');
});

// ── EMAILJS INIT (aman saat offline)
if (typeof emailjs !== 'undefined') {
  emailjs.init('iBzBlCz0Yz5iIT_gW');
}

// ── TOAST HELPER
function showToast(icon, message) {
  let toast = document.getElementById('feedback-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'feedback-toast';
    toast.className = 'feedback-toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="${icon}"></i> ${message}`;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ── REACTION BUTTONS
let reactionSent = false;
document.querySelectorAll('.reaction-btn').forEach(btn => {
  btn.addEventListener('click', async () => {
    if (reactionSent) return;
    reactionSent = true;

    const response = btn.dataset.response;
    const labels = { menyala: '🔥 Menyala', informatif: '🧠 Informatif', kurang: '😑 Kurang' };

    // Visual feedback langsung
    document.querySelectorAll('.reaction-btn').forEach(b => {
      b.classList.toggle('active', b === btn);
      b.classList.toggle('disabled', b !== btn);
    });

    showToast('fas fa-paper-plane', 'Mengirim feedback...');

    try {
      await emailjs.send('service_26uhlsy', 'template_dowhmdr', {
        article_title: document.title,
        reader_response: labels[response] || response,
        page_url: window.location.href,
        time: new Date().toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'short' })
      });

      showToast('fas fa-check-circle', `Terima kasih! Kamu memilih "${labels[response] || response}"`);
    } catch (err) {
      showToast('fas fa-heart', `Feedback "${labels[response] || response}" tercatat!`);
      console.warn('EmailJS error:', err);
    }
  });
});

// ── SHARE BUTTON
document.getElementById('share-btn')?.addEventListener('click', async () => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: document.title,
        text: 'Aku baru membaca tulisan ini, mungkin kamu juga tertarik.',
        url: window.location.href
      });
      return;
    } catch (_) {
      // Abaikan jika user membatalkan dialog share
      return;
    }
  }

  try {
    await navigator.clipboard.writeText(window.location.href);
    showToast('fas fa-link', 'Link artikel berhasil disalin!');
  } catch (_) {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent('Aku baru membaca tulisan ini:');
    window.open(`https://wa.me/?text=${text}%20${url}`, '_blank');
  }
});


// ── AUTO ACTIVE NAV
document.addEventListener('DOMContentLoaded', () => {
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === currentPage);
  });
});

// ── AUTO GENERATE RELATED ARTICLES (membutuhkan database.js)
document.addEventListener('DOMContentLoaded', () => {
  const relatedGrid = document.getElementById('related-grid');
  if (!relatedGrid || typeof getArtikelTerkait !== 'function') return;

  const currentPage = location.pathname.split('/').pop() || 'index.html';
  const related = getArtikelTerkait(currentPage, 2);

  relatedGrid.innerHTML = related.map(art => {
    const catLabel = (typeof CATEGORY_LABELS !== 'undefined' && CATEGORY_LABELS[art.categories[0]])
      ? CATEGORY_LABELS[art.categories[0]]
      : art.categories[0];

    return `
      <a href="${art.slug}" class="related-card">
        <span class="related-card-category">${catLabel}</span>
        <div class="related-card-title">${art.title}</div>
      </a>
    `;
  }).join('');
});
// ── BACK TO TOP BUTTON
document.addEventListener('DOMContentLoaded', () => {
  const topBtn = document.createElement('button');
  topBtn.id = 'back-to-top';
  topBtn.type = 'button';
  topBtn.setAttribute('aria-label', 'Kembali ke atas');
  topBtn.title = 'Kembali ke atas';
  topBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
  document.body.appendChild(topBtn);

  window.addEventListener('scroll', () => {
    topBtn.classList.toggle('show', window.scrollY > 450);
  }, { passive: true });

  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});


// ── TANGGA PEMAHAMAN: prasyarat, koneksi, dan langkah berikutnya (membutuhkan database.js)
document.addEventListener('DOMContentLoaded', () => {
  if (typeof daftarArtikel === 'undefined') return;
  const page = location.pathname.split('/').pop() || 'index.html';
  const me = daftarArtikel.find(a => a.slug === page);
  if (!me) return;

  const plans = typeof daftarRencana !== 'undefined' ? daftarRencana : [];
  const bySlug = Object.fromEntries(daftarArtikel.map(a => [a.slug, a]));
  const fulfilled = Object.fromEntries(daftarArtikel.filter(a => a.fulfills).map(a => [a.fulfills, a.slug]));
  const resolve = id => bySlug[id] || (fulfilled[id] ? bySlug[fulfilled[id]] : null);
  const myPlan = me.fulfills ? plans.find(p => p.id === me.fulfills) : null;
  const INV = { applies: 'Diterapkan oleh', builds: 'Dilanjutkan oleh', contrasts: 'Berseberangan dengan', example: 'Memiliki contoh' };
  const OUT = { applies: 'Menerapkan', builds: 'Melanjutkan', contrasts: 'Berseberangan dengan', example: 'Contoh dari' };

  const mk = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };
  const link = a => { const l = mk('a', null, a.title); l.href = a.slug; return l; };
  const row = (prefix, node, extra) => {
    const li = mk('li');
    if (prefix) li.appendChild(document.createTextNode(prefix + ': '));
    li.appendChild(node);
    if (extra) li.appendChild(mk('span', 'why', extra));
    return li;
  };

  // 1) Sebelum membaca
  const reqIds = me.requires || (myPlan && myPlan.requires) || [];
  const prereqBox = document.getElementById('prereq-box'), prereqList = document.getElementById('prereq-list');
  if (prereqBox && prereqList && reqIds.length) {
    reqIds.forEach(id => {
      const a = resolve(id);
      if (a) prereqList.appendChild(row('', link(a)));
      else {
        const p = plans.find(x => x.id === id);
        const li = mk('li', 'soon', (p ? p.title : id) + ' (segera hadir)');
        prereqList.appendChild(li);
      }
    });
    prereqBox.hidden = false;
  }

  // 2) Menyambung ke pengetahuan lain
  const connectList = document.getElementById('connect-list');
  if (connectList) {
    const mine = me.concepts || [];
    (me.relations || []).forEach(r => { const a = bySlug[r.to]; if (a) connectList.appendChild(row(OUT[r.type] || 'Terkait', link(a))); });
    daftarArtikel.forEach(a => {
      if (a === me) return;
      const shared = (a.concepts || []).filter(c => mine.includes(c));
      const already = (me.relations || []).some(r => r.to === a.slug);
      if (shared.length && !already) connectList.appendChild(row('Konsep sama', link(a), shared.map(c => '# ' + c).join('  ')));
    });
    if (!connectList.children.length) connectList.appendChild(mk('li', 'soon', 'Belum ada tulisan yang terhubung. Tulisan ini membuka jalur baru.'));
  }

  // 3) Selanjutnya
  const nextBox = document.getElementById('next-box'), nextList = document.getElementById('next-list');
  if (nextBox && nextList) {
    daftarArtikel.forEach(a => {
      (a.relations || []).filter(r => r.to === page).forEach(r => nextList.appendChild(row(INV[r.type] || 'Terkait', link(a))));
    });
    plans.filter(p => !fulfilled[p.id] && (p.requires || []).some(id => resolve(id) === me)).forEach(p => {
      const ready = (p.requires || []).every(id => resolve(id));
      nextList.appendChild(row('Segera hadir', mk('span', null, p.title), p.question + (ready ? '' : ' (menunggu prasyarat lain)')));
    });
    if (nextList.children.length) nextBox.hidden = false;
  }
});
