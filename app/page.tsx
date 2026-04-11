import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
// 1. Import komponen About
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-secondary/30">
      <Navbar />
      <Hero />

      {/* 2. Ganti tulisan (Segera Hadir) dengan komponen About */}
      <About />

      <Projects />

      <section id="experience" className="min-h-screen flex items-center justify-center border-t border-zinc-200">
        <h2 className="text-3xl text-secondary font-medium">Experience Section (Segera Hadir)</h2>
      </section>

      <section id="contact" className="min-h-screen flex items-center justify-center border-t border-zinc-200">
        <h2 className="text-3xl text-secondary font-medium">Contact Section (Segera Hadir)</h2>
      </section>
    </main>
  );
}