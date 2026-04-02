"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
    { name: "ABOUT", href: "#about" },
    { name: "PROJECTS", href: "#projects" },
    { name: "CONTACT", href: "#contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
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
                        <span className="text-[14px] sm:text-lg md:text-lg font-bold tracking-[0.1em] uppercase font-sans text-[#1a1a2e]">
                            MUHAMMED RASHID
                        </span>
                    </Link>
                </motion.div>

                <div className="hidden md:flex items-center gap-16 pointer-events-auto pr-8">
                    {links.map((link, index) => (
                        <motion.div
                            key={link.name}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1 * index }}
                        >
                            <Link
                                href={link.href}
                                className="group relative text-[13px] uppercase tracking-[0.25em] font-sans text-black font-bold pb-1"
                            >
                                {link.name}
                                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-black transition-all duration-300 ease-out group-hover:w-full"></span>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* Mobile Hamburger Menu icon */}
                <div className="md:hidden pointer-events-auto z-50">
                    <button aria-label="Toggle Navigation" onClick={() => setIsOpen(!isOpen)} className="text-[#1a1a2e] p-2 hover:opacity-70 transition-opacity">
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed top-24 left-2/3 -translate-x-1/2 z-40 bg-[#e8e2d4]/95 w-fit mx-auto backdrop-blur-md rounded-xl border border-[#1a1a2e]/10 shadow-xl md:hidden py-5 px-4 flex flex-col gap-5 items-center pointer-events-auto"
                    >
                        {links.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="text-sm uppercase tracking-[0.2em] font-sans text-[#1a1a2e] font-bold"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
