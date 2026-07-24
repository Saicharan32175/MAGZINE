import React, { useState } from 'react';
import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Heart } from 'lucide-react';
import flowerImg from '../assets/images/flower.jpg';


export default function GallerySection({ psUnlocked, onOpenPS }) {
  const [isHovered, setIsHovered] = useState(false);
  const [confettiLevel, setConfettiLevel] = useState(0); // 0=none, 1=small, 2=medium, 3=big

  // Stateful confetti — each click escalates the burst
  const triggerConfetti = () => {
    const next = Math.min(confettiLevel + 1, 3);
    setConfettiLevel(next);

    if (next === 1) {
      // Small burst
      confetti({
        particleCount: 60,
        spread: 55,
        origin: { x: 0.5, y: 0.65 },
        colors: ['#E5C158', '#B76E79', '#F9F6F0'],
      });
    } else if (next === 2) {
      // Medium — two cannons
      confetti({ particleCount: 100, spread: 70, origin: { x: 0.3, y: 0.6 }, colors: ['#E5C158', '#F9F6F0', '#B76E79', '#FF69B4'] });
      confetti({ particleCount: 100, spread: 70, origin: { x: 0.7, y: 0.6 }, colors: ['#E5C158', '#F9F6F0', '#B76E79', '#FF69B4'] });
    } else {
      // Full screen — four cannons + star shapes
      const fire = (options) => confetti({ ...options, shapes: ['star', 'circle'], colors: ['#E5C158', '#F9F6F0', '#B76E79', '#FF69B4', '#FFA07A'] });
      fire({ particleCount: 130, spread: 90, origin: { x: 0.2, y: 0.6 } });
      fire({ particleCount: 130, spread: 90, origin: { x: 0.5, y: 0.6 } });
      fire({ particleCount: 130, spread: 90, origin: { x: 0.8, y: 0.6 } });
      setTimeout(() => fire({ particleCount: 80, spread: 120, origin: { x: 0.5, y: 0.3 }, startVelocity: 35 }), 250);
    }
  };

  const confettiLabel = ['Shower Confetti', 'More! 🎉', 'Even More! ✨', 'Full Celebration! 🎊'][confettiLevel];

  return (
    <div className="w-full h-full min-h-[80vh] flex flex-col justify-between p-4 sm:p-8 lg:p-12 relative z-[2] overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-10 items-center flex-grow my-auto w-full">

        {/* Left Column: Parallax Image Frame */}
        <motion.div
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="col-span-1 md:col-span-6 w-full flex justify-center items-center"
        >
          <Tilt
            glareEnable glareMaxOpacity={0.1} glareColor="#E5C158" glarePosition="all"
            tiltMaxAngleX={4} tiltMaxAngleY={4}
            className="w-full max-w-[420px] h-[240px] sm:h-[320px] md:h-[46vh] lg:h-[52vh] max-h-[480px] relative slide-card-outer p-2.5 corner-accent"
          >
            <div className="w-full h-full slide-card-inner">
              <img
                src={flowerImg}
                alt="Susmitha Photo Editorial"
                className="w-full h-full object-cover transition-[transform] duration-[800ms] ease-out"
                style={{
                  objectPosition: '50% 30%',
                  transform: isHovered ? 'scale(1.05)' : 'scale(1.0)',
                }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              />
            </div>
            <div className="absolute bottom-[16px] left-[16px] bg-black/80 border border-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-lg z-10">
              <div className="serif text-[0.88rem] italic text-[#E5C158] font-normal">"A Favourite Memory"</div>
              <div className="text-[0.6rem] uppercase tracking-[0.15em] mt-0.5 text-[#8E8A84] font-medium">Photo 04</div>
            </div>
          </Tilt>
        </motion.div>

        {/* Right Column: Closing text + interactions */}
        <motion.div
          initial={{ y: 25, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          className="col-span-1 md:col-span-6 flex flex-col justify-center gap-3.5 text-left"
        >
          <span className="uppercase text-[0.7rem] sm:text-[0.75rem] tracking-[0.3em] text-[#B76E79] font-medium">
            05 / Finale
          </span>

          <h2 className="text-[clamp(1.8rem,3.8vw,3.2rem)] text-[#F9F6F0] leading-[1.1] serif">
            Always <br />
            <span className="italic text-[#E5C158] font-normal">Glowing</span>
          </h2>

          <p className="text-[#8E8A84] text-[0.82rem] sm:text-[0.9rem] leading-relaxed font-light">
            You have a natural beauty that shines from the inside. This picture shows your gentle, kind, and sweet nature that makes everyone love being around you.
          </p>

          <p className="text-[#8E8A84] text-[0.8rem] sm:text-[0.88rem] leading-relaxed font-light">
            Just like a flower that blooms and makes everything look pretty, you bring so much colour and happiness into my world.
          </p>

          {/* Stateful Confetti Button */}
          <button
            onClick={triggerConfetti}
            className="flex items-center gap-2.5 px-6 sm:px-7 py-2.5 sm:py-3 border border-[#E5C158] text-[#F9F6F0] uppercase tracking-[0.2em] text-[0.7rem] sm:text-[0.75rem] bg-transparent hover:bg-[#E5C158] hover:text-[#0b0710] transition-all duration-300 font-medium cursor-pointer rounded-full shadow-[0_0_25px_rgba(229,193,88,0.2)] group min-h-[44px] self-start"
          >
            <Sparkles size={15} className="text-[#E5C158] group-hover:text-[#0b0710] transition-colors" />
            <span>{confettiLabel}</span>
            {confettiLevel > 0 && (
              <Heart size={13} className="text-[#B76E79] fill-[#B76E79] group-hover:text-[#0b0710] group-hover:fill-[#0b0710]" />
            )}
          </button>

          {/* Info grid */}
          <div className="border-t border-white/10 pt-3.5 grid grid-cols-2 gap-4">
            <div>
              <div className="text-[0.62rem] uppercase text-[#8E8A84] tracking-[0.1em] font-medium">Details</div>
              <div className="serif text-[0.9rem] text-[#E5C158] italic mt-0.5">Pure Smile</div>
            </div>
            <div>
              <div className="text-[0.62rem] uppercase text-[#8E8A84] tracking-[0.1em] font-medium">With Love</div>
              <div className="serif text-[0.9rem] text-[#E5C158] italic mt-0.5">Sai Charan</div>
            </div>
          </div>

        </motion.div>
      </div>

      {/* Pagination Footer */}
      <div className="flex justify-between items-center w-full z-10 text-[#8E8A84] text-[0.7rem] sm:text-[0.75rem] pt-2 border-t border-white/5">
        <div className="tracking-[0.15em] uppercase">Volume 26 / Page 06</div>
        <div className="serif text-[1.1rem] text-[#E5C158] italic font-medium">06</div>
      </div>
    </div>
  );
}
