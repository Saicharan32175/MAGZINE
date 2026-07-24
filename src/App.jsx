import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Components
import AmbientBackground from './components/AmbientBackground';
import CustomCursor from './components/CustomCursor';
import SurpriseEffect from './components/SurpriseEffect';
import MusicPlayer from './components/MusicPlayer';
import PreloadScreen from './components/PreloadScreen';
import CoverSection from './components/CoverSection';
import EditorsNote from './components/EditorsNote';
import FacetsSection from './components/FacetsSection';
import TimelineSection from './components/TimelineSection';
import QuoteSection from './components/QuoteSection';
import GallerySection from './components/GallerySection';
import PSSection from './components/PSSection';
import WaxSealLetter from './components/WaxSealLetter';

// Page 1-6 are the main magazine; Page 7 is the hidden PS bonus
const MAIN_PAGES = 6;
const PS_PAGE = 7;

// ── Page-flip paper whoosh sound (Web Audio API) ────────────────────────────
function playFlipSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    // Short band-passed noise decay → paper swoosh
    const sampleRate = ctx.sampleRate;
    const len = Math.floor(sampleRate * 0.18);
    const buffer = ctx.createBuffer(1, len, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const decay = Math.pow(1 - i / len, 1.8);
      data[i] = (Math.random() * 2 - 1) * decay * 0.18;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const bpf = ctx.createBiquadFilter();
    bpf.type = 'bandpass';
    bpf.frequency.value = 700;
    bpf.Q.value = 0.6;

    const gain = ctx.createGain();
    gain.gain.value = 0.28;

    src.connect(bpf);
    bpf.connect(gain);
    gain.connect(ctx.destination);

    src.start();
    src.stop(ctx.currentTime + 0.2);
  } catch (_) { /* fail silently */ }
}
// ────────────────────────────────────────────────────────────────────────────

