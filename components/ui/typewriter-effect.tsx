"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TypewriterEffectProps {
  words: string[];
  className?: string;
  cursorClassName?: string;
}

export function TypewriterEffect({
  words,
  className = "",
  cursorClassName = "",
}: TypewriterEffectProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const targetWord = words[currentWordIndex];
    let typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && currentText === targetWord) {
      typingSpeed = 2200; // Pause at end of word
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
      typingSpeed = 400; // Pause before typing next word
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (currentText !== targetWord) {
          setCurrentText(targetWord.slice(0, currentText.length + 1));
        } else {
          setIsDeleting(true);
        }
      } else {
        setCurrentText(targetWord.slice(0, currentText.length - 1));
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words]);

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span className="bg-gradient-to-r from-primary via-blue-500 to-cyan-400 bg-clip-text text-transparent">
        {currentText}
      </span>
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
        className={`ml-1 inline-block h-[0.85em] w-[3px] rounded-full bg-primary ${cursorClassName}`}
      />
    </span>
  );
}

export default TypewriterEffect;
