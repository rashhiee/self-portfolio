"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        subject: "",
        company: "",
        email: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Simulate sending
        toast.success("Your message is sent", {
            description: "Thanks for reaching out! I'll get back to you soon.",
            style: {
                background: '#1a1a2e',
                color: '#f0ebe0',
                border: 'none',
                borderRadius: '0',
            }
        });

        setFormData({
            name: "",
            subject: "",
            company: "",
            email: "",
            message: "",
        });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    return (
        <section id="contact" className="bg-[#f0ebe0] px-8 md:px-24 py-32 min-h-screen flex items-center border-t border-[#1a1a2e]/5">
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">

                {/* Left Column */}
                <div className="flex flex-col justify-between h-full space-y-32">
                    <div className="space-y-8">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-5xl md:text-6xl lg:text-[5.5rem] font-serif text-[#1a1a2e] leading-[1.1] tracking-tight"
                        >
                            Let&apos;s collaborate
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-[#9c8f7a] text-sm md:text-base font-sans"
                        >
                            reach@rashiee973@gmail.com
                        </motion.p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="grid grid-cols-2 gap-8 pt-8 border-t border-[#1a1a2e]/10"
                    >
                        <div className="space-y-4">
                            <h4 className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] font-sans text-[#1a1a2e]">Contact me</h4>
                            <div className="flex gap-4 text-[#9c8f7a] text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-sans">
                                <a href="https://instagram.com/mhd.rashiee" className="hover:text-[#1a1a2e] transition-colors">IG</a>
                                <a href="https://linkedin.com/in/rashidpalathingal" className="hover:text-[#1a1a2e] transition-colors">IN</a>
                                <a href="https://github.com/rashhiee" className="hover:text-[#1a1a2e] transition-colors">GH</a>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <h4 className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] font-sans text-[#1a1a2e]">Kerala, India</h4>
                            <p className="text-[#9c8f7a] text-[10px] sm:text-[11px] uppercase tracking-[0.1em] font-sans">
                                Available Worldwide
                            </p>
                        </div>
                    </motion.div>
                </div>

                {/* Right Column */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col"
                >
                    <h3 className="text-2xl md:text-3xl font-serif text-[#1a1a2e] mb-12">Say hello</h3>

                    <form onSubmit={handleSubmit} className="flex flex-col h-full">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">

                            <div className="space-y-3 relative group">
                                <label className="text-[9px] font-bold uppercase tracking-[0.2em] font-sans text-[#1a1a2e]">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Your name"
                                    className="w-full bg-transparent border-b border-[#1a1a2e]/20 pb-2 text-[13px] text-[#1a1a2e] placeholder-[#9c8f7a]/60 outline-none focus:border-[#1a1a2e] transition-colors font-sans"
                                    required
                                />
                            </div>

                            <div className="space-y-3 relative group">
                                <label className="text-[9px] font-bold uppercase tracking-[0.2em] font-sans text-[#1a1a2e]">Subject</label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="Choose subject"
                                    className="w-full bg-transparent border-b border-[#1a1a2e]/20 pb-2 text-[13px] text-[#1a1a2e] placeholder-[#9c8f7a]/60 outline-none focus:border-[#1a1a2e] transition-colors font-sans"
                                    required
                                />
                            </div>

                            <div className="space-y-3 relative group">
                                <label className="text-[9px] font-bold uppercase tracking-[0.2em] font-sans text-[#1a1a2e]">Company</label>
                                <input
                                    type="text"
                                    name="company"
                                    value={formData.company}
                                    onChange={handleChange}
                                    placeholder="Your company"
                                    className="w-full bg-transparent border-b border-[#1a1a2e]/20 pb-2 text-[13px] text-[#1a1a2e] placeholder-[#9c8f7a]/60 outline-none focus:border-[#1a1a2e] transition-colors font-sans"
                                />
                            </div>

                            <div className="space-y-3 relative group">
                                <label className="text-[9px] font-bold uppercase tracking-[0.2em] font-sans text-[#1a1a2e]">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Email address"
                                    className="w-full bg-transparent border-b border-[#1a1a2e]/20 pb-2 text-[13px] text-[#1a1a2e] placeholder-[#9c8f7a]/60 outline-none focus:border-[#1a1a2e] transition-colors font-sans"
                                    required
                                />
                            </div>

                            <div className="space-y-3 relative group md:col-span-2 pt-4">
                                <label className="text-[9px] font-bold uppercase tracking-[0.2em] font-sans text-[#1a1a2e]">Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Start typing here"
                                    rows={4}
                                    className="w-full bg-transparent border-b border-[#1a1a2e]/20 pb-2 text-[13px] text-[#1a1a2e] placeholder-[#9c8f7a]/60 outline-none focus:border-[#1a1a2e] transition-colors font-sans resize-none"
                                    required
                                />
                            </div>

                        </div>

                        <div className="mt-16 flex items-center">
                            <button
                                type="submit"
                                className="group flex items-center gap-4 text-base font-sans text-[#1a1a2e] hover:opacity-70 transition-opacity"
                            >
                                <span className="border-b border-[#1a1a2e] pb-1 font-medium">Submit</span>
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300 ease-in-out" />
                            </button>
                        </div>
                    </form>

                </motion.div>
            </div>
        </section>
    );
}
