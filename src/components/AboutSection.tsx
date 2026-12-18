"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

const CornerPlus = ({ className }: { className: string }) => (
  <span
    aria-hidden="true"
    className={`absolute w-2.5 h-2.5 flex items-center justify-center pointer-events-none select-none z-10 ${className}`}
  >
    <span className="absolute w-full h-px bg-[#515151]" />
    <span className="absolute h-full w-px bg-[#515151]" />
  </span>
);

export default function AboutSection() {
  const boxRef = useRef<HTMLDivElement>(null);
  const isBoxInView = useInView(boxRef, { amount: 0.2 });

  return (
    <section id="about" className="w-full max-w-[820px] mx-auto px-6 pb-32">
      {/* Extended connecting lines from above + heading inside the lines */}
      <div className="relative pt-24 pb-10 px-6 w-full">
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-0 w-px bg-[#B2B2B2]/70 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 right-0 w-px bg-[#B2B2B2]/70 pointer-events-none"
        />
        <h2 className="relative z-10 flex items-center justify-center w-full text-4xl font-light font-[Ephesis] text-black">
          <span className="shrink-0">About</span>
          <motion.span
            aria-hidden="true"
            initial={{ flexGrow: 0 }}
            animate={{ flexGrow: isBoxInView ? 1 : 0 }}
            transition={{ type: "spring", stiffness: 90, damping: 18, mass: 1 }}
            className="h-px bg-black mx-3 min-w-[12px]"
          />
          <span className="shrink-0">Me</span>
        </h2>
      </div>

      {/* About Me rectangle box */}
      <div ref={boxRef} className="relative bg-[#EDEDED] border border-solid border-[#B2B2B2]">
        <CornerPlus className="top-0 left-0 -translate-x-1/2 -translate-y-1/2" />
        <CornerPlus className="top-0 right-0 translate-x-1/2 -translate-y-1/2" />
        <CornerPlus className="bottom-0 left-0 -translate-x-1/2 translate-y-1/2" />
        <CornerPlus className="bottom-0 right-0 translate-x-1/2 translate-y-1/2" />

        <div className="flex flex-col md:flex-row items-stretch min-h-[480px]">
          {/* Left: Profile Image */}
          <div className="relative w-full md:w-[40%] min-h-[320px] border-b md:border-b-0 md:border-r border-solid border-[#B2B2B2] overflow-hidden">
            <Image
              src="/profile/aman.png"
              alt="Aman Kumar"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 320px"
            />
          </div>

          {/* Right: 3 Equal Rows */}
          <div className="grid grid-rows-3 md:w-[60%]">
            {/* Row 1 */}
            <div className="p-6 border-b border-solid border-[#B2B2B2] flex flex-col justify-center">
              <h3 className="text-lg font-light font-sans text-black">About Me</h3>
              <p className="mt-2 text-sm font-light font-[Albert_Sans] text-[#797979] leading-relaxed">
                Product designer and frontend developer focused on minimal, tactile digital experiences.
              </p>
            </div>

            {/* Row 2: 2 boxes, 2nd box divided into 4-box 2x2 grid */}
            <div className="grid grid-cols-2 border-b border-solid border-[#B2B2B2]">
              <div className="p-4 border-r border-solid border-[#B2B2B2] flex flex-col justify-center">
                <h4 className="text-sm font-light font-sans text-black">Experience</h4>
                <p className="mt-1 text-xs font-light font-[Albert_Sans] text-[#797979]">
                  Concept to production code.
                </p>
              </div>
              <div className="grid grid-cols-2 grid-rows-2">
                <div className="p-2 border-r border-b border-solid border-[#B2B2B2] flex items-center justify-center text-xs font-light font-[Albert_Sans] text-[#797979]">
                  01
                </div>
                <div className="p-2 border-b border-solid border-[#B2B2B2] flex items-center justify-center text-xs font-light font-[Albert_Sans] text-[#797979]">
                  02
                </div>
                <div className="p-2 border-r border-solid border-[#B2B2B2] flex items-center justify-center text-xs font-light font-[Albert_Sans] text-[#797979]">
                  03
                </div>
                <div className="p-2 flex items-center justify-center text-xs font-light font-[Albert_Sans] text-[#797979]">
                  04
                </div>
              </div>
            </div>

            {/* Row 3: 2 boxes */}
            <div className="grid grid-cols-2">
              <div className="p-4 border-r border-solid border-[#B2B2B2] flex flex-col justify-center">
                <h4 className="text-sm font-light font-sans text-black">Location</h4>
                <p className="mt-1 text-xs font-light font-[Albert_Sans] text-[#797979]">
                  India
                </p>
              </div>
              <div className="p-4 flex flex-col justify-center">
                <h4 className="text-sm font-light font-sans text-black">Availability</h4>
                <p className="mt-1 text-xs font-light font-[Albert_Sans] text-[#797979]">
                  Open for collaborations
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
