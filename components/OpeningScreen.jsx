"use client";

import { useState, useMemo, useRef, useEffect } from "react";

/* ---------- Flower rain data ---------- */

const PETAL_PALETTES = [
  ["#e0243f", "#a30f2b"],
  ["#c8102e", "#8e0b24"],
  ["#f58aa3", "#e0526f"],
  ["#fbc4d0", "#f08ba3"],
  ["#ffe1d6", "#f3b9a5"],
  ["#f6dfa8", "#e2b866"],
];

const HEART_COLORS = [
  ["#d81e3f", "#9e0f29"],
  ["#c4142f", "#8e0b24"],
  ["#ee5a78", "#c93556"],
  ["#f7a1b4", "#e07088"],
  ["#b30d2a", "#7d0a1e"],
];

const GOLD_CLIPS = [
  "[clip-path:polygon(15%_0,100%_25%,70%_100%,0_65%)]",
  "[clip-path:polygon(0_20%,60%_0,100%_55%,35%_100%)]",
  "[clip-path:polygon(30%_0,100%_40%,75%_100%,5%_80%)]",
];

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function makeRain(scale = 1) {
  const items = [];
  let id = 0;

  const add = (type, count, make) => {
    for (let i = 0; i < Math.round(count * scale); i++) {
      items.push({ id: id++, type, ...make() });
    }
  };

  add("petal", 48, () => {
    const [c1, c2] = pick(PETAL_PALETTES);
    return {
      left: Math.random() < 0.5 ? rand(45, 102) : rand(-2, 45),
      size: rand(14, 34),
      delay: rand(0, 2.4),
      dur: rand(3.2, 4.4),
      sway: rand(-90, 90),
      r0: rand(0, 360),
      c1,
      c2,
    };
  });

  add("heart", 22, () => {
    const [c1, c2] = pick(HEART_COLORS);
    return {
      left: rand(-2, 100),
      size: rand(16, 32),
      delay: rand(0, 2.4),
      dur: rand(3.4, 4.6),
      sway: rand(-80, 80),
      r0: rand(-40, 40),
      c1,
      c2,
    };
  });

  add("gold", 36, () => ({
    left: Math.random() < 0.6 ? rand(50, 102) : rand(-2, 50),
    size: rand(5, 13),
    delay: rand(0, 2.4),
    dur: rand(2.8, 4),
    sway: rand(-60, 60),
    r0: rand(0, 360),
    shape: Math.floor(rand(0, 3)),
  }));

  add("spark", 14, () => ({
    left: rand(3, 95),
    top: rand(4, 92),
    size: rand(12, 26),
    delay: rand(0, 3),
  }));

  const bokeh = Array.from({ length: 14 }, (_, i) => ({
    id: i,
    l: rand(-5, 90),
    t: rand(-5, 90),
    s: rand(70, 170),
    d: rand(0, 2),
  }));

  return { items, bokeh };
}

/* ---------- Decorations (images from /public/images/decor) ---------- */
/* Apni PNG/WebP use karni ho to bas extension badal do */

const IMG = {
  branch: "/images/decor/blossom-branch.svg",
  ribbon: "/images/decor/ribbon-right.svg",
  breath: "/images/decor/babys-breath.svg",
  rose: "/images/decor/rose.svg",
  petal1: "/images/decor/petal-1.svg",
  petal2: "/images/decor/petal-2.svg",
};

function Decor({ src, className = "" }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      aria-hidden="true"
      draggable={false}
      decoding="async"
      className={`pointer-events-none absolute select-none object-contain ${className}`}
    />
  );
}

/* ---------- Gift (SVG, animated lid) ---------- */

