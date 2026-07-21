import React, { useEffect, useRef, useState } from 'react';
import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';
import cafeImg from '../assets/images/cafe.jpg';

export default function EditorsNote() {
  return (
    <div className="w-full h-full min-h-[85vh] flex flex-col justify-between p-6 sm:p-10 lg:p-14 relative z-[2]">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center flex-grow my-auto w-full">
        
        {/* Left Column: Storytelling Letter */}
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="col-span-1 md:col-span-6 flex flex-col justify-center"
        >
          <span className="uppercase text-[0.75rem] tracking-[0.3em] text-[#B76E79] mb-3 block font-medium">
            01 / The Start
          </span>
          <h2 className="text-[clamp(2rem,3.8vw,3.5rem)] mb-6 text-[#F9F6F0] leading-[1.1] serif">
            Why You Are <br />
            <span className="italic text-[#E5C158] font-normal">So Special</span>
          </h2>
          
          <div className="flex flex-col gap-4 text-[#8E8A84] text-[0.9rem] leading-relaxed font-light">
            <p className="text-left relative">
              <motion.span
                className="float-left serif text-[4rem] leading-[0.8] pt-1 pr-3 text-[#E5C158] font-normal select-none"
                initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 0.85, opacity: 0 }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1 }}
                transition={{ duration: 0.65, ease: [0.25, 1, 0.5, 1], delay: 0.45 }}
              >
                S
              </motion.span>
              ome people make everyone around them feel happy and warm without even trying. You are one of those people. As we celebrate your birthday, I wanted to create this page to show you how much you mean to me.
            </p>
            <p className="text-left">
              Whether we are sitting and laughing together, sharing stories, or just talking on a quiet Tuesday, every single moment spent with you is my favorite. You are kind, gentle, and always bring so much joy to my life.
            </p>
            
            <blockquote className="border-l-2 border-[#B76E79] pl-5 my-2 serif text-[1.2rem] italic text-[#E5E0D8] font-light leading-relaxed">
              "You don't have to do anything special to be loved. You are loved just for being exactly who you are."
            </blockquote>
          </div>
        </motion.div>

        {/* Right Column: Contained Interactive Photo Frame */}
        <div className="col-span-1 md:col-span-6 w-full flex justify-center items-center">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
            className="w-full flex justify-center"
          >
            <Tilt 
              glareEnable={true} 
              glareMaxOpacity={0.1} 
              glareColor="#E5C158" 
              glarePosition="all"
              tiltMaxAngleX={4}
              tiltMaxAngleY={4}
              className="w-full max-w-[440px] h-[52vh] md:h-[56vh] relative rounded-[8px_20px_8px_20px] p-3 bg-white/2 shadow-[0_25px_50px_rgba(0,0,0,0.7)] border border-white/10 backdrop-blur-[20px]"
            >
              <div className="w-full h-full overflow-hidden rounded-[4px_16px_4px_16px] bg-black/30">
                <img 
                  src={cafeImg} 
                  alt="Portrait moment" 
                  className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out hover:scale-105"
                  style={{ objectPosition: '50% 25%' }}
                />
              </div>
              
              {/* Overlay label */}
              <div className="absolute top-[20px] left-[20px] bg-black/75 backdrop-blur-md px-3.5 py-1 text-[0.65rem] uppercase tracking-[0.2em] rounded-full border border-white/10 text-[#E5C158]">
                Editorial Spread
              </div>
            </Tilt>
          </motion.div>
        </div>

      </div>

      {/* Pagination Footer */}
      <div className="flex justify-between items-center w-full z-10 text-[#8E8A84] text-[0.75rem]">
        <div className="tracking-[0.15em] uppercase">Volume 26 / Page 02</div>
        <div className="serif text-[1.2rem] text-[#E5C158] italic font-medium">02</div>
      </div>
    </div>
  );
}
