import { Download, MapPin, Mail, Briefcase, GraduationCap, Award, Code2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

export default function Resume() {
    const experiences = [
        {
            title: "Senior Full-Stack Developer",
            company: "Freelance (Upwork)",
            period: "2020 - Present",
            description: "Building custom web applications for startups and businesses worldwide. Specialized in React, TypeScript, and modern web technologies.",
            achievements: [
                "Completed 50+ projects with 98% client satisfaction",
                "Built e-commerce platforms processing $100K+ monthly",
                "Developed SaaS dashboards serving 10K+ users",
            ],
        },
        {
            title: "Frontend Developer",
            company: "Tech Solutions Inc.",
            period: "2018 - 2020",
            description: "Developed responsive web applications and collaborated with design teams to create exceptional user experiences.",
            achievements: [
                "Led frontend architecture for 5+ major projects",
                "Improved page load times by 60% through optimization",
                "Mentored 3 junior developers",
            ],
        },
    ];

    const skills = [
        { category: "Frontend", items: ["React", "TypeScript", "Next.js", "Tailwind CSS", "HTML/CSS"] },
        { category: "Backend", items: ["Node.js", "Express", "PostgreSQL", "MongoDB", "REST APIs"] },
        { category: "Tools", items: ["Git", "Docker", "Webpack", "Vite", "GitHub Actions"] },
        { category: "Design", items: ["Figma", "Responsive Design", "UI/UX", "Accessibility", "SEO"] },
    ];

    const education = [
        {
            degree: "Bachelor of Science in Computer Science",
            school: "Tech University",
            year: "2018",
        },
    ];

    const certifications = [
        "AWS Certified Developer - Associate",
        "Google Analytics Individual Qualification",
        "freeCodeCamp Full Stack Certification",
    ];

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <main className="py-12">
                <div className="max-w-4xl mx-auto px-4">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <div className="flex justify-center mb-4">
                            <img
                                src="/logo.png"
                                alt="biprod logo"
                                className="h-16 w-auto"
                            />
                        </div>
                        <h1 className="text-4xl font-bold text-foreground mb-4">Resume</h1>
                        <p className="text-muted-foreground mb-6">
                            Freelance Full-Stack Developer | React & TypeScript Specialist
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <MapPin size={16} />
                                <span>Remote</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail size={16} />
                                <a href="mailto:bi.your.product@gmail.com" className="text-accent hover:text-primary">
                                    bi.your.product@gmail.com
                                </a>
                            </div>
                        </div>
                        <button className="btn-primary mt-6">
                            <Download size={18} />
                            Download PDF
                        </button>
                    </div>

                    {/* Summary */}
                    <section className="mb-12 bg-card p-6 rounded-xl border border-border">
                        <h2 className="text-2xl font-bold text-foreground mb-4">Professional Summary</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Results-driven Full-Stack Developer with 5+ years of experience building scalable web applications.
                            Specialized in React ecosystem with a strong focus on TypeScript, performance optimization, and user experience.
                            Proven track record of delivering high-quality projects for startups and businesses worldwide through Upwork,
                            maintaining a 98% client satisfaction rate with 50+ completed projects.
                        </p>
                    </section>

                    {/* Experience */}
                    <section className="mb-12">
                        <div className="flex items-center gap-3 mb-6">
                            <Briefcase className="text-accent" size={24} />
                            <h2 className="text-2xl font-bold text-foreground">Experience</h2>
                        </div>
                        <div className="space-y-8">
                            {experiences.map((exp, index) => (
                                <div key={index} className="bg-card p-6 rounded-xl border border-border">
                                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                                        <div>
                                            <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
                                            <p className="text-accent font-medium">{exp.company}</p>
                                        </div>
                                        <span className="text-muted-foreground text-sm mt-2 md:mt-0">{exp.period}</span>
                                    </div>
                                    <p className="text-muted-foreground mb-4">{exp.description}</p>
                                    <ul className="space-y-2">
                                        {exp.achievements.map((achievement, i) => (
                                            <li key={i} className="flex items-start gap-2 text-foreground">
                                                <span className="text-accent mt-1">▸</span>
                                                <span>{achievement}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Skills */}
                    <section className="mb-12">
                        <div className="flex items-center gap-3 mb-6">
                            <Code2 className="text-accent" size={24} />
                            <h2 className="text-2xl font-bold text-foreground">Technical Skills</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {skills.map((skillSet, index) => (
                                <div key={index} className="bg-card p-6 rounded-xl border border-border">
                                    <h3 className="font-semibold text-foreground mb-3">{skillSet.category}</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {skillSet.items.map((skill, i) => (
                                            <span
                                                key={i}
                                                className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Education */}
                    <section className="mb-12">
                        <div className="flex items-center gap-3 mb-6">
                            <GraduationCap className="text-accent" size={24} />
                            <h2 className="text-2xl font-bold text-foreground">Education</h2>
                        </div>
                        {education.map((edu, index) => (
                            <div key={index} className="bg-card p-6 rounded-xl border border-border">
                                <h3 className="text-lg font-semibold text-foreground">{edu.degree}</h3>
                                <p className="text-accent">{edu.school}</p>
                                <p className="text-muted-foreground text-sm">{edu.year}</p>
                            </div>
                        ))}
                    </section>

                    {/* Certifications */}
                    <section className="mb-12">
                        <div className="flex items-center gap-3 mb-6">
                            <Award className="text-accent" size={24} />
                            <h2 className="text-2xl font-bold text-foreground">Certifications</h2>
                        </div>
                        <div className="bg-card p-6 rounded-xl border border-border">
                            <ul className="space-y-3">
                                {certifications.map((cert, index) => (
                                    <li key={index} className="flex items-center gap-3">
                                        <div className="w-2 h-2 bg-accent rounded-full" />
                                        <span className="text-foreground">{cert}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>
                </div>
            </main>

            <Footer />
            <BackToTop />
        </div>
    );
}
