import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import s1Img from '../assets/images/s1.jpg';
import s4Img from '../assets/images/s4.png';
import s3Img from '../assets/images/s3.png';

const FACETS = [
  {
    id: 1,
    numeral: 'I',
    label: '01 // Mind',
    title: 'Your Mind',
    accent: '#E5C158',
    tag: 'Smart & Focused',
    body: 'You are incredibly smart, focused, and always working hard for your dreams. I love how you look at the future with so much confidence.',
    img: s1Img,
    objPos: '50% 25%',
    bgAccent: 'rgba(229,193,88,0.08)',
  },
  {
    id: 2,
    numeral: 'II',
    label: '02 // Peace',
    title: 'Your Peace',
    accent: '#B76E79',
    tag: 'Calm & Bright',
    body: 'You have this quiet, calm way about you that makes everything feel okay. Your smile can make anyone\'s day brighter.',
    img: s4Img,
    objPos: '50% 20%',
    bgAccent: 'rgba(183,110,121,0.08)',
  },
  {
    id: 3,
    numeral: 'III',
    label: '03 // Fun',
    title: 'Your Fun Side',
    accent: '#E5C158',
    tag: 'Joyful & Genuine',
    body: 'I love your cute, playful side. You find joy in simple things and always keep a happy, genuine spirit.',
    img: s3Img,
    objPos: '50% 20%',
    bgAccent: 'rgba(229,193,88,0.06)',
  },
];

