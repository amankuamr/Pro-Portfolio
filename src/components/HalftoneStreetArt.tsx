"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";

interface HalftoneStreetArtProps {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export default function HalftoneStreetArt({
  src = "/backgrounds/streetart.png",
  alt = "Street art",
  width = 750,
  height = 750,
  className = "",
  priority,
  sizes = "750px",
}: HalftoneStreetArtProps) {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePos({ x, y });
    }
  };

  const hue = Math.round((mousePos.x * 1.2 + mousePos.y * 0.8) * 1.5) % 360;

  return (
    <div
      ref={containerRef}
      style={{ width, height, isolation: "isolate" }}
      className={`shrink-0 cursor-crosshair ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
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

      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            mixBlendMode: "overlay",
            opacity: 0.85,
            maskImage: `url(${src})`,
            WebkitMaskImage: `url(${src})`,
            maskSize: "cover",
            WebkitMaskSize: "cover",
            maskPosition: "center",
            WebkitMaskPosition: "center",
            background: `radial-gradient(circle 180px at ${mousePos.x}% ${mousePos.y}%,
              hsl(${hue}deg, 100%, 55%) 0%,
              hsl(${(hue + 60) % 360}deg, 100%, 55%) 30%,
              hsl(${(hue + 120) % 360}deg, 100%, 55%) 55%,
              transparent 72%)`,
          }}
        />
      )}

      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            mixBlendMode: "soft-light",
            opacity: 0.6,
            maskImage: `url(${src})`,
            WebkitMaskImage: `url(${src})`,
            maskSize: "cover",
            WebkitMaskSize: "cover",
            maskPosition: "center",
            WebkitMaskPosition: "center",
            background: `radial-gradient(circle 300px at ${mousePos.x}% ${mousePos.y}%,
              hsl(${(hue + 180) % 360}deg, 100%, 50%) 0%,
              transparent 70%)`,
          }}
        />
      )}
    </div>
  );
}
