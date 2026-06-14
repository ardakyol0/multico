"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const partners = [
  { name: "ITU Hornets", handle: "@ituhornets", url: "https://instagram.com/ituhornets" },
  { name: "ITU Hornets Flag", handle: "@ituhornetsflag", url: "https://instagram.com/ituhornetsflag" },
  { name: "IZTECH Caracals", handle: "@iztechcaracals", url: "https://instagram.com/iztechcaracals" },
  { name: "Başkent Knights", handle: "@baskentknights", url: "https://instagram.com/baskentknights" },
  { name: "Işık Chargers", handle: "@isikchargers", url: "https://instagram.com/isikchargers" },
];

// Three copies gives seamless loop: we animate -33.333% then snap back
const trackPartners = [...partners, ...partners, ...partners];

function PartnerCard({ name, handle, url }: { name: string; handle: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex-shrink-0 mx-4 flex flex-col items-center justify-center w-52 h-36 border border-white/[0.08] bg-white/[0.02] hover:border-[#F5A623]/60 hover:bg-[#F5A623]/5 transition-colors duration-300 relative overflow-hidden"
    >
      {/* Gradient overlay — CSS only, no JS */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F5A623]/0 to-transparent group-hover:from-[#F5A623]/10 transition-all duration-500 pointer-events-none" />

      <div className="relative z-10 text-center px-4">
        <div className="font-display text-xl text-white group-hover:text-[#F5A623] transition-colors duration-300 tracking-wide leading-tight">
          {name}
        </div>
        <div className="text-white/40 text-xs tracking-widest mt-2 group-hover:text-[#F5A623]/60 transition-colors duration-300">
          {handle}
        </div>
        <div className="flex items-center justify-center gap-1 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#F5A623" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="#F5A623" stroke="none" />
          </svg>
          <span className="text-[#F5A623] text-[10px] tracking-widest">Follow</span>
        </div>
      </div>
    </a>
  );
}

export default function Partners() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="partners" className="bg-[#0a0a0a] py-28 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#F5A623]/20 to-transparent" />

      <div ref={ref} className="max-w-7xl mx-auto px-6 mb-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-[#F5A623] text-xs tracking-[0.4em] uppercase font-semibold mb-4"
        >
          We Work With
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-5xl md:text-7xl text-white tracking-wide leading-none"
        >
          OUR <span className="text-[#F5A623]">PARTNERS</span>
        </motion.h2>
      </div>

      {/* Pure-CSS marquee — zero JS on the scroll-critical path */}
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none" />

        {/* marquee-track uses the CSS @keyframes defined in globals.css */}
        <div className="marquee-track">
          {trackPartners.map((p, i) => (
            <PartnerCard key={`${p.name}-${i}`} {...p} />
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="text-center mt-12"
      >
        <p className="text-white/30 text-sm tracking-widest uppercase">
          Proud to represent Turkey&apos;s elite contact sports teams
        </p>
      </motion.div>
    </section>
  );
}
