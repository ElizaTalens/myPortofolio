"use client";

import { motion } from "framer-motion";
import { aboutData, projects } from "@/lib/data";
import { fadeUp, staggerContainer } from "@/lib/animations";

export default function About() {
    return (
        <section id="about" className="min-h-screen py-32 flex items-center justify-center px-6 md:px-12 bg-transparent relative overflow-hidden">
            <div className="max-w-7xl w-full">

                {/* Main Content Flex Layout */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                    className="flex flex-col md:flex-row gap-10 lg:gap-16 items-center justify-between w-full"
                >
                    {/* LEFT COLUMN */}
                    <div className="w-full md:w-[55%] lg:w-[60%] flex flex-col items-start text-left">
                        {/* Header label */}
                        <motion.h3 variants={fadeUp} className="text-sm md:text-base font-semibold text-primary mb-4 md:mb-6">
                            About Me
                        </motion.h3>

                        {/* Title matching the image style & home page typography */}
                        <motion.h2
                            variants={fadeUp}
                            className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tighter text-primary mb-6 md:mb-8 leading-[1.1]"
                        >
                            A developer who <span className="text-secondary">blends AI with software engineering.</span>
                        </motion.h2>

                        {/* Description */}
                        <motion.p
                            variants={fadeUp}
                            className="text-base md:text-lg lg:text-xl text-secondary font-medium leading-relaxed mb-8 md:mb-10 w-full"
                        >
                            {aboutData.descriptionIntro}
                        </motion.p>

                        {/* Featured Project Cards (Max 8) */}
                        <motion.div variants={fadeUp} className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4 mb-8 md:mb-10 w-full">
                            {projects.slice(0, 8).map((project, idx) => (
                                <div key={idx} className="bg-zinc-900 rounded-[20px] p-4 flex flex-col justify-end aspect-[0.75] relative overflow-hidden group shadow-lg border border-zinc-800">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-90 transition-opacity duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10 transition-opacity duration-500"></div>
                                    <div className="relative z-20 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                        <h4 className="text-white text-[11px] md:text-xs font-semibold line-clamp-2 leading-tight">{project.title}</h4>
                                        <p className="text-zinc-400 text-[9px] md:text-[10px] mt-1 line-clamp-1">{project.category}</p>
                                    </div>
                                </div>
                            ))}
                        </motion.div>

                        {/* Tags */}
                        <motion.div variants={fadeUp} className="flex flex-wrap gap-2 md:gap-2.5 w-full">
                            {["AI Development", "Software Engineering", "Machine Learning", "Dashboard Development", "Data Research", "Scrum Master", "Python"].map((tag, idx) => (
                                <span
                                    key={idx}
                                    className="px-3 py-1.5 md:px-4 md:py-2 bg-white border border-zinc-200 text-primary text-[11px] md:text-sm rounded-full shadow-sm hover:border-zinc-300 transition-colors font-medium whitespace-nowrap"
                                >
                                    {tag}
                                </span>
                            ))}
                        </motion.div>
                    </div>

                    {/* RIGHT COLUMN: Eliza Avatar with blur effect */}
                    <motion.div
                        variants={fadeUp}
                        className="w-full md:w-[40%] lg:w-[35%] flex justify-center md:justify-end items-center mt-12 md:mt-0 relative"
                    >
                        {/* Background glow */}
                        <div className="absolute w-[280px] h-[340px] md:w-[320px] md:h-[400px] lg:w-[360px] lg:h-[440px] rounded-[3rem] bg-gradient-to-br from-secondary/10 via-primary/5 to-transparent blur-3xl"></div>

                        {/* Floating Animation Wrapper */}
                        <motion.div
                            animate={{ y: [0, -12, 0] }}
                            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                            className="relative w-full max-w-[320px] md:max-w-full lg:max-w-[380px] aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl"
                        >
                            {/* Main photo */}
                            <img
                                src="/eliza-avatar.jpg"
                                alt="Eliza Talent Sirait"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />

                            {/* Edge blur overlays for dreamy effect */}
                            <div className="absolute inset-0 pointer-events-none">
                                {/* Top blur */}
                                <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-[#F8F8F8]/70 to-transparent backdrop-blur-[2px]" style={{ maskImage: "linear-gradient(to bottom, black, transparent)" }}></div>
                                {/* Bottom blur */}
                                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#F8F8F8]/80 to-transparent backdrop-blur-[3px]" style={{ maskImage: "linear-gradient(to top, black, transparent)" }}></div>
                                {/* Left blur */}
                                <div className="absolute top-0 bottom-0 left-0 w-12 bg-gradient-to-r from-[#F8F8F8]/60 to-transparent backdrop-blur-[2px]" style={{ maskImage: "linear-gradient(to right, black, transparent)" }}></div>
                                {/* Right blur */}
                                <div className="absolute top-0 bottom-0 right-0 w-12 bg-gradient-to-l from-[#F8F8F8]/60 to-transparent backdrop-blur-[2px]" style={{ maskImage: "linear-gradient(to left, black, transparent)" }}></div>
                            </div>

                            {/* Subtle inner border glow */}
                            <div className="absolute inset-0 rounded-[2.5rem] border border-white/20 pointer-events-none"></div>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}