import React from 'react';
import { motion } from 'framer-motion';

export default function PreloadScreen({ onComplete }) {
  React.useEffect(() => {
    const timer = setTimeout(onComplete, 2800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.9, ease: 'easeInOut' } }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0b0710]"
    >
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 50% 40% at 50% 50%, rgba(229,193,88,0.06), transparent 70%)' }}
      />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="flex flex-col items-center gap-6 relative z-10"
      >
        {/* Gold monogram ring + letter */}
        <div className="relative flex items-center justify-center w-28 h-28">
          {/* Outer ring */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.25, 1, 0.5, 1], delay: 0.15 }}
            className="absolute inset-0 rounded-full border border-[#E5C158]/25"
          />
          {/* Inner ring */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.25, 1, 0.5, 1], delay: 0.3 }}
            className="absolute inset-3 rounded-full border border-[#E5C158]/10"
          />
          {/* Monogram letter */}
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut', delay: 0.45 }}
            className="text-[3.8rem] leading-none font-light text-[#E5C158]"
            style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic' }}
          >
            S
          </motion.span>
        </div>

        {/* Title block */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.7 }}
          className="flex flex-col items-center gap-2"
        >
          <div className="text-[0.62rem] uppercase tracking-[0.55em] text-[#8E8A84]">Volume 26</div>
          <div className="w-14 h-[1px] bg-gradient-to-r from-transparent via-[#E5C158]/40 to-transparent" />
          <div
            className="text-[1rem] italic font-light text-[#E5E0D8]"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            The Birthday Edition
          </div>
        </motion.div>

        {/* Pulsing loading dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.5 }}
          className="flex gap-2"
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ opacity: [0.25, 1, 0.25] }}
              transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.22, ease: 'easeInOut' }}
              className="w-1.5 h-1.5 rounded-full bg-[#E5C158]"
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-8 text-[0.6rem] uppercase tracking-[0.4em] text-[#4a4845]"
      >
        Made with love
      </motion.p>
    </motion.div>
  );
}
