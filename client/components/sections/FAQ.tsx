import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
    {
        question: "What services do you offer?",
        answer:
            "I specialize in building modern web applications using React, TypeScript, and Next.js. My services include custom website development, landing pages, e-commerce platforms, SaaS dashboards, performance optimization, and ongoing maintenance and support.",
    },
    {
        question: "How long does a typical project take?",
        answer:
            "Project timelines vary based on complexity. A simple landing page typically takes 1-2 weeks, a business website 3-4 weeks, and a full custom web application 6-12 weeks. I provide detailed timeline estimates during our initial consultation.",
    },
    {
        question: "What is your development process?",
        answer:
            "I follow an agile development approach: (1) Discovery & Planning - understanding your requirements, (2) Design & Prototyping - creating mockups and getting feedback, (3) Development - building with regular updates, (4) Testing & QA - ensuring everything works perfectly, (5) Launch & Support - deployment and ongoing maintenance.",
    },
    {
        question: "Do you provide ongoing support after launch?",
        answer:
            "Yes! I offer various support packages including bug fixes, content updates, performance monitoring, and feature enhancements. I'm committed to long-term client relationships and ensuring your website continues to perform optimally.",
    },
    {
        question: "What are your rates?",
        answer:
            "My rates vary based on project scope and complexity. I offer both hourly rates and fixed-price packages. Contact me for a detailed quote tailored to your specific needs. I'm transparent about pricing and believe in delivering exceptional value.",
    },
    {
        question: "Can you work with my existing website?",
        answer:
            "Absolutely! I can enhance, redesign, or migrate your existing website. Whether it's improving performance, adding new features, or modernizing the technology stack, I have experience working with various platforms and frameworks.",
    },
    {
        question: "How do we communicate during the project?",
        answer:
            "I maintain clear and frequent communication throughout projects. We'll have regular check-ins via video calls, use project management tools for tracking progress, and I'm available via email, Upwork messaging, or WhatsApp for quick questions.",
    },
    {
        question: "What makes you different from other developers?",
        answer:
            "I combine technical expertise with a deep understanding of business goals. I don't just write code - I build solutions that drive results. My focus on clean, maintainable code, performance optimization, and user experience sets me apart. Plus, I pride myself on transparent communication and meeting deadlines.",
    },
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="py-20 bg-card">
            <div className="section-container">
                <div className="text-center mb-16">
                    <h2 className="section-title">Frequently Asked Questions</h2>
                    <p className="section-subtitle">
                        Find answers to common questions about working with me
                    </p>
                </div>

                <div className="max-w-3xl mx-auto space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="bg-background rounded-lg border border-border overflow-hidden transition-all duration-300"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-muted/50 transition-colors"
                            >
                                <span className="font-semibold text-foreground pr-4">
                                    {faq.question}
                                </span>
                                <ChevronDown
                                    size={20}
                                    className={`text-accent flex-shrink-0 transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""
                                        }`}
                                />
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-300 ${openIndex === index ? "max-h-96" : "max-h-0"
                                    }`}
                            >
                                <div className="px-6 pb-4 text-muted-foreground leading-relaxed">
                                    {faq.answer}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
