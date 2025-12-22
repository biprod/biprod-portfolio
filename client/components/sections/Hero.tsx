import { ArrowRight, Code2 } from "lucide-react";

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full mb-6">
                <Code2 size={16} className="text-accent" />
                <span className="text-sm font-semibold text-accent">
                  Web Development Specialist
                </span>
              </div>
              <h1 className="section-title leading-tight">
                I Build High-Converting Websites for Businesses
              </h1>
              <p className="text-lg text-muted-foreground mt-6 max-w-xl leading-relaxed">
                From responsive designs to performant React applications, I help
                startups and small businesses establish a powerful online
                presence that drives real results.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://www.upwork.com/freelancers/~a1e82b926c34b478"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary justify-center sm:justify-start"
              >
                Hire Me on Upwork
                <ArrowRight size={18} className="ml-2" />
              </a>
              <button
                onClick={() => {
                  document
                    .getElementById("portfolio")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-secondary justify-center sm:justify-start"
              >
                View My Work
              </button>
            </div>

            <div className="flex flex-wrap gap-6 pt-4">
              <div>
                <p className="text-2xl font-bold text-primary">50+</p>
                <p className="text-muted-foreground">Projects Completed</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">98%</p>
                <p className="text-muted-foreground">Client Satisfaction</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">5+</p>
                <p className="text-muted-foreground">Years Experience</p>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl" />
              <div className="absolute inset-8 bg-gradient-to-br from-accent/30 to-primary/30 rounded-2xl transform -rotate-6" />
              <div className="absolute inset-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center">
                <div className="text-center text-white space-y-4">
                  <Code2 size={64} className="mx-auto" />
                  <p className="text-xl font-semibold">Web Development</p>
                  <p className="text-sm opacity-90">
                    React • TypeScript • Tailwind CSS
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
