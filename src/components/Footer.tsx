"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import TechText from "@/components/TechText";

export default function Footer() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isBoxInView = useInView(sectionRef, { amount: 0.15 });

  return (
    <section ref={sectionRef} id="footer" className="relative w-full min-h-screen overflow-hidden bg-[#0a0a0b]">
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: isBoxInView ? 0 : "100%" }}
        transition={{ type: "spring", stiffness: 120, damping: 22, mass: 1 }}
        className="fixed inset-0 z-50 bg-[#161618] border-t border-solid border-[#2E2E32] p-6 flex flex-col h-full"
      >
        {/* Video background with low opacity - moves with footer */}
        <video
          src="/video_elements/Video by v2olin 1080p.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none z-0"
          aria-hidden="true"
        />
        <div className="max-w-[820px] mx-auto flex-shrink-0 flex flex-col h-full relative z-10">
          <div className="overflow-y-auto flex-1 pr-2 pb-20">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <p className="text-sm font-light font-sans text-[#A1A1AA] mb-4">
                  Aman Kumar — Product Designer & Developer
                </p>
                <p className="text-xs font-light font-[Albert_Sans] text-[#797979] leading-relaxed">
                  Building minimal digital products, brand systems, and tactile micro-interactions.
                </p>
              </div>
              <div>
                <p className="text-sm font-light font-sans text-[#A1A1AA] mb-4 uppercase tracking-wider">
                  Connect
                </p>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="mailto:hello@amankumar.dev"
                      className="text-xs font-light font-[Albert_Sans] text-white hover:text-[#2C64ED] transition-colors"
                    >
                      hello@amankumar.dev
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-xs font-light font-[Albert_Sans] text-white hover:text-[#2C64ED] transition-colors">
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-xs font-light font-[Albert_Sans] text-white hover:text-[#2C64ED] transition-colors">
                      GitHub
                    </a>
                  </li>
                  <li>
                    <a href="/resume" className="text-xs font-light font-[Albert_Sans] text-white hover:text-[#2C64ED] transition-colors">
                      Resume
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-sm font-light font-sans text-[#A1A1AA] mb-4 uppercase tracking-wider">
                  Work
                </p>
                <ul className="space-y-2">
                  <li>
                    <a href="/projects" className="text-xs font-light font-[Albert_Sans] text-white hover:text-[#2C64ED] transition-colors">
                      Projects
                    </a>
                  </li>
                  <li>
                    <a href="#photography" className="text-xs font-light font-[Albert_Sans] text-white hover:text-[#2C64ED] transition-colors">
                      Photography
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-sm font-light font-sans text-[#A1A1AA] mb-4 uppercase tracking-wider">
                  About
                </p>
                <ul className="space-y-2">
                  <li>
                    <a href="#about" className="text-xs font-light font-[Albert_Sans] text-white hover:text-[#2C64ED] transition-colors">
                      About Me
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-solid border-[#2E2E32] flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-xs font-light font-[Albert_Sans] text-[#797979]">
                &copy; 2026 Aman Kumar. All rights reserved.
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="text-[#797979] hover:text-white transition-colors">
                  LinkedIn
                </a>
                <a href="#" className="text-[#797979] hover:text-white transition-colors">
                  GitHub
                </a>
                <a href="#" className="text-[#797979] hover:text-white transition-colors">
                  Dribbble
                </a>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-[480px] w-full flex items-center justify-center pb-0 flex-shrink-0">
            <TechText
              text="AMAN PRO"
              fontWeight={600}
              fontSize={150}
              reveal="area"
              dashLength={4}
              dashGap={2}
              specks={0}
              intro="type"
              introDuration={1.4}
              clickKick
              guides={false}
              fontFamily=""
              letterSpacing={0.1}
              accentColor="#ffffff"
              reach={240}
              softness={0.85}
              lineStyle="solid"
              strokeWidth={1}
              speed={1}
              bounce={0.4}
              selection
              labels={false}
              color="#ffffff"
              align="center"
              draggable
              sweep
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
