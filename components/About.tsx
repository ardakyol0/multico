"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const imageRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  const words = "WE DON'T JUST WATCH THE GAME. WE BUILD THE CULTURE.".split(" ");

  return (
    <section id="about" className="bg-[#0d0d0d] py-28 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#F5A623]/20 to-transparent" />

      <div ref={ref} className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: Text */}
        <div>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[#F5A623] text-xs tracking-[0.4em] uppercase font-semibold mb-6"
          >
            Our Story
          </motion.p>

          {/* Animated headline */}
          <h2 className="font-display text-4xl md:text-5xl xl:text-6xl text-white leading-tight tracking-wide mb-8">
            {words.map((word, i) => (
              <motion.span
                key={i}
                className={`inline-block mr-[0.2em] ${word === "GAME." || word === "CULTURE." ? "text-[#F5A623]" : ""}`}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.05, ease: "easeOut" }}
              >
                {word}
              </motion.span>
            ))}
          </h2>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="w-16 h-[3px] bg-[#F5A623] mb-8"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-white/60 text-base leading-relaxed mb-6"
          >
            Founded in 2020 and expanding our vision in 2024, MulticoMedya has taken on a unique mission: to professionalize the media landscape of American Football and Flag Football in Turkey.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="text-white/60 text-base leading-relaxed mb-10"
          >
            We believe that every touchdown, every strategic flag pull, and every fierce hit tells a story of dedication, teamwork, and grit. That is why we don&apos;t just record games — we capture the heartbeat of the sport.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex gap-12"
          >
            {[["2020", "Founded"], ["2024", "Expanded"], ["5+", "Teams Covered"]].map(([num, label]) => (
              <div key={label}>
                <div className="font-display text-3xl text-[#F5A623]">{num}</div>
                <div className="text-white/40 text-xs tracking-widest uppercase mt-1">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Image with parallax */}
        <motion.div
          ref={imageRef}
          initial={{ opacity: 0, x: 60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[500px] md:h-[620px] overflow-hidden"
        >
          {/* Frame */}
          <div className="absolute inset-0 border border-white/[0.07] z-10 pointer-events-none" />
          <div className="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-[#F5A623] z-10 pointer-events-none" />
          <div className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-[#F5A623] z-10 pointer-events-none" />

          {/*
            translateZ(0) forces a GPU compositing layer so the parallax
            scroll driver never triggers a paint — only a cheap composite.
            will-change is set here because this element moves continuously
            while in the viewport.
          */}
          <motion.div
            style={{ y: imageY, translateZ: 0, willChange: "transform" }}
            className="absolute inset-[-10%] w-[120%] h-[120%]"
          >
            <Image
              src="https://multicomedya.com/wp-content/uploads/2026/06/h1-img-2.jpg"
              alt="About Multico Medya"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/60 via-transparent to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
