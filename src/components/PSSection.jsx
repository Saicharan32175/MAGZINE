import React from 'react';
import { motion } from 'framer-motion';
import s4Img from '../assets/images/s4.png';

export default function PSSection() {
  return (
    <div className="w-full h-full min-h-[85vh] flex flex-col justify-between relative z-[2] overflow-hidden">
      
      {/* Subtle paper texture background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, rgba(249,246,240,0.5) 0px, rgba(249,246,240,0.5) 1px, transparent 1px, transparent 32px)`,
        }}
      />

      {/* Top rule */}
      <div className="flex items-center gap-4 p-8 sm:p-12 lg:p-16 pb-0">
        <span className="text-[0.6rem] uppercase tracking-[0.4em] text-[#8E8A84]">P.S.</span>
        <div className="flex-1 h-[1px] bg-white/8" />
        <span className="text-[0.6rem] uppercase tracking-[0.3em] text-[#8E8A84]">One last thing</span>
      </div>

      {/* Main body */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
        className="flex flex-col md:flex-row gap-10 md:gap-14 items-center my-auto px-8 sm:px-12 lg:px-16 py-8"
      >
        {/* Left: text block */}
        <div className="flex-1 max-w-[520px]">
          {/* Handwritten-style lede */}
          <p
            className="text-[clamp(1.2rem,2.2vw,1.65rem)] italic font-light text-[#E5E0D8] leading-[1.65] mb-6"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            "I don't always find the perfect words — but I hope this little magazine showed you how much you mean to me."
          </p>

          {/* Body paragraphs — small, intimate */}
          <p className="text-[#8E8A84] text-[0.82rem] leading-[1.9] font-light mb-4 tracking-[0.02em]">
            You deserve to be celebrated every single day. Not just on birthdays — but every ordinary Tuesday morning, every quiet evening, every moment in between. I hope you felt that today.
          </p>
          <p className="text-[#8E8A84] text-[0.82rem] leading-[1.9] font-light mb-8 tracking-[0.02em]">
            Thank you for being you, Susmitha. Truly.
          </p>

          {/* Signature */}
          <div className="flex items-center gap-3">
            <div className="w-6 h-[1px] bg-[#E5C158]/40" />
            <span
              className="text-[1.05rem] italic font-light text-[#E5C158]"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              — Sai Charan
            </span>
          </div>
        </div>

        {/* Right: photo card */}
        <div className="w-full md:w-[240px] flex-shrink-0 flex flex-col gap-3">
          <div className="w-full h-[310px] rounded-[14px] overflow-hidden bg-black/30 border border-white/10 shadow-[0_15px_35px_rgba(0,0,0,0.6)] relative group">
            <img
              src={s4Img}
              alt="Susmitha"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              style={{ objectPosition: '50% 20%' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          </div>
          <p className="text-[0.62rem] uppercase tracking-[0.2em] text-[#E5C158] text-center font-medium opacity-80">
            Susmitha 🌸 — Always Shining
          </p>
        </div>
      </motion.div>

      {/* Bottom rule + footnote footer */}
      <div className="px-8 sm:px-12 lg:px-16 pb-8 flex flex-col gap-4">
        <div className="w-full h-[1px] bg-white/5" />
        <div className="flex justify-between items-center w-full text-[#4a4845] text-[0.6rem]">
          <div className="tracking-[0.18em] uppercase">Volume 26 / Hidden Page</div>
          <div
            className="text-[0.9rem] italic font-medium text-[#E5C158] opacity-40"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            P.S.
          </div>
        </div>
      </div>
    </div>
  );
}
