// database.js — Single Source of Truth untuk Bvandia Science Journey

const CATEGORY_LABELS = {
  pangan: "Pangan",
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

const CATEGORY_ICONS = {
  pangan: "fa-solid fa-seedling"
  // Alternatif ikon lain di Font Awesome 6.5.0:
  // "fa-solid fa-leaf"       -> daun
  // "fa-solid fa-wheat-awn"  -> bulir padi/gandum
};

function categoryLabelHTML(cat) {
  const label = CATEGORY_LABELS[cat] || cat;
  const icon = CATEGORY_ICONS[cat];
  return icon ? `<i class="${icon} cat-icon" aria-hidden="true"></i> ${label}` : label;
}

// relations = hubungan berarah (A -> B) ke artikel lain:
//   "builds"    = mengembangkan dari (A mengembangkan gagasan dari B; anak -> induk)
//   "uses"      = menggunakan kerangka/metode dari B
//   "applies"   = menerapkan konsep/sudut pandang B ke kasus atau ranah lain
//   "example"   = menjadi kasus/contoh konkret bagi konsep di B
//   "contrasts" = berseberangan dengan argumen di B
//   reason      = alasan singkat hubungan (ditampilkan di panel Constellations)
// requires (opsional) = daftar slug artikel prasyarat; tampil di kotak "Sebelum membaca". Jika kosong dan artikel memakai fulfills, diambil dari checkpoint-nya.
// concepts = konsep yang dibahas tiap artikel. Artikel yang berbagi konsep akan tersambung di Constellations.
const daftarArtikel = [
  {
    slug: "pangan-dasar.html",
    concepts: ["teknologi pangan", "pertanian", "agroindustri"],
    relations: [
      {
        to: "apaitusains.html",
        type: "uses",
        reason: "Menggunakan kerangka berpikir ilmiah serta pemisahan fakta, tafsiran, dan pandangan saat membaca klaim keamanan pangan dan debat pangan ultra-proses."
      }
    ],
    fulfills: "pangan-dasar",
    title: "Apa Itu Teknologi Pangan? Dari Hasil Tani ke Meja Makan",
    date: "19 Desember 2026",
    categories: ["pangan"],
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Spices_in_Ubud%2C_Bali.jpg?width=1200",
    alt: "Aneka rempah dan hasil bumi segar di pasar Ubud, Bali: cabai, gula jawa, kemiri, lada, dan kunyit",
    excerpt: "Mengapa panen melimpah saja tidak cukup? Catatan dasar siswa SMK Agriteknologi Pengolahan Hasil Pertanian (APHP) tentang perjalanan hasil tani hingga meja makan: pascapanen, aktivitas air, pengawetan, keamanan pangan, dan debat pangan ultra-proses."
  },


  {
    slug: "antropologi-dasar.html",
    concepts: ["antropologi", "masyarakat", "budaya"],
    relations: [
      { to: "itsokeytobealay.html", type: "builds", reason: "Memperluas sikap tidak menghakimi ekspresi remaja menjadi kerangka emik dan relativisme metodologis dalam antropologi." },
      { to: "apaitusains.html", type: "uses", reason: "Memakai disiplin memisahkan fakta dan nilai sebagai dasar relativisme metodologis saat mengamati budaya." }
    ],
    fulfills: "antropologi-dasar",
    title: "Apa Itu Antropologi? Memahami Manusia dari Budayanya",
    date: "17 Desember 2026",
    categories: ["sosbud"],
    image: "antropologi.png", // ganti dengan nama file gambar header milikmu
    alt: "Ilustrasi antropologi dan keberagaman budaya manusia",
    excerpt: "Dari suku misterius Nacirema hingga sabung ayam di Bali: bagaimana antropolog mempelajari manusia secara mendalam tanpa terjebak menghakimi budayanya?"
  },
  {
    slug: "cara-saintifik-memilih-pemimpin-politik.html",
    concepts: ["berpikir ilmiah", "bias", "kepemimpinan"],
    relations: [
      { to: "apaitusains.html", type: "uses", reason: "Menggunakan metode ilmiah, definisi operasional, dan bukti empiris untuk menilai rekam jejak serta integritas pemimpin." },
      { to: "duniahitamputih.html", type: "builds", reason: "Mengembangkan kesadaran atas rumitnya keputusan pemimpin menjadi panduan praktis menilai calon pemimpin secara rasional." }
    ],
    title: "Cara Saintifik Memilih Pemimpin Politik",
    date: "19 November 2026",
    categories: ["sains", "sospol"],
    image: "headline.png",
    alt: "Cara Saintifik Memilih Pemimpin Politik",
    excerpt: "Menggunakan kerangka berpikir ilmiah dan bukti empiris untuk menilai kapasitas, rekam jejak, serta integritas calon pemimpin agar tidak terjebak bias politik."
  },
  {
    slug: "cancelculture.html",
    concepts: ["era digital", "bias", "masyarakat", "berpikir kritis"],
    relations: [
      { to: "artikelanalisisparalisis.html", type: "builds", reason: "Mengembangkan analisis beban informasi dan bias era digital dari level individu menuju reaksi massa di algoritma media sosial." },
      { to: "apaitusains.html", type: "applies", reason: "Menerapkan literasi kritis dan kewaspadaan terhadap bias untuk menahan dorongan ikut menghakimi secara impulsif." },
      { to: "duniahitamputih.html", type: "applies", reason: "Menerapkan kritik atas pola pikir hitam-putih pada polarisasi dan komodifikasi amarah massa di ruang digital Indonesia." }
    ],
    requires: ["artikelanalisisparalisis.html"],
    title: "Paradoks Cancel Culture di Indonesia: Dibenci tapi Dibayar, Dihujat tapi Diundang",
    date: "27 Juni 2026",
    categories: ["psikologi", "sosbud", "teknologi"],
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&q=80",
    alt: "Paradoks Cancel Culture di Indonesia",
    excerpt: "Bagaimana attention economy, rage bait, dan algoritma media sosial mengubah amarah massa menjadi komoditas yang justru menguntungkan kontroversi di Indonesia."
  },
  {
    slug: "apaitusains.html",
    concepts: ["berpikir ilmiah", "berpikir kritis", "metodologi"],
    title: 'Apa Itu "Sains"?',
    date: "17 Juni 2026",
    categories: ["sains"],
    image: "apaitusains(header1).png",
    alt: "Apa Itu Sains",
    excerpt: "Sains bukan sekadar kumpulan fakta — ia adalah cara berpikir. Artikel ini mengupas metodologi ilmiah sebagai sistem operasi berpikir yang relevan untuk semua orang."
  },
  {
    slug: "keepingtheemberalive.html",
    concepts: ["berpikir kritis", "peradaban", "keberanian", "bias", "era digital", "makna hidup"],
    relations: [
      { to: "apaitusains.html", type: "uses", reason: "Meminjam kewaspadaan terhadap bias dan klaim yang 'terasa benar' sebagai bekal refleksi etis (tautan konseptual lintas terbit)." },
      { to: "duniahitamputih.html", type: "builds", reason: "Mengembangkan kegelisahan moral dari konflik dunia yang tidak hitam-putih menjadi refleksi filosofis agar tidak mati rasa." },
      { to: "artikelanalisisparalisis.html", type: "applies", reason: "Menerapkan persoalan banjir pilihan dan kelelahan berpikir era digital ke dalam dilema eksistensial sang pemuda." },
      { to: "seninkesekian.html", type: "builds", reason: "Mengembangkan tema keberanian memeluk kenyataan dan makna hidup dari rutinitas harian ke tantangan abad ke-21." }
    ],
    title: "Keeping the Ember Alive",
    date: "12 Juni 2026",
    categories: ["filsafat"],
    extraBadges: [
      { label: "Kontemporer", filter: "filsafat", style: "background:rgba(45,106,79,0.08);color:#2d6a4f;" }
    ],
    image: "https://firesmartbc.ca/wp-content/uploads/2021/05/ember-banner.jpg",
    alt: "Diskusi antara sang pemuda dan orang tua paruh baya",
    excerpt: "Di sebuah beranda sunyi pinggir sawah, antara cahaya dingin layar ponsel dan bara kecil di tungku tanah liat, seorang pemuda abad ke-21 menggugat Tuhan, keadaan, dan dunia yang makin mati rasa, sembari menemukan kembali makna keberanian untuk tetap berpikir."
  },
  {
    slug: "spacerace.html",
    concepts: ["perang dingin", "antariksa", "peradaban"],
    relations: [
      { to: "duniahitamputih.html", type: "example", reason: "Menjadi contoh historis bagaimana rivalitas Perang Dingin dan dilema keamanan mendorong perlombaan teknologi ke antariksa." }
    ],
    title: "The Space Race",
    date: "5 Mei 2026",
    categories: ["sains", "teknologi", "sejarah"],
    image: "https://dnjpbxg2wcpr8.cloudfront.net/issue_cover/60104007ace1090010e00499/5d43f591d9e84062ddd5bcbe/60fc2012c350ab7eee05195b/1/cover.webp",
    alt: "The Space Race",
    excerpt: "Kisah lengkap persaingan Amerika Serikat dan Uni Soviet dalam menaklukkan ruang angkasa—dari Sputnik hingga pendaratan di Bulan—di tengah ketegangan Perang Dingin."
  },
  {
    slug: "duniahitamputih.html",
    concepts: ["geopolitik", "perang dingin", "hubungan internasional", "dilema keamanan", "diplomasi", "berpikir kritis"],
    relations: [
      { to: "apaitusains.html", type: "uses", reason: "Menggunakan pemisahan fakta, tafsiran, dan nilai serta sikap anti-tribal spirit untuk membaca konflik global (diperkuat saat revisi Desember 2026)." },
      { to: "antropologi-dasar.html", type: "applies", reason: "Menerapkan kacamata emik dan penundaan penghakiman budaya untuk memahami sudut pandang lain tanpa membenarkan kekerasan." },
      { to: "ekonompasar.html", type: "builds", reason: "Memperluas gagasan saling ketergantungan ekonomi dari skala pasar lokal menuju guncangan energi dan pupuk global." }
    ],
    title: "Dunia Yang Tidak Lagi Hitam dan Putih",
    date: "10 Maret 2026",
    categories: ["sospol", "sejarah"],
    image: "https://cdn.theatlantic.com/thumbor/u6qUcZBKf0f1vkof8iunjC7wb1k=/0x0:2880x1620/750x422/media/img/2025/04/29/2025_04_world_order_ben_jones/original.jpg",
    alt: "Ilustrasi tatanan dunia modern yang kompleks oleh Ben Jones",
    excerpt: "Mengapa konflik global tak sesederhana baik vs jahat? Dari dilema keamanan, perang 2026, hingga peran diplomasi dan tanggung jawab etis manusia."
  },
  {
    slug: "al-khwarizmi.html",
    concepts: ["matematika", "peradaban", "komputasi"],
    relations: [
      { to: "apaitusains.html", type: "example", reason: "Menjadi contoh historis akar lintas peradaban bagi penalaran algoritmik dan verifikasi sistematis sebelum Revolusi Ilmiah Eropa." }
    ],
    title: "Muhammad ibn Musa al-Khwarizmi",
    date: "3 Maret 2026",
    categories: ["sosbud", "sejarah"],
    image: "https://cms-imgp.jw-cdn.org/img/p/102015166/univ/art/102015166_univ_lsr_lg.jpg",
    alt: "al-khwarizmi",
    excerpt: "Kisah seorang tokoh Islam paling berpengaruh khususnya di bidang matematika, karyanya yang menjadi dasar komputasi modern."
  },
  {
    slug: "ekonompasar.html",
    concepts: ["pasar", "masyarakat"],
    title: "Ekonom Pasar",
    date: "25 Februari 2026",
    categories: ["sosbud", "opini", "ekonomi"],
    image: "pasar.png",
    alt: "Pasar Puraseda",
    excerpt: "Bagaimana pasar mampu menjadi representasi dari ekonomi alami?"
  },
  {
    slug: "itsokeytobealay.html",
    concepts: ["autentisitas", "masyarakat", "remaja"],
    title: 'The Reason Why: It\'s Okay to be "Alay"',
    date: "8 Februari 2026",
    categories: ["sosbud", "opini"],
    image: "cringe.jpg",
    alt: "meme fomo",
    excerpt: "Sedikit kritikan terhadap dinamika sosial pada remaja, yang punya dampak konstruktif pada autentisitas seseorang."
  },
  {
    slug: "seninkesekian.html",
    concepts: ["makna hidup", "keberanian"],
    title: "Senin Pagi Kesekian: Dibawah terik sinar matahari yang membakar kulit, disitu pun egoku ikut terbakar.",
    date: "1 Januari 2026",
    categories: ["psikologi"],
    image: "https://www.preventionweb.net/sites/default/files/styles/landscape_16_9/public/2025-03/shutterstock_1550454092-Custom.jpg?h=f8a80427&itok=dYhwp1Yw",
    alt: "Pilosofi Senin Pagi",
    excerpt: "Seringkali kita terjebak dalam rutinitas yang terasa mekanis hingga kehilangan arah. Lewat lensa psikologi Viktor Frankl, artikel ini mengulas bagaimana keberanian sejati bukan terletak pada ambisi besar, melainkan pada kesetiaan kita dalam memeluk kenyataan."
  },
  {
    slug: "senimengumpat.html",
    concepts: ["bahasa", "solidaritas", "masyarakat"],
    relations: [
      { to: "antropologi-dasar.html", type: "example", reason: "Menjadi contoh bahwa bahasa kasar punya fungsi sosial dan solidaritas tersembunyi yang terbaca lewat deskripsi tebal." }
    ],
    title: "Seni Mengumpat: Mengapa Kita Memaki? Mengapa Makian Justru Menjadi Perekat Persahabatan?",
    date: "19 Desember 2025",
    categories: ["sosbud", "psikologi"],
    image: "linguistik.jpg",
    alt: "Seni Mengumpat",
    excerpt: "Pernahkah kamu merasa lega setelah mengumpat? Ternyata, kata kasar bukan sekadar sampah bahasa. Dari ledakan hormon di otak hingga simbol solidaritas, mari bedah anatomi di balik 'pedasnya' lidah kita."
  },
  {
    slug: "artikelanalisisparalisis.html",
    concepts: ["pengambilan keputusan", "era digital", "bias"],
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
    .map(cat => `<span class="category-badge ${cat}" data-filter="${cat}">${categoryLabelHTML(cat)}</span>`)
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

// ─────────────────────────────────────────────────────────────
// RENCANA / CHECKPOINT: topik yang belum ditulis.
// Tampil di Constellations sebagai bintang redup. Setelah kamu menulis artikelnya,
// beri artikel itu properti  fulfills: "id-checkpoint"  maka bintangnya menyala.
//  - requires : id checkpoint lain atau slug artikel yang harus ada dulu
//               (semua terpenuhi = "siap ditulis", jika tidak = "terkunci")
//  - path     : nama jalur eksplorasi, untuk menghitung kemajuan
// Semua isi di bawah ini adalah DRAF usulan, ubah sesuai minatmu.
// ─────────────────────────────────────────────────────────────
const daftarRencana = [
  // Jalur Manusia & Budaya
  { id: "antropologi-dasar", path: "Jalur Manusia & Budaya", title: "Apa Itu Antropologi? Memahami Manusia dari Budayanya",
    categories: ["sosbud"], concepts: ["antropologi", "masyarakat", "budaya"], requires: ["itsokeytobealay.html"],
    question: "Bagaimana ilmuwan mempelajari manusia tanpa menghakimi budaya mereka?" },
  { id: "ritual-dan-makna", path: "Jalur Manusia & Budaya", title: "Ritual dan Makna: Mengapa Manusia Butuh Upacara?",
    categories: ["sosbud", "psikologi"], concepts: ["antropologi", "makna hidup", "ritual"], requires: ["antropologi-dasar", "seninkesekian.html"],
    question: "Apa yang dilakukan ritual bagi pikiran dan kebersamaan manusia?" },
  { id: "bahasa-dan-pikiran", path: "Jalur Manusia & Budaya", title: "Bahasa dan Cara Kita Berpikir",
    categories: ["sosbud"], concepts: ["bahasa", "antropologi", "kognisi"], requires: ["antropologi-dasar", "senimengumpat.html"],
    question: "Apakah bahasa yang kita pakai ikut membentuk cara kita memandang dunia?" },
  // Jalur Pikiran
  { id: "bias-kognitif", path: "Jalur Pikiran", title: "Bias Kognitif: Jebakan yang Dibuat Otak Kita Sendiri",
    categories: ["psikologi", "sains"], concepts: ["bias", "berpikir kritis", "kognisi"], requires: ["artikelanalisisparalisis.html", "cara-saintifik-memilih-pemimpin-politik.html"],
    question: "Mengapa pikiran yang cerdas pun sistematis keliru, dan bagaimana mengenalinya?" },
  { id: "otak-dan-kebiasaan", path: "Jalur Pikiran", title: "Otak dan Kebiasaan: Bagaimana Rutinitas Terbentuk",
    categories: ["psikologi", "sains"], concepts: ["kebiasaan", "otak"], requires: ["seninkesekian.html"],
    question: "Apa yang terjadi di otak saat hidup terasa berjalan otomatis?" },
  { id: "kesadaran", path: "Jalur Pikiran", title: "Apa Itu Kesadaran? Perdebatan Sains dan Filsafat",
    categories: ["filsafat", "sains"], concepts: ["kesadaran", "filsafat pikiran"], requires: ["bias-kognitif", "otak-dan-kebiasaan"],
    question: "Bisakah pengalaman sadar dijelaskan sepenuhnya oleh aktivitas otak?" },
  // Jalur Metode Ilmiah
  { id: "falsifikasi", path: "Jalur Metode Ilmiah", title: "Bisakah Sains Salah? Falsifikasi dan Batas Pengetahuan",
    categories: ["sains", "filsafat"], concepts: ["berpikir ilmiah", "metodologi", "falsifikasi"], requires: ["apaitusains.html"],
    question: "Apa yang membedakan klaim ilmiah dari klaim yang hanya terdengar ilmiah?" },
  { id: "revolusi-ilmiah", path: "Jalur Metode Ilmiah", title: "Revolusi Ilmiah: Ketika Cara Pandang Dunia Berubah",
    categories: ["sains", "sejarah"], concepts: ["berpikir ilmiah", "peradaban"], requires: ["falsifikasi", "al-khwarizmi.html"],
    question: "Bagaimana pengetahuan lama digantikan, dan siapa yang menolaknya?" },
  { id: "statistik-kehidupan", path: "Jalur Metode Ilmiah", title: "Statistik untuk Kehidupan Sehari-hari",
    categories: ["sains"], concepts: ["metodologi", "berpikir kritis", "statistik"], requires: ["falsifikasi"],
    question: "Bagaimana membaca angka tanpa mudah tertipu olehnya?" },
  // Jalur Kosmos
  { id: "bintang-lahir-mati", path: "Jalur Kosmos", title: "Bagaimana Bintang Lahir dan Mati?",
    categories: ["sains"], concepts: ["antariksa", "astronomi"], requires: ["spacerace.html"],
    question: "Dari awan gas menjadi cahaya: apa siklus hidup sebuah bintang?" },
  { id: "saturnus-cincin", path: "Jalur Kosmos", title: "Saturnus dan Rahasia Cincinnya",
    categories: ["sains"], concepts: ["antariksa", "astronomi"], requires: ["spacerace.html"],
    question: "Apa cincin Saturnus sebenarnya, dan dari mana asalnya?" },
  { id: "astronomi-dunia-islam", path: "Jalur Kosmos", title: "Astronomi di Dunia Islam: Dari Observatorium ke Peta Bintang",
    categories: ["sains", "sejarah"], concepts: ["astronomi", "peradaban", "matematika"], requires: ["al-khwarizmi.html", "bintang-lahir-mati"],
    question: "Bagaimana pengamatan langit pada masa itu mengubah ilmu pengetahuan?" },
  // Jalur Kuasa & Masyarakat
  { id: "ekonomi-perilaku", path: "Jalur Kuasa & Masyarakat", title: "Ekonomi Perilaku: Mengapa Manusia Tidak Selalu Rasional?",
    categories: ["ekonomi", "psikologi"], concepts: ["pasar", "bias", "pengambilan keputusan"], requires: ["ekonompasar.html", "artikelanalisisparalisis.html"],
    question: "Bagaimana psikologi mengubah cara kita memahami pasar dan keputusan?" },
  { id: "teori-negara", path: "Jalur Kuasa & Masyarakat", title: "Mengapa Negara Ada? Teori-Teori Tentang Kekuasaan",
    categories: ["sospol", "filsafat"], concepts: ["kepemimpinan", "geopolitik"], requires: ["duniahitamputih.html"],
    question: "Dari mana kekuasaan memperoleh legitimasinya?" },
  { id: "teknologi-masyarakat", path: "Jalur Kuasa & Masyarakat", title: "Teknologi dan Masyarakat: Siapa Membentuk Siapa?",
    categories: ["teknologi", "sosbud"], concepts: ["era digital", "masyarakat"], requires: ["artikelanalisisparalisis.html", "spacerace.html"],
    question: "Apakah teknologi mengikuti kebutuhan manusia, atau manusia yang menyesuaikan diri?" },
  // ── Jalur Pangan & Agroindustri (draf usulan: ubah sesuai yang kamu pelajari) ──
  { id: "pangan-dasar", path: "Jalur Teknologi Pangan", title: "Apa Itu Teknologi Pangan? Dari Hasil Tani ke Meja Makan",
    categories: ["pangan"], concepts: ["teknologi pangan", "pertanian", "agroindustri"], requires: [],
    question: "Apa yang sebenarnya terjadi pada hasil pertanian sebelum menjadi makanan yang kita beli?" },
  { id: "komposisi-pangan", path: "Jalur Teknologi Pangan", title: "Isi Makanan: Air, Karbohidrat, Protein, dan Lemak",
    categories: ["pangan", "sains"], concepts: ["komposisi pangan", "gizi", "kimia pangan"], requires: ["pangan-dasar"],
    question: "Mengapa komposisi sebuah bahan menentukan cara kita mengolah dan menyimpannya?" },
  { id: "kerusakan-pangan", path: "Jalur Teknologi Pangan", title: "Mengapa Makanan Rusak? Mikroba, Enzim, dan Reaksi Kimia",
    categories: ["pangan", "sains"], concepts: ["kerusakan pangan", "mikroba", "kimia pangan"], requires: ["komposisi-pangan"],
    question: "Apa saja yang membuat bahan pangan berubah, dan mana yang bisa dicegah?" },
  { id: "pengawetan-pangan", path: "Jalur Teknologi Pangan", title: "Seni Mengawetkan: Dari Pengeringan sampai Pasteurisasi",
    categories: ["pangan", "sejarah"], concepts: ["pengawetan", "kerusakan pangan", "peradaban"], requires: ["kerusakan-pangan"],
    question: "Bagaimana manusia belajar menahan waktu pada makanan?" },
  { id: "fermentasi", path: "Jalur Teknologi Pangan", title: "Fermentasi: Tempe, Tape, dan Mikroba yang Bekerja untuk Kita",
    categories: ["pangan", "sosbud"], concepts: ["fermentasi", "mikroba", "budaya"], requires: ["kerusakan-pangan", "antropologi-dasar"],
    question: "Mengapa mikroba yang bisa merusak makanan juga bisa menciptakan makanan favorit kita?" },
  { id: "pascapanen", path: "Jalur Teknologi Pangan", title: "Pascapanen: Mengapa Buah dan Sayur Cepat Membusuk?",
    categories: ["pangan", "sains"], concepts: ["pascapanen", "pertanian", "kerusakan pangan"], requires: ["pangan-dasar", "kerusakan-pangan"],
    question: "Apa yang terjadi pada hasil panen sejak dipetik sampai tiba di tangan konsumen?" },
  { id: "keamanan-pangan", path: "Jalur Keamanan Pangan", title: "Apa Itu Keamanan Pangan? Bahaya Biologis, Kimia, dan Fisik",
    categories: ["pangan"], concepts: ["keamanan pangan", "mikroba", "risiko"], requires: ["kerusakan-pangan"],
    question: "Apa bedanya makanan yang rusak dengan makanan yang berbahaya?" },
  { id: "haccp", path: "Jalur Keamanan Pangan", title: "HACCP: Cara Industri Mencegah Bahaya Sebelum Terjadi",
    categories: ["pangan", "teknologi"], concepts: ["keamanan pangan", "sistem mutu", "risiko"], requires: ["keamanan-pangan"],
    question: "Mengapa mencegah bahaya sejak proses dianggap lebih baik daripada menguji produk di akhir?" },
  { id: "label-pangan", path: "Jalur Keamanan Pangan", title: "Membaca Label Pangan: Apa yang Tersembunyi di Balik Kemasan?",
    categories: ["pangan", "sospol"], concepts: ["label pangan", "regulasi", "pengambilan keputusan"], requires: ["keamanan-pangan"],
    question: "Bagaimana aturan dan label membantu konsumen mengambil keputusan?" },
  { id: "pangan-industri", path: "Jalur Industri & Masa Depan Pangan", title: "Dari Dapur ke Pabrik: Bagaimana Industri Mengolah Pangan?",
    categories: ["pangan", "ekonomi"], concepts: ["agroindustri", "industri", "pasar"], requires: ["pangan-dasar", "pengawetan-pangan"],
    question: "Apa yang berubah ketika pengolahan pangan dilakukan dalam skala besar?" },
  { id: "inovasi-pangan", path: "Jalur Industri & Masa Depan Pangan", title: "Kemajuan Pangan: Dari Pengalengan sampai Pangan Fungsional",
    categories: ["pangan", "sejarah", "teknologi"], concepts: ["inovasi pangan", "pengawetan", "peradaban"], requires: ["pengawetan-pangan", "pangan-industri"],
    question: "Inovasi apa yang paling mengubah cara manusia menyimpan dan menikmati makanan?" },
  { id: "nilai-tambah-limbah", path: "Jalur Industri & Masa Depan Pangan", title: "Limbah Jadi Berkah: Nilai Tambah dari Sisa Hasil Pertanian",
    categories: ["pangan", "ekonomi"], concepts: ["agroindustri", "pascapanen", "keberlanjutan"], requires: ["pascapanen", "pangan-industri"],
    question: "Bagaimana sisa pengolahan bisa menjadi produk baru yang bernilai?" },
  { id: "pangan-masa-depan", path: "Jalur Industri & Masa Depan Pangan", title: "Pangan Masa Depan: Ketahanan Pangan dan Protein Alternatif",
    categories: ["pangan", "teknologi", "sospol"], concepts: ["ketahanan pangan", "inovasi pangan", "era digital"], requires: ["inovasi-pangan", "teknologi-masyarakat"],
    question: "Bagaimana teknologi bisa membantu memberi makan dunia tanpa merusak bumi?" }
];
