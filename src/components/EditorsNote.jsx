import React, { useEffect, useRef, useState } from 'react';
import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';
import cafeImg from '../assets/images/cafe.jpg';

export default function EditorsNote() {
  return (
    <div className="w-full h-full min-h-[80vh] flex flex-col justify-between p-4 sm:p-8 lg:p-12 relative z-[2]">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-10 items-center flex-grow my-auto w-full">
        
        {/* Left Column: Storytelling Letter */}
        <motion.div 
          initial={{ y: 25, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="col-span-1 md:col-span-6 flex flex-col justify-center text-left"
        >
          <span className="uppercase text-[0.7rem] sm:text-[0.75rem] tracking-[0.3em] text-[#B76E79] mb-2.5 block font-medium">
            01 / The Start
          </span>
          <h2 className="text-[clamp(1.8rem,3.5vw,3.2rem)] mb-4 text-[#F9F6F0] leading-[1.1] serif">
            Why You Are <br />
            <span className="italic text-[#E5C158] font-normal">So Special</span>
          </h2>
          
          <div className="flex flex-col gap-3.5 text-[#8E8A84] text-[0.82rem] sm:text-[0.9rem] leading-relaxed font-light">
            <p className="text-left relative">
              <motion.span
                className="float-left serif text-[3.2rem] sm:text-[3.8rem] leading-[0.8] pt-1 pr-2.5 text-[#E5C158] font-normal select-none"
                initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 0.85, opacity: 0 }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1 }}
                transition={{ duration: 0.65, ease: [0.25, 1, 0.5, 1], delay: 0.3 }}
              >
                S
              </motion.span>
              ome people make everyone around them feel happy and warm without even trying. You are one of those people. As we celebrate your birthday, I wanted to create this page to show you how much you mean to me.
            </p>
            <p className="text-left">
              Whether we are sitting and laughing together, sharing stories, or just talking on a quiet Tuesday, every single moment spent with you is my favorite. You are kind, gentle, and always bring so much joy to my life.
            </p>
            
            <blockquote className="border-l-2 border-[#B76E79] pl-4 my-1.5 serif text-[1.05rem] sm:text-[1.15rem] italic text-[#E5E0D8] font-light leading-relaxed">
              "You don't have to do anything special to be loved. You are loved just for being exactly who you are."
            </blockquote>
          </div>
        </motion.div>

        {/* Right Column: Contained Interactive Photo Frame */}
        <div className="col-span-1 md:col-span-6 w-full flex justify-center items-center">
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
            className="w-full flex justify-center"
          >
            <Tilt 
              glareEnable={true} 
              glareMaxOpacity={0.1} 
              glareColor="#E5C158" 
              glarePosition="all"
              tiltMaxAngleX={4}
              tiltMaxAngleY={4}
              className="w-full max-w-[420px] h-[240px] sm:h-[320px] md:h-[46vh] lg:h-[52vh] max-h-[480px] relative slide-card-outer p-2.5 corner-accent"
            >
              <div className="w-full h-full slide-card-inner">
                <img 
                  src={cafeImg} 
                  alt="Portrait moment" 
                  className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out hover:scale-105"
                  style={{ objectPosition: '50% 25%' }}
                />
              </div>
              
              {/* Overlay label */}
              <div className="absolute top-[16px] left-[16px] bg-black/80 backdrop-blur-md px-3 py-1 text-[0.62rem] uppercase tracking-[0.2em] rounded-full border border-white/10 text-[#E5C158]">
                Editorial Spread
              </div>
            </Tilt>
          </motion.div>
        </div>

      </div>

      {/* Pagination Footer */}
      <div className="flex justify-between items-center w-full z-10 text-[#8E8A84] text-[0.7rem] sm:text-[0.75rem] pt-2 border-t border-white/5">
        <div className="tracking-[0.15em] uppercase">Volume 26 / Page 02</div>
        <div className="serif text-[1.1rem] text-[#E5C158] italic font-medium">02</div>
      </div>
    </div>
  );
}
