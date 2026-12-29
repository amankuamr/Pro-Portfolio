"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react";
import HalftoneReveal from "@/components/HalftoneReveal";
import Antigravity from "@/components/Antigravity";

export const CornerPlus = ({ className }: { className: string }) => (
  <span
    aria-hidden="true"
    className={`absolute w-2.5 h-2.5 flex items-center justify-center pointer-events-none select-none z-10 ${className}`}
  >
    <span className="absolute w-full h-px bg-[#71717A]" />
    <span className="absolute h-full w-px bg-[#71717A]" />
  </span>
);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const isBoxInView = useInView(boxRef, { amount: 0.2 });
  const [isPlaying, setIsPlaying] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { scrollYProgress } = useScroll({
    target: boxRef,
    offset: ["start 90%", "start 45%"],
  });

  useEffect(() => {
    const draw = (progress: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      if (progress <= 0.001) return;
      if (progress >= 0.99) {
        ctx.fillStyle = "#0E0E10";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      const cx = w / 2;
      const cy = h;
      const band = 140;
      const maxR = Math.hypot(cx, h) + band + 80;
      const currentR = progress * maxR;
      const grid = 10;

      ctx.fillStyle = "#0E0E10";
      for (let gx = grid / 2; gx < w + grid; gx += grid) {
        for (let gy = grid / 2; gy < h + grid; gy += grid) {
          const dist = Math.hypot(gx - cx, gy - cy);
          if (dist < currentR) {
            const t = Math.min(1, (currentR - dist) / band);
            const r = grid * 0.75 * t;
            if (r > 0.3) {
              ctx.beginPath();
              ctx.arc(gx, gy, r, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }
    };

    draw(scrollYProgress.get());
    const unsub = scrollYProgress.on("change", draw);
    const onResize = () => draw(scrollYProgress.get());
    window.addEventListener("resize", onResize);
    return () => {
      unsub();
      window.removeEventListener("resize", onResize);
    };
  }, [scrollYProgress]);
  const headingColor = useTransform(scrollYProgress, [0, 0.5], ["#000000", "#FFFFFF"]);
  const lineBg = useTransform(scrollYProgress, [0, 0.5], ["rgba(178, 178, 178, 0.7)", "#2E2E32"]);
  const boxBg = useTransform(scrollYProgress, [0, 0.6], ["#EDEDED", "#161618"]);
  const boxBorder = useTransform(scrollYProgress, [0, 0.6], ["#B2B2B2", "#2E2E32"]);
  const cellBg = useTransform(scrollYProgress, [0, 0.6], ["#DCDCDC", "#1F1F23"]);
  const cellBorder = useTransform(scrollYProgress, [0, 0.6], ["#C6C6C6", "#2E2E32"]);
  const subTextColor = useTransform(scrollYProgress, [0, 0.6], ["#797979", "#A1A1AA"]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full max-w-[820px] mx-auto px-6 pb-32"
    >
      {/* Scroll-driven halftone dot dark-theme reveal from bottom */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
      />

      {/* Antigravity particle field scoped vertically to About section, full viewport width */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-screen z-[1] pointer-events-none"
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

      {/* Extended connecting lines from above + heading inside the lines */}
      <div className="relative z-10 pt-24 pb-10 px-6 w-full">
        <motion.div
          aria-hidden="true"
          style={{ backgroundColor: lineBg }}
          className="absolute top-0 bottom-0 left-0 w-px pointer-events-none"
        />
        <motion.div
          aria-hidden="true"
          style={{ backgroundColor: lineBg }}
          className="absolute top-0 bottom-0 right-0 w-px pointer-events-none"
        />
        <motion.h2
          style={{ color: headingColor }}
          className="relative z-10 flex items-center justify-center w-full text-4xl font-light font-[Ephesis]"
        >
          <span className="shrink-0">About</span>
          <motion.span
            aria-hidden="true"
            initial={{ flexGrow: 0 }}
            animate={{ flexGrow: isBoxInView ? 1 : 0 }}
            transition={{ type: "spring", stiffness: 90, damping: 18, mass: 1 }}
            style={{ backgroundColor: headingColor }}
            className="h-px mx-3 min-w-[12px]"
          />
          <span className="shrink-0">Me</span>
        </motion.h2>
      </div>

      {/* About Me rectangle box */}
      <motion.div
        ref={boxRef}
        style={{ backgroundColor: boxBg, borderColor: boxBorder }}
        className="relative z-10 border border-solid p-3"
      >
        <CornerPlus className="top-0 left-0 -translate-x-1/2 -translate-y-1/2" />
        <CornerPlus className="top-0 right-0 translate-x-1/2 -translate-y-1/2" />
        <CornerPlus className="bottom-0 left-0 -translate-x-1/2 translate-y-1/2" />
        <CornerPlus className="bottom-0 right-0 translate-x-1/2 translate-y-1/2" />

        <div className="flex flex-col md:flex-row items-stretch gap-3 min-h-[400px]">
          {/* Left: Profile Image with HalftoneReveal */}
          <div className="relative w-full md:w-[46%] min-h-[340px] overflow-hidden bg-black">
            <HalftoneReveal
              src="/profile/aman.png"
              mode="mono"
              shape="dot"
              cellSize={6}
              angle={45}
              inkColor="#f4f1ea"
              paperColor="#0b0b0c"
              revealRadius={160}
              dotScale={1}
              contrast={1.1}
              brightness={0}
              invert={false}
              roughness={0}
              misregistration={0}
              fit="cover"
              accentColor="#ff4f2a"
              softness={0.6}
              linger={1.2}
              reverse={false}
              wander={false}
              clickBurst
              intro
            />
          </div>

          {/* Right: 3 Equal Rows */}
          <div className="grid grid-rows-3 gap-2.5 md:w-[54%]">
            {/* Row 1: Spotify player */}
            <div className="bg-gradient-to-r from-[#111912] via-[#1B4D20] to-[#00C853] p-3 flex flex-col justify-between text-white">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="relative w-10 h-10 shrink-0 overflow-hidden bg-black/40 border border-white/15">
                    <Image
                      src="/profile/aman.png"
                      alt="Album art"
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium font-sans truncate">Midnight City</p>
                    <p className="text-[11px] font-light font-[Albert_Sans] text-white/75 truncate">
                      M83 · Now Playing
                    </p>
                  </div>
                </div>
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 shrink-0 fill-white/90"
                  aria-label="Spotify"
                >
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                </svg>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex-1 h-1 bg-white/20 overflow-hidden">
                  <div className="h-full w-2/5 bg-white" />
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous track"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    <SkipBack className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? "Pause" : "Play"}
                    className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform"
                  >
                    {isPlaying ? (
                      <Pause className="w-3 h-3 fill-black" />
                    ) : (
                      <Play className="w-3 h-3 fill-black ml-0.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    aria-label="Next track"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    <SkipForward className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Row 2: Wide box + 2x2 square grid */}
            <div className="flex gap-2.5">
              <motion.div style={{ backgroundColor: cellBg, borderColor: cellBorder }} className="flex-1 border border-solid" />
              <div className="aspect-square h-full grid grid-cols-2 grid-rows-2 gap-1.5 shrink-0">
                <motion.div style={{ backgroundColor: cellBg, borderColor: cellBorder }} className="border border-solid" />
                <motion.div style={{ backgroundColor: cellBg, borderColor: cellBorder }} className="border border-solid" />
                <motion.div style={{ backgroundColor: cellBg, borderColor: cellBorder }} className="border border-solid" />
                <motion.div style={{ backgroundColor: cellBg, borderColor: cellBorder }} className="border border-solid" />
              </div>
            </div>

            {/* Row 3: 2 boxes */}
            <div className="grid grid-cols-2 gap-2.5">
              <motion.div style={{ backgroundColor: cellBg, borderColor: cellBorder }} className="border border-solid" />
              <motion.div
                style={{ backgroundColor: cellBg, borderColor: cellBorder }}
                className="border border-solid relative overflow-hidden"
              >
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                  src="/anban.mp4"
                  aria-label="About video"
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom footer row */}
        <div className="mt-4 pt-1 flex items-center justify-between gap-4">
          <motion.span style={{ color: headingColor }} className="text-sm font-light font-sans">
            A Little about me
          </motion.span>
          <motion.p style={{ color: subTextColor }} className="text-xs font-light font-[Albert_Sans] max-w-[260px] text-right leading-relaxed">
            Logo, brand system and web visuals for a design and development agency.
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}
