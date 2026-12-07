
"use client";

import { useState } from "react";

import OpeningScreen from "@/components/OpeningScreen";
import BirthdayPage from "@/components/BirthdayPage";
import MemoriesPage from "@/components/MemoriesPage";
// import ReasonsPage from "@/components/ReasonsPage";
// import CakePage from "@/components/CakePage";
// import LetterPage from "@/components/LetterPage";
// import FinalSurprise from "@/components/FinalSurprise";

export default function Home() {
  const [currentPage, setCurrentPage] = useState("opening");

  // PAGE 1: Gift Opening
  if (currentPage === "opening") {
    return (
      <OpeningScreen
        onOpen={() => setCurrentPage("birthday")}
      />
    );
  }

  // PAGE 2: Birthday Postcard
  if (currentPage === "birthday") {
    return (
      <BirthdayPage
        onMemories={() => setCurrentPage("memories")}
        onNextSurprise={() => setCurrentPage("reasons")}
      />
    );
  }

  // PAGE 3: Our Memories
  if (currentPage === "memories") {
    return (
      <MemoriesPage
        onBack={() => setCurrentPage("birthday")}
        onNext={() => setCurrentPage("reasons")}
      />
    );
  }

  // PAGE 4: Reasons Why I Love You
  if (currentPage === "reasons") {
    return (
      <ReasonsPage
        onBack={() => setCurrentPage("memories")}
        onNext={() => setCurrentPage("cake")}
      />
    );
  }

  // PAGE 5: Birthday Cake
  if (currentPage === "cake") {
    return (
      <CakePage
        onBack={() => setCurrentPage("reasons")}
        onNext={() => setCurrentPage("letter")}
      />
    );
  }

  // PAGE 6: Special Letter
  if (currentPage === "letter") {
    return (
      <LetterPage
        onBack={() => setCurrentPage("cake")}
        onNext={() => setCurrentPage("final")}
      />
    );
  }

  // PAGE 7: Final Surprise
  if (currentPage === "final") {
    return (
      <FinalSurprise
        onRestart={() => setCurrentPage("opening")}
      />
    );
  }

  return null;
}
