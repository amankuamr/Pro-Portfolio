"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import AccordionGallery from "@/components/AccordionGallery";
import { CornerPlus } from "@/components/AboutSection";

export default function PhotographySection() {
  const boxRef = useRef<HTMLDivElement>(null);
  const isBoxInView = useInView(boxRef, { amount: 0.2 });

  const items = [
    { image: "https://picsum.photos/id/1015/900/1200", label: "Canyon", link: "#" },
    { image: "https://picsum.photos/id/1018/900/1200", label: "Ridgeline", link: "#" },
    { image: "https://picsum.photos/id/1039/900/1200", label: "Falls", link: "#" },
    { image: "https://picsum.photos/id/1043/900/1200", label: "Harbour", link: "#" },
    { image: "https://picsum.photos/id/1044/900/1200", label: "Skyline", link: "#" }
  ];

  return (
    <section id="photography" className="relative w-full max-w-[820px] mx-auto px-6 pb-32">
      <div className="relative z-10 pt-24 pb-10 px-6 w-full">
        <motion.h2
          style={{ color: "#FFFFFF" }}
          className="relative z-10 flex items-center justify-center w-full text-4xl font-light font-[Ephesis]"
        >
          <span className="shrink-0">Photography</span>
          <motion.span
            aria-hidden="true"
            initial={{ flexGrow: 0 }}
            animate={{ flexGrow: isBoxInView ? 1 : 0 }}
            transition={{ type: "spring", stiffness: 90, damping: 18, mass: 1 }}
            style={{ backgroundColor: "#FFFFFF" }}
            className="h-px mx-3 min-w-[12px]"
          />
          <span className="shrink-0">Work</span>
        </motion.h2>
      </div>

      <motion.div
        ref={boxRef}
        style={{ backgroundColor: "#161618", borderColor: "#2E2E32" }}
        className="relative z-10 border border-solid p-3"
      >
        <CornerPlus className="top-0 left-0 -translate-x-1/2 -translate-y-1/2" />
        <CornerPlus className="top-0 right-0 translate-x-1/2 -translate-y-1/2" />
        <CornerPlus className="bottom-0 left-0 -translate-x-1/2 translate-y-1/2" />
        <CornerPlus className="bottom-0 right-0 translate-x-1/2 translate-y-1/2" />

        <AccordionGallery
          items={items}
          defaultIndex={2}
          expandRatio={0.52}
          trigger="hover"
          accentColor="#ffffff"
          overlayColor="#0b0b0c"
          textColor="#ffffff"
          grayscale
          showLabels
          duration={0.6}
          ease="power3.out"
          parallax={0.5}
          tilt={8}
          stagger={0.06}
          height={460}
          gap={10}
          radius={0}
          orientation="horizontal"
        />

        <div className="mt-4 pt-1 flex items-center justify-between gap-4">
          <motion.span style={{ color: "#FFFFFF" }} className="text-sm font-light font-sans">
            Selected photography work
          </motion.span>
          <a
            href="/projects"
            className="relative z-10 px-8 py-2 bg-[#2E2E32] border border-solid border-[#525252] text-white text-sm font-light font-sans hover:bg-[#3F3F46] transition-colors"
          >
            View all images
          </a>
        </div>
      </motion.div>
    </section>
  );
}
