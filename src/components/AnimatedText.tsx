"use client";

import { useEffect, useState } from "react";

export default function AnimatedText() {
  const words = [
    "Aconsejas",
    "Aprendes",
    "Ayudas",
    "Creas",
    "Colaboras",
    "Compartes",
    "Cuidas",
    "Das",
    "Estas",
    "Enseñas",
    "Sirves",
    "Trabajas",
    "Vives",
  ];

  const [index, setIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const word = words[index];

    if (typing) {
      // escribiendo
      if (displayedText.length < word.length) {
        timeout = setTimeout(() => {
          setDisplayedText(word.slice(0, displayedText.length + 1));
        }, 150);
      } else {
        // espera antes de borrar
        timeout = setTimeout(() => setTyping(false), 1000);
      }
    } else {
      // borrando
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedText(displayedText.slice(0, displayedText.length - 1));
        }, 80);
      } else {
        setTyping(true);
        setIndex((prev) => (prev + 1) % words.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedText, typing, index]);

  return (
    <div className="">
      <span className="text-[#009cde] text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight font-poppins">
        {displayedText}
      </span>
      {typing && (
        <span className="border-r-2 border-[#009cde] animate-blink ml-1"></span>
      )}
    </div>
  );
}
