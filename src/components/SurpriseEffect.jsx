import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const COMPLIMENTS = [
  "You are so beautiful! ❤️",
  "Your smile is my favorite! ✨",
  "Simply amazing! 🌟",
  "You are my safe place! 🌸",
  "Pure grace! 💫",
  "So proud of you! 🥰",
  "You light up my world! ☀️",
  "Keep shining, my queen! 👑",
  "You make everything better! 💖",
  "The most beautiful smile! 😍"
];

export default function SurpriseEffect() {
  const [elements, setElements] = useState([]);

  useEffect(() => {
    const handleGlobalClick = (e) => {
      // Check if the click target is an image or inside an image container
      const isImg = 
        e.target.tagName === 'IMG' || 
        e.target.closest('.editorial-img-container') || 
        e.target.closest('.editorial-img') || 
        e.target.closest('.polaroid') ||
        e.target.closest('[data-surprise="true"]');

      if (!isImg) return;

      // Handle touch coordinates vs mouse coordinates
      const clickX = e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : 0);
      const clickY = e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : 0);

      // Select random compliment
      const randomText = COMPLIMENTS[Math.floor(Math.random() * COMPLIMENTS.length)];
      const id = Date.now() + Math.random();

      // Create burst particles (hearts and stars)
      const particles = Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2 + Math.random() * 0.5;
        const distance = 50 + Math.random() * 40;
        return {
          id: `${id}-p-${i}`,
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance,
          scale: 0.6 + Math.random() * 0.7,
          symbol: Math.random() > 0.5 ? '❤️' : '✨'
        };
      });

      const newSurprise = {
        id,
        x: clickX,
        y: clickY,
        text: randomText,
        particles
      };

      setElements((prev) => [...prev, newSurprise]);

      // Remove after animation completes
      setTimeout(() => {
        setElements((prev) => prev.filter((el) => el.id !== id));
      }, 1500);
    };

    window.addEventListener('click', handleGlobalClick);

    return () => {
      window.removeEventListener('click', handleGlobalClick);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      <AnimatePresence>
        {elements.map((el) => (
          <div
            key={el.id}
            className="absolute"
            style={{ left: el.x, top: el.y }}
          >
            {/* COMPLIMENT TEXT */}
            <motion.div
              initial={{ y: 0, opacity: 0, scale: 0.8 }}
              animate={{ y: -60, opacity: 1, scale: 1.1 }}
              exit={{ opacity: 0, y: -90 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute -translate-x-1/2 -translate-y-1/2 bg-[#0b0710]/90 border border-[#E5C158]/30 px-4 py-2 rounded-full shadow-2xl backdrop-blur-md whitespace-nowrap text-[0.85rem] text-[#F9F6F0] font-sans font-medium flex items-center gap-2"
            >
              <span>{el.text}</span>
            </motion.div>

            {/* PARTICLES */}
            {el.particles.map((p) => (
              <motion.span
                key={p.id}
                initial={{ x: 0, y: 0, opacity: 1, scale: 0.2 }}
                animate={{ x: p.x, y: p.y, opacity: 0, scale: p.scale }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute text-[1.2rem] -translate-x-1/2 -translate-y-1/2"
              >
                {p.symbol}
              </motion.span>
            ))}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
