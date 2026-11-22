import React, { useState, useEffect, useRef, useCallback } from "react";
import { Heart, Sparkles, Gift, Star, Trophy, ChevronDown, Swords, ScrollText, Crown } from "lucide-react";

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
    {
      tag: "MAIN QUEST",
      title: "Pertemuan Pertama",
      desc: "Awal dari semua achievement. Dunia berubah sejak hari itu.",
    },
    {
      tag: "SIDE QUEST",
      title: "Kencan Pertama yang Canggung",
      desc: "Gugup, banyak diam, tapi berhasil diselesaikan dengan senyum.",
    },
    {
      tag: "BOSS FIGHT",
      title: "Melewati Masa Sulit Bareng",
      desc: "Ujian terberat, dimenangkan bukan sendirian — tapi berdua.",
    },
    {
      tag: "DLC",
      title: "Liburan & Momen Konyol",
      desc: "Konten bonus terbaik yang nggak ada di quest manapun.",
    },
    {
      tag: "FINAL QUEST",
      title: "Hari Ini",
      desc: "Level up ke chapter baru. Achievement unlocked: satu tahun lebih hebat.",
    },
  ],
};

const COLORS = {
  cream: "#faf7f5",
  creamSoft: "#f2ece8",
  rose: "#b85c6c",
  roseDeep: "#964553",
  gold: "#c9a15a",
  plum: "#2c2623",
};

/* ============================================================
   Hook: reveal saat elemen masuk viewport
   ============================================================ */
function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.unobserve(el);
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* ============================================================
   Confetti — canvas custom, tanpa dependency eksternal
   ============================================================ */
function useConfetti(canvasRef) {
  const particlesRef = useRef([]);
  const rafRef = useRef(null);
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const loop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particlesRef.current.forEach((p) => {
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

    particlesRef.current = particlesRef.current.filter(
      (p) => p.life > 0 && p.y < canvas.height + 40
    );

    if (particlesRef.current.length > 0) {
      rafRef.current = requestAnimationFrame(loop);
    } else {
      rafRef.current = null;
    }
  }, [canvasRef]);

  const fire = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const palette = [COLORS.rose, COLORS.roseDeep, COLORS.gold, "#ffffff", COLORS.creamSoft];
    const count = reducedMotion ? 30 : 140;

    for (let i = 0; i < count; i++) {
      particlesRef.current.push({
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

    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(loop);
    }
  }, [canvasRef, loop, reducedMotion]);

  return fire;
}

/* ============================================================
   Countdown
   ============================================================ */
