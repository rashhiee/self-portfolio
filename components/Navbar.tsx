"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const links = [
    { name: "ABOUT", href: "#about" },
    { name: "PROJECTS", href: "#projects" },
    { name: "CONTACT", href: "#contact" },
];

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 px-8 py-10 flex justify-between items-center bg-transparent pointer-events-none">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="pointer-events-auto flex flex-col items-center"
            >
                <Link href="/" className="group flex flex-col items-center">
                    {/* <div className="w-10 h-10 border border-[#1a1a2e] flex items-center justify-center font-serif text-lg tracking-widest mb-2 transition-colors group-hover:bg-[#1a1a2e] group-hover:text-[#f0ebe0]">
                        MR
                    </div> */}
                    <span className="text-lg font-bold tracking-[0.1em] uppercase font-sans text-[#1a1a2e]">
                        MUHD RASHID
                    </span>
                </Link>
            </motion.div>

            <div className="flex items-center gap-16 pointer-events-auto pr-8">
                {links.map((link, index) => (
                    <motion.div
                        key={link.name}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 * index }}
                    >
                        <Link
                            href={link.href}
                            className="text-[13px] uppercase tracking-[0.25em] font-sans text-black font-bold hover:opacity-50 transition-opacity"
                        >
                            {link.name}
                        </Link>
                    </motion.div>
                ))}
            </div>
        </nav>
    );
}
