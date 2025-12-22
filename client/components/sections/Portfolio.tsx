import { useState } from "react";
import { ExternalLink, Code, Filter } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A fully responsive e-commerce platform with product catalog, shopping cart, and checkout functionality.",
    tech: ["React", "TypeScript", "Stripe", "Tailwind CSS"],
    category: "Full-Stack",
    link: "#",
  },
  {
    title: "SaaS Dashboard",
    description:
      "Analytics dashboard for tracking business metrics with real-time data visualization and reporting.",
    tech: ["React", "Next.js", "Recharts", "Tailwind CSS"],
    category: "Frontend",
    link: "#",
  },
  {
    title: "Corporate Website",
    description:
      "Professional corporate website with CMS integration, blog, and lead generation forms.",
    tech: ["React", "WordPress", "Tailwind CSS", "SEO"],
    category: "Web Design",
    link: "#",
  },
  {
    title: "Mobile App Landing",
    description:
      "High-converting landing page for a mobile app launch with animations and user testimonials.",
    tech: ["React", "Framer Motion", "Tailwind CSS"],
    category: "Landing Page",
    link: "#",
  },
  {
    title: "Booking System",
    description:
      "Appointment booking system with calendar integration, notifications, and payment processing.",
    tech: ["React", "Node.js", "PostgreSQL", "Stripe"],
    category: "Full-Stack",
    link: "#",
  },
  {
    title: "Agency Portfolio",
    description:
      "Creative agency portfolio showcasing projects with beautiful animations and case studies.",
    tech: ["React", "Webflow", "Tailwind CSS", "Three.js"],
    category: "Web Design",
    link: "#",
  },
];

const categories = ["All", "Full-Stack", "Frontend", "Web Design", "Landing Page"];

export function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="portfolio" className="py-20 bg-card">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            A selection of recent projects showcasing my expertise in web
            development
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Filter size={18} />
            <span className="text-sm font-semibold">Filter:</span>
          </div>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${selectedCategory === category
                  ? "bg-accent text-accent-foreground shadow-md scale-105"
                  : "bg-background border border-border text-foreground hover:border-accent hover:text-accent"
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="group bg-background rounded-xl overflow-hidden border border-border hover:border-accent transition-all duration-300 hover:shadow-lg animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-colors relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-accent/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                <div className="text-center text-muted-foreground relative z-10">
                  <Code size={40} className="mx-auto mb-2 opacity-50 group-hover:opacity-100 group-hover:text-accent transition-all" />
                  <p className="text-sm font-semibold">{project.category}</p>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  className="inline-flex items-center gap-2 text-accent hover:text-primary font-semibold transition-colors group/link"
                >
                  View Project
                  <ExternalLink size={16} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No projects found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
}
