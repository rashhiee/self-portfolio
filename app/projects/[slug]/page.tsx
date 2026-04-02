"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useParams, notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ProjectDetail() {
    const { slug } = useParams();
    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-[#f0ebe0] overflow-x-hidden selection:bg-[#1a1a2e] selection:text-[#f0ebe0]">
            <Navbar />

            <section className="pt-40 pb-32 px-8 md:px-24">
                <div className="max-w-7xl mx-auto space-y-16">
                    {/* Back Button */}
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.4em] text-[#1a1a2e] hover:opacity-50 transition-opacity font-sans"
                        >
                            <ArrowLeft size={16} />
                            <span>Back</span>
                        </Link>
                    </motion.div>

                    {/* Title and Metadata */}
                    <div className="space-y-6">
                        <motion.h1
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                            className="text-5xl sm:text-7xl md:text-[8rem] lg:text-[10rem] font-serif italic text-[#1a1a2e] leading-[0.85] tracking-tighter"
                        >
                            {project.title}
                        </motion.h1>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 1 }}
                            className="flex flex-wrap gap-8 items-center pt-4"
                        >
                            <span className="text-[12px] uppercase tracking-[0.4em] text-[#9c8f7a] font-sans">
                                {project.category}
                            </span>
                            <div className="w-12 h-[1px] bg-[#1a1a2e]/10" />
                            <span className="text-[12px] uppercase tracking-[0.4em] text-[#9c8f7a] font-sans">
                                {project.year}
                            </span>
                        </motion.div>
                    </div>

                    {/* Hero Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="relative aspect-[21/9] w-full overflow-hidden bg-[#dcd7ca]"
                    >
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover"
                            priority
                            sizes="100vw"
                        />
                    </motion.div>

                    {/* Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-32 pt-20">
                        {/* Description */}
                        <div className="lg:col-span-7">
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8 }}
                                className="text-2xl md:text-3xl font-serif text-[#1a1a2e] leading-relaxed font-light"
                            >
                                {project.description}
                            </motion.p>
                        </div>

                        {/* Tech Stack & Link */}
                        <div className="lg:col-span-5 space-y-12">
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1 }}
                                className="space-y-6"
                            >
                                <p className="text-[10px] uppercase tracking-[0.4em] font-sans text-[#1a1a2e] font-bold">Built With</p>
                                <ul className="text-lg font-serif space-y-3 italic text-[#1a1a2e]/70">
                                    {project.techStack.map((tech) => (
                                        <li key={tech}>{tech}</li>
                                    ))}
                                </ul>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1.2 }}
                                className="pt-8"
                            >
                                <a
                                    href={project.url || "#"}
                                    target={project.url ? "_blank" : undefined}
                                    rel={project.url ? "noopener noreferrer" : undefined}
                                    className="group inline-flex items-center gap-4 text-[13px] uppercase tracking-[0.3em] font-sans text-[#1a1a2e] hover:opacity-50 transition-opacity"
                                >
                                    <span className="border-b border-[#1a1a2e] pb-1">  Visit Project</span>
                                    <motion.span
                                        animate={{ x: [0, 5, 0] }}
                                        transition={{ duration: 1.5, repeat: Infinity }}
                                    >
                                        →
                                    </motion.span>
                                </a>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
