export interface Project {
    title: string;
    slug: string;
    category: string;
    image: string;
    description: string;
    techStack: string[];
    year: string;
}

export const projects: Project[] = [
    {
        title: "Autospace",
        slug: "autospace",
        category: "SaaS · Automotive",
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1600",
        description: "A full-stack garage management platform with real-time booking, slot allocation, and multi-role dashboards for customers, valets, and managers. Built with Next.js, NestJS, PostgreSQL, and WebSockets.",
        techStack: ["Next.js", "NestJS", "PostgreSQL", "WebSockets", "Tailwind CSS"],
        year: "2024",
    },
    {
        title: "Shoebox",
        slug: "shoebox",
        category: "E-commerce · Gallery",
        image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=1600",
        description: "A curated sneaker marketplace with gallery-style browsing, wishlist, Stripe checkout, and an admin inventory panel. Built with Next.js, Prisma, and Stripe.",
        techStack: ["Next.js", "Prisma", "Stripe", "PostgreSQL", "Framer Motion"],
        year: "2023",
    },
    {
        title: "Zanpad",
        slug: "zanpad",
        category: "Productivity · Tool",
        image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=1600",
        description: "A collaborative note-taking and task management tool with real-time sync, markdown support, and workspace sharing. Built with React, Node.js, and Redis.",
        techStack: ["React", "Node.js", "Redis", "Socket.io", "MongoDB"],
        year: "2023",
    },
];