export default function FacetsSection() {
  const [active, setActive] = useState(2); // start on facet II

  const activeFacet = FACETS.find(f => f.id === active);

  return (
    <div className="w-full h-full min-h-[85vh] flex flex-col justify-between p-6 sm:p-8 lg:p-12 relative z-[2] overflow-hidden">
      
      {/* Background accent glow for active facet — blur-to-focus */}
      <motion.div
        key={`glow-${active}`}
        initial={{ opacity: 0, filter: 'blur(24px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 70% 60% at 60% 50%, ${activeFacet.bgAccent}, transparent 70%)`,
        }}
      />

      {/* Header */}
      <div className="flex items-center justify-between w-full mb-4 relative z-10">
        <div className="flex items-center gap-4">
          <span className="text-[0.7rem] uppercase tracking-[0.35em] text-[#B76E79] font-medium">02 / Portrait</span>
          <span className="w-[1px] h-4 bg-white/20 inline-block" />
          <span className="text-[0.7rem] uppercase tracking-[0.2em] text-[#8E8A84]">Select a facet to explore</span>
        </div>
        <span className="text-[0.7rem] uppercase tracking-[0.2em] text-[#8E8A84]">Three facets of one person</span>
      </div>

      {/* Decorative title — vertically rotated on left */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-[30%] pointer-events-none z-0 select-none">
        <div
          className="text-[clamp(4rem,8vw,8rem)] font-light opacity-[0.04] whitespace-nowrap serif uppercase tracking-[0.15em]"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          Things I Love
        </div>
      </div>

      {/* Main content: Tab selector + detail panel */}
      <div className="flex gap-5 flex-grow relative z-10">
        
        {/* LEFT COLUMN: Tab Selector Tabs (3 vertical strips) */}
        <div className="flex flex-col gap-3 w-[200px] flex-shrink-0 justify-center">
          {FACETS.map((facet) => (
            <motion.button
              key={facet.id}
              onClick={() => setActive(facet.id)}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
              className={`relative text-left px-5 py-4 rounded-xl border transition-all duration-300 cursor-pointer group overflow-hidden ${
                active === facet.id
                  ? 'border-[#E5C158]/40 bg-white/5 shadow-[0_0_20px_rgba(229,193,88,0.1)]'
                  : 'border-white/5 bg-white/[0.02] hover:bg-white/5 hover:border-white/10'
              }`}
              style={{ backdropFilter: 'blur(12px)' }}
            >
              {active === facet.id && (
                <motion.div
                  layoutId="activeBar"
                  className="absolute left-0 top-0 bottom-0 w-[3px] rounded-full"
                  style={{ background: facet.accent }}
                />
              )}
              <div className="serif text-[1.8rem] leading-none mb-2 font-light" style={{ color: facet.accent, opacity: active === facet.id ? 1 : 0.35 }}>
                {facet.numeral}.
              </div>
              <div className={`text-[0.75rem] uppercase tracking-[0.12em] font-medium transition-colors duration-300 ${
                active === facet.id ? 'text-[#F9F6F0]' : 'text-[#8E8A84] group-hover:text-[#E5E0D8]'
              }`}>
                {facet.title}
              </div>
              <div className={`text-[0.6rem] uppercase tracking-[0.1em] mt-1 transition-colors duration-300 ${
                active === facet.id ? 'text-[#8E8A84]' : 'text-[#4a4845]'
              }`}>
                {facet.tag}
              </div>
            </motion.button>
          ))}

          {/* Decorative vertical line */}
          <div className="flex items-center gap-2 mt-2 px-1">
            <div className="w-[1px] h-10 bg-gradient-to-b from-[#E5C158]/40 to-transparent" />
            <span className="text-[0.6rem] uppercase tracking-[0.2em] text-[#4a4845]">click to explore</span>
          </div>
        </div>

        {/* RIGHT PANEL: Animated detail view */}
        <div className="flex-1 relative overflow-hidden rounded-2xl min-h-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
              className="absolute inset-0 flex gap-0 overflow-hidden rounded-2xl"
            >
              {/* Image panel (left 62%) */}
              <div className="relative h-full overflow-hidden rounded-l-2xl" style={{ width: '62%' }}>
                <img
                  src={activeFacet.img}
                  alt={activeFacet.title}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: activeFacet.objPos }}
                />
                {/* inner vignette */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/80" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                {/* Floating numeral watermark on image — blur-to-focus */}
                <motion.div
                  key={`num-photo-${activeFacet.id}`}
                  initial={{ opacity: 0, filter: 'blur(8px)', scale: 0.95 }}
                  animate={{ opacity: 0.25, filter: 'blur(0px)', scale: 1 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="absolute top-6 left-6 serif font-light select-none"
                  style={{ fontSize: 'clamp(4rem,9vw,9rem)', color: activeFacet.accent, lineHeight: 1 }}
                >
                  {activeFacet.numeral}.
                </motion.div>
              </div>

              {/* Text panel (right 38%) */}
              <div
                className="flex flex-col justify-center px-8 py-10 relative overflow-hidden"
                style={{ width: '38%', background: 'rgba(11,7,16,0.9)', backdropFilter: 'blur(16px)' }}
              >
                {/* Top accent line */}
                <div className="w-10 h-[2px] mb-6 rounded-full" style={{ background: activeFacet.accent }} />

                <div className="text-[0.68rem] uppercase tracking-[0.3em] mb-3 font-medium" style={{ color: activeFacet.accent }}>
                  {activeFacet.label}
                </div>

                <h3 className="text-[clamp(1.4rem,2.5vw,2.2rem)] serif font-light text-[#F9F6F0] mb-5 leading-tight">
                  {activeFacet.title}
                </h3>

                <p className="text-[#8E8A84] text-[0.875rem] leading-[1.75] font-light mb-8">
                  {activeFacet.body}
                </p>

                <div className="border-t border-white/8 pt-5 flex items-center justify-between">
                  <span className="text-[0.65rem] uppercase tracking-[0.2em] text-[#8E8A84]">{activeFacet.tag}</span>
                  <div className="w-5 h-5 rounded-full border" style={{ borderColor: `${activeFacet.accent}40`, background: `${activeFacet.accent}15` }} />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Large centered title below (decorative) */}
      <div className="mt-4 flex items-end justify-between relative z-10">
        <h2 className="text-[clamp(1.2rem,2.5vw,2rem)] serif font-light text-[#F9F6F0]/30 italic tracking-wider select-none">
          Things I Love <span style={{ color: '#E5C158', opacity: 0.5 }}>About You</span>
        </h2>
        {/* Pagination Footer */}
        <div className="flex justify-between items-center text-[#8E8A84] text-[0.75rem] gap-8">
          <div className="tracking-[0.15em] uppercase">Volume 26 / Page 03</div>
          <div className="serif text-[1.2rem] text-[#E5C158] italic font-medium">03</div>
        </div>
      </div>
    </div>
  );
}
