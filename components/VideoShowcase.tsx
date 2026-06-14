"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

export default function VideoShowcase() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [playing, setPlaying] = useState(false);

  return (
    <section id="video" className="bg-[#080808] py-28 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#F5A623]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <p className="text-[#F5A623] text-xs tracking-[0.4em] uppercase font-semibold mb-4">Featured Production</p>
          <h2 className="font-display text-5xl md:text-7xl text-white tracking-wide leading-none">
            WATCH <span className="text-[#F5A623]">THE GAME</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.97 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-video w-full overflow-hidden group cursor-pointer"
          onClick={() => setPlaying(true)}
        >
          {/* Border frame */}
          <div className="absolute inset-0 border border-white/[0.07] z-20 pointer-events-none" />
          <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-[#F5A623] z-20 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-[#F5A623] z-20 pointer-events-none" />

          {!playing ? (
            <>
              {/* Thumbnail — lazy since this is below the fold */}
              <Image
                src="https://multicomedya.com/wp-content/uploads/2026/06/video_new_kapak.jpg"
                alt="Featured video thumbnail"
                fill
                loading="lazy"
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                unoptimized
              />
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors duration-300 z-10" />

              {/* Play button — pure CSS scale, no whileHover JS */}
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <div className="relative group/play">
                  {/* Pulse rings — CSS only */}
                  <div className="absolute inset-0 rounded-full bg-[#F5A623]/20 animate-ping scale-150 pointer-events-none" />
                  <div className="absolute inset-0 rounded-full bg-[#F5A623]/10 animate-ping scale-200 animation-delay-300 pointer-events-none" />

                  <div className="relative w-20 h-20 md:w-28 md:h-28 rounded-full bg-[#F5A623] flex items-center justify-center shadow-[0_0_60px_rgba(245,166,35,0.5)] transition-transform duration-200 group-hover:scale-110 active:scale-95">
                    <svg
                      className="w-8 h-8 md:w-10 md:h-10 ml-1 text-black"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Label */}
              <div className="absolute bottom-6 left-6 z-10">
                <p className="text-[#F5A623] text-xs tracking-[0.3em] uppercase font-semibold">Play Video</p>
                <p className="text-white/60 text-sm mt-1">Multico Medya — Production Reel</p>
              </div>
            </>
          ) : (
            <iframe
              src="https://www.youtube.com/embed/z0-VCK_tSTw?autoplay=1"
              className="absolute inset-0 w-full h-full"
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          )}
        </motion.div>
      </div>
    </section>
  );
}
