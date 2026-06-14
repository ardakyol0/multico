"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import Image from "next/image";

const stats = [
  { label: "Media Accounts", value: 6 },
  { label: "Photographs", value: 7350 },
  { label: "Video Edits", value: 345 },
  { label: "YouTube Channels", value: 4 },
];

function Counter({ value, inView }: { value: number; inView: boolean }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(false);

  useEffect(() => {
    if (!inView || ref.current) return;
    ref.current = true;
    const controls = animate(0, value, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span>{display.toLocaleString()}</span>
  );
}

export default function Hero() {
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-100px" });

  const titleWords = ["BRINGING", "THE", "GRIDIRON", "TO", "THE", "SPOTLIGHT"];

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background image with dark overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://multicomedya.com/wp-content/uploads/2026/06/slider-background-115.jpg"
          alt="Hero background"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-[#0a0a0a]" />
      </div>

      {/* Noise/grain texture overlay */}
      <div className="absolute inset-0 z-[1] opacity-[0.04] noise-texture pointer-events-none" />

      {/* Gold accent line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[3px] bg-[#F5A623] z-10"
        initial={{ scaleX: 0, originX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto pt-20">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.3em" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-[#F5A623] text-xs md:text-sm font-semibold tracking-[0.3em] uppercase mb-8"
        >
          Multico Medya — Est. 2020
        </motion.p>

        {/* Main headline word-by-word */}
        <h1 className="font-display text-[clamp(3rem,10vw,9rem)] leading-none tracking-wide text-white mb-6">
          {titleWords.map((word, i) => (
            <motion.span
              key={i}
              className={`inline-block mr-[0.15em] ${word === "GRIDIRON" ? "text-[#F5A623]" : ""}`}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="text-white/60 text-lg md:text-xl font-light tracking-wide max-w-xl mx-auto mb-12"
        >
          The Voice of Sports in Turkey
        </motion.p>

        {/* CTA */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          onClick={() => {
            const el = document.getElementById("partners");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          className="group relative inline-flex items-center gap-3 px-8 py-4 border-2 border-[#F5A623] text-[#F5A623] font-display text-lg tracking-widest uppercase overflow-hidden hover:text-black transition-colors duration-300"
        >
          <span className="absolute inset-0 bg-[#F5A623] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
          <span className="relative z-10">See Our Work</span>
          <svg className="relative z-10 w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </motion.button>

        {/* Stats */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-24 pb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12, ease: "easeOut" }}
              className="text-center"
            >
              <div className="font-display text-4xl md:text-6xl text-[#F5A623] leading-none">
                <Counter value={stat.value} inView={statsInView} />
                <span className="text-[#F5A623]/60 text-3xl">+</span>
              </div>
              <div className="text-white/50 text-xs tracking-widest uppercase mt-2">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Scroll indicator — CSS animation, no JS on the scroll path */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-[#F5A623] to-transparent animate-bounce" />
      </motion.div>
    </section>
  );
}
