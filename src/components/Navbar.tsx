"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const linksLeft = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
];

const linksRight = [
  { name: "Labs", href: "/labs" },
  { name: "About", href: "/about" },
];

const Sep = () => (
  <div className="w-[2px] h-[2px] bg-black shrink-0" />
);

export default function Navbar() {
  return (
    <nav className="fixed top-8 z-50 w-full drop-shadow-md relative">
      <div className="flex justify-center">
        <div className="w-fit max-w-[960px] border border-solid border-[#CACACA] bg-[#E9ECEF] relative">
          <div className="absolute -top-[3px] -left-[3px] w-1.5 h-1.5 bg-[#515151]/42" />
          <div className="absolute -top-[3px] -right-[3px] w-1.5 h-1.5 bg-[#515151]/42" />
          <div className="absolute -bottom-[3px] -left-[3px] w-1.5 h-1.5 bg-[#515151]/42" />
          <div className="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-[#515151]/42" />
          <div className="flex items-center gap-8 px-8 py-3">
            <div className="flex items-center gap-4">
              {linksLeft.map((link, i) => (
                <React.Fragment key={link.name}>
                  {i > 0 && <Sep />}
                  <Link
                    href={link.href}
                    className="text-sm font-light font-sans text-black hover:underline"
                  >
                    {link.name}
                  </Link>
                </React.Fragment>
              ))}
            </div>
            <Sep />
            <Image src="/logo/logoblack.png" alt="Logo" width={20} height={20} className="shrink-0" />
            <Sep />
            <div className="flex items-center gap-4">
              {linksRight.map((link, i) => (
                <React.Fragment key={link.name}>
                  {i > 0 && <Sep />}
                  <Link
                    href={link.href}
                    className="text-sm font-light font-sans text-black hover:underline"
                  >
                    {link.name}
                  </Link>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
