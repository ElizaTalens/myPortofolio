"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("Home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Deteksi jika user sudah scroll lebih dari 20px
      setIsScrolled(window.scrollY > 20);

      const sections = navLinks.map(link => document.querySelector(link.href));
      const scrollPosition = window.scrollY + 200;

      sections.forEach(section => {
        if (section instanceof HTMLElement) {
          if (
            section.offsetTop <= scrollPosition &&
            section.offsetTop + section.offsetHeight > scrollPosition
          ) {
            const currentId = `#${section.id}`;
            const currentLink = navLinks.find(link => link.href === currentId);
            if (currentLink) {
              setActiveSection(currentLink.name);
            }
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string, name: string) => {
    e.preventDefault();
    setActiveSection(name);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-fit px-4"
    >
      {/* Container Glassmorphism yang dinamis */}
      <div className={cn(
        "flex items-center gap-2 p-1.5 rounded-full transition-all duration-500",
        isScrolled
          ? "bg-white/40 backdrop-blur-md border border-white/50 shadow-sm" // Mode Glass saat discroll
          : "bg-transparent border-transparent" // Mode Transparan penuh saat di atas
      )}>

        {/* Inisial Logo Modern */}
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, "#home", "Home")}
          className="px-4 flex items-center justify-center cursor-pointer"
        >
          <span className="text-primary font-bold text-lg tracking-tighter">
            E<span className="text-secondary">.</span>
          </span>
        </a>

        {/* Menu Navigasi */}
        <ul className="flex items-center relative">
          {navLinks.map((link) => {
            const isActive = activeSection === link.name;
            return (
              <li key={link.name} className="relative">
                <a
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href, link.name)}
                  className={cn(
                    "relative px-4 md:px-5 py-2 text-xs font-medium tracking-wide transition-colors z-10 block",
                    isActive ? "text-primary font-semibold" : "text-secondary hover:text-primary"
                  )}
                >
                  {link.name}
                </a>

                {/* Efek Sliding Pill Background dengan Framer Motion */}
                {isActive && (
                  <motion.div
                    layoutId="active-nav-pill"
                    className="absolute inset-0 bg-white rounded-full shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-zinc-100/50"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* Tombol Resume yang mencolok */}
        <div className="hidden md:block pl-2 pr-1">
          <a
            href="/CV_Eliza.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-primary text-white text-xs font-medium tracking-wide rounded-full hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 block"
          >
            Resume
          </a>
        </div>

      </div>
    </motion.nav>
  );
}