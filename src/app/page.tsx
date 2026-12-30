"use client";

import { useRef } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import LenisScroll from "@/components/LenisScroll";
import ProjectsSection from "@/components/ProjectsSection";
import AboutSection from "@/components/AboutSection";
import PhotographySection from "@/components/PhotographySection";
import Footer from "@/components/Footer";
import Antigravity from "@/components/Antigravity";
import ScrollVelocity from "@/components/ScrollVelocity";
import HalftoneRevealLogo from "@/components/HalftoneRevealLogo";
import HalftoneStreetArt from "@/components/HalftoneStreetArt";
import { motion, useAnimationFrame, useMotionValue, useTransform } from "framer-motion";

const reveal = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as const },
  },
};

export default function Home() {
  const baseX = useMotionValue(0);
  const isHovered = useRef(false);
  const x = useTransform(baseX, (v) => `${v}%`);

  useAnimationFrame((_, delta) => {
    const speed = isHovered.current ? 0.15 : 0.5;
    let next = baseX.get() - (speed * delta) / 1000;
    if (next <= -50) next += 50;
    baseX.set(next);
  });

  return (
    <div className="flex flex-col items-center font-sans w-full">
      <LenisScroll>
        <section className="relative flex flex-col items-center w-full min-h-screen overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full z-0"
          >
            <Image
              src="/backgrounds/main%20bg.png"
              alt="Hero background"
              fill
              className="w-full h-full object-cover opacity-30"
              priority
              sizes="100vw"
            />
          </motion.div>
          <HalftoneStreetArt
            src="/backgrounds/streetart.png"
            alt="Street art"
            width={650}
            height={650}
            className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
            priority
            sizes="600px"
          />
          <HalftoneStreetArt
            src="/backgrounds/streetart.png"
            alt="Street art"
            width={650}
            height={650}
            className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 z-20"
            priority
            sizes="600px"
          />
          <motion.div initial="hidden" animate="visible" variants={reveal}>
            <Navbar />
          </motion.div>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={reveal}
            className="relative z-10 mt-24"
          >
            <HalftoneRevealLogo />
          </motion.div>
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={reveal}
            transition={{ delay: 0.2 }}
            className="relative z-10 mt-16 text-6xl font-light font-[Ephesis] text-black"
          >
            Aman Kumar
          </motion.h1>
          <motion.p
            initial="hidden"
            animate="visible"
            variants={reveal}
            transition={{ delay: 0.4 }}
            className="relative z-10 mt-4 text-xs font-light font-[Albert_Sans] text-[#828282] max-w-[600px] text-center leading-relaxed"
          >
            I design minimal digital products, brand systems, and tactile micro-interactions—turning complex ideas into intuitive, production-ready interfaces from first concept to live code.
          </motion.p>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={reveal}
            transition={{ delay: 0.6 }}
            className="relative z-10 mt-8"
          >
            <motion.div
              initial="rest"
              whileHover="hover"
              animate="rest"
              className="relative flex items-center gap-4"
            >
              <motion.div
                variants={{
                  rest: { x: 0 },
                  hover: { x: -24 },
                }}
                transition={{ type: "spring", stiffness: 120, damping: 20, mass: 1 }}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-[70%] z-0 pointer-events-none"
              >
                <Image
                  src="/elements/btnbg.png"
                  alt=""
                  width={160}
                  height={64}
                  className="h-14 w-auto object-contain"
                />
              </motion.div>
              <motion.div
                variants={{
                  rest: { x: 0 },
                  hover: { x: 24 },
                }}
                transition={{ type: "spring", stiffness: 120, damping: 20, mass: 1 }}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-[70%] z-0 pointer-events-none"
              >
                <Image
                  src="/elements/btnbg.png"
                  alt=""
                  width={160}
                  height={64}
                  className="h-14 w-auto object-contain -scale-x-100"
                />
              </motion.div>
              <a href="/resume" className="relative z-10 px-10 py-2 bg-[#EDEDED] border border-solid border-[#AAAAAA] text-black text-sm font-light font-sans hover:bg-[#D9D9D9]">
                Resume
              </a>
              <a href="/projects" className="relative z-10 px-10 py-2 bg-[#EDEDED] border border-solid border-[#AAAAAA] text-black text-sm font-light font-sans hover:bg-[#D9D9D9]">
                Projects
              </a>
            </motion.div>
          </motion.div>
          <section className="relative flex-1 w-full z-10 overflow-hidden">
            <div
              className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[80vw] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
              onMouseEnter={() => {
                isHovered.current = true;
              }}
              onMouseLeave={() => {
                isHovered.current = false;
              }}
            >
              <motion.div className="flex w-max" style={{ x }}>
                {[0, 1].map((group) => (
                  <div key={group} className="flex shrink-0 items-center gap-8 pr-8">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <Image
                        key={i}
                        src="/elements/scrollbar.png"
                        alt="Scroll"
                        width={3200}
                        height={3200}
                        className="h-8 w-auto shrink-0"
                      />
                    ))}
                  </div>
                ))}
              </motion.div>
            </div>
          </section>
        </section>

        <ProjectsSection />

        {/* Placeholder rectangle section */}
        <section className="w-full max-w-[820px] mx-auto px-6">
          <div className="relative py-16">
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-0 w-px bg-[#B2B2B2]/70 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 right-0 w-px bg-[#B2B2B2]/70 pointer-events-none"
            />
            <div className="h-40 border border-dashed border-[#B2B2B2]/60 bg-[#EDEDED]/40" />
          </div>
        </section>

        <div className="relative w-full">
          <div
            aria-hidden="true"
            className="absolute inset-0 w-screen z-[1] pointer-events-none"
          >
            <Antigravity
              colors={["#2C64ED", "#F84240", "#FFD200"]}
              colorMode="flow"
              count={1000}
              magnetRadius={18}
              ringRadius={16}
              particleSize={1}
              autoAnimate
              clickRipple
              colorSpeed={0.05}
              particleShape="capsule"
              particleVariance={0.3}
              fieldMode="repel"
              fieldStrength={10}
              waveAmplitude={1}
              waveCount={3}
              waveSpeed={0.4}
              rotationSpeed={0}
              pulseSpeed={3}
              depthFactor={0.25}
              ambient={0.12}
              lerpSpeed={0.05}
              clickBurst={false}
              interactive
              intro
              lightMode={false}
            />
          </div>
          <AboutSection />

          <div className="relative z-10 mt-2 mb-2 w-full">
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[0.25px] bg-[#B2B2B2] pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 right-0 h-[0.25px] bg-[#B2B2B2] pointer-events-none"
            />
          </div>

          <ScrollVelocity
            texts={["React Bits", "Scroll Down"]}
            velocity={100}
            skewWithVelocity={1}
            scaleWithVelocity={0}
            draggable
            fontSize={80}
            fontWeight={700}
            color="#ffffff"
            className="custom-scroll-text"
            numCopies={6}
            damping={50}
            stiffness={400}
            separator=""
            fadeEdges={false}
            outlineAlternate={false}
            gap={0}
            pauseOnHover={false}
          />

          <div className="relative z-10 mt-2 mb-2 w-full">
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[0.25px] bg-[#B2B2B2] pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 right-0 h-[0.25px] bg-[#B2B2B2] pointer-events-none"
            />
          </div>

          <PhotographySection />

          <Footer />
        </div>
      </LenisScroll>
    </div>
  );
}