"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden pt-20">

      {/* Background Radial Highlight (Versi warna terang dari #7B7B7B) */}
      <div className="absolute top-[0%] left-1/2 -translate-x-1/2 w-[80%] h-[500px] bg-[#626262] opacity-[0.25] blur-[120px] rounded-[100%] pointer-events-none"></div>

      {/* Floating Social Icons (Kanan) */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="absolute right-4 md:right-8 lg:right-12 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-20"
      >
        {[
          {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>,
            href: "https://linkedin.com/in/elizasirait"
          },
          {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4" /></svg>,
            href: "https://github.com"
          },
          {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>,
            href: "mailto:elizatalens16@gmail.com"
          }
        ].map((social, idx) => (
          <motion.a
            key={idx}
            variants={{
              hidden: { opacity: 0, x: 20 },
              visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100, damping: 12 } }
            }}
            whileHover={{ scale: 1.15, y: -3 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            className="w-11 h-11 bg-white rounded-full flex items-center justify-center border border-zinc-200 shadow-sm text-primary hover:shadow-md hover:border-zinc-300 transition-all"
          >
            {social.icon}
          </motion.a>
        ))}
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="max-w-4xl text-center relative z-10 w-full"
      >
        {/* Angka statistik di atas judul, seperti di referensi */}
        <motion.div variants={fadeUp} className="flex justify-center gap-12 mb-12">
          <div className="flex flex-col items-center">
            <span className="text-3xl font-light text-primary">+4</span>
            <span className="text-xs text-secondary mt-1 uppercase tracking-widest">Projects</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-light text-primary">UI/UX</span>
            <span className="text-xs text-secondary mt-1 uppercase tracking-widest">& Frontend</span>
          </div>
        </motion.div>

        {/* Teks Hello yang sangat besar */}
        <motion.h1 variants={fadeUp} className="text-7xl md:text-[150px] font-light tracking-tighter text-primary leading-none mb-6">
          Hello
        </motion.h1>

        {/* Teks perkenalan kecil di bawahnya */}
        <motion.p variants={fadeUp} className="text-lg md:text-xl text-secondary font-medium flex items-center justify-center gap-3">
          <span className="w-8 h-[1px] bg-secondary hidden md:block"></span>
          It's Eliza, a technology & data enthusiast
          <span className="w-8 h-[1px] bg-secondary hidden md:block"></span>
        </motion.p>
      </motion.div>
    </section>
  );
}