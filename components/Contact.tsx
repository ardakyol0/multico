"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-[#0d0d0d] py-28 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#F5A623]/20 to-transparent" />
      {/* Background number */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 font-display text-[20rem] text-white/[0.02] select-none pointer-events-none leading-none">
        CONTACT
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Left: Info */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[#F5A623] text-xs tracking-[0.4em] uppercase font-semibold mb-4"
          >
            Get In Touch
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl md:text-6xl text-white tracking-wide leading-tight mb-10"
          >
            LET&apos;S <span className="text-[#F5A623]">WORK</span> TOGETHER
          </motion.h2>

          {[
            {
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              ),
              label: "Address",
              value: "General Ali Rıza Gürcan Cad. Eski Çırpıcı Yolu Merter İş Merkezi No: 1-2 / 65 Zeytinburnu – İstanbul",
            },
            {
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              ),
              label: "Email",
              value: "info@multicomedya.com",
              href: "mailto:info@multicomedya.com",
            },
            {
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              ),
              label: "Instagram",
              value: "@multicomedya",
              href: "https://instagram.com/multicomedya",
            },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              className="flex gap-5 mb-8"
            >
              <div className="flex-shrink-0 w-10 h-10 border border-[#F5A623]/30 flex items-center justify-center text-[#F5A623]">
                {item.icon}
              </div>
              <div>
                <p className="text-white/30 text-xs tracking-widest uppercase mb-1">{item.label}</p>
                {item.href ? (
                  <a href={item.href} className="text-white/80 text-sm hover:text-[#F5A623] transition-colors duration-200">
                    {item.value}
                  </a>
                ) : (
                  <p className="text-white/80 text-sm leading-relaxed">{item.value}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right: Form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4 border border-[#F5A623]/30 p-12">
              <div className="w-16 h-16 rounded-full bg-[#F5A623] flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <h3 className="font-display text-3xl text-white">MESSAGE SENT</h3>
              <p className="text-white/50 text-sm">We&apos;ll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {[
                { id: "name", label: "Your Name", type: "text", placeholder: "John Doe" },
                { id: "email", label: "Email Address", type: "email", placeholder: "john@example.com" },
                { id: "subject", label: "Subject", type: "text", placeholder: "Partnership Inquiry" },
              ].map((field) => (
                <div key={field.id}>
                  <label htmlFor={field.id} className="block text-white/40 text-xs tracking-widest uppercase mb-2">
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    type={field.type}
                    placeholder={field.placeholder}
                    required
                    className="w-full bg-white/[0.04] border border-white/[0.10] px-4 py-3 text-white text-sm placeholder-white/20 outline-none focus:border-[#F5A623] focus:bg-white/[0.06] transition-all duration-200"
                  />
                </div>
              ))}
              <div>
                <label htmlFor="message" className="block text-white/40 text-xs tracking-widest uppercase mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell us about your project..."
                  required
                  className="w-full bg-white/[0.04] border border-white/[0.10] px-4 py-3 text-white text-sm placeholder-white/20 outline-none focus:border-[#F5A623] focus:bg-white/[0.06] transition-all duration-200 resize-none"
                />
              </div>
              <button
                type="submit"
                className="group relative w-full py-4 bg-[#F5A623] text-black font-display text-lg tracking-widest uppercase overflow-hidden hover:bg-[#F5A623]/90 transition-colors duration-200"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  Send Message
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
