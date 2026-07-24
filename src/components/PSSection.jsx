import React from 'react';
import { motion } from 'framer-motion';
import s4Img from '../assets/images/s4.png';

export default function PSSection() {
  return (
    <div className="w-full h-full min-h-[80vh] flex flex-col justify-between relative z-[2] overflow-hidden p-4 sm:p-8 lg:p-12">
      
      {/* Subtle paper texture background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, rgba(249,246,240,0.5) 0px, rgba(249,246,240,0.5) 1px, transparent 1px, transparent 32px)`,
        }}
      />

      {/* Top rule */}
      <div className="flex items-center gap-4 pb-2 border-b border-white/10">
        <span className="text-[0.62rem] uppercase tracking-[0.4em] text-[#8E8A84]">P.S.</span>
        <div className="flex-1 h-[1px] bg-white/10" />
        <span className="text-[0.62rem] uppercase tracking-[0.3em] text-[#8E8A84]">One last thing</span>
      </div>

      {/* Main body */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
        className="flex flex-col md:flex-row gap-6 md:gap-12 items-center my-auto py-4 text-left"
      >
        {/* Left: text block */}
        <div className="flex-1 max-w-[520px]">
          {/* Handwritten-style lede */}
          <p
            className="text-[clamp(1.15rem,2vw,1.55rem)] italic font-light text-[#E5E0D8] leading-[1.65] mb-4 serif"
          >
            "I don't always find the perfect words — but I hope this little magazine showed you how much you mean to me."
          </p>

          {/* Body paragraphs — small, intimate */}
          <p className="text-[#8E8A84] text-[0.8rem] sm:text-[0.85rem] leading-[1.85] font-light mb-3 tracking-[0.02em]">
            You deserve to be celebrated every single day. Not just on birthdays — but every ordinary Tuesday morning, every quiet evening, every moment in between. I hope you felt that today.
          </p>
          <p className="text-[#8E8A84] text-[0.8rem] sm:text-[0.85rem] leading-[1.85] font-light mb-6 tracking-[0.02em]">
            Thank you for being you, Susmitha. Truly.
          </p>

          {/* Signature */}
          <div className="flex items-center gap-3">
            <div className="w-6 h-[1px] bg-[#E5C158]/40" />
            <span className="text-[1rem] sm:text-[1.1rem] italic font-light text-[#E5C158] serif">
              — Sai Charan
            </span>
          </div>
        </div>

        {/* Right: photo card */}
        <div className="w-full max-w-[200px] sm:max-w-[240px] md:w-[220px] flex-shrink-0 flex flex-col gap-2">
          <div className="w-full h-[240px] sm:h-[290px] relative slide-card-outer p-2 corner-accent group">
            <div className="w-full h-full slide-card-inner">
              <img
                src={s4Img}
                alt="Susmitha"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ objectPosition: '50% 20%' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
          <p className="text-[0.6rem] uppercase tracking-[0.2em] text-[#E5C158] text-center font-medium opacity-80 mt-1">
            Susmitha 🌸 — Always Shining
          </p>
        </div>
      </motion.div>

      {/* Bottom rule + footnote footer */}
      <div className="pt-2 flex flex-col gap-3 border-t border-white/5">
        <div className="flex justify-between items-center w-full text-[#4a4845] text-[0.6rem]">
          <div className="tracking-[0.18em] uppercase">Volume 26 / Hidden Page</div>
          <div className="text-[0.9rem] italic font-medium text-[#E5C158] opacity-50 serif">
            P.S.
          </div>
        </div>
      </div>
    </div>
  );
}
