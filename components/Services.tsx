"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const services = [
  {
    icon: "https://multicomedya.com/wp-content/uploads/2018/05/icon-1.png",
    title: "Sports Marketing",
    description: "Connecting teams with premium sponsors and building lasting brand partnerships in Turkey's growing contact sports scene.",
    delay: 0,
  },
  {
    icon: "https://multicomedya.com/wp-content/uploads/2018/05/icon-2.png",
    title: "Event Management",
    description: "Flawless organization for unforgettable game days — from pre-game logistics to post-game highlights, we handle it all.",
    delay: 0.1,
  },
  {
    icon: "https://multicomedya.com/wp-content/uploads/2026/06/content_icon.png",
    title: "Content Creation",
    description: "Cinematic highlights and elite sports visuals that capture every explosive moment with broadcast-grade precision.",
    delay: 0.2,
  },
  {
    icon: "https://multicomedya.com/wp-content/uploads/2018/05/icon-4.png",
    title: "Social Media",
    description: "Growing your digital community every day with data-driven strategy, engaging content, and real-time storytelling.",
    delay: 0.3,
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="bg-[#0a0a0a] py-28 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#F5A623]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-[#F5A623] text-xs tracking-[0.4em] uppercase font-semibold mb-4">What We Do</p>
          <h2 className="font-display text-5xl md:text-7xl text-white tracking-wide leading-none">
            OUR <span className="text-[#F5A623]">SERVICES</span>
          </h2>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: service.delay, ease: [0.22, 1, 0.36, 1] }}
              className="group relative bg-white/[0.03] border border-white/[0.07] p-8 hover:border-[#F5A623]/50 transition-all duration-400 cursor-default overflow-hidden"
            >
              {/* Gold corner on hover */}
              <div className="absolute top-0 left-0 w-0 h-0 border-t-[3px] border-l-[3px] border-[#F5A623] group-hover:w-12 group-hover:h-12 transition-all duration-300" />
              <div className="absolute bottom-0 right-0 w-0 h-0 border-b-[3px] border-r-[3px] border-[#F5A623] group-hover:w-12 group-hover:h-12 transition-all duration-300" />

              {/* Gold shimmer on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#F5A623]/0 to-[#F5A623]/0 group-hover:from-[#F5A623]/5 group-hover:to-transparent transition-all duration-500" />

              <div className="relative z-10">
                <div className="w-14 h-14 mb-6 relative">
                  <Image
                    src={service.icon}
                    alt={service.title}
                    fill
                    loading="lazy"
                    sizes="56px"
                    className="object-contain filter brightness-0 invert opacity-70 group-hover:opacity-100 group-hover:brightness-0 group-hover:invert-0 group-hover:sepia group-hover:saturate-[10] group-hover:hue-rotate-[15deg] transition-all duration-300"
                    unoptimized
                  />
                </div>
                <h3 className="font-display text-2xl text-white tracking-wide mb-3 group-hover:text-[#F5A623] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">{service.description}</p>

                {/* Arrow */}
                <div className="mt-6 flex items-center gap-2 text-[#F5A623]/0 group-hover:text-[#F5A623] transition-all duration-300 translate-x-0 group-hover:translate-x-2">
                  <span className="text-xs tracking-widest uppercase font-semibold">Explore</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
