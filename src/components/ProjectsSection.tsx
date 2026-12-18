"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const projects = [
  {
    title: "Portfolio Redesign",
    description:
      "A complete personal portfolio website with animated transitions, dark mode, and responsive design built with Next.js and Framer Motion.",
    technologies: "Next.js · TypeScript · Framer Motion",
    duration: "6 Weeks",
    image: "/backgrounds/main%20bg.png",
    href: "/projects",
  },
  {
    title: "Task Management App",
    description:
      "A collaborative task board with drag-and-drop functionality, real-time updates, and role-based access control using React and Socket.io.",
    technologies: "React · Socket.io · Tailwind CSS",
    duration: "8 Weeks",
    image: "/backgrounds/main%20bg.png",
    href: "/projects",
  },
  {
    title: "E-commerce Dashboard",
    description:
      "An analytics dashboard for tracking sales, inventory, and customer behavior with interactive charts and data visualization using Next.js and D3.",
    technologies: "Next.js · D3.js · Tailwind CSS",
    duration: "10 Weeks",
    image: "/backgrounds/main%20bg.png",
    href: "/projects",
  },
  {
    title: "Weather App",
    description:
      "A real-time weather dashboard with geolocation, 5-day forecast, and interactive charts built with React and OpenWeather API.",
    technologies: "React · OpenWeather API · Chart.js",
    duration: "4 Weeks",
    image: "/backgrounds/main%20bg.png",
    href: "/projects",
  },
];

const cardColors = ["#9347FF", "#FB5607", "#C2F142", "#FF5555"];

const CornerPlus = ({ className }: { className: string }) => (
  <span
    aria-hidden="true"
    className={`absolute w-2.5 h-2.5 flex items-center justify-center pointer-events-none select-none z-10 ${className}`}
  >
    <span className="absolute w-full h-px bg-[#515151]" />
    <span className="absolute h-full w-px bg-[#515151]" />
  </span>
);

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const secondCardRef = useRef<HTMLAnchorElement>(null);
  const isSecondCardInView = useInView(secondCardRef, { amount: 0.2 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const yLeft1 = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const yRight = useTransform(scrollYProgress, [0, 1], [-140, 140]);
  const yLeft2 = useTransform(scrollYProgress, [0, 1], [-90, 110]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative w-full overflow-hidden pt-24 pb-0"
    >
      <motion.div
        style={{ y: yLeft1 }}
        className="absolute top-10 left-0 z-0 pointer-events-none opacity-60"
      >
        <Image
          src="/elements/sideimg.png"
          alt=""
          width={320}
          height={320}
          className="w-44 md:w-56 h-auto object-contain"
        />
      </motion.div>
      <motion.div
        style={{ y: yRight }}
        className="absolute top-[380px] right-0 z-0 pointer-events-none opacity-60"
      >
        <Image
          src="/elements/sideimg.png"
          alt=""
          width={320}
          height={320}
          className="w-44 md:w-56 h-auto object-contain -scale-x-100"
        />
      </motion.div>
      <motion.div
        style={{ y: yLeft2 }}
        className="absolute top-[740px] left-0 z-0 pointer-events-none opacity-60"
      >
        <Image
          src="/elements/sideimg.png"
          alt=""
          width={320}
          height={320}
          className="w-44 md:w-56 h-auto object-contain"
        />
      </motion.div>

      <div className="relative z-10 w-full max-w-[820px] mx-auto px-6">
      <div className="mb-10 w-full">
        <h2 className="flex items-center justify-center w-full text-4xl font-light font-[Ephesis] text-black">
          <span className="shrink-0">Selected</span>
          <motion.span
            aria-hidden="true"
            initial={{ flexGrow: 0 }}
            animate={{ flexGrow: isSecondCardInView ? 1 : 0 }}
            transition={{ type: "spring", stiffness: 90, damping: 18, mass: 1 }}
            className="h-px bg-black mx-3 min-w-[12px]"
          />
          <span className="shrink-0">Projects</span>
        </h2>
      </div>
      <div className="relative flex flex-col gap-12">
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-0 w-px bg-[#B2B2B2]/70 z-0 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 right-0 w-px bg-[#B2B2B2]/70 z-0 pointer-events-none"
        />
        {projects.map((project, index) => (
          <a
            key={project.title}
            ref={index === 1 ? secondCardRef : undefined}
            href={project.href}
            data-cursor-color={cardColors[index % cardColors.length]}
            className="group relative flex flex-col md:flex-row items-stretch justify-between min-h-[280px] bg-[#EDEDED] border border-solid border-[#B2B2B2] transition-colors hover:bg-[#E4E4E4]"
          >
            <CornerPlus className="top-0 left-0 -translate-x-1/2 -translate-y-1/2" />
            <CornerPlus className="top-0 right-0 translate-x-1/2 -translate-y-1/2" />
            <CornerPlus className="bottom-0 left-0 -translate-x-1/2 translate-y-1/2" />
            <CornerPlus className="bottom-0 right-0 translate-x-1/2 translate-y-1/2" />
            <div className="flex flex-col justify-between p-8 md:w-[45%]">
              <div>
                <h3 className="text-2xl font-light font-sans text-black">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm font-light font-[Albert_Sans] text-[#797979] leading-relaxed">
                  {project.description}
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between gap-4 text-xs font-light font-[Albert_Sans] text-[#828282]">
                <span>{project.technologies}</span>
                <span className="shrink-0">{project.duration}</span>
              </div>
            </div>
            <div className="relative w-full md:w-[45%] min-h-[280px] border-t md:border-t-0 md:border-l border-solid border-[#B2B2B2] overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 370px"
              />
            </div>
          </a>
        ))}
        <div className="absolute inset-0 pointer-events-none">
          {projects.map((_, i) => {
            if (i < projects.length - 1) {
              const color = cardColors[i];
              return (
                <div
                  key={i}
                  className={`absolute top-1/2 left-[${i * 20.75}%] w-px h-[360px] bg-${color} opacity-50 transform -rotate-45`}
                />
              );
            }
            return null;
          })}
        </div>
      </div>
      </div>
    </section>
  );
}
