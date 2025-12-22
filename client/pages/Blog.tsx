import { Link } from "react-router-dom";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

const blogPosts = [
    {
        id: "react-performance-optimization",
        title: "10 React Performance Optimization Techniques You Should Know",
        excerpt:
            "Learn advanced techniques to make your React applications lightning-fast, from memoization to code splitting and lazy loading.",
        date: "2024-12-15",
        readTime: "8 min read",
        category: "React",
        image: "/blog/react-performance.jpg",
    },
    {
        id: "typescript-best-practices",
        title: "TypeScript Best Practices for Scalable Applications",
        excerpt:
            "Discover how to leverage TypeScript's type system to build maintainable, error-free applications that scale with your team.",
        date: "2024-12-10",
        readTime: "6 min read",
        category: "TypeScript",
        image: "/blog/typescript.jpg",
    },
    {
        id: "modern-css-techniques",
        title: "Modern CSS Techniques: Grid, Flexbox, and Beyond",
        excerpt:
            "Master modern CSS layout techniques to create responsive, beautiful designs without relying heavily on frameworks.",
        date: "2024-12-05",
        readTime: "7 min read",
        category: "CSS",
        image: "/blog/css.jpg",
    },
    {
        id: "web-accessibility-guide",
        title: "Complete Guide to Web Accessibility (WCAG 2.1)",
        excerpt:
            "Learn how to make your websites accessible to everyone, including users with disabilities. A comprehensive guide to WCAG compliance.",
        date: "2024-11-28",
        readTime: "10 min read",
        category: "Accessibility",
        image: "/blog/accessibility.jpg",
    },
    {
        id: "nextjs-app-router",
        title: "Next.js App Router: A Complete Guide",
        excerpt:
            "Dive deep into Next.js 13+ App Router, understanding server components, layouts, and the new data fetching patterns.",
        date: "2024-11-20",
        readTime: "9 min read",
        category: "Next.js",
        image: "/blog/nextjs.jpg",
    },
    {
        id: "api-design-principles",
        title: "RESTful API Design: Principles and Best Practices",
        excerpt:
            "Design robust, scalable APIs that your frontend developers will love. Learn REST principles, versioning, and error handling.",
        date: "2024-11-15",
        readTime: "8 min read",
        category: "Backend",
        image: "/blog/api.jpg",
    },
];

export default function Blog() {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <section className="py-20">
                <div className="section-container">
                    <div className="text-center mb-16">
                        <h1 className="section-title">Blog</h1>
                        <p className="section-subtitle max-w-2xl mx-auto">
                            Insights, tutorials, and thoughts on web development, design, and
                            technology
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogPosts.map((post) => (
                            <Link
                                key={post.id}
                                to={`/blog/${post.id}`}
                                className="group bg-card rounded-xl border border-border overflow-hidden hover:border-accent hover:shadow-lg transition-all duration-300"
                            >
                                <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-colors">
                                    <div className="text-center">
                                        <div className="w-16 h-16 rounded-full bg-background/50 flex items-center justify-center mx-auto mb-2">
                                            <span className="text-2xl font-bold text-accent">
                                                {post.category.slice(0, 1)}
                                            </span>
                                        </div>
                                        <p className="text-sm text-muted-foreground">
                                            {post.category}
                                        </p>
                                    </div>
                                </div>

                                <div className="p-6 space-y-4">
                                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                        <div className="flex items-center gap-1">
                                            <Calendar size={14} />
                                            <span>{new Date(post.date).toLocaleDateString()}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Clock size={14} />
                                            <span>{post.readTime}</span>
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-semibold text-foreground group-hover:text-accent transition-colors line-clamp-2">
                                        {post.title}
                                    </h3>

                                    <p className="text-muted-foreground text-sm line-clamp-3">
                                        {post.excerpt}
                                    </p>

                                    <div className="flex items-center gap-2 text-accent font-semibold pt-2">
                                        Read More
                                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
            <BackToTop />
        </div>
    );
}