function App() {
  const [preloading, setPreloading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [direction, setDirection] = useState(1);
  const [visitedPages, setVisitedPages] = useState(new Set([1]));
  const touchStartX = useRef(null);

  // PS page unlocks once all 6 main pages have been visited at least once
  const psUnlocked = visitedPages.size >= MAIN_PAGES;

  // Mark a page as visited on render
  useEffect(() => {
    if (currentPage <= MAIN_PAGES) {
      setVisitedPages((prev) => {
        if (prev.has(currentPage)) return prev;
        const next = new Set(prev);
        next.add(currentPage);
        return next;
      });
    }
  }, [currentPage]);

  const navigate = useCallback((toPage) => {
    if (toPage === currentPage) return;
    setDirection(toPage > currentPage ? 1 : -1);
    setCurrentPage(toPage);
    playFlipSound();
  }, [currentPage]);

  const nextPage = useCallback(() => {
    if (currentPage < MAIN_PAGES) navigate(currentPage + 1);
  }, [currentPage, navigate]);

  const prevPage = useCallback(() => {
    if (currentPage > 1) navigate(currentPage - 1);
  }, [currentPage, navigate]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') nextPage();
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') prevPage();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [nextPage, prevPage]);

  // Touch swipe gestures
  const handleTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 50) nextPage();
    else if (diff < -50) prevPage();
    touchStartX.current = null;
  };

  // 3D page-flip animation variants
  const pageVariants = {
    enter: (dir) => ({
      rotateY: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.96,
    }),
    center: {
      rotateY: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] },
    },
    exit: (dir) => ({
      rotateY: dir > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.96,
      transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] },
    }),
  };

  const renderPage = () => {
    switch (currentPage) {
      case 1: return <CoverSection onFlipNext={nextPage} />;
      case 2: return <EditorsNote />;
      case 3: return <FacetsSection />;
      case 4: return <TimelineSection />;
      case 5: return <QuoteSection />;
      case 6: return <GallerySection psUnlocked={psUnlocked} onOpenPS={() => navigate(PS_PAGE)} />;
      case PS_PAGE: return <PSSection />;
      default: return <CoverSection onFlipNext={nextPage} />;
    }
  };

  return (
    <div
      className="min-h-screen w-full relative bg-transparent text-[#F9F6F0] overflow-hidden select-none"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Overlays */}
      <div className="grain" />
      <div className="vignette" />
      <AmbientBackground />
      <CustomCursor />
      <SurpriseEffect />
      <MusicPlayer />
      <WaxSealLetter />

      {/* Preload screen — renders above everything until dismissed */}
      <AnimatePresence>
        {preloading && (
          <PreloadScreen onComplete={() => setPreloading(false)} />
        )}
      </AnimatePresence>

      {/* Left arrow */}
      {!preloading && currentPage > 1 && currentPage !== PS_PAGE && (
        <button
          onClick={prevPage}
          className="fixed left-1.5 sm:left-4 top-1/2 -translate-y-1/2 z-[100] w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-black/75 border border-white/15 text-[#E5C158] flex items-center justify-center backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.8)] hover:bg-[#E5C158] hover:text-[#0b0710] transition-all duration-300 cursor-pointer group"
          title="Previous Page (←)"
        >
          <ChevronLeft size={19} className="group-hover:-translate-x-0.5 transition-transform" />
        </button>
      )}

      {/* Right arrow */}
      {!preloading && currentPage < MAIN_PAGES && currentPage !== PS_PAGE && (
        <button
          onClick={nextPage}
          className="fixed right-1.5 sm:right-4 top-1/2 -translate-y-1/2 z-[100] w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-black/75 border border-white/15 text-[#E5C158] flex items-center justify-center backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.8)] hover:bg-[#E5C158] hover:text-[#0b0710] transition-all duration-300 cursor-pointer group"
          title="Next Page (→)"
        >
          <ChevronRight size={19} className="group-hover:translate-x-0.5 transition-transform" />
        </button>
      )}

      {/* PS back-arrow */}
      {!preloading && currentPage === PS_PAGE && (
        <button
          onClick={() => navigate(MAIN_PAGES)}
          className="fixed left-1.5 sm:left-4 top-1/2 -translate-y-1/2 z-[100] w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-black/75 border border-white/15 text-[#E5C158] flex items-center justify-center backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.8)] hover:bg-[#E5C158] hover:text-[#0b0710] transition-all duration-300 cursor-pointer group"
          title="Back to Finale"
        >
          <ChevronLeft size={19} className="group-hover:-translate-x-0.5 transition-transform" />
        </button>
      )}

      {/* Magazine book frame */}
      <main className="w-full h-screen flex justify-center items-center relative z-10 px-1 sm:px-6 py-2 sm:py-4">
        <div
          className="w-full max-w-[1360px] h-[92vh] sm:h-[90vh] max-h-[860px] min-h-[500px] sm:min-h-[580px] relative rounded-2xl sm:rounded-[24px] bg-black/40 border border-white/10 backdrop-blur-[25px] shadow-[0_30px_80px_rgba(0,0,0,0.9)] overflow-y-auto md:overflow-hidden no-scrollbar"
          style={{ perspective: '2000px' }}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentPage}
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              style={{
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'hidden',
                width: '100%',
                height: '100%',
              }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>

          {/* Progress dots */}
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-[50] flex items-center gap-2 sm:gap-2.5 bg-black/80 border border-white/15 px-3.5 sm:px-5 py-1 sm:py-1.5 rounded-full backdrop-blur-md shadow-lg">
            {/* Main pages dots */}
            {Array.from({ length: MAIN_PAGES }).map((_, i) => {
              const page = i + 1;
              const isActive = page === currentPage;
              return (
                <button
                  key={page}
                  onClick={() => navigate(page)}
                  className={`transition-all duration-300 rounded-full cursor-pointer min-w-[7px] min-h-[7px] ${
                    isActive
                      ? 'w-5 sm:w-6 h-2 bg-[#E5C158] shadow-[0_0_10px_rgba(229,193,88,0.5)]'
                      : 'w-2 h-2 bg-white/30 hover:bg-white/60'
                  }`}
                  title={`Page ${page}`}
                />
              );
            })}

            {/* Divider */}
            {psUnlocked && <div className="w-[1px] h-3 bg-white/15 mx-0.5" />}

            {/* PS unlock dot */}
            {psUnlocked && (
              <button
                onClick={() => navigate(PS_PAGE)}
                className="relative min-w-[8px] min-h-[8px] cursor-pointer"
                title="P.S. — One more thing"
              >
                {currentPage === PS_PAGE ? (
                  <div className="w-2 h-2 rounded-full bg-[#E5C158]" />
                ) : (
                  <>
                    <div className="w-2 h-2 rounded-full bg-[#E5C158]/60" />
                    {/* Pulsing ring */}
                    <motion.div
                      animate={{ scale: [1, 1.9, 1], opacity: [0.7, 0, 0.7] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 rounded-full border border-[#E5C158]/50"
                    />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
