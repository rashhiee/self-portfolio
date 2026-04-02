import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
    try {
        const { context, messages } = await req.json();

        // Convert messages from Gemini format to OpenAI/Groq format
        const formattedMessages = messages.map((m: { role: string; parts: { text: string }[] }) => ({
            role: m.role === "model" ? "assistant" : "user",
            content: m.parts[0].text,
        }));

        const completion = await groq.chat.completions.create({
            model: "llama-3.1-8b-instant",
            messages: [
                { role: "system", content: context },
                ...formattedMessages,
            ],
            max_tokens: 200,
            temperature: 0.7,
        });

        const reply =
            completion.choices[0]?.message?.content ??
            "I'm having trouble responding right now. Please try again!";

        return NextResponse.json({ reply });

    } catch (error) {
        console.error("Groq API error:", error);

        const err = error as { status?: number };
        if (err?.status === 429) {
            return NextResponse.json({
                reply: "Too many requests right now. Please wait a moment and try again! 🙏",
            });
        }

        return NextResponse.json(
            { reply: "Something went wrong. Please try again." },
            { status: 500 }
        );
    }
}