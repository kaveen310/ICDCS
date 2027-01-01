"use client";

import React, { useEffect, useRef, useState } from "react";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export function MouseEffects() {
  const [enabled, setEnabled] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    setEnabled(true);

    let mouseX = -200;
    let mouseY = -200;
    let ringX = -200;
    let ringY = -200;
    let isHoveringInteractive = false;
    let isVisible = false;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      isVisible = true;

      const target = e.target as HTMLElement | null;
      isHoveringInteractive = Boolean(
        target?.closest("a, button, input, select, textarea, label, [role='button']")
      );

      if (dotRef.current) {
        dotRef.current.style.opacity = "1";
        dotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0) scale(${
          isHoveringInteractive ? 1.4 : 1
        })`;
      }
    };

    const handleLeave = () => {
      isVisible = false;
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };

    const handleClick = (e: MouseEvent) => {
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 600);
    };

    // Pure GPU transform animation (no width/height layout thrashing)
    const animate = () => {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;

      if (ringRef.current) {
        const scale = isHoveringInteractive ? 1.45 : 1;
        ringRef.current.style.opacity = isVisible ? "1" : "0";
        ringRef.current.style.transform = `translate3d(${ringX - 18}px, ${
          ringY - 18
        }px, 0) scale(${scale})`;
        ringRef.current.style.borderColor = isHoveringInteractive
          ? "rgba(217, 107, 24, 0.85)"
          : "rgba(201, 154, 46, 0.65)";
        ringRef.current.style.backgroundColor = isHoveringInteractive
          ? "rgba(201, 154, 46, 0.08)"
          : "transparent";
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    window.addEventListener("click", handleClick);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("click", handleClick);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-9 h-9 rounded-full border-2 pointer-events-none z-[9998] opacity-0 will-change-transform transition-colors duration-150"
      />

      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-icdcs-gold pointer-events-none z-[9999] opacity-0 will-change-transform"
      />

      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="icdcs-cursor-ripple"
          style={{ left: r.x, top: r.y }}
        />
      ))}
    </>
  );
}
