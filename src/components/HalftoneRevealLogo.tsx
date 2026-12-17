"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";

interface HalftoneRevealLogoProps {
  logoSrc?: string;
  revealSrc?: string;
  width?: number;
  height?: number;
}

export default function HalftoneRevealLogo({
  logoSrc = "/logo/logoout.png",
  revealSrc = "/profile/aman.png",
  width = 60,
  height = 24,
}: HalftoneRevealLogoProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const stateRef = useRef({
    hovered: false,
    progress: 0,
    x: 80,
    y: 80,
    rafId: 0,
  });

  const canvasSize = 160;
  const gridSize = 3;
  const revealRadius = 64;

  useEffect(() => {
    const img = new window.Image();
    img.src = revealSrc;
    img.onload = () => {
      imgRef.current = img;
    };

    const render = () => {
      const state = stateRef.current;
      const target = state.hovered ? 1 : 0;
      state.progress += (target - state.progress) * 0.14;

      const canvas = canvasRef.current;
      const loadedImg = imgRef.current;
      if (canvas && loadedImg) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.clearRect(0, 0, canvasSize, canvasSize);

          if (state.progress > 0.01) {
            ctx.save();
            ctx.fillStyle = "#000";
            for (let gx = gridSize / 2; gx < canvasSize; gx += gridSize) {
              for (let gy = gridSize / 2; gy < canvasSize; gy += gridSize) {
                const dx = gx - state.x;
                const dy = gy - state.y;
                const dist = Math.hypot(dx, dy);
                if (dist < revealRadius) {
                  const falloff = 1 - dist / revealRadius;
                  const dotRadius = (gridSize * 0.65) * falloff * state.progress;
                  if (dotRadius > 0.15) {
                    ctx.beginPath();
                    ctx.arc(gx, gy, dotRadius, 0, Math.PI * 2);
                    ctx.fill();
                  }
                }
              }
            }

            ctx.globalCompositeOperation = "source-in";
            const imgAspect = loadedImg.width / loadedImg.height;
            const drawW = imgAspect >= 1 ? canvasSize * imgAspect : canvasSize;
            const drawH = imgAspect >= 1 ? canvasSize : canvasSize / imgAspect;
            const drawX = (canvasSize - drawW) / 2;
            const drawY = (canvasSize - drawH) / 2;
            ctx.drawImage(loadedImg, drawX, drawY, drawW, drawH);
            ctx.restore();
          }
        }
      }

      if (state.hovered || state.progress > 0.01) {
        state.rafId = requestAnimationFrame(render);
      } else {
        state.rafId = 0;
      }
    };

    return () => {
      if (stateRef.current.rafId) {
        cancelAnimationFrame(stateRef.current.rafId);
      }
    };
  }, [revealSrc]);

  const startLoop = () => {
    const state = stateRef.current;
    if (!state.rafId) {
      const tick = () => {
        const target = state.hovered ? 1 : 0;
        state.progress += (target - state.progress) * 0.14;

        const canvas = canvasRef.current;
        const loadedImg = imgRef.current;
        if (canvas && loadedImg) {
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.clearRect(0, 0, canvasSize, canvasSize);

            if (state.progress > 0.01) {
              ctx.save();
              ctx.fillStyle = "#000";
              for (let gx = gridSize / 2; gx < canvasSize; gx += gridSize) {
                for (let gy = gridSize / 2; gy < canvasSize; gy += gridSize) {
                  const dx = gx - state.x;
                  const dy = gy - state.y;
                  const dist = Math.hypot(dx, dy);
                  if (dist < revealRadius) {
                    const falloff = 1 - dist / revealRadius;
                    const dotRadius = (gridSize * 0.65) * falloff * state.progress;
                    if (dotRadius > 0.15) {
                      ctx.beginPath();
                      ctx.arc(gx, gy, dotRadius, 0, Math.PI * 2);
                      ctx.fill();
                    }
                  }
                }
              }

              ctx.globalCompositeOperation = "source-in";
              const imgAspect = loadedImg.width / loadedImg.height;
              const drawW = imgAspect >= 1 ? canvasSize * imgAspect : canvasSize;
              const drawH = imgAspect >= 1 ? canvasSize : canvasSize / imgAspect;
              const drawX = (canvasSize - drawW) / 2;
              const drawY = (canvasSize - drawH) / 2;
              ctx.drawImage(loadedImg, drawX, drawY, drawW, drawH);
              ctx.restore();
            }
          }
        }

        if (state.hovered || state.progress > 0.01) {
          state.rafId = requestAnimationFrame(tick);
        } else {
          state.rafId = 0;
        }
      };
      state.rafId = requestAnimationFrame(tick);
    }
  };

  const updateCursor = (e: React.MouseEvent<HTMLDivElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    stateRef.current.x = ((e.clientX - rect.left) / rect.width) * canvasSize;
    stateRef.current.y = ((e.clientY - rect.top) / rect.height) * canvasSize;
  };

  return (
    <div
      style={{ width, height }}
      className="relative flex items-center justify-center"
    >
      <Image
        src={logoSrc}
        alt="Outlined Logo"
        width={width}
        height={height}
        priority
      />
      <div
        ref={wrapperRef}
        onMouseEnter={(e) => {
          stateRef.current.hovered = true;
          updateCursor(e);
          startLoop();
        }}
        onMouseMove={updateCursor}
        onMouseLeave={() => {
          stateRef.current.hovered = false;
          startLoop();
        }}
        style={{ width: canvasSize, height: canvasSize }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer"
      >
        <canvas
          ref={canvasRef}
          width={canvasSize}
          height={canvasSize}
          className="w-full h-full pointer-events-none rounded-full"
        />
      </div>
    </div>
  );
}
