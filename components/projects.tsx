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

  const CARD_W = 320;
  const CARD_H = 260;

  useEffect(() => {
    const W = window.innerWidth;
    const H = window.innerHeight;

    // Initial positions — spread across the screen
    cardsRef.current = [
      { x: W * 0.08, y: H * 0.15, vx: 0.3, vy: 0.2 },
      { x: W * 0.38, y: H * 0.35, vx: -0.25, vy: 0.3 },
      { x: W * 0.65, y: H * 0.1, vx: 0.2, vy: -0.25 },
    ];

    setPositions([...cardsRef.current]);

    const animate = () => {
      const W = containerRef.current?.offsetWidth ?? window.innerWidth;
      const H = containerRef.current?.offsetHeight ?? window.innerHeight;

      cardsRef.current = cardsRef.current.map((card) => {
        let { x, y, vx, vy } = card;

        x += vx;
        y += vy;

        // Bounce off edges
        if (x <= 0) { x = 0; vx = Math.abs(vx); }
        if (x + CARD_W >= W) { x = W - CARD_W; vx = -Math.abs(vx); }
        if (y <= 0) { y = 0; vy = Math.abs(vy); }
        if (y + CARD_H >= H) { y = H - CARD_H; vy = -Math.abs(vy); }

        return { x, y, vx, vy };
      });

      setPositions([...cardsRef.current]);
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative w-full h-screen bg-[#f0ebe0] overflow-hidden"
    >
      {/* Section label */}
      <div className="absolute top-10 left-8 md:left-24 z-10">
        <p className="text-[40px] uppercase  text-black font-sans">
          Selected Works · 01—03
        </p>
      </div>

      {/* Floating cards */}
      {positions.map((pos, i) => (
        <Link
          key={projects[i].slug}
          href={`/projects/${projects[i].slug}`}
          className="absolute group"
          style={{
            width: CARD_W,
            height: CARD_H,
            transform: `translate(${pos.x}px, ${pos.y}px)`,
            willChange: "transform",
          }}
        >
          {/* Card */}
          <div className="w-full h-full relative overflow-hidden bg-[#e8e2d4] shadow-[0_8px_40px_rgba(26,26,46,0.08)] transition-shadow duration-500 group-hover:shadow-[0_16px_60px_rgba(26,26,46,0.18)]">
            {/* Image */}
            <img
              src={projects[i].image}
              alt={projects[i].title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Bottom info overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1a1a2e]/70 to-transparent p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-[9px] uppercase tracking-[0.3em] text-[#f0ebe0]/60 font-sans mb-1">
                {String(i + 1).padStart(2, "0")} — {projects[i].category}
              </p>
              <h3 className="text-lg font-serif italic text-[#f0ebe0]">
                {projects[i].title}
              </h3>
            </div>

            {/* Hover CTA */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400">
              <span className="text-[10px] uppercase tracking-[0.4em] font-sans text-[#f0ebe0] border border-[#f0ebe0]/50 px-5 py-2.5 backdrop-blur-sm bg-[#1a1a2e]/20">
                View Project →
              </span>
            </div>
          </div>
        </Link>
      ))}

      {/* Scroll hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10">
        <span className="text-[10px] uppercase tracking-[0.4em] text-[#9c8f7a] font-sans">Scroll</span>
        <div className="w-[1px] h-10 bg-[#1a1a2e]/10" />
      </div>
    </section>
  );
}