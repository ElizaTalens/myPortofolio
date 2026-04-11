"use client";

import { motion, Variants } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { experiences } from "@/lib/data";

const skillsData = [
    { category: "Tech Skills", items: ["Python", "Pandas", "Data Analysis", "ML", "Laravel", "JavaScript", "TypeScript", "SQL"] },
    { category: "Tools", items: ["VSCode", "MySQL", "Google Colab", "Git/Github", "Docker", "Tableau", "Figma", "Trello"] },
    { category: "Soft Skills", items: ["Analytical Thinking", "Problem Solving", "Team Collaboration", "Communication", "Adaptability", "Project Management"] },
    { category: "Languages", items: ["Bahasa Indonesia", "English"] }
];

// Timeline card entrance animation
const cardVariant: Variants = {
    hidden: { opacity: 0, x: -40, filter: "blur(6px)" },
    visible: {
        opacity: 1, x: 0, filter: "blur(0px)",
        transition: { type: "spring", stiffness: 80, damping: 20 }
    }
};

// Right column slide-in
const slideRight: Variants = {
    hidden: { opacity: 0, x: 40, filter: "blur(6px)" },
    visible: {
        opacity: 1, x: 0, filter: "blur(0px)",
        transition: { type: "spring", stiffness: 80, damping: 20 }
    }
};

// Skill pill pop animation
const skillPop: Variants = {
    hidden: { opacity: 0, scale: 0.7 },
    visible: {
        opacity: 1, scale: 1,
        transition: { type: "spring", stiffness: 300, damping: 15 }
    }
};

// Stagger for skills
const skillsStagger: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.04, delayChildren: 0.2 } }
};

