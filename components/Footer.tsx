"use client";

import Image from "next/image";

const links = ["Home", "About", "Services", "Partners", "Team", "Contact"];

export default function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#080808] border-t border-white/[0.06] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Logo + tagline */}
          <div className="md:col-span-1">
            <button onClick={() => scrollTo("home")}>
              <Image
                src="https://multicomedya.com/wp-content/uploads/2026/06/hardal-beyaz-logo-01.png"
                alt="Multico Medya"
                width={180}
                height={54}
                className="h-12 w-auto object-contain mb-4"
                unoptimized
              />
            </button>
            <p className="text-white/40 text-xs leading-relaxed max-w-xs">
              The Voice of Sports in Turkey
            </p>
          </div>

          {/* Nav links */}
          <div>
            <h4 className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-semibold mb-5">Navigation</h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(link)}
                    className="text-white/50 hover:text-[#F5A623] text-sm tracking-wide transition-colors duration-200"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social + contact */}
          <div>
            <h4 className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-semibold mb-5">Connect</h4>
            <div className="space-y-3">
              <a
                href="https://instagram.com/multicomedya"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/50 hover:text-[#F5A623] text-sm transition-colors duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
                @multicomedya
              </a>
              <a
                href="mailto:info@multicomedya.com"
                className="flex items-center gap-3 text-white/50 hover:text-[#F5A623] text-sm transition-colors duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                info@multicomedya.com
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-gradient-to-r from-transparent via-[#F5A623]/20 to-transparent mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs tracking-wide">
            © {new Date().getFullYear()} Multico Medya. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#F5A623]" />
            <p className="text-white/20 text-xs tracking-widest">ISTANBUL, TURKEY</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
