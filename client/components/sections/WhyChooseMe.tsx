import { Zap, Code2, Eye, Smartphone, MessageSquare, TrendingUp } from "lucide-react";

const reasons = [
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Quick turnaround without compromising on quality and attention to detail.",
  },
  {
    icon: Code2,
    title: "Clean Code",
    description: "Well-structured, maintainable code that's easy to update and scale.",
  },
  {
    icon: Eye,
    title: "SEO-Friendly",
    description: "Optimized websites that rank well in search engines and drive organic traffic.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description: "Responsive designs that look perfect on all devices and screen sizes.",
  },
  {
    icon: MessageSquare,
    title: "Clear Communication",
    description: "Regular updates and transparent collaboration throughout the project.",
  },
  {
    icon: TrendingUp,
    title: "Business Focus",
    description: "Solutions designed to achieve your business goals and drive measurable results.",
  },
];

export function WhyChooseMe() {
  return (
    <section id="why-choose" className="py-20">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="section-title">Why Choose Me</h2>
          <p className="section-subtitle">
            What sets me apart in delivering exceptional web development
            solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="flex gap-4 p-6 rounded-lg border border-border bg-card hover:border-accent hover:bg-muted/30 transition-all duration-300"
              >
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10">
                    <Icon size={24} className="text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">{reason.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
