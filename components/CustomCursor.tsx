"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  // Store latest mouse position written by the event handler
  const mouse = useRef({ x: -100, y: -100 });
  // Ring lags behind — updated each RAF tick
  const ringPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number | undefined>(undefined);
  // Track hover state so we only mutate style on state changes
  const isHovered = useRef(false);

  useEffect(() => {
    // Hide on touch devices — cursor makes no sense there
    if (window.matchMedia("(pointer: coarse)").matches) return;
    // Respect reduced-motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // --- Mouse position: stored but NOT immediately applied ---
    // The dot is updated via transform3d in the RAF loop to stay
    // on the GPU-composited layer and avoid layout thrashing.
    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    // --- RAF loop: only place that writes to the DOM ---
    const tick = () => {
      const mx = mouse.current.x;
      const my = mouse.current.y;

      // Dot: snap immediately (translate3d keeps it compositor-only)
      dot.style.transform = `translate3d(calc(${mx}px - 50%), calc(${my}px - 50%), 0)`;

      // Ring: lerp for the trailing effect
      ringPos.current.x += (mx - ringPos.current.x) * 0.12;
      ringPos.current.y += (my - ringPos.current.y) * 0.12;
      ring.style.transform = `translate3d(calc(${ringPos.current.x}px - 50%), calc(${ringPos.current.y}px - 50%), 0)`;

      rafRef.current = requestAnimationFrame(tick);
    };

    const onEnterLink = () => {
      if (isHovered.current) return;
      isHovered.current = true;
      dot.style.transform = dot.style.transform; // keep position, scale below
      dot.style.scale = "2.5";
      ring.style.width = "56px";
      ring.style.height = "56px";
      ring.style.borderColor = "rgba(245,166,35,0.9)";
    };

    const onLeaveLink = () => {
      if (!isHovered.current) return;
      isHovered.current = false;
      dot.style.scale = "1";
      ring.style.width = "36px";
      ring.style.height = "36px";
      ring.style.borderColor = "rgba(245,166,35,0.5)";
    };

    // Use event delegation — one listener instead of N per interactive el
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as Element;
      if (target.closest("a, button")) onEnterLink();
      else onLeaveLink();
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver, { passive: true });
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onMouseOver);
      if (rafRef.current !== undefined) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      {/* will-change declared inline only — removed when component unmounts */}
      <div ref={dotRef} className="cursor-dot" style={{ willChange: "transform" }} />
      <div ref={ringRef} className="cursor-ring" style={{ willChange: "transform" }} />
    </>
  );
}
