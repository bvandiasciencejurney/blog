// database.js — Single Source of Truth untuk Bvandia Science Journey

const CATEGORY_LABELS = {
  psikologi: "Psikologi",
  sains: "Sains",
  opini: "Opini",
  sospol: "Sosial-Politik",
  ekonomi: "Ekonomi",
  sosbud: "Sosial-Budaya",
  sejarah: "Sejarah",
  teknologi: "Teknologi",
  filsafat: "Filsafat"
};

const daftarArtikel = [
  {
    slug: "cara-saintifik-memilih-pemimpin-politik.html",
    title: "Cara Saintifik Memilih Pemimpin Politik",
    date: "19 November 2026",
    categories: ["sains", "sospol"],
    image: "headline.png",
    alt: "Cara Saintifik Memilih Pemimpin Politik",
    excerpt: "Menggunakan kerangka berpikir ilmiah dan bukti empiris untuk menilai kapasitas, rekam jejak, serta integritas calon pemimpin agar tidak terjebak bias politik."
  },
  {
    slug: "apaitusains.html",
    title: 'Apa Itu "Sains"?',
    date: "17 Juni 2026",
    categories: ["sains"],
    image: "apaitusains(header1).png",
    alt: "Apa Itu Sains",
    excerpt: "Sains bukan sekadar kumpulan fakta — ia adalah cara berpikir. Artikel ini mengupas metodologi ilmiah sebagai sistem operasi berpikir yang relevan untuk semua orang."
  },
  {
    slug: "keepingtheemberalive.html",
    title: "Keeping The Ember Alive",
    date: "12 Juni 2026",
    categories: ["filsafat"],
    extraBadges: [
      { label: "Kontemporer", filter: "filsafat", style: "background:rgba(45,106,79,0.08);color:#2d6a4f;" }
    ],
    image: "https://firesmartbc.ca/wp-content/uploads/2021/05/ember-banner.jpg",
    alt: "Keeping the Ember Alive",
    excerpt: "Pemuda abad-21 yang menjadi penerus estafet peradaban dengan semangat keberanian dan keyakinannya akan berfikir adalah hal yang mutlak dan tak terbatas, sehingga ia tidak pernah takut untuk terus berfikir dan bertanya untuk mendapatkan secerca cahaya."
  },
  {
    slug: "spacerace.html",
    title: "The Space Race",
    date: "5 Mei 2026",
    categories: ["sains", "teknologi", "sejarah"],
    image: "https://dnjpbxg2wcpr8.cloudfront.net/issue_cover/60104007ace1090010e00499/5d43f591d9e84062ddd5bcbe/60fc2012c350ab7eee05195b/1/cover.webp",
    alt: "The Space Race",
    excerpt: "Kisah lengkap persaingan Amerika Serikat dan Uni Soviet dalam menaklukkan ruang angkasa—dari Sputnik hingga pendaratan di Bulan—di tengah ketegangan Perang Dingin."
  },
  {
    slug: "duniahitamputih.html",
    title: "Dunia Yang Tidak Lagi Hitam dan Putih",
    date: "10 Maret 2026",
    categories: ["sospol", "sejarah"],
    image: "https://cdn.theatlantic.com/thumbor/u6qUcZBKf0f1vkof8iunjC7wb1k=/0x0:2880x1620/750x422/media/img/2025/04/29/2025_04_world_order_ben_jones/original.jpg",
    alt: "Dunia",
    excerpt: "Melihat bagaimana kompleksnya geopolitik global khususnya dalam kaca mata Hubungan Internasional."
  },
  {
    slug: "al-khwarizmi.html",
    title: "Muhammad ibn Musa al-Khwarizmi",
    date: "3 Maret 2026",
    categories: ["sosbud", "sejarah"],
    image: "https://cms-imgp.jw-cdn.org/img/p/102015166/univ/art/102015166_univ_lsr_lg.jpg",
    alt: "al-khwarizmi",
    excerpt: "Kisah seorang tokoh Islam paling berpengaruh khususnya di bidang matematika, karyanya yang menjadi dasar komputasi modern."
  },
  {
    slug: "ekonompasar.html",
    title: "Ekonom Pasar",
    date: "25 Februari 2026",
    categories: ["sosbud", "opini", "ekonomi"],
    image: "pasar.png",
    alt: "Pasar Puraseda",
    excerpt: "Bagaimana pasar mampu menjadi representasi dari ekonomi alami?"
  },
  {
    slug: "itsokeytobealay.html",
    title: 'The Reason Why: It\'s Okay to be "Alay"',
    date: "8 Februari 2026",
    categories: ["sosbud", "opini"],
    image: "cringe.jpg",
    alt: "meme fomo",
    excerpt: "Sedikit kritikan terhadap dinamika sosial pada remaja, yang punya dampak konstruktif pada autentisitas seseorang."
  },
  {
    slug: "seninkesekian.html",
    title: "Senin Pagi Kesekian: Dibawah terik sinar matahari yang membakar kulit, disitu pun egoku ikut terbakar.",
    date: "1 Januari 2026",
    categories: ["psikologi"],
    image: "https://www.preventionweb.net/sites/default/files/styles/landscape_16_9/public/2025-03/shutterstock_1550454092-Custom.jpg?h=f8a80427&itok=dYhwp1Yw",
    alt: "Pilosofi Senin Pagi",
    excerpt: "Seringkali kita terjebak dalam rutinitas yang terasa mekanis hingga kehilangan arah. Lewat lensa psikologi Viktor Frankl, artikel ini mengulas bagaimana keberanian sejati bukan terletak pada ambisi besar, melainkan pada kesetiaan kita dalam memeluk kenyataan."
  },
  {
    slug: "senimengumpat.html",
    title: "Seni Mengumpat: Mengapa Kita Memaki? Mengapa Makian Justru Menjadi Perekat Persahabatan?",
    date: "19 Desember 2025",
    categories: ["sosbud", "psikologi"],
    image: "linguistik.jpg",
    alt: "Seni Mengumpat",
    excerpt: "Pernahkah kamu merasa lega setelah mengumpat? Ternyata, kata kasar bukan sekadar sampah bahasa. Dari ledakan hormon di otak hingga simbol solidaritas, mari bedah anatomi di balik 'pedasnya' lidah kita."
  },
  {
    slug: "artikelanalisisparalisis.html",
    title: '"Berpikir Terlalu Lama, Hidup Terlalu Singkat" Tentang Analysis Paralysis di Zaman Digital',
    date: "20 November 2025",
    categories: ["psikologi"],
    image: "analysisparalysis.jpg",
    alt: "Analysis Paralysis",
    excerpt: "Pembahasan tentang apa itu analysis paralysis, dan bagaimana era informasi dan digital memperburuk keadaan."
  }
];

