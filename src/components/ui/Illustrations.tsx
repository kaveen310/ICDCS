"use client";

import React from "react";
import { motion } from "framer-motion";

export function HeroIllustration() {
  return (
    <div className="relative w-full max-w-lg mx-auto select-none" aria-hidden="true">
      {/* Lightweight radial glow backdrop (GPU-friendly on mobile) */}
      <div
        className="absolute -inset-4 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(201,154,46,0.22) 0%, rgba(30,107,69,0.14) 45%, transparent 72%)",
        }}
      />

      <svg
        viewBox="0 0 480 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-auto drop-shadow-2xl"
      >
        {/* Outer cooperative orbit */}
        <motion.circle
          cx="240"
          cy="210"
          r="175"
          stroke="#C99A2E"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          strokeDasharray="8 8"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "240px 210px" }}
        />
        <circle
          cx="240"
          cy="210"
          r="130"
          stroke="#FFFFFF"
          strokeOpacity="0.15"
          strokeWidth="1"
        />

        {/* Central glassmorphic card */}
        <rect
          x="130"
          y="105"
          width="220"
          height="210"
          rx="24"
          fill="#0F294A"
          fillOpacity="0.85"
          stroke="#C99A2E"
          strokeOpacity="0.5"
          strokeWidth="2"
        />

        {/* Architectural / Construction skyline */}
        <path
          d="M160 255V185L195 160L230 185V255H160Z"
          fill="#1B4070"
          stroke="#FFFFFF"
          strokeOpacity="0.3"
          strokeWidth="1.5"
        />
        <rect x="176" y="195" width="12" height="14" rx="2" fill="#C99A2E" />
        <rect x="198" y="195" width="12" height="14" rx="2" fill="#C99A2E" />
        <rect x="176" y="218" width="12" height="14" rx="2" fill="#FFFFFF" fillOpacity="0.35" />
        <rect x="198" y="218" width="12" height="14" rx="2" fill="#FFFFFF" fillOpacity="0.35" />

        {/* Industrial gear / structure */}
        <rect
          x="240"
          y="150"
          width="78"
          height="105"
          rx="8"
          fill="#7A1C24"
          fillOpacity="0.9"
          stroke="#FFFFFF"
          strokeOpacity="0.25"
          strokeWidth="1.5"
        />
        <rect x="255" y="170" width="18" height="18" rx="3" fill="#FFFFFF" fillOpacity="0.85" />
        <rect x="283" y="170" width="18" height="18" rx="3" fill="#D96B18" />
        <rect x="255" y="198" width="46" height="10" rx="3" fill="#FFFFFF" fillOpacity="0.35" />
        <rect x="255" y="218" width="46" height="10" rx="3" fill="#1E6B45" />

        {/* Base ground line */}
        <line
          x1="150"
          y1="255"
          x2="330"
          y2="255"
          stroke="#C99A2E"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Floating Cooperative Nodes */}
        <motion.g
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx="95" cy="130" r="28" fill="#1E6B45" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M85 130L92 137L106 123" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </motion.g>

        <motion.g
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <circle cx="385" cy="130" r="28" fill="#D96B18" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="385" cy="124" r="6" fill="#FFFFFF" />
          <path d="M373 140C373 134 378 131 385 131C392 131 397 134 397 140" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </motion.g>

        <motion.g
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <circle cx="375" cy="295" r="26" fill="#C99A2E" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M366 295H384M375 286V304" stroke="#0F294A" strokeWidth="3" strokeLinecap="round" />
        </motion.g>

        <motion.g
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        >
          <circle cx="105" cy="295" r="26" fill="#7A1C24" stroke="#FFFFFF" strokeWidth="2.5" />
          <rect x="96" y="286" width="18" height="18" rx="4" stroke="#FFFFFF" strokeWidth="2.5" />
        </motion.g>
      </svg>
    </div>
  );
}

export function CooperativeCartoonIllustration() {
  return (
    <div className="relative w-full max-w-md mx-auto select-none" aria-hidden="true">
      <svg
        viewBox="0 0 420 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-lg"
      >
        {/* Colorful sky / backdrop */}
        <rect x="20" y="20" width="380" height="240" rx="28" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="2" />
        <circle cx="340" cy="68" r="24" fill="#C99A2E" fillOpacity="0.25" />
        <circle cx="340" cy="68" r="14" fill="#C99A2E" />

        {/* Friendly Cartoon Builder (left) */}
        <motion.g
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx="115" cy="125" r="22" fill="#FDBA74" />
          <path d="M93 118C93 104 103 96 115 96C127 96 137 104 137 118H93Z" fill="#D96B18" />
          <rect x="95" y="150" width="40" height="58" rx="14" fill="#0F294A" />
          <circle cx="108" cy="124" r="2.5" fill="#0F294A" />
          <circle cx="122" cy="124" r="2.5" fill="#0F294A" />
          <path d="M109 133C112 136 118 136 121 133" stroke="#0F294A" strokeWidth="2" strokeLinecap="round" />
        </motion.g>

        {/* Friendly Cartoon Entrepreneur (center) */}
        <motion.g
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        >
          <circle cx="210" cy="115" r="24" fill="#FED7AA" />
          <path d="M186 112C186 96 197 88 210 88C223 88 234 96 234 112" stroke="#7A1C24" strokeWidth="8" strokeLinecap="round" />
          <rect x="186" y="142" width="48" height="66" rx="16" fill="#1E6B45" />
          <circle cx="202" cy="114" r="2.5" fill="#0F294A" />
          <circle cx="218" cy="114" r="2.5" fill="#0F294A" />
          <path d="M204 124C207 127 213 127 216 124" stroke="#0F294A" strokeWidth="2" strokeLinecap="round" />
        </motion.g>

        {/* Friendly Cartoon Engineer (right) */}
        <motion.g
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        >
          <circle cx="305" cy="125" r="22" fill="#FDBA74" />
          <rect x="285" y="150" width="40" height="58" rx="14" fill="#7A1C24" />
          <circle cx="298" cy="124" r="2.5" fill="#0F294A" />
          <circle cx="312" cy="124" r="2.5" fill="#0F294A" />
          <path d="M299 133C302 136 308 136 311 133" stroke="#0F294A" strokeWidth="2" strokeLinecap="round" />
        </motion.g>

        {/* Cooperative connecting ribbon */}
        <path
          d="M75 218C140 236 280 236 345 218"
          stroke="#C99A2E"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
