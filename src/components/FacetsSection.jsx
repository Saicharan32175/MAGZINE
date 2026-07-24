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
    <div className="w-full h-full min-h-[80vh] flex flex-col justify-between p-4 sm:p-7 lg:p-10 relative z-[2] overflow-hidden">
      
      {/* Background accent glow for active facet */}
      <motion.div
        key={`glow-${active}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 70% 60% at 60% 50%, ${activeFacet.bgAccent}, transparent 70%)`,
        }}
      />

      {/* Header */}
      <div className="flex items-center justify-between w-full mb-3 relative z-10">
        <div className="flex items-center gap-3">
          <span className="text-[0.68rem] uppercase tracking-[0.3em] text-[#B76E79] font-medium">02 / Portrait</span>
          <span className="w-[1px] h-3 bg-white/20 inline-block" />
          <span className="text-[0.68rem] uppercase tracking-[0.2em] text-[#8E8A84] hidden sm:inline">Select a facet to explore</span>
        </div>
        <span className="text-[0.68rem] uppercase tracking-[0.2em] text-[#8E8A84]">Three facets of one person</span>
      </div>

      {/* Main content: Responsive Tabs + Detail View */}
      <div className="flex flex-col md:flex-row gap-4 lg:gap-6 flex-grow relative z-10 min-h-0 my-auto">
        
        {/* TAB SELECTOR: Horizontal scroll bar on mobile, vertical column on desktop */}
        <div className="flex flex-row md:flex-col gap-2.5 w-full md:w-[210px] flex-shrink-0 justify-start md:justify-center overflow-x-auto no-scrollbar py-1">
          {FACETS.map((facet) => (
            <motion.button
              key={facet.id}
              onClick={() => setActive(facet.id)}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className={`relative flex-shrink-0 text-left px-3.5 py-2.5 sm:px-4 sm:py-3.5 rounded-xl border transition-all duration-300 cursor-pointer group overflow-hidden ${
                active === facet.id
                  ? 'border-[#E5C158]/50 bg-white/10 shadow-[0_0_20px_rgba(229,193,88,0.15)]'
                  : 'border-white/10 bg-white/[0.03] hover:bg-white/5 hover:border-white/20'
              }`}
              style={{ backdropFilter: 'blur(12px)' }}
            >
              {active === facet.id && (
                <motion.div
                  layoutId="activeBar"
                  className="absolute left-0 top-0 bottom-0 w-[3px] rounded-full hidden md:block"
                  style={{ background: facet.accent }}
                />
              )}
              {active === facet.id && (
                <motion.div
                  layoutId="activeBarMob"
                  className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full md:hidden"
                  style={{ background: facet.accent }}
                />
              )}
              <div className="flex items-baseline gap-2 md:block">
                <div className="serif text-[1.2rem] sm:text-[1.6rem] leading-none mb-0.5 font-light" style={{ color: facet.accent, opacity: active === facet.id ? 1 : 0.4 }}>
                  {facet.numeral}.
                </div>
                <div className={`text-[0.7rem] sm:text-[0.75rem] uppercase tracking-[0.12em] font-medium transition-colors duration-300 ${
                  active === facet.id ? 'text-[#F9F6F0]' : 'text-[#8E8A84] group-hover:text-[#E5E0D8]'
                }`}>
                  {facet.title}
                </div>
              </div>
              <div className={`text-[0.58rem] uppercase tracking-[0.1em] mt-0.5 hidden md:block ${
                active === facet.id ? 'text-[#8E8A84]' : 'text-[#4a4845]'
              }`}>
                {facet.tag}
              </div>
            </motion.button>
          ))}
        </div>

        {/* DETAIL PANEL: Stacked on mobile, side-by-side on desktop */}
        <div className="flex-1 relative overflow-hidden rounded-2xl min-h-0 border border-white/10 shadow-2xl bg-black/40">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
              className="w-full h-full flex flex-col md:flex-row overflow-hidden rounded-2xl"
            >
              {/* Image panel (Full width on mobile, 60% on desktop) */}
              <div className="relative w-full md:w-[60%] h-[200px] sm:h-[260px] md:h-full overflow-hidden flex-shrink-0">
                <img
                  src={activeFacet.img}
                  alt={activeFacet.title}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: activeFacet.objPos }}
                />
                {/* inner vignette */}
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent via-transparent to-black/85" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                {/* Floating numeral watermark on image */}
                <div
                  className="absolute top-4 left-4 serif font-light select-none opacity-30"
                  style={{ fontSize: 'clamp(2.5rem,6vw,7rem)', color: activeFacet.accent, lineHeight: 1 }}
                >
                  {activeFacet.numeral}.
                </div>
              </div>

              {/* Text panel (Full width on mobile, 40% on desktop) */}
              <div
                className="flex-1 flex flex-col justify-center px-5 sm:px-8 py-6 sm:py-8 relative overflow-y-auto no-scrollbar"
                style={{ background: 'rgba(11,7,16,0.92)', backdropFilter: 'blur(16px)' }}
              >
                {/* Accent line */}
                <div className="w-8 h-[2px] mb-4 rounded-full" style={{ background: activeFacet.accent }} />

                <div className="text-[0.62rem] sm:text-[0.68rem] uppercase tracking-[0.28em] mb-2 font-medium" style={{ color: activeFacet.accent }}>
                  {activeFacet.label}
                </div>

                <h3 className="text-[clamp(1.3rem,2.2vw,2rem)] serif font-light text-[#F9F6F0] mb-3 leading-tight">
                  {activeFacet.title}
                </h3>

                <p className="text-[#8E8A84] text-[0.8rem] sm:text-[0.875rem] leading-[1.7] font-light mb-6">
                  {activeFacet.body}
                </p>

                <div className="border-t border-white/10 pt-3.5 flex items-center justify-between mt-auto">
                  <span className="text-[0.62rem] uppercase tracking-[0.2em] text-[#8E8A84]">{activeFacet.tag}</span>
                  <div className="w-4 h-4 rounded-full border" style={{ borderColor: `${activeFacet.accent}50`, background: `${activeFacet.accent}20` }} />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-2 flex items-center justify-between relative z-10 pt-2 border-t border-white/5 text-[#8E8A84] text-[0.7rem] sm:text-[0.75rem]">
        <h2 className="text-[0.95rem] sm:text-[1.2rem] serif font-light text-[#F9F6F0]/40 italic tracking-wider select-none truncate">
          Things I Love <span style={{ color: '#E5C158', opacity: 0.6 }}>About You</span>
        </h2>
        <div className="flex items-center gap-6">
          <div className="tracking-[0.15em] uppercase hidden sm:block">Volume 26 / Page 03</div>
          <div className="serif text-[1.1rem] text-[#E5C158] italic font-medium">03</div>
        </div>
      </div>
    </div>
  );
}
