import { useParams, Link } from "react-router-dom";
import { Calendar, Clock, ArrowLeft, Share2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

export default function BlogPost() {
    const { slug } = useParams();

    // In a real app, you'd fetch this from an API or CMS
    const post = {
        title: "React Performance Optimization Techniques",
        date: "2024-12-15",
        readTime: "8 min read",
        category: "React",
        content: `
      <p>Performance optimization is crucial for creating smooth, responsive React applications. In this guide, we'll explore 10 essential techniques that will help you build faster applications.</p>
      
      <h2>1. Use React.memo for Component Memoization</h2>
      <p>React.memo is a higher-order component that prevents unnecessary re-renders by memoizing the result. Use it for components that render often with the same props.</p>
      
      <h2>2. Implement Code Splitting</h2>
      <p>Break your application into smaller chunks that load on demand using React.lazy() and Suspense. This significantly reduces initial bundle size.</p>
      
      <h2>3. Optimize Images and Assets</h2>
      <p>Use modern image formats like WebP, implement lazy loading, and consider using a CDN for static assets.</p>
      
      <h2>4. Virtualize Long Lists</h2>
      <p>For rendering large lists, use libraries like react-window or react-virtualized to only render visible items.</p>
      
      <h2>5. Use useCallback and useMemo Wisely</h2>
      <p>These hooks help prevent unnecessary recalculations and recreations of functions and values, but use them judiciously.</p>
      
      <h2>Conclusion</h2>
      <p>Performance optimization is an ongoing process. Measure, optimize, and monitor your application's performance regularly.</p>
    `,
    };

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: post.title,
                url: window.location.href,
            });
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <article className="py-20">
                <div className="max-w-4xl mx-auto px-4">
                    <Link
                        to="/blog"
                        className="inline-flex items-center gap-2 text-accent hover:text-primary transition-colors mb-8"
                    >
                        <ArrowLeft size={20} />
                        Back to Blog
                    </Link>

                    <header className="mb-12 space-y-6">
                        <div className="inline-block px-4 py-1 rounded-full bg-accent/10 text-accent text-sm font-semibold">
                            {post.category}
                        </div>

                        <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                            {post.title}
                        </h1>

                        <div className="flex items-center gap-6 text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <Calendar size={18} />
                                <span>{new Date(post.date).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock size={18} />
                                <span>{post.readTime}</span>
                            </div>
                            <button
                                onClick={handleShare}
                                className="flex items-center gap-2 hover:text-accent transition-colors"
                            >
                                <Share2 size={18} />
                                Share
                            </button>
                        </div>
                    </header>

                    <div className="h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl mb-12 flex items-center justify-center">
                        <p className="text-muted-foreground">Featured Image Placeholder</p>
                    </div>

                    <div
                        className="prose prose-lg max-w-none dark:prose-invert
              prose-headings:text-foreground prose-headings:font-bold
              prose-p:text-muted-foreground prose-p:leading-relaxed
              prose-a:text-accent prose-a:no-underline hover:prose-a:underline
              prose-strong:text-foreground
              prose-code:text-accent prose-code:bg-muted prose-code:px-1 prose-code:py-0.5 prose-code:rounded
              prose-pre:bg-muted prose-pre:border prose-pre:border-border"
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />

                    <div className="mt-16 pt-8 border-t border-border">
                        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                            <p className="text-muted-foreground">
                                Found this helpful? Share it with your network!
                            </p>
                            <button
                                onClick={handleShare}
                                className="btn-primary"
                            >
                                <Share2 size={18} />
                                Share Article
                            </button>
                        </div>
                    </div>
                </div>
            </article>

            <Footer />
            <BackToTop />
        </div>
    );
}
