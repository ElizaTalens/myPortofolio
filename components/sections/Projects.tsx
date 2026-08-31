"use client";

import { motion, AnimatePresence, Variants } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { projects } from "@/lib/data";
import { useState } from "react";

export default function Projects() {
    const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

    // Animasi untuk isi modal staggered
    const modalStagger: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 }
        }
    };
    
    const popupContent: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
    };

    return (
        <section id="projects" className="py-24 px-6 md:px-12 flex flex-col items-center justify-center relative overflow-hidden bg-[#fafafa]">
            <div className="max-w-6xl w-full">

                {/* Section Header */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                    className="text-center mb-16 max-w-2xl mx-auto flex flex-col items-center"
                >
                    <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-primary mb-6 leading-tight">
                        <span className="text-secondary">Featured</span> <br className="hidden md:block" /> Projects.
                    </motion.h2>
                    <motion.p variants={fadeUp} className="text-base md:text-lg text-secondary/80 font-medium leading-relaxed">
                        A curation of my recent work, showcasing my focus on building intuitive, robust, and scalable digital experiences.
                    </motion.p>
                </motion.div>

                {/* Projects List */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                    className="flex flex-col gap-10"
                >
                    {projects.map((project, idx) => (
                        <motion.div
                            key={project.id}
                            variants={fadeUp}
                            className="w-full bg-[#111111] border border-zinc-800 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row relative group hover:border-zinc-700 transition-colors duration-500 min-h-[320px] md:min-h-[380px]"
                        >
                            {/* Card Pattern/Texture Background (subtle dots) */}
                            <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)]" style={{ backgroundSize: '12px 12px' }}></div>

                            {/* Background Radial Glow Inside Card */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-600 via-transparent to-transparent"></div>

                            {/* Left Content (Text) */}
                            <div className="w-full md:w-[45%] p-8 md:p-10 lg:p-12 flex flex-col justify-between z-10">
                                <div>
                                    <h3 className="text-2xl md:text-3xl text-white font-medium mb-4 tracking-tight leading-tight">
                                        {project.title}
                                    </h3>
                                    <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-6 line-clamp-3">
                                        {project.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {/* Menampilkan semua tanpa ditutupi +1 */}
                                        {project.tech.map((t, i) => (
                                            <span key={i} className="px-3 py-1 bg-white/5 text-zinc-300 text-[11px] md:text-xs rounded-full border border-white/10 uppercase tracking-wider font-medium hover:bg-white/10 transition-colors cursor-default">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-4 md:mt-0">
                                    <button
                                        onClick={() => setSelectedProject(project)}
                                        className="px-6 py-2.5 bg-white text-black text-xs md:text-sm font-semibold rounded-full hover:scale-[1.03] active:scale-95 transition-transform duration-300 shadow-lg"
                                    >
                                        Detail Project
                                    </button>
                                </div>
                            </div>

                            {/* Right Content (Mockup Layout) */}
                            <div 
                                className="w-full md:w-[55%] relative min-h-[250px] md:min-h-full flex items-center justify-center p-6 md:p-8 z-10 pointer-events-none overflow-hidden group-hover:overflow-visible"
                                style={{ perspective: "1200px" }}
                            >
                                {/* Glow behind mockup on hover */}
                                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-white/10 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000 mix-blend-screen pointer-events-none"></div>

                                <motion.div
                                    className="relative w-full max-w-[95%] aspect-[4/3] md:aspect-[16/10] bg-[#0a0a0a] rounded-xl border border-white/10 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] transition-all duration-700 ease-out flex flex-col overflow-hidden group-hover:-translate-y-2 group-hover:scale-[1.05] origin-center"
                                >
                                    {/* Mockup Header line - Sleek Browser Window */}
                                    <div className="w-full h-10 border-b border-white/5 bg-[#141414]/90 backdrop-blur-sm flex items-center px-4 justify-between shrink-0 relative z-20">
                                        {/* Mac Window Controls */}
                                        <div className="flex gap-2">
                                            <div className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#ff5f56]/50 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]"></div>
                                            <div className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#ffbd2e]/50 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]"></div>
                                            <div className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#27c93f]/50 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]"></div>
                                        </div>
                                        
                                        {/* Browser Address Bar Dummy */}
                                        <div className="hidden md:flex flex-1 max-w-[200px] h-5 bg-white/5 border border-white/5 rounded-full mx-4 items-center justify-center">
                                            <div className="w-12 h-1 bg-white/10 rounded-full"></div>
                                        </div>
                                        
                                        <div className="w-12 hidden md:block"></div> {/* Spacer to keep center balanced */}
                                    </div>
                                    
                                    {/* Image Container */}
                                    <div className="flex-1 relative bg-black group/image">
                                        {/* Vignette Overlay */}
                                        <div className="absolute inset-0 shadow-[inset_0_0_30px_rgba(0,0,0,0.5)] z-10 pointer-events-none"></div>
                                        
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover object-left-top opacity-70 group-hover:opacity-100 transition-all duration-700 ease-out group-hover:scale-105"
                                        />
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* MODAL POPUP */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
                    >
                        {/* Overlay */}
                        <div
                            className="absolute inset-0 bg-black/40 backdrop-blur-md"
                            onClick={() => setSelectedProject(null)}
                        ></div>

                        {/* Modal Box */}
                        <motion.div
                            initial={{ y: 50, opacity: 0, scale: 0.95 }}
                            animate={{ y: 0, opacity: 1, scale: 1 }}
                            exit={{ y: 20, opacity: 0, scale: 0.95 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="relative w-full max-w-4xl bg-white rounded-[2rem] shadow-2xl p-6 md:p-10 z-10 max-h-[90vh] overflow-y-auto"
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-6 right-6 p-2 bg-zinc-100 hover:bg-zinc-200 hover:rotate-90 text-zinc-500 rounded-full transition-all duration-300"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                            </button>

                            {/* Header Section */}
                            <motion.div variants={modalStagger} initial="hidden" animate="visible" className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8 pr-12">
                                <motion.div variants={popupContent}>
                                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-primary mb-2 leading-tight">
                                        {selectedProject.title}
                                    </h2>
                                    <p className="text-secondary/70 font-medium text-lg">
                                        {selectedProject.category}
                                    </p>
                                </motion.div>

                                {selectedProject.liveUrl && (
                                    <motion.a
                                        variants={popupContent}
                                        href={selectedProject.liveUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="flex items-center justify-center gap-2 px-6 py-3 bg-[#111] hover:bg-black text-white text-sm font-semibold rounded-full transition-colors shrink-0 outline-none shadow-lg"
                                    >
                                        Visit Live Site
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-80"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>
                                    </motion.a>
                                )}
                            </motion.div>

                            <motion.hr
                                initial={{ scaleX: 0, opacity: 0 }}
                                animate={{ scaleX: 1, opacity: 1 }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                                className="border-t border-zinc-200 mb-8 origin-left"
                            />

                            {/* Content Columns Staggered */}
                            <motion.div variants={modalStagger} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-[1.5fr,1fr,1fr] gap-10">
                                {/* Overview */}
                                <motion.div variants={popupContent}>
                                    <h4 className="text-xs font-bold tracking-[0.2em] text-zinc-400 uppercase mb-4">Overview</h4>
                                    <p className="text-zinc-600 leading-relaxed text-sm">
                                        {(selectedProject as any).overview || (
                                            <>
                                                {selectedProject.description}
                                                <br /><br />
                                                Dibangun dengan fokus pada antarmuka pengguna yang intuitif dan sistem yang terstruktur, proyek ini menyelesaikan tantangan utama dalam ruang lingkupnya dengan pendekatan modern dan best practice UI/UX.
                                            </>
                                        )}
                                    </p>
                                </motion.div>

                                {/* Tech Stack */}
                                <motion.div variants={popupContent}>
                                    <h4 className="text-xs font-bold tracking-[0.2em] text-zinc-400 uppercase mb-4">Tech Stack</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedProject.tech.map((t, i) => (
                                            <motion.span
                                                key={i}
                                                whileHover={{ y: -2 }}
                                                className="px-3 py-1.5 bg-zinc-100 text-zinc-600 text-[11px] font-semibold rounded-full uppercase tracking-wider cursor-default shadow-sm border border-zinc-200/50"
                                            >
                                                {t}
                                            </motion.span>
                                        ))}
                                    </div>
                                </motion.div>

                                {/* Links */}
                                <motion.div variants={popupContent}>
                                    <h4 className="text-xs font-bold tracking-[0.2em] text-zinc-400 uppercase mb-4">Links</h4>
                                    <div className="flex flex-col gap-4">
                                        <a href="#" className="flex items-center gap-3 text-sm font-medium text-zinc-500 hover:text-black transition-colors group">
                                            <div className="p-2 rounded-full bg-zinc-50 group-hover:bg-zinc-100 transition-colors">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4" /></svg>
                                            </div>
                                            Source Code
                                        </a>
                                        {selectedProject.liveUrl && (
                                            <a href={selectedProject.liveUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm font-medium text-zinc-500 hover:text-black transition-colors group">
                                                <div className="p-2 rounded-full bg-zinc-50 group-hover:bg-zinc-100 transition-colors">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" x2="21" y1="14" y2="3" /></svg>
                                                </div>
                                                Live Demo
                                            </a>
                                        )}
                                    </div>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
