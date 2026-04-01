"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

interface ProjectCardProps {
    title: string;
    category: string;
    image: string;
    slug: string;
    index: number;
}

export default function ProjectCard({ title, category, image, slug, index }: ProjectCardProps) {
    const displayIndex = (index + 1).toString().padStart(2, '0');

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="group w-full"
        >
            <Link href={`/projects/${slug}`} className="block space-y-6">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#dcd7ca]">
                    <motion.div
                        className="w-full h-full relative"
                        whileHover={{ scale: 1.03 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <Image
                            src={image}
                            alt={title}
                            fill
                            className="object-cover transition-opacity duration-700 group-hover:opacity-80"
                            sizes="(max-w-7xl) 50vw, 33vw"
                        />
                    </motion.div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-700 pointer-events-none" />
                </div>

                <div className="space-y-2 pt-2">
                    <div className="flex items-baseline gap-2">
                        <span className="text-[10px] font-sans text-[#9c8f7a] uppercase tracking-widest">
                            {displayIndex}
                        </span>
                        <h3 className="text-2xl md:text-3xl font-serif text-[#1a1a2e]">
                            {title}
                        </h3>
                    </div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#9c8f7a] font-sans">
                        {category}
                    </p>
                </div>
            </Link>
        </motion.div>
    );
}
