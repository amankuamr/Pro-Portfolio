"use client";

import { useEffect, useRef, useState } from "react";

interface TrailPoint {
  x: number;
  y: number;
  hue: number;
  age: number;
}

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [badgeColor, setBadgeColor] = useState<string | null>(null);

  const cursorRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const trailRef = useRef<TrailPoint[]>([]);
  const hueRef = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) {
      setEnabled(true);
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    const resize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      setVisible(true);

      hueRef.current = (hueRef.current + 4) % 360;
      trailRef.current.push({
        x: e.clientX,
        y: e.clientY,
        hue: hueRef.current,
        age: 0,
      });
      if (trailRef.current.length > 28) {
        trailRef.current.shift();
      }

      const target = e.target as HTMLElement | null;
      const colorCard = target?.closest("[data-cursor-color]") as HTMLElement | null;
      setBadgeColor(colorCard ? colorCard.getAttribute("data-cursor-color") : null);

      const isInteractive = Boolean(
        target?.closest(
          'a, button, [role="button"], input, textarea, select, .cursor-pointer, .cursor-crosshair'
        )
      );
      setHovering(isInteractive);
    };

    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    let rafId = 0;
    const render = () => {
      if (cursorRef.current) {
        const { x, y } = posRef.current;
        cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }

      const ctx = canvasRef.current?.getContext("2d");
      if (ctx && canvasRef.current) {
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

        const points = trailRef.current;
        for (let i = points.length - 1; i >= 0; i--) {
          points[i].age += 1;
          if (points[i].age > 20) {
            points.splice(i, 1);
          }
        }

        for (let i = 1; i < points.length; i++) {
          const prev = points[i - 1];
          const curr = points[i];
          const alpha = Math.max(0, 1 - curr.age / 20) * 0.75;
          const lineWidth = Math.max(1, (1 - curr.age / 20) * 6);

          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = `hsla(${curr.hue}, 100%, 55%, ${alpha})`;
          ctx.lineWidth = lineWidth;
          ctx.lineCap = "round";
          ctx.stroke();
        }
      }

      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9999]"
      />
      <div
        ref={cursorRef}
        style={
          badgeColor
            ? {
                backgroundColor: badgeColor,
                color: badgeColor === "#C2F142" ? "#000000" : "#FFFFFF",
              }
            : undefined
        }
        className={`fixed top-0 left-0 pointer-events-none z-[10000] flex items-center justify-center overflow-hidden transition-[width,height,border-radius,opacity,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          visible ? "opacity-100" : "opacity-0"
        } ${
          badgeColor
            ? "w-16 h-8 rounded-none border border-transparent text-xs font-sans font-medium tracking-wide shadow-sm"
            : hovering
            ? "w-7 h-7 rounded-[14px] border border-black/80 bg-black/10"
            : "w-3 h-3 rounded-[14px] border border-black/80 bg-black/15"
        }`}
      >
        <span
          className={`transition-opacity duration-200 ${
            badgeColor ? "opacity-100 delay-75" : "opacity-0"
          }`}
        >
          View
        </span>
      </div>
    </>
  );
}
