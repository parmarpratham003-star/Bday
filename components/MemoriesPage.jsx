
"use client";

import { useRef, useState } from "react";

export default function MemoriesPage({ onNext, onBack }) {
  const fileInputRef = useRef(null);

  const [memories, setMemories] = useState([
    {
      id: 1,
      image: "",
      caption: "Our beautiful beginning ♡",
      date: "A special day",
    },
    {
      id: 2,
      image: "",
      caption: "A moment to remember",
      date: "Forever in my heart",
    },
    {
      id: 3,
      image: "",
      caption: "My favourite person",
      date: "A lovely memory",
    },
  ]);

  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files || []);

    const newMemories = files.map((file, index) => ({
      id: Date.now() + index,
      image: URL.createObjectURL(file),
      caption: "A beautiful memory ♡",
      date: "Our special moment",
    }));

    setMemories((previous) => [...previous, ...newMemories]);
    event.target.value = "";
  };

  const updateMemory = (id, field, value) => {
    setMemories((previous) =>
      previous.map((memory) =>
        memory.id === id ? { ...memory, [field]: value } : memory
      )
    );
  };

  return (
    <main className="relative min-h-[100svh] overflow-hidden bg-[#FBE7EA] px-4 py-8 sm:px-8">

      {/* Background decoration */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(#D17C8E 0.8px, transparent 0.8px)",
          backgroundSize: "12px 12px",
        }}
      />

      <span className="pointer-events-none absolute left-2 top-10 rotate-[-20deg] text-5xl sm:text-7xl">
        🌸
      </span>

      <span className="pointer-events-none absolute right-2 top-28 rotate-12 text-5xl sm:text-7xl">
        🌷
      </span>

      <span className="pointer-events-none absolute bottom-28 left-3 text-4xl">
        ♡
      </span>

      {/* Main content */}
      <section className="relative z-10 mx-auto max-w-5xl">

        {/* Heading */}
        <header className="mb-8 text-center sm:mb-12">
          <p className="mb-2 font-serif text-xs tracking-[5px] text-[#B4556E] sm:text-sm">
            OUR LITTLE WORLD
          </p>

          <h1
            className="animate-pulse text-5xl text-[#8B3F56] sm:text-7xl"
            style={{ fontFamily: "cursive" }}
          >
            Our Memories ♡
          </h1>

          <p className="mx-auto mt-4 max-w-md font-serif text-base italic leading-relaxed text-[#A45B68] sm:text-lg">
            Every picture holds a moment, every moment holds a story,
            and every story reminds me of you.
          </p>

          <div className="mx-auto mt-5 flex max-w-xs items-center gap-3">
            <div className="h-px flex-1 bg-[#D17C8E]" />
            <span className="text-2xl text-[#B4556E]">♡</span>
            <div className="h-px flex-1 bg-[#D17C8E]" />
          </div>
        </header>

        {/* Upload photos */}
        <div className="mb-9 text-center">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageUpload}
            className="hidden"
          />

          <button
            onClick={() => fileInputRef.current?.click()}
            className="rounded-full border border-[#D17C8E] bg-[#8B3F56] px-7 py-3 font-serif text-base text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#B4556E] active:scale-95"
          >
            <span className="mr-2">＋</span>
            Add Our Photos
          </button>

          <p className="mt-3 text-xs italic text-[#A45B68]">
            Choose your favourite pictures together ♡
          </p>
        </div>

        {/* Scrapbook memories */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-12">

          {memories.map((memory, index) => (
            <article
              key={memory.id}
              className={`relative mx-auto w-full max-w-[270px] rotate-${index % 2 === 0 ? "[-2deg]" : "[2deg]"} bg-white p-3 pb-5 shadow-[0_8px_20px_rgba(100,40,60,0.18)] transition duration-300 hover:z-20 hover:rotate-0 hover:scale-105`}
            >
              {/* Tape */}
              <div className="absolute -top-3 left-1/2 z-10 h-7 w-16 -translate-x-1/2 rotate-[-5deg] bg-[#E9B5BD]/80 shadow-sm" />

              {/* Photo */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#F7D1D6]">
                {memory.image ? (
                  <img
                    src={memory.image}
                    alt={memory.caption}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center px-3 text-center text-[#B4556E]">
                    <span className="text-5xl">♡</span>
                    <p className="mt-3 font-serif text-sm italic">
                      Your photo goes here
                    </p>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="mt-3 rounded-full bg-[#B4556E] px-4 py-2 text-xs text-white"
                    >
                      Add Photo
                    </button>
                  </div>
                )}
              </div>

              {/* Caption */}
              <input
                type="text"
                value={memory.caption}
                onChange={(event) =>
                  updateMemory(memory.id, "caption", event.target.value)
                }
                placeholder="Write a memory..."
                className="mt-4 w-full border-b border-dashed border-[#D9A1AC] bg-transparent pb-1 text-center font-serif text-sm italic text-[#8B3F56] outline-none placeholder:text-[#C58A98]"
              />

              <input
                type="text"
                value={memory.date}
                onChange={(event) =>
                  updateMemory(memory.id, "date", event.target.value)
                }
                placeholder="Add a date..."
                className="mt-2 w-full bg-transparent text-center font-serif text-xs text-[#B4556E] outline-none placeholder:text-[#C58A98]"
              />

              <span className="absolute -bottom-3 right-3 text-2xl">
                ♡
              </span>
            </article>
          ))}

        </div>

        {/* Add another memory */}
        <div className="mt-12 text-center">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="font-serif text-sm italic text-[#A45B68] underline decoration-[#D17C8E] underline-offset-4"
          >
            + Add more memories
          </button>
        </div>

        {/* Bottom decoration */}
        <div className="my-10 flex items-center justify-center gap-4 text-[#B4556E]">
          <span className="text-2xl">✿</span>
          <div className="h-px w-20 bg-[#D17C8E]" />
          <span className="text-3xl">♡</span>
          <div className="h-px w-20 bg-[#D17C8E]" />
          <span className="text-2xl">✿</span>
        </div>

        {/* Navigation */}
        <div className="flex flex-col items-center justify-center gap-5 pb-6 sm:flex-row">

          <button
            onClick={onBack}
            className="rounded-full border border-[#B4556E] px-7 py-3 font-serif text-[#8B3F56] transition hover:bg-[#F1B7C1]"
          >
            ← Back
          </button>

          <button
            onClick={onNext}
            className="flex min-h-[85px] min-w-[210px] items-center justify-center gap-3 rounded-[65%_35%_65%_35%/50%_50%_50%_50%] bg-gradient-to-br from-[#E87994] via-[#D94F76] to-[#B92F59] px-8 py-4 text-white shadow-[0_8px_18px_rgba(120,30,60,0.25)] transition duration-300 hover:-translate-y-2 hover:scale-105 active:scale-95"
          >
            <span className="text-2xl">🎁</span>
            <span className="font-serif text-xl italic">
              Next Surprise →
            </span>
          </button>

        </div>

        <p className="pb-5 text-center font-serif text-sm italic text-[#A45B68]">
          Our memories, my favourite treasure ♡
        </p>

      </section>
    </main>
  );
}
