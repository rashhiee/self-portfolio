"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Twitter } from "lucide-react";

const socials = [
    { icon: Github, href: "https://github.com/rashiee", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com/in/rashiee", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com/rashiee", label: "Twitter" },
];

export default function SocialIcons() {
    return (
        <div className="fixed right-8 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-10 items-center">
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
