"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Footer() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isBoxInView = useInView(sectionRef, { amount: 0.15 });

  return (
    <section ref={sectionRef} id="footer" className="relative w-full min-h-screen overflow-hidden bg-[#0a0a0b]">
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: isBoxInView ? 0 : "100%" }}
        transition={{ type: "spring", stiffness: 120, damping: 22, mass: 1 }}
        className="fixed inset-0 z-50 bg-[#161618] border-t border-solid border-[#2E2E32] p-6 overflow-y-auto"
      >
        <div className="max-w-[820px] mx-auto">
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
      </motion.div>
    </section>
  );
}
