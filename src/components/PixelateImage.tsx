"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";

interface PixelateImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
  pixelSize?: number;
  radius?: number;
}

export default function PixelateImage({
  src,
  alt,
  width,
  height,
  className = "",
  priority,
  sizes,
  pixelSize = 16,
  radius = 110,
}: PixelateImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const offscreenRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const img = new window.Image();
    img.src = src;
    img.onload = () => {
      const offscreen = document.createElement("canvas");
      const sw = Math.max(1, Math.floor(width / pixelSize));
      const sh = Math.max(1, Math.floor(height / pixelSize));
      offscreen.width = sw;
      offscreen.height = sh;
      const octx = offscreen.getContext("2d");
      if (octx) {
        octx.drawImage(img, 0, 0, sw, sh);
        offscreenRef.current = offscreen;
      }
    };
  }, [src, width, height, pixelSize]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const canvas = canvasRef.current;
    const offscreen = offscreenRef.current;
    const container = containerRef.current;
    if (!canvas || !offscreen || !container) return;

    const rect = container.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * width;
    const y = ((e.clientY - rect.top) / rect.height) * height;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.clip();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(offscreen, 0, 0, width, height);
    ctx.restore();
  };

  const handleMouseLeave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx?.clearRect(0, 0, width, height);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ width, height }}
      className={`shrink-0 ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="w-full h-full object-cover opacity-90 pointer-events-none"
        priority={priority}
        sizes={sizes}
      />
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-90"
      />
    </div>
  );
}
