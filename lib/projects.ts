export interface Project {
    title: string;
    slug: string;
    category: string;
    image: string;
    description: string;
    techStack: string[];
    year: string;
    url?: string;
}

export const projects: Project[] = [
    {
        title: "Autospace",
        slug: "autospace",
        category: "SaaS · Automotive",
        year: "2025-26",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200",
        description: "A full-stack garage management system built with a microservices architecture, enabling real-time booking, smart slot allocation, geolocation search, and multi-role dashboards for customers, valets, and managers",
        techStack: ["Next.js", "Nodejs", "PostgreSQL", "RabbitMQ", "Redis", "Stripe"],
        url: "https://autospace.space/",
    },
    {
        title: "Shoebox",
        slug: "shoebox",
        category: "E-commerce · Gallery",
        year: "2025",
        image: "/shoe1.jpg",
        description: "A curated sneaker marketplace with gallery-style browsing, wishlist functionality, Stripe checkout, and an admin inventory panel.",
        techStack: ["React.js", "Nodejs", "Stripe", "MongoDB", "Tailwind"],
        url: "https://shoeboxee.duckdns.org/",
    },
    {
        title: "Zanpad",
        slug: "zanpad",
        category: "Productivity · Tool",
        year: "2025",
        image: "/notebook1.jpg",
        description: "A collaborative note-taking and task management tool with real-time sync, markdown support, and workspace sharing.",
        techStack: ["Next.js", "Node.js", "TypeScript"],
        url: "https://notepad-phi-nine.vercel.app/dashboard",
    },
];
