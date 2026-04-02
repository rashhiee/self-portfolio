"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { projects } from "@/lib/projects";

interface CardState {
    x: number;
    y: number;
    vx: number;
    vy: number;
}

export default function FloatingProjects() {
    const containerRef = useRef<HTMLDivElement>(null);
    const animRef = useRef<number>(0);
    const cardsRef = useRef<CardState[]>([]);
    const [positions, setPositions] = useState<CardState[]>([]);
    const [cardSize, setCardSize] = useState({ w: 320, h: 260 });

    useEffect(() => {
        const W = window.innerWidth;
        const H = window.innerHeight;

        const isMobile = W < 640;
        const cardW = isMobile ? 200 : 320;
        const cardH = isMobile ? 160 : 260;
        setCardSize({ w: cardW, h: cardH });

        // Initial positions spread across screen
        cardsRef.current = [
            { x: W * 0.1, y: H * 0.2, vx: 0.25, vy: 0.3 },
            { x: W * 0.4, y: H * 0.4, vx: -0.3, vy: 0.2 },
            { x: W * 0.7, y: H * 0.15, vx: 0.2, vy: -0.35 },
        ];

        setPositions([...cardsRef.current]);

        const animate = () => {
            if (!containerRef.current) return;

            const W = containerRef.current.offsetWidth;
            const H = containerRef.current.offsetHeight;

            cardsRef.current = cardsRef.current.map((card) => {
                let { x, y, vx, vy } = card;

                x += vx;
                y += vy;

                // Bounce off all 4 edges
                if (x <= 0) {
                    x = 0;
                    vx = Math.abs(vx);
                } else if (x + cardW >= W) {
                    x = W - cardW;
                    vx = -Math.abs(vx);
                }

                if (y <= 0) {
                    y = 0;
                    vy = Math.abs(vy);
                } else if (y + cardH >= H) {
                    y = H - cardH;
                    vy = -Math.abs(vy);
                }

                return { x, y, vx, vy };
            });

            setPositions([...cardsRef.current]);
            animRef.current = requestAnimationFrame(animate);
        };

        animRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animRef.current);
    }, []);

    // Use only first 3 projects
    const displayProjects = projects.slice(0, 3);

    return (
        <section
            id="projects"
            ref={containerRef}
            className="w-full h-screen bg-[#f0ebe0] overflow-hidden relative"
        >
            {/* Top-left label */}
            <div className="absolute top-12 left-8 md:left-24 z-10">
                <p className="md:text-3xl text-xl uppercase tracking-[0.1em] text-[#9c8f7a] font-sans">
                    Selected Works · 01—03
                </p>
            </div>

            {/* Floating Cards */}
            {positions.map((pos, i) => (
                <Link
                    key={displayProjects[i].slug}
                    href={`/projects/${displayProjects[i].slug}`}
                    className="absolute group z-20"
                    style={{
                        width: cardSize.w,
                        height: cardSize.h,
                        transform: `translate(${pos.x}px, ${pos.y}px)`,
                        willChange: "transform",
                    }}
                >
                    <div className="w-full h-full relative bg-[#e8e2d4] shadow-[0_8px_40px_rgba(26,26,46,0.08)] group-hover:shadow-[0_16px_60px_rgba(26,26,46,0.18)] transition-all duration-500 overflow-hidden">
                        {/* Full bleed image */}
                        <img
                            src={displayProjects[i].image}
                            alt={displayProjects[i].title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />

                        {/* Bottom gradient overlay */}
                        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#1a1a2e]/80 to-transparent p-6 flex flex-col justify-end">
                            <p className="text-[9px] uppercase tracking-[0.3em] text-[#9c8f7a] font-sans mb-1">
                                {String(i + 1).padStart(2, "0")} — {displayProjects[i].category}
                            </p>
                            <h3 className="text-xl font-serif italic text-white leading-tight">
                                {displayProjects[i].title}
                            </h3>
                        </div>

                        {/* Hover button */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/5">
                            <span className="px-6 py-2.5 border border-white/50 backdrop-blur-md text-[10px] uppercase tracking-[0.4em] font-sans text-white">
                                View Project →
                            </span>
                        </div>
                    </div>
                </Link>
            ))}

            {/* Bottom center hint */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-10">
                <span className="text-[10px] uppercase tracking-[0.4em] text-[#9c8f7a] font-sans">Scroll</span>
                <div className="w-[1px] h-14 bg-[#1a1a2e]/10 animate-[height-grow_2s_infinite_ease-in-out]" />
            </div>

            <style jsx>{`
        @keyframes height-grow {
          0%, 100% { height: 20px; opacity: 0.2; }
          50% { height: 60px; opacity: 1; }
        }
      `}</style>
        </section>
    );
}
