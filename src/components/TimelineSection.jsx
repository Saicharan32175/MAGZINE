import React, { useState, useEffect, useCallback } from 'react';
import Tilt from 'react-parallax-tilt';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, ChevronLeft, ChevronRight, Maximize2, X, Sparkles } from 'lucide-react';

import coverImg   from '../assets/images/cover.jpg';
import cafeImg    from '../assets/images/cafe.jpg';
import flowerImg  from '../assets/images/flower.jpg';
import sereneImg  from '../assets/images/serene.jpg';
import tuesdayImg from '../assets/images/tuesday.jpg';
import s1Img      from '../assets/images/s1.jpg';
import s2Img      from '../assets/images/s2.jpg';
import s3Img      from '../assets/images/s3.png';
import s4Img      from '../assets/images/s4.png';

const GALLERY = [
  {
    id: 1,
    numeral: '01',
    label: 'The Beginning',
    tag: 'Cover Story',
    quote: 'Where every story starts — with a smile that lights up everything around you.',
    src: coverImg,
    objPos: '50% 20%',
    accent: '#E5C158',
    glow: 'rgba(229,193,88,0.18)',
  },
  {
    id: 2,
    numeral: '02',
    label: 'Café Days',
    tag: 'Sweet Moments',
    quote: 'Milkshakes, warm laughter, and quiet afternoons spent together.',
    src: cafeImg,
    objPos: '50% 25%',
    accent: '#B76E79',
    glow: 'rgba(183,110,121,0.18)',
  },
  {
    id: 3,
    numeral: '03',
    label: 'Quietly Beautiful',
    tag: 'Natural Glow',
    quote: 'You don\'t need to try — you just glow, naturally and effortlessly.',
    src: sereneImg,
    objPos: '50% 20%',
    accent: '#E5C158',
    glow: 'rgba(229,193,88,0.15)',
  },
  {
    id: 4,
    numeral: '04',
    label: 'Your Fun Side',
    tag: 'Playful Spirit',
    quote: 'That cute, cheerful spirit that turns every ordinary day into an adventure.',
    src: tuesdayImg,
    objPos: '50% 15%',
    accent: '#B76E79',
    glow: 'rgba(183,110,121,0.18)',
  },
  {
    id: 5,
    numeral: '05',
    label: 'Always Blooming',
    tag: 'Pure Elegance',
    quote: 'Like a flower in full bloom — soft, vibrant, and making the world pretty.',
    src: flowerImg,
    objPos: '50% 30%',
    accent: '#E5C158',
    glow: 'rgba(229,193,88,0.18)',
  },
  {
    id: 6,
    numeral: '06',
    label: 'Golden Hour',
    tag: 'Warmth & Light',
    quote: 'Bringing genuine warmth and sunshine to everyone around you.',
    src: s1Img,
    objPos: '50% 25%',
    accent: '#B76E79',
    glow: 'rgba(183,110,121,0.18)',
  },
  {
    id: 7,
    numeral: '07',
    label: 'Sweet Smiles',
    tag: 'Unscripted Joy',
    quote: 'Little candid glances that become my absolute favourite memories.',
    src: s2Img,
    objPos: '50% 20%',
    accent: '#E5C158',
    glow: 'rgba(229,193,88,0.18)',
  },
  {
    id: 8,
    numeral: '08',
    label: 'Quiet Evenings',
    tag: 'Peaceful Hours',
    quote: 'Soft conversations under evening lights — gentle, quiet, and comforting.',
    src: s3Img,
    objPos: '50% 20%',
    accent: '#B76E79',
    glow: 'rgba(183,110,121,0.2)',
  },
  {
    id: 9,
    numeral: '09',
    label: 'Pure Grace',
    tag: 'Timeless Beauty',
    quote: 'Graceful, gentle, and utterly unforgettable in every way.',
    src: s4Img,
    objPos: '50% 20%',
    accent: '#E5C158',
    glow: 'rgba(229,193,88,0.22)',
  },
];