export default function Experience() {
    return (
        <section id="experience" className="py-24 px-6 md:px-12 flex flex-col items-center justify-center relative overflow-hidden bg-[#fafafa]">
            <div className="max-w-[1240px] w-full relative z-10">

                {/* Section Header */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                    className="mb-16"
                >
                    <motion.p variants={fadeUp} className="text-xs font-bold tracking-[0.25em] text-secondary/60 uppercase mb-4">
                        Resume
                    </motion.p>
                    <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-primary mb-6 leading-tight">
                        <span className="text-secondary">Professional</span> <br className="hidden md:block" />Journey.
                    </motion.h2>
                    <motion.p variants={fadeUp} className="text-base md:text-lg text-secondary/80 font-medium leading-relaxed max-w-xl">
                        Passionate about building digital products. Specializing in front-end development, UI/UX design, and creating high-performance web experiences.
                    </motion.p>
                </motion.div>

                {/* Two-column side-by-side layout */}
                <div className="experience-grid">

                    {/* LEFT COLUMN: WORK EXPERIENCE TIMELINE */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-80px" }}
                        variants={staggerContainer}
                        className="relative"
                    >
                        {/* Vertical Timeline Line with gradient */}
                        <div className="absolute top-[14px] bottom-0" style={{ left: 11, width: 2 }}>
                            <div className="w-full h-full bg-gradient-to-b from-primary/30 via-secondary/20 to-transparent"></div>
                        </div>

                        <div className="flex flex-col gap-14">
                            {experiences.map((exp, idx) => (
                                <motion.div
                                    key={exp.id}
                                    variants={cardVariant}
                                    className="relative pl-12 group"
                                >
                                    {/* Timeline Dot - animated pulse on hover */}
                                    <div className="absolute top-[14px] flex items-center justify-center z-10" style={{ left: 4 }}>
                                        <motion.div
                                            className="w-4 h-4 rounded-full bg-[#fafafa] border-[2.5px] border-secondary/50 group-hover:border-primary transition-colors duration-500 flex items-center justify-center"
                                            whileHover={{ scale: 1.3 }}
                                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                        >
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        </motion.div>
                                        {/* Pulse ring on hover */}
                                        <div className="absolute w-4 h-4 rounded-full border border-primary/0 group-hover:border-primary/20 group-hover:w-8 group-hover:h-8 transition-all duration-700 ease-out"></div>
                                    </div>

                                    <motion.div
                                        className="flex flex-col"
                                        whileHover={{ x: 4 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                    >
                                        {/* Role & Period Header */}
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2 flex-wrap">
                                            <h3 className="text-2xl font-bold tracking-tight text-primary">
                                                {exp.role}
                                            </h3>
                                            <span className="px-5 py-2 bg-primary text-tertiary text-[11px] font-semibold tracking-widest rounded-full shrink-0 w-fit">
                                                {exp.period}
                                            </span>
                                        </div>

                                        {/* Company & Location Info */}
                                        <div className="flex flex-wrap items-center gap-4 text-secondary font-medium text-sm mb-6">
                                            <span className="flex items-center gap-2">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="20" x="4" y="2" rx="2" ry="2" /><path d="M9 22v-4h6v4" /><path d="M8 6h.01" /><path d="M16 6h.01" /><path d="M12 6h.01" /><path d="M12 10h.01" /><path d="M12 14h.01" /><path d="M16 10h.01" /><path d="M16 14h.01" /><path d="M8 10h.01" /><path d="M8 14h.01" /></svg>
                                                {exp.company}
                                            </span>
                                            <span className="text-secondary/40">•</span>
                                            <span className="flex items-center gap-2">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                                                Jakarta, Indonesia
                                            </span>
                                        </div>

                                        {/* Description Box */}
                                        <motion.div
                                            className="bg-white border border-primary/5 rounded-[1.5rem] p-6 shadow-sm group-hover:shadow-lg transition-shadow duration-500"
                                            whileHover={{ y: -2 }}
                                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                        >
                                            <div className="flex items-start gap-4">
                                                <div className="mt-0.5 shrink-0 w-5 h-5 rounded-full border-[1.5px] border-secondary/40 flex items-center justify-center text-secondary/60 group-hover:border-primary/40 group-hover:text-primary/60 transition-colors duration-300">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                                                </div>
                                                <p className="text-secondary text-[15px] leading-relaxed">
                                                    {exp.description}
                                                </p>
                                            </div>
                                        </motion.div>
                                    </motion.div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* RIGHT COLUMN: EDUCATION & SKILLS (sticky) */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-80px" }}
                        variants={staggerContainer}
                        className="experience-right"
                    >
                        {/* Education Section */}
                        <motion.div variants={slideRight}>
                            <h3 className="text-xl font-bold mb-6 flex items-center gap-3 text-primary">
                                <span className="p-2 bg-primary/5 rounded-xl">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-secondary"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>
                                </span>
                                Education
                            </h3>
                            <motion.div
                                className="bg-white border border-primary/5 rounded-[1.25rem] p-7 shadow-sm"
                                whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.08)" }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            >
                                <h4 className="text-[17px] font-bold text-primary mb-1.5">Bachelor of Science in Informatics</h4>
                                <p className="text-secondary text-[15px] font-medium mb-4">Diponegoro University</p>
                                <p className="text-[11px] font-bold text-secondary/60 tracking-widest uppercase">
                                    2023 - Present &nbsp;&nbsp;|&nbsp;&nbsp; <span className="text-primary">GPA: 3.65/4.0</span>
                                </p>
                            </motion.div>
                        </motion.div>

                        {/* Skills & Languages Section */}
                        <motion.div variants={slideRight}>
                            <h3 className="text-xl font-bold mb-6 flex items-center gap-3 text-primary">
                                <span className="p-2 bg-primary/5 rounded-xl">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-secondary"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>
                                </span>
                                Skills & Languages
                            </h3>
                            <div className="flex flex-col gap-6">
                                {skillsData.map((group, gIdx) => (
                                    <motion.div
                                        key={gIdx}
                                        variants={skillsStagger}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true }}
                                    >
                                        <h4 className="text-xs font-bold text-secondary/50 uppercase tracking-[0.15em] mb-3">{group.category}</h4>
                                        <div className="flex flex-wrap gap-2.5">
                                            {group.items.map((skill, i) => (
                                                <motion.span
                                                    key={i}
                                                    variants={skillPop}
                                                    whileHover={{ y: -3, scale: 1.08, boxShadow: "0 8px 24px rgba(0,0,0,0.1)" }}
                                                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                                    className="px-4 py-2 bg-white text-secondary text-[12px] font-semibold rounded-full border border-primary/8 shadow-sm cursor-default hover:text-primary hover:border-primary/20 transition-colors duration-200"
                                                >
                                                    {skill}
                                                </motion.span>
                                            ))}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                    </motion.div>
                </div>
            </div>
        </section>
    );
}
