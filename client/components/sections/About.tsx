import { CheckCircle, Heart, Zap, Target } from "lucide-react";

export function About() {
  const skills = [
    "HTML & CSS",
    "JavaScript & TypeScript",
    "React & Next.js",
    "Tailwind CSS",
    "Node.js & Express",
    "PostgreSQL & MongoDB",
    "Performance Optimization",
    "SEO Implementation",
    "Responsive Design",
    "UI/UX Design",
    "Git & CI/CD",
    "API Development",
  ];

  const values = [
    {
      icon: Heart,
      title: "User-Centric Design",
      description: "Every line of code serves the end user's needs and experience.",
    },
    {
      icon: Zap,
      title: "Performance First",
      description: "Fast, optimized applications that delight users on any device.",
    },
    {
      icon: Target,
      title: "Business Impact",
      description: "Solutions that solve problems and drive measurable results.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-card">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="space-y-6">
              <div>
                <h2 className="section-title mb-4">About Me</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Hi! I'm a passionate full-stack developer who loves turning ideas into reality through clean,
                  efficient code. With 5+ years of experience, I've had the privilege of helping startups
                  and established businesses build digital products that users love.
                </p>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                What drives me? The satisfaction of solving complex problems with simple, elegant solutions.
                I believe great software isn't just about writing code—it's about understanding business goals,
                user needs, and crafting experiences that make a real difference.
              </p>

              <div className="pt-4">
                <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <Heart size={20} className="text-accent" />
                  My Development Philosophy
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-medium text-foreground">Clean, maintainable code</span>
                      <p className="text-sm text-muted-foreground">Write code that others (and future you) will thank you for</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-medium text-foreground">Transparent communication</span>
                      <p className="text-sm text-muted-foreground">Keep clients informed every step of the way</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-medium text-foreground">Continuous learning</span>
                      <p className="text-sm text-muted-foreground">Technology evolves, and so should we</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* Core Values */}
            <div>
              <h3 className="font-semibold text-lg mb-4">What I Stand For</h3>
              <div className="space-y-4">
                {values.map((value, index) => {
                  const Icon = value.icon;
                  return (
                    <div key={index} className="flex gap-4 p-4 rounded-lg bg-background border border-border hover:border-accent transition-colors">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <Icon size={20} className="text-accent" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">{value.title}</h4>
                        <p className="text-sm text-muted-foreground">{value.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Skills */}
            <div className="bg-muted/50 rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-6">Skills & Technologies</h3>
              <div className="grid grid-cols-2 gap-3">
                {skills.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3 p-3 rounded-lg bg-background hover:bg-card transition-colors border border-border group"
                  >
                    <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0 group-hover:scale-125 transition-transform" />
                    <span className="text-sm font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
