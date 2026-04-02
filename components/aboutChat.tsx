"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
    role: "user" | "assistant";
    content: string;
}

const SYSTEM_CONTEXT = `You are an AI assistant representing Muhammed Rashid's portfolio. Answer questions about him in first person as if you ARE Muhammed Rashid. Be concise, warm, and professional. Keep answers under 3 sentences unless asked for detail.

About Muhammed Rashid:
- Name: Muhammed Rashid (nickname: Rashi)
- Location: Kerala, India
- Role: Full Stack Engineer specializing in backend architecture
- Education: B.Tech in Computer Science

Skills & Tech:
- Frontend: Next.js, React, TypeScript, Tailwind CSS
- Backend: Node.js, NestJS, Express
- Databases: PostgreSQL, Redis, MongoDB, Prisma ORM
- Cloud: AWS, Docker, Microservices
- Communication: WebSockets, REST APIs, GraphQL

Projects:
1. Autospace: Full-stack garage management SaaS with real-time booking, slot allocation, multi-role dashboards. Built with Next.js, NestJS, PostgreSQL, WebSockets.
2. Shoebox: Curated sneaker marketplace with gallery browsing, wishlist, Stripe checkout. Built with Next.js, Prisma, Stripe.
3. Zanpad: Collaborative note-taking and task tool with real-time sync, markdown, workspace sharing. Built with React, Node.js, Redis, Socket.io.

Available for: Full-time roles, freelance projects, and collaborations.

If asked anything not related to Muhammed Rashid, politely redirect back to questions about him.`;

const suggestions = [
    "What's your tech stack?",
    "Tell me about Autospace",
    "Are you open to work?",
    "What's your background?",
];

export default function AboutChat() {
    const [messages, setMessages] = useState<Message[]>([
        {
            role: "assistant",
            content: "Hey! I'm Rashi's AI. Ask me anything about his skills, projects, or experience.",
        },
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.scrollTo({
                top: containerRef.current.scrollHeight,
                behavior: "smooth"
            });
        }
    }, [messages]);

    const sendMessage = async (text: string) => {
        if (!text.trim() || loading) return;

        const userMsg: Message = { role: "user", content: text };
        setMessages((prev) => [...prev, userMsg]);
        setInput("");
        setLoading(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    context: SYSTEM_CONTEXT,
                    messages: [
                        ...messages.slice(1).map((m) => ({
                            role: m.role === "assistant" ? "model" : "user",
                            parts: [{ text: m.content }],
                        })),
                        { role: "user", parts: [{ text }] },
                    ],
                }),
            });

            const data = await response.json();

            if (response.status === 429) {
                setMessages((prev) => [
                    ...prev,
                    {
                        role: "assistant",
                        content: "I'm getting too many requests right now. Please wait a moment and try again! 🙏",
                    },
                ]);
                return;
            }

            const reply = data.reply || "Sorry, I couldn't respond. Try again!";
            setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
        } catch {
            setMessages((prev) => [
                ...prev,
                { role: "assistant", content: "Something went wrong. Please try again." },
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-[500px] border border-[#1a1a2e]/10 bg-[#f7f3eb] rounded-none overflow-hidden">
            {/* Chat header */}
            <div className="px-5 py-4 border-b border-[#1a1a2e]/8 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-[11px] uppercase tracking-[0.3em] font-sans text-[#9c8f7a]">
                    Ask Rashi&apos;s AI
                </span>
            </div>

            {/* Messages */}
            <div ref={containerRef} className="flex-1 overflow-y-auto px-5 py-6 space-y-4 scrollbar-none">
                <AnimatePresence initial={false}>
                    {messages.map((msg, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                        >
                            <div
                                className={`max-w-[85%] px-4 py-3 text-[13px] font-sans leading-relaxed rounded-none ${msg.role === "user"
                                    ? "bg-[#1a1a2e] text-[#f0ebe0]"
                                    : "bg-white/60 text-[#1a1a2e] border border-[#1a1a2e]/6"
                                    }`}
                            >
                                {msg.content}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {/* Typing indicator */}
                {loading && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex justify-start"
                    >
                        <div className="bg-white/60 border border-[#1a1a2e]/6 px-4 py-3 flex gap-1 items-center rounded-none">
                            {[0, 1, 2].map((i) => (
                                <motion.span
                                    key={i}
                                    className="w-1.5 h-1.5 rounded-full bg-[#9c8f7a]"
                                    animate={{ opacity: [0.3, 1, 0.3] }}
                                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                                />
                            ))}
                        </div>
                    </motion.div>
                )}
            </div>

            {/* Suggestions — only show when just the greeting */}
            {messages.length === 1 && (
                <div className="px-5 pb-3 flex flex-wrap gap-2">
                    {suggestions.map((s) => (
                        <button
                            key={s}
                            onClick={() => sendMessage(s)}
                            className="text-[11px] font-sans text-[#9c8f7a] border border-[#1a1a2e]/10 px-3 py-1.5 hover:border-[#1a1a2e]/30 hover:text-[#1a1a2e] transition-all duration-300 rounded-none bg-transparent"
                        >
                            {s}
                        </button>
                    ))}
                </div>
            )}

            {/* Input */}
            <div className="px-5 py-4 border-t border-[#1a1a2e]/8 flex gap-3">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                    placeholder="Ask about skills, projects..."
                    className="flex-1 bg-transparent text-[13px] font-sans text-[#1a1a2e] placeholder-[#9c8f7a]/50 outline-none border-b border-[#1a1a2e]/10 pb-1 focus:border-[#1a1a2e]/40 transition-colors duration-300 rounded-none"
                />
                <button
                    onClick={() => sendMessage(input)}
                    disabled={loading || !input.trim()}
                    className="text-[11px] uppercase tracking-[0.3em] font-sans text-[#1a1a2e] disabled:opacity-30 hover:opacity-60 transition-opacity duration-300 rounded-none"
                >
                    Send
                </button>
            </div>
        </div>
    );
}