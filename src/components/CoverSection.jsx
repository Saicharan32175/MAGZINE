import React from 'react';
import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import coverImg from '../assets/images/cover.jpg';

export default function CoverSection({ onFlipNext }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <div className="w-full h-full min-h-[85vh] flex flex-col justify-between p-6 sm:p-10 lg:p-14 relative z-[2]">
      {/* Editorial Header */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex justify-between items-baseline w-full border-b border-white/10 pb-4 uppercase text-[0.75rem] tracking-[0.2em] text-[#8E8A84] z-10"
      >
        <div>Issue No. 22</div>
        <div className="italic serif text-[1rem] normal-case text-[#E5C158]">
          The Birthday Edition
        </div>
        <div>July 2026</div>
      </motion.div>

      {/* Main Cover Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center flex-grow my-6 z-[5] w-full">
        {/* Title / Typography Column */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="col-span-1 md:col-span-6 flex flex-col justify-center items-start"
        >
          <motion.h2 
            variants={itemVariants} 
            className="text-[0.95rem] tracking-[0.35em] uppercase text-[#B76E79] mb-3 font-sans font-medium"
          >
            Made for You
          </motion.h2>
          <motion.h1 
            variants={itemVariants} 
            className="text-[clamp(2.4rem,5.5vw,5rem)] leading-[1.0] uppercase font-light text-[#F9F6F0] mb-5 serif"
          >
            Happy <br />
            Birthday, <br />
            <span className="italic text-[#E5C158] font-normal">Susmitha</span>
          </motion.h1>
          <motion.p 
            variants={itemVariants} 
            className="max-w-[440px] text-[#8E8A84] text-[0.9rem] leading-relaxed mb-6 font-light tracking-wide"
          >
            This is a simple birthday page made with all my heart, to celebrate all the happy moments, smiles, and sweet memories we share.
          </motion.p>

          {/* Flip to Open Button */}
          <motion.button 
            variants={itemVariants}
            onClick={onFlipNext}
            className="flex items-center gap-3 px-7 py-3 border border-[#E5C158] text-[#F9F6F0] uppercase tracking-[0.25em] text-[0.75rem] bg-transparent hover:bg-[#E5C158] hover:text-[#0b0710] transition-all duration-300 font-medium cursor-pointer rounded-full group shadow-[0_0_20px_rgba(229,193,88,0.15)]"
          >
            <BookOpen size={15} className="text-[#E5C158] group-hover:text-[#0b0710] transition-colors" />
            Flip to Open
          </motion.button>
        </motion.div>

        {/* Hero Image Column */}
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="col-span-1 md:col-span-6 w-full flex justify-center items-center"
        >
          <Tilt 
            glareEnable={true} 
            glareMaxOpacity={0.12} 
            glareColor="#E5C158" 
            glarePosition="all"
            tiltMaxAngleX={5}
            tiltMaxAngleY={5}
            className="w-full max-w-[460px] h-[52vh] md:h-[58vh] relative rounded-[20px_4px_20px_4px] p-2.5 bg-white/2 shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-white/10 backdrop-blur-[20px]"
          >
            <div className="w-full h-full overflow-hidden rounded-[14px_2px_14px_2px] bg-black/30">
              <img 
                src={coverImg} 
                alt="Susmitha Portrait" 
                className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out hover:scale-105"
                style={{ objectPosition: '50% 20%' }}
              />
            </div>
            {/* Magazine styled caption */}
            <div className="absolute -bottom-8 right-2 italic text-[0.8rem] text-[#8E8A84] serif">
              Fig 1. A beautiful picture of you.
            </div>
          </Tilt>
        </motion.div>
      </div>

      {/* Cover Footer */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        className="flex justify-between items-center w-full z-10 text-[#8E8A84] text-[0.75rem]"
      >
        <div className="tracking-[0.15em] uppercase">Volume 26 / Page 01</div>
        <div 
          className="flex items-center gap-2 tracking-[0.15em] uppercase cursor-pointer transition-colors duration-300 hover:text-[#E5C158]"
          onClick={onFlipNext}
        >
          <span>Flip to start reading</span>
          <span className="text-[1rem] text-[#E5C158] animate-pulse">→</span>
        </div>
        <div className="serif text-[1.2rem] text-[#E5C158] italic font-medium">01</div>
      </motion.div>
    </div>
  );
}
