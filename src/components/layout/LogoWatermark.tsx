"use client";

import React from "react";
import { usePathname } from "next/navigation";

export function LogoWatermark() {
  const pathname = usePathname();
  if (pathname === "/" || pathname?.startsWith("/admin")) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="relative w-[260px] h-[260px] sm:w-[420px] sm:h-[420px] lg:w-[500px] lg:h-[500px] opacity-[0.06] select-none rounded-full flex items-center justify-center"
        style={{
          background:
            "radial-gradient(circle, rgba(201,154,46,0.32) 0%, rgba(30,107,69,0.16) 45%, transparent 72%)",
        }}
      >
        <img
          src="/images/icdcs-logo.jpg"
          alt=""
          className="w-4/5 h-4/5 object-contain rounded-full mix-blend-multiply"
        />
      </div>
    </div>
  );
}