function GiftSvg({ open }) {
  return (
    <svg
      className="relative z-[2] block h-full w-full overflow-visible"
      viewBox="0 0 300 260"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="beamGrad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#fff6d6" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff6d6" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="innerGlow" cx="50%" cy="50%" r="60%">
          <stop offset="0" stopColor="#fff8dc" />
          <stop offset="1" stopColor="#e58aa2" />
        </radialGradient>
      </defs>

      <ellipse cx="150" cy="240" rx="118" ry="13" fill="#b4556e" opacity=".22" />

      {/* body */}
      <polygon points="45,125 150,160 150,240 45,205" fill="#f6c9d3" />
      <polygon points="150,160 255,125 255,205 150,240" fill="#eeb1c0" />
      <polygon points="45,125 150,95 255,125 150,160" fill="url(#innerGlow)" />

      {/* body ribbons */}
      <polygon points="82.5,137.5 105.5,145.2 105.5,225.2 82.5,217.5" fill="#962f4a" />
      <polygon points="194.5,145.2 217.5,137.5 217.5,217.5 194.5,225.2" fill="#b24a68" />

      {/* hearts */}
      <g fill="#e9889f" fontSize="15" textAnchor="middle">
        <text x="62" y="176">♥</text>
        <text x="128" y="200">♥</text>
        <text x="64" y="205">♥</text>
        <text x="172" y="206">♥</text>
        <text x="236" y="176">♥</text>
        <text x="232" y="200">♥</text>
      </g>

      {/* light beam */}
      <polygon
        className={`transition-opacity delay-[400ms] duration-1000 ${
          open ? "opacity-100" : "opacity-0"
        }`}
        points="70,118 230,118 292,-40 8,-40"
        fill="url(#beamGrad)"
      />

      {/* LID */}
      <g
        style={{
          transformOrigin: "38px 127px",
          transform: open
            ? "translate(-30px, -90px) rotate(-26deg)"
            : "translate(0px, 0px) rotate(0deg)",
          transition: "transform 1.2s cubic-bezier(.2,.8,.2,1)",
        }}
      >
        <polygon points="38,95 150,130 150,162 38,127" fill="#f9d3dc" />
        <polygon points="150,130 262,95 262,127 150,162" fill="#f1b9c6" />
        <polygon points="38,95 150,62 262,95 150,130" fill="#fbdde4" />

        <polygon points="82.5,81.9 105.5,75.1 217.5,109.1 194.5,115.9" fill="#b9506d" />
        <polygon points="194.5,74.9 217.5,82.1 105.5,116.1 82.5,108.9" fill="#a8405b" />
        <polygon points="82.5,108.9 105.5,116.1 105.5,148.1 82.5,140.9" fill="#8f2f48" />
        <polygon points="194.5,116.1 217.5,108.9 217.5,140.9 194.5,148.1" fill="#b04a66" />

        {/* bow */}
        <path d="M144 98 C132 116 122 128 112 146 L128 150 C134 134 144 120 154 106Z" fill="#a03a56" />
        <path d="M156 98 C168 116 178 128 188 146 L172 150 C166 134 156 120 146 106Z" fill="#9b3550" />
        <path d="M150 92 C128 38 70 42 78 78 C82 98 126 104 150 92Z" fill="#b24a68" />
        <path d="M148 90 C130 56 98 56 100 76 C102 90 128 96 148 90Z" fill="#8f2f48" />
        <path d="M150 92 C172 38 230 42 222 78 C218 98 174 104 150 92Z" fill="#b24a68" />
        <path d="M152 90 C170 56 202 56 200 76 C198 90 172 96 152 90Z" fill="#8f2f48" />
        <path d="M100 62 C112 52 130 56 140 72" stroke="#e08ba2" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".7" />
        <path d="M200 62 C188 52 170 56 160 72" stroke="#e08ba2" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".7" />
        <ellipse cx="150" cy="94" rx="15" ry="12" fill="#c25a76" />
        <ellipse cx="147" cy="90" rx="7" ry="4" fill="#e08ba2" opacity=".6" />

        {/* tag */}
        <path d="M162 100 Q210 100 233 140" stroke="#a03a56" strokeWidth="1.6" fill="none" />
        <g transform="translate(214 134) rotate(-10)">
          <polygon points="8,0 28,0 36,8 36,46 0,46 0,8" fill="#fde8ec" stroke="#dda0b0" strokeWidth="1" />
          <circle cx="18" cy="9" r="2.5" fill="#f3a9bb" />
          <text x="18" y="35" fontSize="22" fill="#b24a68" textAnchor="middle">♡</text>
        </g>
      </g>

      <path
        d="M54 58 L40 50 M46 76 L28 76 M246 58 L260 50 M254 76 L272 76"
        stroke="#d98aa0"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ---------- Main component ---------- */

const PAGE_BG =
  "linear-gradient(160deg,#ffffff 0%,#fffafb 55%,#fff1f4 100%)";

const REVEAL_BG = [
  "radial-gradient(circle at 12% 85%, rgba(255,184,100,.85), transparent 45%)",
  "radial-gradient(circle at 88% 12%, rgba(255,232,180,.9), transparent 42%)",
  "radial-gradient(circle at 50% 50%, #ffd9df 0%, transparent 70%)",
  "linear-gradient(160deg, #f6b8c4, #d9647c 55%, #8b3f56)",
].join(",");

export default function OpeningScreen({ onOpen }) {
  const [stage, setStage] = useState(1);
  const [rain, setRain] = useState(null);
  const timers = useRef([]);

  useEffect(() => {
    return () => timers.current.forEach(clearTimeout);
  }, []);

  const handleOpen = () => {
    if (stage !== 1) return;

    const isSmall = typeof window !== "undefined" && window.innerWidth < 480;
    setRain(makeRain(isSmall ? 0.7 : 1));

    setStage(2); // gift opens + rain starts
    timers.current.push(setTimeout(() => setStage(3), 1200)); // magic reveal
    timers.current.push(setTimeout(() => onOpen(), 6900)); // birthday page
  };

  const particles = useMemo(
    () =>
      Array.from({ length: 35 }, (_, i) => ({
        id: i,
        x: Math.cos((i * 37 * Math.PI) / 180) * (80 + (i % 5) * 38),
        y: Math.sin((i * 37 * Math.PI) / 180) * (80 + (i % 5) * 38),
        delay: i * 0.025,
        symbol: ["♥", "✦", "♡", "✧"][i % 4],
      })),
    []
  );

  // Background ambient hearts (deterministic -> no hydration mismatch)
  const ambient = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: (i * 29 + 7) % 96,
        top: (i * 47 + 11) % 92,
        size: 10 + ((i * 5) % 14),
        delay: (i % 6) * 0.9,
        symbol: ["♥", "✦", "♡", "✧"][i % 4],
      })),
    []
  );

  const open = stage >= 2;

  return (
    <main
      className="relative isolate flex min-h-svh w-full flex-col items-center justify-center overflow-hidden px-3.5 py-5 text-wine-900"
      style={{ background: PAGE_BG }}
    >
      {/* soft light patches */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_40%,#ffffff_0%,transparent_65%)] opacity-90" />
      <div className="pointer-events-none absolute -left-10 top-1/4 -z-10 h-72 w-72 rounded-full bg-white blur-3xl" />
      <div className="pointer-events-none absolute -right-10 bottom-1/4 -z-10 h-72 w-72 rounded-full bg-[#fde3e9]/60 blur-3xl" />

      {/* ambient floating hearts */}
      {stage === 1 &&
        ambient.map((a) => (
          <span
            key={a.id}
            aria-hidden="true"
            className="pointer-events-none absolute z-[1] animate-drift text-wine-500/60"
            style={{
              left: `${a.left}%`,
              top: `${a.top}%`,
              fontSize: a.size,
              animationDelay: `${a.delay}s`,
            }}
          >
            {a.symbol}
          </span>
        ))}

      {/* corner decorations (images) */}
      <Decor
        src={IMG.branch}
        className="left-0 top-0 z-[2] h-auto w-[min(58vw,300px)] [@media(max-height:600px)]:w-[min(38vw,170px)]"
      />
      <Decor
        src={IMG.ribbon}
        className="right-0 top-0 z-[2] h-auto w-[min(32vw,170px)] [@media(max-height:600px)]:w-[min(20vw,100px)]"
      />
      <Decor
        src={IMG.ribbon}
        className="bottom-0 left-0 z-[2] h-auto w-[min(34vw,180px)] rotate-180 [@media(max-height:600px)]:w-[min(20vw,100px)]"
      />
      <Decor
        src={IMG.breath}
        className="bottom-0 right-0 z-[2] h-auto w-[min(46vw,240px)] [@media(max-height:600px)]:w-[min(30vw,140px)]"
      />

      {/* Magical reveal */}
      {stage === 3 && (
        <div
          className="pointer-events-none fixed inset-0 z-20 animate-reveal-appear overflow-hidden"
          style={{ background: REVEAL_BG }}
        >
          <div className="absolute inset-0 overflow-hidden">
            {rain?.bokeh.map((b) => (
              <span
                key={b.id}
                className="absolute animate-bokeh rounded-full opacity-0"
                style={{
                  left: `${b.l}%`,
                  top: `${b.t}%`,
                  width: b.s,
                  height: b.s,
                  animationDelay: `${b.d}s`,
                  background:
                    "radial-gradient(circle, rgba(255,244,214,.75) 0%, rgba(255,214,170,.35) 55%, rgba(255,214,170,0) 72%)",
                }}
              />
            ))}
          </div>

          <div className="absolute left-1/2 top-[48%] h-[20vmax] w-[20vmax] animate-bloom rounded-full bg-[#fffaf0] shadow-[0_0_60px_35px_#fff5d8,0_0_130px_75px_#f7d1d6,0_0_220px_110px_#e29cab]" />
          <div className="absolute left-1/2 top-[48%] h-20 w-20 -translate-x-1/2 -translate-y-1/2 animate-ring rounded-full border-2 border-[#fff5d8] shadow-[0_0_25px_#fff5d8]" />

          {particles.map((p) => (
            <span
              key={p.id}
              className="absolute left-1/2 top-[48%] animate-particle text-base text-[#fff5d8] [text-shadow:0_0_15px_#fff] sm:text-xl"
              style={{
                "--x": `${p.x}px`,
                "--y": `${p.y}px`,
                animationDelay: `${p.delay}s`,
              }}
            >
              {p.symbol}
            </span>
          ))}

          <div className="absolute left-1/2 top-[48%] z-[3] w-[90%] animate-message-reveal text-center text-wine-900">
            <span className="font-display text-[10px] tracking-[2px] [text-shadow:0_1px_12px_#fff] sm:text-xs sm:tracking-[3px]">
              ✧ A LITTLE MAGIC FOR YOU ✧
            </span>
            <h2 className="my-3.5 font-script text-[clamp(46px,14vw,72px)] font-normal [text-shadow:0_2px_20px_#fff]">
              Made with Love
            </h2>
            <p className="font-display text-[15px] italic [text-shadow:0_1px_12px_#fff]">
              Every little surprise is just for you, Tennuu ♡
            </p>
          </div>

          <div className="absolute inset-0 animate-white-flash bg-[#fff5f7] opacity-0" />
        </div>
      )}

      {/* Full-screen flower rain */}
      {open && rain && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 overflow-hidden [perspective:700px]"
        >
          {rain.items.map((p) => {
            if (p.type === "spark") {
              return (
                <svg
                  key={p.id}
                  viewBox="0 0 24 24"
                  className="absolute animate-twinkle fill-[#fff6c9] opacity-0 drop-shadow-[0_0_6px_#fff1b0]"
                  style={{
                    left: `${p.left}%`,
                    top: `${p.top}%`,
                    width: p.size,
                    height: p.size,
                    animationDelay: `${p.delay}s`,
                  }}
                >
                  <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z" />
                </svg>
              );
            }

            const base = {
              left: `${p.left}%`,
              "--sway": `${p.sway}px`,
              "--r0": `${p.r0}deg`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.dur}s`,
            };

            if (p.type === "heart") {
              return (
                <span
                  key={p.id}
                  className="absolute top-0 animate-petal-fall opacity-0 will-change-transform"
                  style={{ ...base, width: p.size, height: p.size }}
                >
                  <svg viewBox="0 0 24 24" className="block h-full w-full">
                    <path
                      d="M12 21.5C5 16.2 2 12.6 2 8.8 2 5.9 4.2 3.8 6.9 3.8c1.9 0 3.6 1 5.1 3 1.5-2 3.2-3 5.1-3C19.8 3.8 22 5.9 22 8.8c0 3.8-3 7.4-10 12.7z"
                      fill={p.c1}
                      stroke={p.c2}
                      strokeWidth=".8"
                    />
                  </svg>
                </span>
              );
            }

            if (p.type === "gold") {
              return (
                <span
                  key={p.id}
                  className={`absolute top-0 animate-petal-fall opacity-0 will-change-transform ${GOLD_CLIPS[p.shape]}`}
                  style={{
                    ...base,
                    width: p.size,
                    height: p.size,
                    background:
                      "linear-gradient(135deg,#fff3b8,#e0a93f 60%,#b8801f)",
                  }}
                />
              );
            }

            return (
              <span
                key={p.id}
                className="absolute top-0 animate-petal-fall rounded-[70%_30%_65%_35%/60%_45%_55%_40%] opacity-0 shadow-[inset_-2px_-3px_6px_rgba(0,0,0,.18),inset_2px_2px_4px_rgba(255,255,255,.35)] will-change-transform"
                style={{
                  ...base,
                  width: p.size,
                  height: p.size * 1.2,
                  background: `radial-gradient(circle at 30% 25%, ${p.c1} 0%, ${p.c2} 100%)`,
                }}
              />
            );
          })}
        </div>
      )}

      {/* Arch frame */}
      <section
        className="
          relative z-[4] flex w-[min(92vw,480px)] animate-fade-up flex-col items-center
          rounded-t-[200px] rounded-b-[28px] border-[1.5px] border-[#f5c6d1]
          bg-gradient-to-b from-[#fff0f3]/90 to-white/70 px-6 pb-8 pt-[84px] text-center
          shadow-[0_20px_60px_rgba(180,85,110,0.18),inset_0_0_40px_rgba(255,255,255,0.35)]
          backdrop-blur-[5px]
          before:pointer-events-none before:absolute before:inset-[7px]
          before:rounded-t-[193px] before:rounded-b-[22px]
          before:border before:border-[#f5c6d1]/60 before:content-['']
          [@media(max-height:700px)]:pb-[20px] [@media(max-height:700px)]:pt-[60px]
          [@media(max-height:600px)]:pt-12
        "
      >
        <p className="m-0 font-display text-[10px] font-medium tracking-[2.5px] text-wine-700 sm:text-[11px] sm:tracking-[3px]">
          A SPECIAL SURPRISE FOR
        </p>

        <h1 className="relative mt-1 inline-block font-script text-[clamp(64px,19vw,96px)] font-normal leading-[1.1] text-wine-700 [@media(max-height:700px)]:text-[clamp(50px,15vw,72px)]">
          Tennuu
          <span className="absolute -right-[30px] top-0.5 font-display text-[0.42em] text-wine-500">
            ♡
          </span>
        </h1>

        <div className="mb-3 mt-1 flex w-[62%] items-center gap-2.5 text-[10px] text-wine-500">
          <i className="h-px flex-1 bg-gradient-to-r from-transparent via-[#d9889e] to-transparent" />
          <b className="font-normal">♥</b>
          <i className="h-px flex-1 bg-gradient-to-r from-transparent via-[#d9889e] to-transparent" />
        </div>

        <p className="mb-1 max-w-[340px] font-display text-[clamp(16px,4.8vw,22px)] italic leading-[1.45] text-wine-900 [@media(max-height:600px)]:text-sm">
          Someone made something special just for you...
        </p>

        {/* Gift */}
        <div
          className="
            relative mt-2 aspect-[300/260] w-[min(84vw,380px)] animate-gift-float
            [@media(max-height:600px)]:w-[min(56vw,230px)]
            [@media(max-height:700px)]:w-[min(68vw,290px)]
          "
        >
          <div className="absolute -bottom-[6%] -left-[12%] -right-[12%] z-0 h-[34%] rounded-[50%] bg-[radial-gradient(ellipse,rgba(255,255,255,0.75),rgba(255,255,255,0)_70%)]" />

          <GiftSvg open={open} />

          {/* rose + petals (images) */}
          <Decor
            src={IMG.rose}
            className="-left-[12%] bottom-[-2%] z-[3] h-auto w-[30%]"
          />
          <Decor
            src={IMG.petal1}
            className="-right-[6%] bottom-[4%] z-[3] h-auto w-[10%] rotate-[20deg]"
          />
          <Decor
            src={IMG.petal2}
            className="-bottom-[6%] left-[22%] z-[3] h-auto w-[11%] -rotate-[25deg]"
          />

          {open && (
            <div className="absolute left-1/2 top-[6%] z-[5] -ml-[30px] animate-light-burst text-[60px] text-white [text-shadow:0_0_20px_#fff2c2]">
              ✦
            </div>
          )}
        </div>

        {/* Button / status */}
        <div className="mt-3 flex min-h-[58px] w-full items-center justify-center">
          {stage === 1 && (
            <button
              onClick={handleOpen}
              className="
                relative flex w-full max-w-[380px] animate-btn-glow items-center justify-center
                gap-3.5 overflow-hidden rounded-full border-[1.5px] border-white/70
                bg-[linear-gradient(180deg,#b24a68,#8f2f48)] px-6 py-[15px]
                font-display text-sm tracking-[2.5px] text-white
                transition-transform duration-300 [-webkit-tap-highlight-color:transparent]
                hover:-translate-y-0.5 active:scale-95 sm:text-[15px] sm:tracking-[3px]
              "
            >
              <span className="pointer-events-none absolute inset-x-[8%] top-0 h-[48%] rounded-full bg-gradient-to-b from-white/30 to-transparent" />
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 animate-shimmer bg-gradient-to-r from-transparent via-white/40 to-transparent" />
              <span className="relative text-lg">♡</span>
              <span className="relative">TAP TO OPEN</span>
              <span className="relative text-lg">♡</span>
            </button>
          )}

          {stage === 2 && (
            <p className="m-0 animate-message-pulse font-display text-base italic text-wine-900">
              Opening your surprise... ✨
            </p>
          )}

          {stage === 3 && (
            <p className="m-0 animate-message-pulse font-display text-base italic text-wine-900">
              A little magic, made just for you ♡
            </p>
          )}
        </div>
      </section>
    </main>
  );
}