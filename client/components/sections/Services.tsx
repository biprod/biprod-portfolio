import { Zap, Layout, Rocket, Globe, Code, Palette } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Website Design",
    description:
      "Beautiful, modern designs that capture your brand identity and engage your audience effectively.",
  },
  {
    icon: Code,
    title: "Website Development",
    description:
      "Robust, scalable websites built with cutting-edge technologies and best practices.",
  },
  {
    icon: Rocket,
    title: "Landing Pages",
    description:
      "High-converting landing pages designed to maximize leads and sales for your business.",
  },
  {
    icon: Globe,
    title: "Portfolio Websites",
    description:
      "Stunning portfolio sites that showcase your work and attract potential clients.",
  },
  {
    icon: Layout,
    title: "Business Websites",
    description:
      "Professional business websites that establish credibility and drive customer engagement.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description:
      "Lightning-fast websites optimized for speed, SEO, and user experience.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="section-title">Services</h2>
          <p className="section-subtitle">
            Comprehensive web development solutions tailored to your business
            needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group p-8 rounded-xl border border-border bg-card hover:border-accent hover:shadow-lg transition-all duration-300"
              >
                <div className="mb-6">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 group-hover:bg-accent/20 flex items-center justify-center transition-colors">
                    <Icon size={24} className="text-accent" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
