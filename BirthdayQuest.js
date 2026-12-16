<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Level Up: Birthday Quest</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Press+Start+2P&family=Quicksand:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
  /* ============================================================
     KONFIGURASI WARNA & FONT
     ============================================================ */
  :root{
    --cream:#faf7f5;
    --cream-soft:#f2ece8;
    --rose:#b85c6c;
    --rose-deep:#964553;
    --gold:#c9a15a;
    --plum:#2c2623;
  }
  *{box-sizing:border-box;}
  html{scroll-behavior:smooth;}
  body{
    margin:0;
    font-family:'Quicksand', sans-serif;
    background:var(--cream);
    color:var(--plum);
    overflow-x:hidden;
  }
  .wrap{ padding-left:1rem; padding-right:1rem; }
  @media (min-width:768px){ .wrap{ padding-left:3rem; padding-right:3rem; } }
  .container{ max-width:56rem; margin:0 auto; width:100%; }
  .container-sm{ max-width:40rem; margin:0 auto; width:100%; }
  .container-md{ max-width:48rem; margin:0 auto; width:100%; }

  section{ min-height:100vh; display:flex; align-items:center; padding-top:5rem; padding-bottom:5rem; }

  h1,h2{ font-family:'Cinzel', serif; margin:0; }
  .eyebrow{ font-family:'Press Start 2P', monospace; letter-spacing:0.2em; font-size:10px; }
  @media (min-width:768px){ .eyebrow{ font-size:12px; } }

  /* -------- HUD -------- */
  #hud{
    position:fixed; top:0; left:0; right:0; z-index:40;
    display:flex; align-items:center; gap:.5rem;
    padding:.4rem .75rem;
    background:rgba(250,247,245,0.85);
    backdrop-filter:blur(4px);
    border-bottom:1px solid var(--cream-soft);
  }
  #hud .lv{
    font-family:'Press Start 2P', monospace; font-size:10px;
    background:var(--plum); color:var(--cream);
    padding:2px 8px; border-radius:999px; flex-shrink:0;
  }
  #hud .track{ flex:1; height:10px; border-radius:999px; background:var(--cream-soft); overflow:hidden; }
  #hud .fill{ height:100%; width:0%; border-radius:999px; background:linear-gradient(90deg,var(--rose),var(--gold)); transition:width .15s ease-out; }
  #hud .lbl{ font-size:11px; opacity:.6; flex-shrink:0; display:none; }
  @media (min-width:640px){ #hud .lbl{ display:block; } }

  /* -------- confetti canvas -------- */
  #confetti-canvas{ position:fixed; inset:0; pointer-events:none; z-index:50; }

  /* -------- HERO -------- */
  #hero{ position:relative; flex-direction:column; text-align:center; overflow:hidden; background:var(--cream); }
  .sparkle{ position:absolute; border-radius:50%; opacity:.4; animation:pulse 3s ease-in-out infinite; }
  @keyframes pulse{ 0%,100%{opacity:.15;} 50%{opacity:.5;} }
  .badge-tag{
    display:inline-flex; align-items:center; gap:.5rem;
    background:var(--cream-soft); color:var(--rose-deep);
    padding:.4rem .9rem; border-radius:999px; margin-bottom:1rem;
  }
  h1.title{ font-size:2.2rem; line-height:1.2; max-width:48rem; color:var(--plum); }
  h1.title .accent{ color:var(--rose); }
  @media (min-width:640px){ h1.title{ font-size:3rem; } }
  @media (min-width:768px){ h1.title{ font-size:4.2rem; } }
  .subtitle{ margin-top:1.2rem; max-width:32rem; opacity:.75; font-size:1rem; }
  @media (min-width:768px){ .subtitle{ font-size:1.1rem; } }

  .countdown{ margin-top:2.5rem; display:grid; grid-template-columns:repeat(4,1fr); gap:.6rem; width:100%; max-width:26rem; }
  .countdown .box{ background:#fff; border:1px solid var(--cream-soft); border-radius:1rem; padding:.9rem 0; display:flex; flex-direction:column; align-items:center; }
  .countdown .num{ font-size:1.4rem; font-weight:700; color:var(--rose-deep); font-variant-numeric:tabular-nums; }
  @media (min-width:768px){ .countdown .num{ font-size:1.9rem; } }
  .countdown .lab{ font-size:9px; letter-spacing:.15em; opacity:.6; margin-top:.25rem; }

  .btn-start{
    margin-top:2.5rem; display:inline-flex; align-items:center; gap:.6rem;
    background:var(--rose); color:#fff; border:none; border-radius:999px;
    padding:1rem 2rem; font-size:1.05rem; font-weight:600; cursor:pointer;
    font-family:'Quicksand',sans-serif;
    box-shadow:0 10px 25px -8px rgba(184,92,108,.6);
    transition:transform .2s ease;
  }
  .btn-start:hover{ transform:scale(1.05); }
  .btn-start:active{ transform:scale(.95); }
  .chevron{ margin-top:2rem; opacity:.4; animation:bounce 1.6s infinite; }
  @keyframes bounce{ 0%,100%{transform:translateY(0);} 50%{transform:translateY(6px);} }

  /* -------- PROFILE -------- */
  #profile{ background:var(--cream-soft); }
  .card{
    background:#fff; border:1px solid var(--cream); border-radius:1.5rem;
    padding:1.75rem; box-shadow:0 20px 40px -20px rgba(44,38,35,.15);
    opacity:0; transform:translateY(2rem); transition:all .7s ease;
  }
  .card.reveal{ opacity:1; transform:translateY(0); }
  @media (min-width:768px){ .card{ padding:2.5rem; } }
  .profile-head{ display:flex; flex-direction:column; gap:1.1rem; margin-bottom:2rem; }
  @media (min-width:640px){ .profile-head{ flex-direction:row; align-items:center; } }
  .avatar{
    width:80px; height:80px; border-radius:50%; flex-shrink:0;
    display:flex; align-items:center; justify-content:center;
    background:linear-gradient(135deg,var(--rose),var(--gold));
    box-shadow:inset 0 2px 6px rgba(0,0,0,.15);
  }
  .avatar svg{ width:34px; height:34px; color:#fff; }
  .stat-row{ margin-bottom:1.2rem; }
  .stat-row:last-child{ margin-bottom:0; }
  .stat-top{ display:flex; justify-content:space-between; font-size:.85rem; margin-bottom:.4rem; }
  .stat-top .v{ color:var(--rose-deep); font-weight:600; font-variant-numeric:tabular-nums; }
  .stat-track{ height:10px; border-radius:999px; background:var(--cream-soft); overflow:hidden; }
  .stat-fill{ height:100%; width:0%; border-radius:999px; background:linear-gradient(90deg,var(--rose),var(--gold)); transition:width 1.2s ease-out; }
  .card-footer{ margin-top:2rem; padding-top:1.4rem; border-top:1px dashed var(--cream-soft); display:flex; align-items:center; gap:.5rem; font-size:.85rem; opacity:.65; }

  /* -------- QUESTS -------- */
  #quests{ background:var(--cream); }
  .quest-item{
    position:relative; padding-left:2.6rem; padding-bottom:2.4rem;
    opacity:0; transform:translateX(-1.5rem); transition:all .7s ease;
  }
  .quest-item.reveal{ opacity:1; transform:translateX(0); }
  .quest-item:last-child{ padding-bottom:0; }
  .quest-dot{
    position:absolute; left:0; top:0; width:28px; height:28px; border-radius:50%;
    background:var(--rose); display:flex; align-items:center; justify-content:center;
    box-shadow:0 4px 10px rgba(184,92,108,.4);
  }
  .quest-dot svg{ width:14px; height:14px; color:#fff; }
  .quest-line{ position:absolute; left:13px; top:28px; bottom:0; width:1px; background:var(--cream-soft); }
  .quest-tag{ font-family:'Press Start 2P',monospace; font-size:9px; color:var(--gold); margin-bottom:.4rem; }
  .quest-title{ font-family:'Cinzel',serif; font-size:1.2rem; margin-bottom:.3rem; }
  @media (min-width:768px){ .quest-title{ font-size:1.4rem; } }
  .quest-desc{ opacity:.7; max-width:34rem; font-size:.95rem; }
  .quest-done{
    display:inline-flex; align-items:center; gap:.3rem; margin-top:.6rem;
    font-size:.75rem; font-weight:600; background:var(--cream-soft); color:var(--rose-deep);
    padding:.3rem .7rem; border-radius:999px;
  }
  .quest-done svg{ width:12px; height:12px; }

  /* -------- FINALE -------- */
  #finale{ background:linear-gradient(180deg,var(--cream-soft),var(--cream)); text-align:center; flex-direction:column; }
  .gift-btn{
    display:inline-flex; flex-direction:column; align-items:center; gap:.7rem;
    background:#fff; border:2px dashed var(--rose); border-radius:1.5rem;
    padding:2rem 2.5rem; cursor:pointer; transition:transform .3s ease;
    font-family:'Quicksand',sans-serif; font-weight:600; color:var(--plum);
  }
  .gift-btn:hover{ transform:scale(1.05); }
  .gift-btn:active{ transform:scale(.95); }
  .gift-btn svg{ width:44px; height:44px; color:var(--rose); }
  .letter{
    background:#fff; border-radius:1.5rem; padding:2rem; text-align:left;
    box-shadow:0 20px 40px -20px rgba(44,38,35,.2);
    animation:fadeIn .6s ease;
  }
  @keyframes fadeIn{ from{opacity:0; transform:translateY(8px);} to{opacity:1; transform:translateY(0);} }
  .level-badge{
    display:inline-flex; align-items:center; gap:.5rem; margin-bottom:1rem;
    background:var(--rose); color:#fff; font-size:.8rem; font-weight:700;
    padding:.4rem .8rem; border-radius:999px;
  }
  .level-badge svg{ width:14px; height:14px; }
  .letter p{ line-height:1.7; font-size:1rem; }
  .letter .footer-line{ margin-top:1.4rem; display:flex; align-items:center; gap:.5rem; font-size:.9rem; color:var(--rose-deep); }
  .letter .footer-line svg{ width:16px; height:16px; }

  @media (prefers-reduced-motion: reduce){
    *{ animation-duration:.01ms !important; transition-duration:.01ms !important; }
  }
</style>
</head>
<body>

<canvas id="confetti-canvas"></canvas>

<div id="hud">
  <span class="lv" id="hud-lv">LV.1</span>
  <div class="track"><div class="fill" id="hud-fill"></div></div>
  <span class="lbl">Birthday Quest</span>
</div>

<!-- ============ SECTION 1: HERO ============ -->
<section id="hero" class="wrap">
  <div class="sparkles" id="sparkles"></div>

  <span class="badge-tag">✨ QUEST BARU TERSEDIA</span>

  <h1 class="title">Level Up:<br><span class="accent">Birthday Quest</span></h1>

  <p class="subtitle">Untuk <span id="nama-1"></span> — pemain terbaik dalam permainan hidupku. Satu quest spesial menantimu di bawah sini.</p>

  <div class="countdown">
    <div class="box"><span class="num" id="cd-days">00</span><span class="lab">HARI</span></div>
    <div class="box"><span class="num" id="cd-hours">00</span><span class="lab">JAM</span></div>
    <div class="box"><span class="num" id="cd-min">00</span><span class="lab">MENIT</span></div>
    <div class="box"><span class="num" id="cd-sec">00</span><span class="lab">DETIK</span></div>
  </div>
  <p id="arrived-msg" style="display:none;margin-top:.8rem;font-weight:600;color:var(--rose);">Hari H sudah tiba! 🎉</p>

  <button class="btn-start" id="start-btn">⚔️ Start Quest</button>

  <div class="chevron">⌄</div>
</section>

<!-- ============ SECTION 2: PROFILE ============ -->
<section id="profile" class="wrap">
  <div class="container-md">
    <div class="card" id="profile-card">
      <div class="profile-head">
        <div class="avatar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 8l4 4 6-8 6 8 4-4-2 10H4L2 8z"/></svg>
        </div>
        <div>
          <p class="eyebrow" style="color:var(--rose-deep);margin-bottom:.25rem;">PLAYER CARD</p>
          <h2 style="font-size:1.6rem;color:var(--plum);" id="nama-2"></h2>
          <p style="color:var(--rose);margin-top:.2rem;" id="gelar"></p>
        </div>
      </div>
      <div id="stats-container"></div>
      <div class="card-footer">
        ⭐ Status: Sudah Max Level di hatiku, tapi terus naik terus tiap hari.
      </div>
    </div>
  </div>
</section>

<!-- ============ SECTION 3: QUESTS ============ -->
<section id="quests" class="wrap">
  <div class="container-sm">
    <div style="text-align:center;margin-bottom:3rem;">
      <p class="eyebrow" style="color:var(--rose-deep);margin-bottom:.5rem;">QUEST LOG</p>
      <h2 style="font-size:1.9rem;color:var(--plum);">Perjalanan Kita Sejauh Ini</h2>
    </div>
    <div id="quest-list"></div>
  </div>
</section>

<!-- ============ SECTION 4: FINALE ============ -->
<section id="finale" class="wrap">
  <div class="container-sm">
    <p class="eyebrow" style="color:var(--rose-deep);margin-bottom:.5rem;">FINAL QUEST</p>
    <h2 style="font-size:2.2rem;color:var(--plum);margin-bottom:1.5rem;">Buka Hadiahmu</h2>

    <div id="gift-wrap">
      <button class="gift-btn" id="gift-btn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="8" width="18" height="13" rx="1"/><path d="M12 8v13M3 8h18M12 8c-2 0-4-1.5-4-3.5S9.5 1 12 3c2.5-2 6-.5 6 1.5S14 8 12 8zM12 8c2 0 4-1.5 4-3.5"/></svg>
        <span>Ketuk untuk membuka</span>
      </button>
    </div>
  </div>
</section>

<script>
/* ============================================================
   KONFIGURASI — ubah bagian ini sesuai pacarmu
   ============================================================ */
const CONFIG = {
  namaPacar: "Sayangku",
  levelBaru: 21, // umur baru dia
  tanggalUlangTahun: new Date("2026-08-20T00:00:00"), // ganti ke tanggal ulang tahunnya
  gelar: "Ratu Hatiku — Rank S",
  stats: [
    { label: "Kecantikan", value: 100 },
    { label: "Kebaikan Hati", value: 98 },
    { label: "Kesabaran (ke aku)", value: 95 },
    { label: "Kecerdasan", value: 97 },
    { label: "Rasa Sayang", value: 100 },
  ],
  quests: [
    { tag: "MAIN QUEST", title: "Pertemuan Pertama", desc: "Awal dari semua achievement. Dunia berubah sejak hari itu." },
    { tag: "SIDE QUEST", title: "Kencan Pertama yang Canggung", desc: "Gugup, banyak diam, tapi berhasil diselesaikan dengan senyum." },
    { tag: "BOSS FIGHT", title: "Melewati Masa Sulit Bareng", desc: "Ujian terberat, dimenangkan bukan sendirian — tapi berdua." },
    { tag: "DLC", title: "Liburan & Momen Konyol", desc: "Konten bonus terbaik yang nggak ada di quest manapun." },
    { tag: "FINAL QUEST", title: "Hari Ini", desc: "Level up ke chapter baru. Achievement unlocked: satu tahun lebih hebat." },
  ],
  suratFinal: `Selamat ulang tahun, {nama}. Dari semua achievement yang pernah aku raih, menemukanmu adalah yang paling nggak pernah aku sesali. Makasih udah jadi partner player terbaik di co-op mode kehidupan ini — lewatin quest gampang, boss fight susah, sampai side quest random yang bikin ketawa. Semoga tahun ini penuh XP kebahagiaan, achievement baru, dan drop rate keberuntungan yang tinggi. Aku sayang kamu. 💛`,
};

/* ------------- isi konten dari CONFIG ------------- */
document.getElementById("nama-1").textContent = CONFIG.namaPacar;
document.getElementById("nama-2").textContent = CONFIG.namaPacar;
document.getElementById("gelar").textContent = CONFIG.gelar;

const statsContainer = document.getElementById("stats-container");
CONFIG.stats.forEach((s, i) => {
  const row = document.createElement("div");
  row.className = "stat-row";
  row.innerHTML = `
    <div class="stat-top"><span>${s.label}</span><span class="v" data-val="${s.value}">0%</span></div>
    <div class="stat-track"><div class="stat-fill" data-val="${s.value}" style="transition-delay:${i*150}ms"></div></div>
  `;
  statsContainer.appendChild(row);
});

const questList = document.getElementById("quest-list");
CONFIG.quests.forEach((q, i) => {
  const item = document.createElement("div");
  item.className = "quest-item";
  item.style.transitionDelay = (i * 150) + "ms";
  item.innerHTML = `
    <span class="quest-dot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h12l4 4v12H4z"/><path d="M8 9h8M8 13h8M8 17h4"/></svg></span>
    ${i !== CONFIG.quests.length - 1 ? '<span class="quest-line"></span>' : ''}
    <p class="quest-tag">${q.tag}</p>
    <h3 class="quest-title">${q.title}</h3>
    <p class="quest-desc">${q.desc}</p>
    <span class="quest-done">🏆 Completed</span>
  `;
  questList.appendChild(item);
});

/* ------------- sparkles ambient ------------- */
const sparkleWrap = document.getElementById("sparkles");
sparkleWrap.style.position = "absolute";
sparkleWrap.style.inset = "0";
sparkleWrap.style.pointerEvents = "none";
for (let i = 0; i < 18; i++) {
  const s = document.createElement("span");
  s.className = "sparkle";
  const size = i % 3 === 0 ? 6 : 3;
  s.style.left = ((i * 37) % 100) + "%";
  s.style.top = ((i * 53) % 100) + "%";
  s.style.width = size + "px";
  s.style.height = size + "px";
  s.style.background = i % 2 === 0 ? "var(--rose)" : "var(--gold)";
  s.style.animationDuration = (2 + (i % 4)) + "s";
  sparkleWrap.appendChild(s);
}

/* ------------- countdown ------------- */
function updateCountdown() {
  const remaining = Math.max(CONFIG.tanggalUlangTahun.getTime() - Date.now(), 0);
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining / 3600000) % 24);
  const mins = Math.floor((remaining / 60000) % 60);
  const secs = Math.floor((remaining / 1000) % 60);
  document.getElementById("cd-days").textContent = String(days).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("cd-min").textContent = String(mins).padStart(2, "0");
  document.getElementById("cd-sec").textContent = String(secs).padStart(2, "0");
  if (remaining <= 0) document.getElementById("arrived-msg").style.display = "block";
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* ------------- confetti (canvas custom) ------------- */
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
let particles = [];
let rafId = null;
const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function fireConfetti() {
  const palette = ["#b85c6c", "#964553", "#c9a15a", "#ffffff", "#f2ece8"];
  const count = reducedMotion ? 30 : 140;
  for (let i = 0; i < count; i++) {
    particles.push({
      x: canvas.width / 2 + (Math.random() - 0.5) * 120,
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 14,
      vy: -Math.random() * 10 - 4,
      size: Math.random() * 8 + 5,
      rotation: Math.random() * 360,
      vr: (Math.random() - 0.5) * 10,
      color: palette[Math.floor(Math.random() * palette.length)],
      shape: Math.random() > 0.5 ? "circle" : "rect",
      life: 130 + Math.random() * 40,
      maxLife: 170,
    });
  }
  if (!rafId) rafId = requestAnimationFrame(loop);
}

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.vy += 0.12;
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.vr;
    p.life -= 1;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.globalAlpha = Math.max(p.life / p.maxLife, 0);
    ctx.fillStyle = p.color;
    if (p.shape === "circle") {
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    }
    ctx.restore();
  });
  particles = particles.filter((p) => p.life > 0 && p.y < canvas.height + 40);
  if (particles.length > 0) {
    rafId = requestAnimationFrame(loop);
  } else {
    rafId = null;
  }
}

