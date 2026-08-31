import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import Skills from "@/components/sections/Skills";

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-secondary/30">
      <Navbar />
      <Hero />

      {/* 2. Ganti tulisan (Segera Hadir) dengan komponen About */}
      <About />

      <Projects />

      <Experience />

      <Skills />

      <Contact />
    </main>
  );
}