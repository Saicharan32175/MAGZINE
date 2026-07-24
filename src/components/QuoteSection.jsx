import React from 'react';
import Marquee from 'react-fast-marquee';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import s2Img from '../assets/images/s2.jpg';

const MarqueeComponent = Marquee.default || Marquee;

export default function QuoteSection() {
  return (
    <div className="w-full h-full min-h-[80vh] flex flex-col justify-between items-center p-4 sm:p-8 lg:p-12 relative z-[2] overflow-hidden">
      
      {/* Decorative repeating marquee behind the text */}
      <div className="absolute inset-0 flex flex-col justify-center gap-12 pointer-events-none opacity-[0.035] z-0">
        <MarqueeComponent speed={35} direction="left" gradient={false}>
          <span className="serif text-[9vw] uppercase mx-8">Happy Birthday Susmitha</span>
          <span className="serif text-[9vw] uppercase mx-8">★</span>
          <span className="serif text-[9vw] uppercase mx-8">Forever Yours</span>
          <span className="serif text-[9vw] uppercase mx-8">★</span>
        </MarqueeComponent>
        <MarqueeComponent speed={25} direction="right" gradient={false}>
          <span className="serif text-[9vw] uppercase mx-8">My Favorite Person</span>
          <span className="serif text-[9vw] uppercase mx-8">★</span>
          <span className="serif text-[9vw] uppercase mx-8">You Make Every Day Special</span>
          <span className="serif text-[9vw] uppercase mx-8">★</span>
        </MarqueeComponent>
      </div>

      {/* Main Grid: Quote + Featured Portrait */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center max-w-5xl w-full relative z-10 my-auto">
        {/* Left Column: Quote Text */}
        <div className="col-span-1 md:col-span-7 flex flex-col items-start text-left">
          <motion.span 
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="uppercase text-[0.7rem] sm:text-[0.75rem] tracking-[0.35em] text-[#B76E79] mb-4 block font-medium"
          >
            05 / A Simple Thought
          </motion.span>
          
          <motion.h1 
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
            className="text-[clamp(1.4rem,3vw,2.8rem)] font-light leading-relaxed mb-6 serif text-[#F9F6F0] relative"
          >
            "The best thing in life is finding someone who makes your ordinary days feel like a beautiful adventure."
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
            className="flex items-center gap-3 text-[0.8rem] sm:text-[0.85rem] tracking-[0.25em] uppercase text-[#E5C158] font-sans font-medium"
          >
            <div className="w-7 h-[1px] bg-[#E5C158]" />
            <span>— Sai Charan</span>
          </motion.div>
        </div>

        {/* Right Column: Featured Image Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="col-span-1 md:col-span-5 flex justify-center w-full"
        >
          <Tilt
            tiltMaxAngleX={5}
            tiltMaxAngleY={5}
            glareEnable
            glareMaxOpacity={0.12}
            glareColor="#E5C158"
            className="w-full max-w-[280px] sm:max-w-[320px] h-[220px] sm:h-[290px] md:h-[340px] relative slide-card-outer p-2.5 corner-accent"
          >
            <div className="w-full h-full slide-card-inner">
              <img
                src={s2Img}
                alt="Portrait"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                style={{ objectPosition: '50% 20%' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 text-[0.62rem] uppercase tracking-[0.2em] text-[#E5C158] font-medium">
                Pure Joy ✦
              </div>
            </div>
          </Tilt>
        </motion.div>
      </div>

      {/* Pagination Footer */}
      <div className="flex justify-between items-center w-full z-10 text-[#8E8A84] text-[0.7rem] sm:text-[0.75rem] pt-2 border-t border-white/5">
        <div className="tracking-[0.15em] uppercase">Volume 26 / Page 05</div>
        <div className="serif text-[1.1rem] text-[#E5C158] italic font-medium">05</div>
      </div>
    </div>
  );
}
