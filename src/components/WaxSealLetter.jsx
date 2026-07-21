import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';
import s4Img from '../assets/images/s4.png';

export default function WaxSealLetter() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    // Gold sparkle burst on wax seal break
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { x: 0.5, y: 0.5 },
      colors: ['#E5C158', '#B76E79', '#F9F6F0'],
    });
  };

  return (
    <>
      {/* Wax Seal Trigger Badge (Fixed at Top Right in Magazine Header) */}
      <motion.button
        onClick={handleOpen}
        whileHover={{ scale: 1.06, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
        className="fixed top-3 right-3 sm:top-4 sm:right-6 z-[95] flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-full bg-black/85 border border-[#E5C158]/40 shadow-[0_0_20px_rgba(229,193,88,0.25)] backdrop-blur-md cursor-pointer group"
        title="Unfold Birthday Letter ✉️"
      >
        {/* Wax Seal Emblem Icon */}
        <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#B76E79] to-[#E5C158] flex items-center justify-center text-[0.6rem] font-bold text-[#0b0710] shadow-inner font-serif">
          S
        </div>
        <span className="text-[0.6rem] sm:text-[0.65rem] uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#F9F6F0] group-hover:text-[#E5C158] transition-colors font-medium">
          Birthday Note
        </span>
        <Sparkles size={12} className="text-[#E5C158] animate-pulse" />
      </motion.button>

      {/* 3D Unfolding Envelope & Letter Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-black/90 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.85, y: 40, rotateX: 15 }}
              animate={{ scale: 1, y: 0, rotateX: 0 }}
              exit={{ scale: 0.85, y: 40, rotateX: -15 }}
              transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
              className="relative max-w-2xl w-full max-h-[88vh] bg-[#120b18] border border-[#E5C158]/30 rounded-3xl p-5 sm:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.95)] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Gold foil corner trim */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#E5C158] to-transparent" />

              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/5 border border-white/15 text-[#8E8A84] hover:text-[#F9F6F0] hover:bg-[#B76E79] flex items-center justify-center transition-colors cursor-pointer"
                title="Fold & Close Note"
              >
                <X size={18} />
              </button>

              {/* Letter Header */}
              <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#E5C158] to-[#B76E79] flex items-center justify-center text-[#0b0710] font-bold text-[0.85rem] font-serif shadow-md">
                  S
                </div>
                <div>
                  <div className="text-[0.65rem] uppercase tracking-[0.3em] text-[#B76E79] font-semibold">
                    Confidential // For Susmitha
                  </div>
                  <div className="serif text-[1rem] text-[#F9F6F0] italic">
                    A Special Note From My Heart
                  </div>
                </div>
              </div>

              {/* Letter Content Layout */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                {/* Left: Handwritten Message */}
                <div className="sm:col-span-8 text-left">
                  <p
                    className="text-[clamp(1.15rem,2vw,1.45rem)] italic font-light text-[#F9F6F0] leading-[1.7] mb-4"
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    "Dear Susmitha,"
                  </p>
                  <p className="text-[#E5E0D8] text-[0.88rem] leading-[1.8] font-light mb-4 tracking-[0.02em]">
                    On this special day, I wanted to tell you how grateful I am to have you in my life. You bring warmth, soft smiles, and light wherever you go. 
                  </p>
                  <p className="text-[#E5E0D8] text-[0.88rem] leading-[1.8] font-light mb-6 tracking-[0.02em]">
                    May your birthday and the year ahead be filled with as much happiness, peace, and beauty as you bring to everyone around you. Keep blooming! 🌸
                  </p>

                  <div className="flex items-center gap-2 text-[#E5C158]">
                    <Heart size={14} className="fill-[#E5C158]" />
                    <span
                      className="serif text-[1.1rem] italic font-medium"
                      style={{ fontFamily: 'Cormorant Garamond, serif' }}
                    >
                      With all my love, Sai Charan
                    </span>
                  </div>
                </div>

                {/* Right: Gold-framed Polaroid Thumbnail */}
                <div className="sm:col-span-4 flex flex-col items-center">
                  <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border-2 border-[#E5C158]/40 shadow-[0_15px_35px_rgba(0,0,0,0.7)] relative p-1 bg-black/40">
                    <img
                      src={s4Img}
                      alt="Susmitha"
                      className="w-full h-full object-cover rounded-lg"
                      style={{ objectPosition: '50% 20%' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  </div>
                  <span className="text-[0.58rem] uppercase tracking-[0.25em] text-[#8E8A84] mt-2">
                    Always Shining ✦
                  </span>
                </div>
              </div>

              {/* Envelope Footer Stamp */}
              <div className="mt-8 pt-4 border-t border-white/8 flex justify-between items-center text-[0.62rem] text-[#8E8A84] uppercase tracking-[0.2em]">
                <div>Sealed with love & gold</div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-[#E5C158] hover:underline cursor-pointer bg-transparent border-none"
                >
                  Close Letter ✕
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
