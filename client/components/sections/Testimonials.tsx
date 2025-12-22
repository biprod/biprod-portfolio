import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Founder",
    company: "TechStartup Inc.",
    image: "SJ",
    text: "Outstanding work! The website exceeded our expectations and has already generated significant leads. Highly professional and easy to work with.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Marketing Director",
    company: "Global Solutions Ltd.",
    image: "MC",
    text: "The attention to detail and technical expertise were impressive. Our site is fast, beautiful, and our conversion rate has improved by 40%.",
    rating: 5,
  },
  {
    name: "Emma Rodriguez",
    role: "Business Owner",
    company: "Creative Agency",
    image: "ER",
    text: "Delivered on time, on budget, and exceeded expectations. Great communication throughout the project. Highly recommended!",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-card">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="section-title">Client Testimonials</h2>
          <p className="section-subtitle">
            What my clients say about working with me
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-background rounded-xl p-8 border border-border hover:border-accent transition-all duration-300 hover:shadow-lg"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold">
                  {testimonial.image}
                </div>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
