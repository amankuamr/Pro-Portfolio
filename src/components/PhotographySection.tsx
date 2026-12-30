"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import FlexCarousel from "@/components/FlexCarousel";
import { CornerPlus } from "@/components/AboutSection";

export default function PhotographySection() {
  const boxRef = useRef<HTMLDivElement>(null);
  const isBoxInView = useInView(boxRef, { amount: 0.2 });

  const items = [
    { src: "https://picsum.photos/id/1015/900/1200", alt: "A chrome sculpture", title: "Iridescence" },
    { src: "https://picsum.photos/id/1018/900/1200", alt: "A figure on a white set", title: "White Room" },
    { src: "https://picsum.photos/id/1039/900/1200", alt: "A clay bust in profile", title: "Clay Study", subtitle: "Studio 04" }
  ];

  return (
    <section id="photography" className="relative w-full px-6 pb-32">
      <div className="relative z-10 pt-24 pb-10 px-6 max-w-[820px] mx-auto w-full">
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

        <FlexCarousel
          items={items}
          preset="liquid"
          intro="rise"
          cardHeight={0.5}
          gap={12}
          squeeze={0.2}
          focusOnClick
          captions
          fit="natural"
          radius={0}
          lensWidth={0.74}
          lensHeight={1.18}
          tilt={62}
          roundness={1}
          bend={0.34}
          reach={0.38}
          curl="twist"
          dispersion={0.45}
          liquid={0}
          followCursor={false}
          autoplay={false}
          interval={4}
          captureWheel
          style={{ height: "560px" }}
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
