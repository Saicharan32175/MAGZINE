import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Trash2 } from 'lucide-react';

const PRELOADED_WISHES = [
  { id: 1, name: "Zara", wish: "May your year be filled with endless laughter, beautiful cafe dates, and magical Tuesdays! Happy Birthday! ✨" },
  { id: 2, name: "Aria", wish: "Happy Birthday to a truly radiant soul. Keep shining and inspiring everyone around you with your effortless grace." },
  { id: 3, name: "Evelyn", wish: "Wishing you a year as beautiful, elegant, and timeless as a premium magazine editorial! Celebrate big! 🥂" }
];

export default function WishesSection() {
  const [wishes, setWishes] = useState([]);
  const containerRef = useRef(null);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('birthday_wishes');
    if (saved) {
      setWishes(JSON.parse(saved));
    } else {
      setWishes(PRELOADED_WISHES);
      localStorage.setItem('birthday_wishes', JSON.stringify(PRELOADED_WISHES));
    }
  }, []);

  // Trigger luxury gold confetti
  const triggerConfetti = () => {
    // Left side blast
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { x: 0.2, y: 0.6 },
      colors: ['#D4AF37', '#F9F6F0', '#B76E79', '#E5C158']
    });
    // Right side blast
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { x: 0.8, y: 0.6 },
      colors: ['#D4AF37', '#F9F6F0', '#B76E79', '#E5C158']
    });
  };

  const deleteWish = (id) => {
    const updated = wishes.filter(w => w.id !== id);
    setWishes(updated);
    localStorage.setItem('birthday_wishes', JSON.stringify(updated));
  };

  return (
    <section 
      ref={containerRef} 
      className="w-full relative flex flex-col justify-center items-center px-6 sm:px-10 lg:px-16 py-20 bg-[#0b0710] border-t border-white/5 pb-32"
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col items-center">
        
        {/* Centered Header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center flex flex-col items-center mb-12 max-w-2xl"
        >
          <span className="uppercase text-[0.75rem] tracking-[0.3em] text-[#B76E79] mb-4 block font-medium">
            05 / Birthday Wishes
          </span>
          <h2 className="text-[clamp(2.2rem,5vw,3.8rem)] text-[#F9F6F0] mb-4 leading-tight serif">
            Warmest <span className="italic text-[#E5C158] font-normal">Messages</span>
          </h2>
          <p className="text-[#8E8A84] text-[0.95rem] leading-relaxed font-light mb-8">
            Click the celebration button below to shower gold confetti across the screen!
          </p>

          {/* Celebration Button */}
          <motion.button 
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onClick={triggerConfetti}
            className="flex items-center justify-center gap-3 px-8 py-3.5 border border-[#B76E79] text-[#F9F6F0] uppercase tracking-[0.25em] text-[0.75rem] bg-transparent hover:bg-[#B76E79] hover:text-[#0b0710] transition-all duration-300 font-medium cursor-pointer"
          >
            <Sparkles size={16} className="text-[#E5C158]" />
            Shower Confetti
          </motion.button>
        </motion.div>

        {/* Wishes Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence initial={false}>
            {wishes.map((w) => (
              <motion.div 
                key={w.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                transition={{ duration: 0.4 }}
                className="p-6 rounded-[8px_20px_8px_20px] bg-white/2 border border-white/5 relative shadow-lg group hover:border-[#E5C158]/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-3 border-b border-dashed border-white/5 pb-2">
                    <span className="serif text-[1.15rem] text-[#E5C158] italic font-medium">
                      From {w.name}
                    </span>
                    
                    {/* Delete button */}
                    <button
                      onClick={() => deleteWish(w.id)}
                      className="bg-transparent border-none text-[#8E8A84] cursor-pointer opacity-40 hover:opacity-100 hover:text-[#B76E79] transition-all duration-200"
                      title="Remove wish"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  
                  <p className="text-[0.85rem] text-[#E5E0D8]/90 leading-relaxed font-light">
                    {w.wish}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {wishes.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-12 text-center text-[#8E8A84] italic serif text-[1.2rem] border border-dashed border-white/5 rounded-lg w-full max-w-md"
          >
            No messages listed.
          </motion.div>
        )}

      </div>

      {/* Footer Info */}
      <div className="border-t border-white/5 pt-8 flex justify-between items-center w-full absolute bottom-8 left-0 px-6 sm:px-10 lg:px-16 z-10 text-[#8E8A84] text-[0.65rem] tracking-[0.15em] uppercase font-medium">
        <div>© 2026 The Aesthete Studio. All rights reserved.</div>
        <div className="serif text-[1.2rem] text-[#E5C158] italic font-medium normal-case">06</div>
      </div>
    </section>
  );
}