// Helper 1: Membuat markup kartu artikel standar
function createArticleCardHTML(artikel) {
  const badgesHTML = artikel.categories
    .map(cat => `<span class="category-badge ${cat}" data-filter="${cat}">${CATEGORY_LABELS[cat] || cat}</span>`)
    .join("");

  const extraBadgesHTML = (artikel.extraBadges || [])
    .map(b => `<span class="category-badge" style="${b.style}" data-filter="${b.filter}">${b.label}</span>`)
    .join("");

  return `
    <div class="article-card" data-categories="${artikel.categories.join(" ")}">
      <img src="${artikel.image}" alt="${artikel.alt || artikel.title}" loading="lazy">
      <div class="article-content">
        <div class="badges">${badgesHTML}${extraBadgesHTML}</div>
        <div class="article-date">${artikel.date}</div>
        <h3>${artikel.title}</h3>
        <p>${artikel.excerpt}</p>
        <a href="${artikel.slug}" class="read-more">Baca Selengkapnya</a>
      </div>
    </div>
  `;
}

// Helper 2: Mencari artikel terkait berdasarkan kesamaan kategori
function getArtikelTerkait(currentSlug, limit = 2) {
  const current = daftarArtikel.find(a => a.slug === currentSlug);
  const others = daftarArtikel.filter(a => a.slug !== currentSlug);

  if (!current) return others.slice(0, limit);

  const scored = others
    .map(art => ({
      artikel: art,
      score: art.categories.filter(c => current.categories.includes(c)).length
    }))
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map(item => item.artikel);
}
