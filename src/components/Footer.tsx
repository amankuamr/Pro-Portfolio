"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer id="footer" className="relative w-full max-w-[820px] mx-auto px-6 pb-32">
      <motion.div
        style={{ backgroundColor: "#161618", borderColor: "#2E2E32" }}
        className="relative z-10 border border-solid p-3 pt-10"
      >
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
                <a href="mailto:hello@amankumar.dev" className="text-xs font-light font-[Albert_Sans] text-white hover:text-[#2C64ED] transition-colors">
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

        <div className="mt-8 pt-6 border-t border-solid border-[#2E2E32] flex flex-col md:flex-row items-center justify-between gap-4">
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
      </motion.div>
    </footer>
  );
}