/* ------------- start quest button ------------- */
document.getElementById("start-btn").addEventListener("click", () => {
  fireConfetti();
  setTimeout(() => {
    document.getElementById("profile").scrollIntoView({ behavior: "smooth" });
  }, 450);
});

/* ------------- gift box ------------- */
let opened = false;
document.getElementById("gift-btn").addEventListener("click", function () {
  if (opened) return;
  opened = true;
  fireConfetti();
  const wrap = document.getElementById("gift-wrap");
  const letterText = CONFIG.suratFinal.replace("{nama}", CONFIG.namaPacar);
  wrap.innerHTML = `
    <div class="letter">
      <span class="level-badge">🏆 LEVEL UP! Sekarang Level ${CONFIG.levelBaru}</span>
      <p>${letterText}</p>
      <div class="footer-line">❤️ Achievement Unlocked: Dicintai Sepenuh Hati</div>
    </div>
  `;
});

/* ------------- HUD scroll progress ------------- */
const hudFill = document.getElementById("hud-fill");
const hudLv = document.getElementById("hud-lv");
window.addEventListener("scroll", () => {
  const h = document.documentElement.scrollHeight - window.innerHeight;
  const pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
  hudFill.style.width = pct + "%";
  hudLv.textContent = "LV." + Math.min(4, Math.floor(pct / 25) + 1);
}, { passive: true });

/* ------------- reveal on scroll (IntersectionObserver) ------------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("reveal");
      if (entry.target.id === "profile-card") {
        document.querySelectorAll(".stat-fill").forEach((el) => {
          el.style.width = el.dataset.val + "%";
        });
        document.querySelectorAll(".stat-top .v").forEach((el) => {
          el.textContent = el.dataset.val + "%";
        });
      }
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

revealObserver.observe(document.getElementById("profile-card"));
document.querySelectorAll(".quest-item").forEach((el) => revealObserver.observe(el));
</script>
</body>
</html>
