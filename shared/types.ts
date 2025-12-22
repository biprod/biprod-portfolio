// Type definitions for project data
export interface Project {
    title: string;
    description: string;
    tech: string[];
    category: "Full-Stack" | "Frontend" | "Web Design" | "Landing Page";
    link: string;
    image?: string;
}

export interface BlogPost {
    id: string;
    title: string;
    excerpt: string;
    date: string;
    readTime: string;
    category: string;
    image?: string;
    content?: string;
}

export interface ContactFormData {
    name: string;
    email: string;
    project: string;
    message: string;
}

export interface FAQItem {
    question: string;
    answer: string;
}

export interface Service {
    icon: any; // Lucide icon component
    title: string;
    description: string;
}

export interface Testimonial {
    name: string;
    role: string;
    company: string;
    content: string;
    avatar?: string;
    rating?: number;
}
