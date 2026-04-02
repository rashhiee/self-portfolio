"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

const socials = [
    { icon: FaGithub, href: "https://github.com/rashhiee", label: "GitHub" },
    { icon: FaLinkedin, href: "https://linkedin.com/in/rashidpalathingal", label: "LinkedIn" },
    { icon: FaInstagram, href: "https://instagram.com/mhd.rashiee", label: "Instagram" },
];

export default function SocialIcons() {
    return (
        <div className="fixed right-3 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-6 sm:gap-8 lg:gap-10 items-center scale-[0.8] sm:scale-[0.9] lg:scale-100 origin-right">
            <div className="rotate-90 origin-center translate-y-12 mb-16">
                <span className="text-[10px] tracking-[0.4em] uppercase font-sans text-[#1a1a2e] opacity-40">
                    FOLLOW ME
                </span>
            </div>
            <div className="w-[1px] h-12 bg-[#1a1a2e]/10 mb-4" />
            {socials.map((social, index) => {
                const Icon = social.icon;
                return (
                    <motion.a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 + index * 0.1 }}
                        className="text-[#1a1a2e]/100  hover:text-[#1a1a2e] transition-colors p-2"
                        aria-label={social.label}
                    >
                        <Icon size={18} />
                    </motion.a>
                );
            })}
        </div>
    );
}