export default function TimelineSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeItem = GALLERY[activeIdx];

  const handleNext = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % GALLERY.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + GALLERY.length) % GALLERY.length);
  }, []);

  // Auto-play slideshow timer
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(handleNext, 4000);
    return () => clearInterval(interval);
  }, [isPlaying, handleNext]);

  return (
    <div className="w-full h-full min-h-[85vh] flex flex-col justify-between p-4 sm:p-7 lg:p-10 relative z-[2] overflow-hidden select-none">

      {/* Dynamic Background Ambient Glow */}
      <motion.div
        key={`ambient-${activeIdx}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: `radial-gradient(circle 600px at 60% 40%, ${activeItem.glow}, transparent 70%)`,
        }}
      />

      {/* Top Header Bar */}
      <div className="flex items-center justify-between w-full relative z-10 border-b border-white/10 pb-3 mb-2">
        <div className="flex items-center gap-3">
          <span className="uppercase text-[0.68rem] tracking-[0.35em] text-[#B76E79] font-medium">
            04 / Exhibition
          </span>
          <span className="w-[1px] h-3.5 bg-white/20" />
          <span className="text-[0.68rem] uppercase tracking-[0.2em] text-[#8E8A84]">
            Memoir Gallery
          </span>
        </div>

        {/* Play Reel Toggle Button */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[0.65rem] uppercase tracking-[0.2em] font-medium transition-all duration-300 cursor-pointer ${
            isPlaying
              ? 'border-[#E5C158] bg-[#E5C158]/15 text-[#E5C158] shadow-[0_0_15px_rgba(229,193,88,0.2)]'
              : 'border-white/15 text-[#8E8A84] hover:text-[#F9F6F0] hover:border-white/30 bg-white/3'
          }`}
        >
          {isPlaying ? (
            <>
              <Pause size={12} className="text-[#E5C158] animate-pulse" />
              <span>Pause Reel</span>
            </>
          ) : (
            <>
              <Play size={12} className="text-[#E5C158]" />
              <span>Play Reel</span>
            </>
          )}
        </button>
      </div>

      {/* Main Exhibition Layout: Spotlight Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center flex-1 min-h-0 my-auto relative z-10 w-full">
        
        {/* Left Column: Story Details & Navigation */}
        <div className="col-span-1 md:col-span-5 flex flex-col justify-center text-left">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
            >
              {/* Tag / Category */}
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: activeItem.accent }}
                />
                <span
                  className="text-[0.65rem] uppercase tracking-[0.3em] font-medium"
                  style={{ color: activeItem.accent }}
                >
                  {activeItem.tag}
                </span>
                <span className="text-[0.65rem] text-[#8E8A84]/40 font-mono">
                  // {activeItem.numeral} OF 09
                </span>
              </div>

              {/* Title */}
              <h2
                className="text-[clamp(1.8rem,3.8vw,3.2rem)] font-light leading-tight text-[#F9F6F0] mb-4"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                {activeItem.label}
              </h2>

              {/* Poetic Quote */}
              <blockquote
                className="text-[clamp(0.95rem,1.4vw,1.15rem)] italic font-light text-[#E5E0D8] leading-relaxed mb-6 border-l-2 pl-4"
                style={{ borderColor: activeItem.accent, fontFamily: 'Cormorant Garamond, serif' }}
              >
                "{activeItem.quote}"
              </blockquote>
            </motion.div>
          </AnimatePresence>

          {/* Controls: Prev / Next buttons */}
          <div className="flex items-center gap-4 mt-2">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-[#E5C158] hover:border-[#E5C158] hover:text-[#0b0710] text-[#F9F6F0] flex items-center justify-center transition-all duration-300 cursor-pointer shadow-md"
              title="Previous Memory"
            >
              <ChevronLeft size={18} />
            </button>
            
            <span className="text-[0.75rem] font-mono tracking-widest text-[#8E8A84]">
              <span className="text-[#E5C158] font-bold">{activeItem.numeral}</span> / 09
            </span>

            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-[#E5C158] hover:border-[#E5C158] hover:text-[#0b0710] text-[#F9F6F0] flex items-center justify-center transition-all duration-300 cursor-pointer shadow-md"
              title="Next Memory"
            >
              <ChevronRight size={18} />
            </button>

            <button
              onClick={() => setLightboxOpen(true)}
              className="ml-auto flex items-center gap-1.5 text-[0.65rem] uppercase tracking-[0.2em] text-[#8E8A84] hover:text-[#E5C158] transition-colors cursor-pointer bg-transparent border-none"
            >
              <Maximize2 size={13} />
              <span>Inspect</span>
            </button>
          </div>
        </div>

        {/* Right Column: Hero Spotlight Photo Display */}
        <div className="col-span-1 md:col-span-7 flex justify-center items-center w-full">
          <Tilt
            tiltMaxAngleX={6}
            tiltMaxAngleY={6}
            glareEnable
            glareMaxOpacity={0.12}
            glareColor={activeItem.accent}
            className="w-full max-w-[460px] h-[340px] sm:h-[400px] lg:h-[430px] relative rounded-[20px] p-3 bg-white/3 border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.85)] backdrop-blur-md group"
          >
            <div className="w-full h-full rounded-[14px] overflow-hidden relative bg-black/50">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeItem.id}
                  src={activeItem.src}
                  alt={activeItem.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ objectPosition: activeItem.objPos }}
                  initial={{ opacity: 0, scale: 0.96, rotateY: 8 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 1.04, rotateY: -8 }}
                  transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                />
              </AnimatePresence>

              {/* Gradient Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

              {/* Corner Watermark Badge */}
              <div
                className="absolute top-4 left-4 text-[0.65rem] uppercase tracking-[0.25em] px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15"
                style={{ color: activeItem.accent }}
              >
                Memoir // {activeItem.numeral}
              </div>

              {/* Expand Trigger Icon on Hover */}
              <button
                onClick={() => setLightboxOpen(true)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[#F9F6F0] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer hover:bg-[#E5C158] hover:text-[#0b0710]"
                title="Fullscreen View"
              >
                <Maximize2 size={14} />
              </button>

              {/* Bottom Overlay Label */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[#F9F6F0] pointer-events-none">
                <span className="serif text-[1.1rem] italic" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                  {activeItem.label}
                </span>
                <Sparkles size={14} style={{ color: activeItem.accent }} />
              </div>
            </div>
          </Tilt>
        </div>
      </div>

      {/* Bottom Row: Interactive Thumbnail Carousel Strip */}
      <div className="relative z-10 w-full pt-2">
        <div className="flex items-center justify-center gap-2 sm:gap-3 overflow-x-auto py-2 px-1 no-scrollbar">
          {GALLERY.map((item, idx) => (
            <motion.button
              key={item.id}
              onClick={() => setActiveIdx(idx)}
              whileHover={{ y: -3, scale: 1.05 }}
              className={`relative flex-shrink-0 w-12 h-14 sm:w-14 sm:h-16 rounded-lg overflow-hidden border transition-all duration-300 cursor-pointer ${
                activeIdx === idx
                  ? 'border-[#E5C158] shadow-[0_0_15px_rgba(229,193,88,0.4)] scale-105'
                  : 'border-white/10 opacity-50 hover:opacity-100'
              }`}
            >
              <img
                src={item.src}
                alt={item.label}
                className="w-full h-full object-cover"
                style={{ objectPosition: item.objPos }}
              />
              <div className="absolute inset-0 bg-black/30" />
              <div
                className="absolute bottom-0 left-0 right-0 text-[0.55rem] font-mono text-center py-0.5 bg-black/70"
                style={{ color: activeIdx === idx ? '#E5C158' : '#8E8A84' }}
              >
                {item.numeral}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center w-full z-10 text-[#8E8A84] text-[0.72rem] pt-2 border-t border-white/5">
        <div className="tracking-[0.15em] uppercase">Volume 26 / Page 04</div>
        <div
          className="text-[1.1rem] italic font-medium text-[#E5C158]"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          04
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full border border-white/20 bg-white/10 text-white flex items-center justify-center hover:bg-[#E5C158] hover:text-black transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <div
              className="max-w-4xl w-full max-h-[85vh] flex flex-col md:flex-row items-center gap-8 p-4 rounded-2xl bg-white/2 border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full md:w-2/3 h-[50vh] md:h-[70vh] rounded-xl overflow-hidden relative">
                <img
                  src={activeItem.src}
                  alt={activeItem.label}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="w-full md:w-1/3 text-left flex flex-col justify-center">
                <span className="text-[0.7rem] uppercase tracking-[0.3em] text-[#E5C158] mb-2 font-medium">
                  Memoir // {activeItem.numeral}
                </span>
                <h3
                  className="text-3xl font-light text-[#F9F6F0] mb-4"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  {activeItem.label}
                </h3>
                <p
                  className="text-[#E5E0D8] italic text-lg leading-relaxed mb-6"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  "{activeItem.quote}"
                </p>
                <div className="text-[0.75rem] uppercase tracking-[0.2em] text-[#8E8A84]">
                  {activeItem.tag}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
