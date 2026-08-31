"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { contactInfo } from "@/lib/data";
import { Mail, Phone, ArrowRight, Loader2, CheckCircle2 } from "lucide-react";

export default function Contact() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        const form = e.currentTarget;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        try {
            const response = await fetch(`https://formsubmit.co/ajax/${contactInfo.email}`, {
                method: "POST",
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    _subject: "New Message from Portfolio Website!",
                    name: data.name,
                    email: data.email,
                    message: data.message,
                })
            });
            
            if (response.ok) {
                setIsSuccess(true);
                form.reset();
                setTimeout(() => setIsSuccess(false), 5000);
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            alert("Terjadi kesalahan saat mengirim pesan. Silakan coba lagi.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="min-h-screen py-32 flex items-center justify-center px-6 md:px-12 relative overflow-hidden bg-white">
            <div className="max-w-7xl w-full">
                
                {/* Background ambient light */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none"></div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                    className="flex flex-col lg:flex-row gap-16 lg:gap-24 relative z-10"
                >
                    {/* Left Column - Contact Info */}
                    <div className="flex-1 flex flex-col justify-center">
                        <motion.div variants={fadeUp}>
                            <h3 className="text-sm md:text-base font-semibold text-primary mb-4">
                                Get in touch
                            </h3>
                            <h2 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tighter text-primary leading-[1.1] mb-8">
                                Let's build <br className="hidden md:block" />
                                <span className="text-secondary italic">something great.</span>
                            </h2>
                            <p className="text-lg text-secondary/80 font-medium max-w-md mb-12">
                                Interested in collaborating or just want to say hi? I'm always open to discussing new projects, creative ideas, or opportunities.
                            </p>
                        </motion.div>

                        {/* Contact Methods Grid */}
                        <motion.div variants={fadeUp} className="flex flex-col gap-6">
                            <a 
                                href={`mailto:${contactInfo.email}`}
                                className="group flex items-center gap-6 p-6 rounded-[2rem] bg-[#fafafa] border border-zinc-100 hover:border-zinc-200 hover:bg-white hover:shadow-xl hover:shadow-black/5 transition-all duration-300"
                            >
                                <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300 border border-zinc-100 shadow-sm">
                                    <Mail className="w-6 h-6" strokeWidth={1.5} />
                                </div>
                                <div className="flex flex-col flex-1">
                                    <span className="text-sm font-semibold text-secondary/50 uppercase tracking-widest mb-1">Email</span>
                                    <span className="text-lg text-primary font-medium">{contactInfo.email}</span>
                                </div>
                                <ArrowRight className="text-secondary/30 group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" />
                            </a>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <a 
                                    href={`tel:${contactInfo.phone.replace(/[^0-9+]/g, '')}`}
                                    className="group flex flex-col gap-4 p-6 rounded-[2rem] bg-[#fafafa] border border-zinc-100 hover:border-zinc-200 hover:bg-white hover:shadow-xl hover:shadow-black/5 transition-all duration-300"
                                >
                                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300 border border-zinc-100 shadow-sm">
                                        <Phone className="w-5 h-5" strokeWidth={1.5} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs font-bold text-secondary/50 uppercase tracking-widest mb-1">Phone</span>
                                        <span className="text-base text-primary font-medium">{contactInfo.phone}</span>
                                    </div>
                                </a>

                                <a 
                                    href={`https://${contactInfo.linkedin}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group flex flex-col gap-4 p-6 rounded-[2rem] bg-[#fafafa] border border-zinc-100 hover:border-zinc-200 hover:bg-white hover:shadow-xl hover:shadow-black/5 transition-all duration-300"
                                >
                                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300 border border-zinc-100 shadow-sm">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs font-bold text-secondary/50 uppercase tracking-widest mb-1">LinkedIn</span>
                                        <span className="text-base text-primary font-medium">Eliza Sirait</span>
                                    </div>
                                </a>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column - Form UI */}
                    <motion.div variants={fadeUp} className="flex-1 w-full flex items-center justify-center lg:justify-end">
                        <div className="w-full max-w-[500px] bg-primary rounded-[2.5rem] p-8 md:p-10 shadow-2xl relative overflow-hidden">
                            {/* Inner ambient glow */}
                            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white/5 rounded-full blur-[80px] pointer-events-none"></div>

                            <h4 className="text-2xl font-light text-white mb-8 relative z-10">
                                Send a message
                            </h4>

                            <form className="flex flex-col gap-5 relative z-10" onSubmit={handleSubmit}>
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="name" className="text-[13px] font-semibold text-white/50 uppercase tracking-wider ml-1">Name</label>
                                    <input 
                                        type="text" 
                                        id="name" 
                                        name="name"
                                        required
                                        placeholder="John Doe"
                                        className="w-full bg-white/5 border border-white/10 text-white rounded-2xl px-5 py-4 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all placeholder:text-white/20"
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="email" className="text-[13px] font-semibold text-white/50 uppercase tracking-wider ml-1">Email</label>
                                    <input 
                                        type="email" 
                                        id="email" 
                                        name="email"
                                        required
                                        placeholder="john@example.com"
                                        className="w-full bg-white/5 border border-white/10 text-white rounded-2xl px-5 py-4 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all placeholder:text-white/20"
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="message" className="text-[13px] font-semibold text-white/50 uppercase tracking-wider ml-1">Message</label>
                                    <textarea 
                                        id="message" 
                                        name="message"
                                        required
                                        rows={4}
                                        placeholder="Tell me about your project..."
                                        className="w-full bg-white/5 border border-white/10 text-white rounded-2xl px-5 py-4 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all placeholder:text-white/20 resize-none"
                                    ></textarea>
                                </div>
                                <button 
                                    disabled={isSubmitting || isSuccess}
                                    className="mt-4 w-full bg-white text-primary font-bold py-4 rounded-2xl hover:bg-zinc-100 hover:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:scale-100"
                                >
                                    {isSubmitting ? (
                                        <><Loader2 className="w-5 h-5 animate-spin" /> Sending...</>
                                    ) : isSuccess ? (
                                        <><CheckCircle2 className="w-5 h-5 text-green-600" /> Sent Successfully!</>
                                    ) : (
                                        <>Send Message <ArrowRight className="w-5 h-5" /></>
                                    )}
                                </button>
                            </form>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