function useCountdown(target) {
  const [remaining, setRemaining] = useState(target.getTime() - Date.now());
  useEffect(() => {
    const id = setInterval(() => setRemaining(target.getTime() - Date.now()), 1000);
    return () => clearInterval(id);
  }, [target]);

  const clamped = Math.max(remaining, 0);
  const days = Math.floor(clamped / (1000 * 60 * 60 * 24));
  const hours = Math.floor((clamped / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((clamped / (1000 * 60)) % 60);
  const seconds = Math.floor((clamped / 1000) % 60);
  return { days, hours, minutes, seconds, arrived: clamped <= 0 };
}

/* ============================================================
   HUD bar — signature element: XP bar mengikuti scroll
   ============================================================ */
function XpHud({ sectionLabel }) {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setPct(h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const level = Math.min(4, Math.floor(pct / 25) + 1);

  return (
    <div className="fixed top-0 left-0 right-0 z-40 flex items-center gap-2 px-3 py-1.5 md:px-5 md:py-2 backdrop-blur-sm"
      style={{ backgroundColor: "rgba(250,247,245,0.85)", borderBottom: `1px solid ${COLORS.creamSoft}` }}>
      <span
        className="text-[10px] md:text-xs font-bold tracking-widest px-2 py-0.5 rounded-full shrink-0"
        style={{ backgroundColor: COLORS.plum, color: COLORS.cream, fontFamily: "'Press Start 2P', monospace" }}
      >
        LV.{level}
      </span>
      <div className="flex-1 h-2 md:h-2.5 rounded-full overflow-hidden" style={{ backgroundColor: COLORS.creamSoft }}>
        <div
          className="h-full rounded-full transition-[width] duration-200 ease-out"
          style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${COLORS.rose}, ${COLORS.gold})` }}
        />
      </div>
      <span className="hidden sm:block text-[10px] md:text-xs shrink-0" style={{ color: COLORS.plum, opacity: 0.6 }}>
        {sectionLabel}
      </span>
    </div>
  );
}

/* ============================================================
   Section 1 — Hero
   ============================================================ */
function Hero({ onStart }) {
  const { days, hours, minutes, seconds, arrived } = useCountdown(CONFIG.tanggalUlangTahun);

  const units = [
    { label: "Hari", value: days },
    { label: "Jam", value: hours },
    { label: "Menit", value: minutes },
    { label: "Detik", value: seconds },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 md:px-12 pt-16 pb-20 text-center overflow-hidden"
      style={{ backgroundColor: COLORS.cream }}
    >
      {/* ambient sparkle */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full animate-pulse"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              width: i % 3 === 0 ? 6 : 3,
              height: i % 3 === 0 ? 6 : 3,
              backgroundColor: i % 2 === 0 ? COLORS.rose : COLORS.gold,
              animationDuration: `${2 + (i % 4)}s`,
            }}
          />
        ))}
      </div>

      <span
        className="relative mb-4 inline-flex items-center gap-2 text-[10px] md:text-xs tracking-[0.25em] px-3 py-1.5 rounded-full"
        style={{ backgroundColor: COLORS.creamSoft, color: COLORS.roseDeep, fontFamily: "'Press Start 2P', monospace" }}
      >
        <Sparkles size={14} /> QUEST BARU TERSEDIA
      </span>

      <h1
        className="relative text-4xl sm:text-5xl md:text-7xl leading-tight max-w-4xl"
        style={{ fontFamily: "'Cinzel', serif", color: COLORS.plum }}
      >
        Level Up:
        <br />
        <span style={{ color: COLORS.rose }}>Birthday Quest</span>
      </h1>

      <p className="relative mt-5 max-w-md md:max-w-lg text-base md:text-lg" style={{ color: COLORS.plum, opacity: 0.75 }}>
        Untuk {CONFIG.namaPacar} — pemain terbaik dalam permainan hidupku.
        Satu quest spesial menantimu di bawah sini.
      </p>

      {/* Countdown HUD */}
      <div className="relative mt-10 grid grid-cols-4 gap-2 sm:gap-3 md:gap-4 w-full max-w-md">
        {units.map((u) => (
          <div
            key={u.label}
            className="flex flex-col items-center justify-center rounded-2xl py-3 sm:py-4 shadow-sm"
            style={{ backgroundColor: "#fff", border: `1px solid ${COLORS.creamSoft}` }}
          >
            <span className="text-xl sm:text-2xl md:text-3xl font-bold tabular-nums" style={{ color: COLORS.roseDeep }}>
              {String(u.value).padStart(2, "0")}
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-widest mt-1" style={{ color: COLORS.plum, opacity: 0.6 }}>
              {u.label.toUpperCase()}
            </span>
          </div>
        ))}
      </div>
      {arrived && (
        <p className="relative mt-3 text-sm font-semibold" style={{ color: COLORS.rose }}>
          Hari H sudah tiba! 🎉
        </p>
      )}

      <button
        onClick={onStart}
        className="relative mt-10 inline-flex items-center gap-2 rounded-full px-8 py-4 text-base md:text-lg font-semibold shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-4"
        style={{ backgroundColor: COLORS.rose, color: "#fff" }}
      >
        <Swords size={20} /> Start Quest
      </button>

      <ChevronDown
        className="relative mt-8 animate-bounce"
        size={22}
        style={{ color: COLORS.plum, opacity: 0.4 }}
      />
    </section>
  );
}

/* ============================================================
   Section 2 — Character Stats
   ============================================================ */
function StatBar({ label, value, delay, inView }) {
  return (
    <div>
      <div className="flex justify-between text-xs md:text-sm mb-1.5">
        <span style={{ color: COLORS.plum }}>{label}</span>
        <span style={{ color: COLORS.roseDeep }} className="font-semibold tabular-nums">
          {inView ? value : 0}%
        </span>
      </div>
      <div className="h-2.5 md:h-3 rounded-full overflow-hidden" style={{ backgroundColor: COLORS.creamSoft }}>
        <div
          className="h-full rounded-full transition-[width] ease-out"
          style={{
            width: inView ? `${value}%` : "0%",
            transitionDuration: "1200ms",
            transitionDelay: `${delay}ms`,
            background: `linear-gradient(90deg, ${COLORS.rose}, ${COLORS.gold})`,
          }}
        />
      </div>
    </div>
  );
}

function ProfileSection() {
  const [ref, inView] = useInView(0.3);

  return (
    <section
      id="profile"
      ref={ref}
      className="min-h-screen flex items-center px-4 md:px-12 py-20"
      style={{ backgroundColor: COLORS.creamSoft }}
    >
      <div className="mx-auto w-full max-w-3xl">
        <div
          className={`rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ backgroundColor: "#fff", border: `1px solid ${COLORS.cream}` }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-8">
            <div
              className="w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center shrink-0 shadow-inner"
              style={{ background: `linear-gradient(135deg, ${COLORS.rose}, ${COLORS.gold})` }}
            >
              <Crown className="text-white" size={34} />
            </div>
            <div>
              <p className="text-[10px] md:text-xs tracking-widest mb-1" style={{ color: COLORS.roseDeep, fontFamily: "'Press Start 2P', monospace" }}>
                PLAYER CARD
              </p>
              <h2 className="text-2xl md:text-3xl font-bold" style={{ fontFamily: "'Cinzel', serif", color: COLORS.plum }}>
                {CONFIG.namaPacar}
              </h2>
              <p className="text-sm mt-0.5" style={{ color: COLORS.rose }}>
                {CONFIG.gelar}
              </p>
            </div>
          </div>

          <div className="space-y-5">
            {CONFIG.stats.map((s, i) => (
              <StatBar key={s.label} label={s.label} value={s.value} delay={i * 150} inView={inView} />
            ))}
          </div>

          <div className="mt-8 pt-6 flex items-center gap-2 text-xs md:text-sm" style={{ borderTop: `1px dashed ${COLORS.creamSoft}`, color: COLORS.plum, opacity: 0.6 }}>
            <Star size={16} style={{ color: COLORS.gold }} />
            Status: Sudah Max Level di hatiku, tapi terus naik terus tiap hari.
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Section 3 — Quest Log (Memories timeline)
   ============================================================ */
function QuestCard({ quest, index, inView }) {
  return (
    <div
      className={`relative pl-10 md:pl-12 pb-10 last:pb-0 transition-all duration-700 ${
        inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <span
        className="absolute left-0 top-0 flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full shadow-md"
        style={{ backgroundColor: COLORS.rose }}
      >
        <ScrollText size={14} className="text-white" />
      </span>
      {index !== CONFIG.quests.length - 1 && (
        <span
          className="absolute left-[13px] md:left-[15px] top-7 md:top-8 bottom-0 w-px"
          style={{ backgroundColor: COLORS.creamSoft }}
        />
      )}
      <p className="text-[10px] tracking-widest mb-1.5" style={{ color: COLORS.gold, fontFamily: "'Press Start 2P', monospace" }}>
        {quest.tag}
      </p>
      <h3 className="text-lg md:text-xl font-semibold mb-1" style={{ color: COLORS.plum, fontFamily: "'Cinzel', serif" }}>
        {quest.title}
      </h3>
      <p className="text-sm md:text-base max-w-xl" style={{ color: COLORS.plum, opacity: 0.7 }}>
        {quest.desc}
      </p>
      <span
        className="inline-flex items-center gap-1 mt-2 text-xs font-semibold rounded-full px-2.5 py-1"
        style={{ backgroundColor: COLORS.creamSoft, color: COLORS.roseDeep }}
      >
        <Trophy size={12} /> Completed
      </span>
    </div>
  );
}

function QuestsSection() {
  const [ref, inView] = useInView(0.15);
  return (
    <section id="quests" ref={ref} className="min-h-screen px-4 md:px-12 py-20" style={{ backgroundColor: COLORS.cream }}>
      <div className="mx-auto w-full max-w-2xl">
        <div className="text-center mb-12">
          <p className="text-[10px] md:text-xs tracking-widest mb-2" style={{ color: COLORS.roseDeep, fontFamily: "'Press Start 2P', monospace" }}>
            QUEST LOG
          </p>
          <h2 className="text-3xl md:text-4xl" style={{ fontFamily: "'Cinzel', serif", color: COLORS.plum }}>
            Perjalanan Kita Sejauh Ini
          </h2>
        </div>

        <div>
          {CONFIG.quests.map((q, i) => (
            <QuestCard key={q.title} quest={q} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Section 4 — Finale
   ============================================================ */
function FinaleSection({ onFireConfetti }) {
  const [ref, inView] = useInView(0.3);
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    onFireConfetti();
  };

  return (
    <section
      id="finale"
      ref={ref}
      className="min-h-screen flex items-center px-4 md:px-12 py-20"
      style={{ background: `linear-gradient(180deg, ${COLORS.creamSoft}, ${COLORS.cream})` }}
    >
      <div className="mx-auto w-full max-w-xl text-center">
        <p
          className={`text-[10px] md:text-xs tracking-widest mb-2 transition-opacity duration-700 ${inView ? "opacity-100" : "opacity-0"}`}
          style={{ color: COLORS.roseDeep, fontFamily: "'Press Start 2P', monospace" }}
        >
          FINAL QUEST
        </p>
        <h2
          className={`text-3xl md:text-5xl mb-6 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          style={{ fontFamily: "'Cinzel', serif", color: COLORS.plum }}
        >
          Buka Hadiahmu
        </h2>

        {!opened ? (
          <button
            onClick={handleOpen}
            className="inline-flex flex-col items-center gap-3 rounded-3xl px-10 py-8 shadow-lg transition-transform duration-300 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-4"
            style={{ backgroundColor: "#fff", border: `2px dashed ${COLORS.rose}` }}
          >
            <Gift size={44} style={{ color: COLORS.rose }} />
            <span className="font-semibold" style={{ color: COLORS.plum }}>
              Ketuk untuk membuka
            </span>
          </button>
        ) : (
          <div
            className="rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl text-left animate-[fadeIn_0.6s_ease]"
            style={{ backgroundColor: "#fff" }}
          >
            <span
              className="inline-flex items-center gap-2 mb-4 text-xs font-bold px-3 py-1.5 rounded-full"
              style={{ backgroundColor: COLORS.rose, color: "#fff" }}
            >
              <Trophy size={14} /> LEVEL UP! Sekarang Level {CONFIG.levelBaru}
            </span>
            <p className="text-base md:text-lg leading-relaxed" style={{ color: COLORS.plum }}>
              Selamat ulang tahun, {CONFIG.namaPacar}. Dari semua achievement yang pernah aku raih,
              menemukanmu adalah yang paling nggak pernah aku sesali. Makasih udah jadi partner
              player terbaik di co-op mode kehidupan ini — lewatin quest gampang, boss fight susah,
              sampai side quest random yang bikin ketawa. Semoga tahun ini penuh XP kebahagiaan,
              achievement baru, dan drop rate keberuntungan yang tinggi. Aku sayang kamu. 💛
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm" style={{ color: COLORS.roseDeep }}>
              <Heart size={16} fill={COLORS.rose} style={{ color: COLORS.rose }} />
              Achievement Unlocked: Dicintai Sepenuh Hati
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ============================================================
   App
   ============================================================ */
export default function App() {
  const canvasRef = useRef(null);
  const fire = useConfetti(canvasRef);
  const heroRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Press+Start+2P&family=Quicksand:wght@400;500;600;700&display=swap";
    document.head.appendChild(link);
    document.body.style.fontFamily = "'Quicksand', sans-serif";
    return () => document.head.removeChild(link);
  }, []);

  const handleStart = () => {
    fire();
    setTimeout(() => {
      document.getElementById("profile")?.scrollIntoView({ behavior: "smooth" });
    }, 450);
  };

  return (
    <div className="w-full min-h-screen" style={{ backgroundColor: COLORS.cream }}>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px);} to { opacity: 1; transform: translateY(0);} }
        @media (prefers-reduced-motion: reduce) {
          * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
        }
      `}</style>

      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-50" />
      <XpHud sectionLabel="Birthday Quest" />

      <div ref={heroRef}>
        <Hero onStart={handleStart} />
      </div>
      <div ref={profileRef}>
        <ProfileSection />
      </div>
      <QuestsSection />
      <FinaleSection onFireConfetti={fire} />
    </div>
  );
}
