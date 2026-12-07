"use client";

export default function BirthdayPage({ onMemories, onNextSurprise }) {
  const fromLeft = (delay) => ({
    animation: `slideFromLeft 0.85s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s both`,
  });

  const fromRight = (delay) => ({
    animation: `slideFromRight 0.85s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s both`,
  });

  return (
    <main className="relative min-h-[100svh] overflow-hidden bg-[#F7D1D6] px-3 py-8 sm:px-6 sm:py-10">
      <style>{`
        @keyframes slideFromLeft {
          0% {
            opacity: 0;
            transform: translateX(-64px);
            filter: blur(2px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
            filter: blur(0);
          }
        }

        @keyframes slideFromRight {
          0% {
            opacity: 0;
            transform: translateX(64px);
            filter: blur(2px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
            filter: blur(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .anim-text {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
            filter: none !important;
          }
        }
      `}</style>

      {/* Background texture and decoration */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(#D17C8E 0.7px, transparent 0.7px)",
          backgroundSize: "9px 9px",
        }}
      />

      <div className="pointer-events-none absolute -left-8 top-10 rotate-[-35deg] text-7xl opacity-70">
        🌸
      </div>

      <div className="pointer-events-none absolute -right-8 bottom-16 rotate-45 text-7xl opacity-60">
        🌸
      </div>

      {/* Main postcard */}
      <section className="relative mx-auto w-full max-w-[760px]">
        {/* Twine */}
        <div className="absolute -top-3 left-[8%] right-[8%] z-20 h-9">
          <div className="absolute left-0 right-0 top-4 h-[5px] rounded-full bg-[#A87545] shadow-sm" />
          <div className="absolute left-[12%] top-0 h-10 w-20 rotate-[-25deg] rounded-full border-[4px] border-[#A87545]" />
          <div className="absolute right-[12%] top-0 h-10 w-20 rotate-[25deg] rounded-full border-[4px] border-[#A87545]" />
        </div>

        {/* Love wax seal */}
        <div className="absolute left-1/2 top-[-25px] z-30 flex h-[90px] w-[90px] -translate-x-1/2 flex-col items-center justify-center rounded-full border-[5px] border-[#A96B42] bg-gradient-to-br from-[#D99A65] via-[#98512F] to-[#6E3828] text-[#FFE3B5] shadow-[0_7px_12px_rgba(80,30,20,0.35)]">
          <span className="text-xs">♡</span>
          <span className="font-serif text-2xl italic">Love</span>
          <span className="text-xs">❧</span>
        </div>

        {/* Paper */}
        <article className="relative mt-12 overflow-hidden border-[3px] border-[#C99A5B] bg-[#FCE1E3] px-5 pb-7 pt-12 shadow-[0_12px_30px_rgba(110,48,60,0.2)] sm:px-12 sm:pb-10 sm:pt-14">
          {/* Inner golden border */}
          <div className="pointer-events-none absolute inset-[7px] border border-[#D7A86B]/70" />

          {/* Paper texture */}
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 5px, #D99AA5 6px)",
            }}
          />

          {/* Decorative hearts */}
          <span className="absolute left-5 top-32 rotate-[-15deg] text-5xl text-[#C52F5C] sm:left-10">
            ♡
          </span>

          <span className="absolute right-5 top-[42%] rotate-12 text-5xl text-[#C52F5C]">
            ♡
          </span>

          {/* Date */}
          <div
            className="anim-text relative z-10 mb-5 text-center"
            style={fromLeft(0.1)}
          >
            <span className="font-serif text-sm tracking-[5px] text-[#A45B68]">
              02 • 01 • 2027
            </span>
          </div>

          {/* Main heading */}
          <div className="relative z-10 text-center">
            <p
              className="anim-text text-4xl italic text-[#8B263F] sm:text-6xl"
              style={{ fontFamily: "cursive", ...fromLeft(0.25) }}
            >
              Happy
            </p>

            <h1
              className="anim-text mt-[-4px] text-[3.3rem] leading-[1.05] text-[#8B263F] sm:text-7xl"
              style={{ fontFamily: "cursive", ...fromRight(0.4) }}
            >
              Birthday
            </h1>

            <h2
              className="anim-text mt-2 text-5xl text-[#A52D50] sm:text-6xl"
              style={{ fontFamily: "cursive", ...fromLeft(0.55) }}
            >
              Tennuu ♡
            </h2>

            <div
              className="anim-text mx-auto mt-3 h-[2px] w-40 rotate-[-3deg] rounded-full bg-[#A52D50]"
              style={fromRight(0.68)}
            />
          </div>

          {/* Birthday message (alternating left & right entrance) */}
          <div className="relative z-10 mt-8 max-w-[540px] text-left sm:mt-10">
            <p
              className="anim-text mb-4 text-2xl text-[#54212B] sm:text-3xl"
              style={{ fontFamily: "cursive", ...fromLeft(0.82) }}
            >
              Dear Tennuu,
            </p>

            <div
              className="space-y-5 text-[19px] italic leading-[1.65] text-[#54212B] sm:text-[23px]"
              style={{ fontFamily: "cursive" }}
            >
              <p className="anim-text" style={fromRight(1.0)}>
                Today is all about you and the happiness you bring into my life.
              </p>

              <p className="anim-text" style={fromLeft(1.2)}>
                I hope your birthday is filled with beautiful moments, endless
                smiles and all the love you deserve.
              </p>

              <p className="anim-text" style={fromRight(1.4)}>
                Thank you for being such a special part of my life. May all your
                dreams come true and may you always keep shining.
              </p>

              <p className="anim-text" style={fromLeft(1.6)}>
                You deserve every little happiness in this world.
              </p>
            </div>

            <p
              className="anim-text mt-7 text-right text-2xl text-[#8B263F] sm:text-3xl"
              style={{ fontFamily: "cursive", ...fromRight(1.8) }}
            >
              With love... ♡
            </p>
          </div>

          {/* Rose decoration */}
          <div className="pointer-events-none absolute bottom-8 right-[-12px] hidden sm:block">
            <div className="text-8xl drop-shadow-lg">🌹</div>
            <div className="absolute -left-12 top-[-30px] text-4xl">🌼</div>
            <div className="absolute -top-10 right-0 text-3xl">🌿</div>
          </div>

          <div className="pointer-events-none absolute bottom-4 right-2 text-5xl sm:hidden">
            🌹
          </div>
        </article>
      </section>

      {/* Bottom divider */}
      <div className="relative mx-auto mt-8 flex max-w-[500px] items-center justify-center gap-4 text-[#8B263F]">
        <div className="h-[2px] flex-1 bg-[#A52D50]" />
        <span className="text-4xl">♡</span>
        <div className="h-[2px] flex-1 bg-[#A52D50]" />
      </div>

      {/* Petal buttons */}
      <div className="relative mx-auto mt-5 flex max-w-[570px] items-center justify-center gap-4 sm:gap-8">
        {/* Memories (from left) */}
        <button
          onClick={onMemories}
          style={fromLeft(1.95)}
          className="anim-text group relative flex min-h-[125px] flex-1 flex-col items-center justify-center rounded-[75%_25%_75%_25%/50%_50%_50%_50%] border border-[#F6B7C2] bg-gradient-to-br from-[#E87994] via-[#D94F76] to-[#B92F59] px-3 py-4 text-white shadow-[0_9px_15px_rgba(120,30,60,0.3)] transition duration-300 hover:-translate-y-2 hover:scale-105 active:scale-95 sm:min-h-[145px]"
        >
          <span className="text-3xl">▧</span>
          <span
            className="mt-1 text-2xl italic leading-tight sm:text-3xl"
            style={{ fontFamily: "cursive" }}
          >
            Our
            <br />
            Memories
          </span>
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-3xl">
            →
          </span>
        </button>

        {/* Next Surprise (from right) */}
        <button
          onClick={onNextSurprise}
          style={fromRight(1.95)}
          className="anim-text group relative flex min-h-[125px] flex-1 flex-col items-center justify-center rounded-[75%_25%_75%_25%/50%_50%_50%_50%] border border-[#F6B7C2] bg-gradient-to-br from-[#E87994] via-[#D94F76] to-[#B92F59] px-3 py-4 text-white shadow-[0_9px_15px_rgba(120,30,60,0.3)] transition duration-300 hover:-translate-y-2 hover:scale-105 active:scale-95 sm:min-h-[145px]"
        >
          <span className="text-3xl">🎁</span>
          <span
            className="mt-1 text-2xl italic leading-tight sm:text-3xl"
            style={{ fontFamily: "cursive" }}
          >
            Next
            <br />
            Surprise
          </span>
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-3xl">
            →
          </span>
        </button>
      </div>

      <p
        className="anim-text mt-7 text-center text-sm italic tracking-wide text-[#8B3F56]"
        style={{ fontFamily: "cursive", ...fromLeft(2.15) }}
      >
        Made with lots of love for Tennuu ♡
      </p>
    </main>
  );
}