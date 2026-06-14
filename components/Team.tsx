"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const team = [
  {
    name: "Yiğithan Erdoğan",
    role: "Sports Marketing",
    instagram: "@yigithaner",
    instagramUrl: "https://instagram.com/yigithaner",
    email: "yigithan@multicomedya.com",
    photo: "https://multicomedya.com/wp-content/uploads/2026/06/Yigithan_.jpg",
  },
  {
    name: "Ahmet Kürşad Demir",
    role: "Cooperation & Partnerships",
    instagram: "@kursadmr",
    instagramUrl: "https://instagram.com/kursadmr",
    email: "kursad@multicomedya.com",
    photo: "https://multicomedya.com/wp-content/uploads/2026/06/Kursad_2.jpg",
  },
  {
    name: "Kerem Can Erikgenoğlu",
    role: "Event Management",
    instagram: "@keremcanerikgenoglu",
    instagramUrl: "https://instagram.com/keremcanerikgenoglu",
    email: "kerem@multicomedya.com",
    photo: "https://multicomedya.com/wp-content/uploads/2026/06/Kerem_Can_Erikgenoglu.jpg",
  },
  {
    name: "Erhan Yüksel",
    role: "Digital Marketing",
    instagram: "@erhanyuxell",
    instagramUrl: "https://instagram.com/erhanyuxell",
    email: "erhan@multicomedya.com",
    photo: "https://multicomedya.com/wp-content/uploads/2026/06/Erhan-Yuksel.jpg",
  },
  {
    name: "Ayşenur Yalçın",
    role: "Content Creation",
    instagram: "@aysenury.mp4",
    instagramUrl: "https://instagram.com/aysenury.mp4",
    email: "aysenur@multicomedya.com",
    photo: "https://multicomedya.com/wp-content/uploads/2026/06/Aysenur.jpg",
  },
  {
    name: "Alara Beliz Ocak",
    role: "Photographer",
    instagram: "@belizraw",
    instagramUrl: "https://instagram.com/belizraw",
    email: "alara@multicomedya.com",
    photo: "https://multicomedya.com/wp-content/uploads/2026/06/Beliz.jpg",
  },
];

function TeamCard({ member, index }: { member: typeof team[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: (index % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden border border-white/[0.07] hover:border-[#F5A623]/40 transition-all duration-400 hover:-translate-y-2"
    >
      {/* Photo */}
      <div className="relative h-72 overflow-hidden">
        <Image
          src={member.photo}
          alt={member.name}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
          unoptimized
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/20 to-transparent" />
        {/* Gold accent line on hover */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#F5A623] scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />
      </div>

      {/* Info */}
      <div className="relative bg-[#0f0f0f] p-6">
        <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[#F5A623]/20 to-transparent" />

        <h3 className="font-display text-xl text-white tracking-wide group-hover:text-[#F5A623] transition-colors duration-300">
          {member.name}
        </h3>
        <p className="text-[#F5A623]/70 text-xs tracking-widest uppercase mt-1 mb-4">{member.role}</p>

        {/* Social links — reveal on hover */}
        <div className="flex items-center justify-between opacity-60 group-hover:opacity-100 transition-opacity duration-300">
          <a
            href={member.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-white/50 hover:text-[#F5A623] text-xs transition-colors duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            {member.instagram}
          </a>
          <a
            href={`mailto:${member.email}`}
            className="text-white/30 hover:text-[#F5A623] transition-colors duration-200"
            aria-label="Email"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Team() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="team" className="bg-[#0a0a0a] py-28 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#F5A623]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-[#F5A623] text-xs tracking-[0.4em] uppercase font-semibold mb-4">The People Behind The Lens</p>
          <h2 className="font-display text-5xl md:text-7xl text-white tracking-wide leading-none">
            MEET THE <span className="text-[#F5A623]">TEAM</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <TeamCard key={member.name} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
