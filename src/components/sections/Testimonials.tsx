import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Alex shipped a polished product in half the time we expected. His attention to motion and detail is unmatched.",
    name: "Sarah Chen",
    role: "Founder, Northwind Labs",
    initials: "SC",
  },
  {
    quote:
      "Rare combination of strong engineering instincts and serious design taste. Made our app feel premium overnight.",
    name: "Marcus Lee",
    role: "Head of Product, Orbital",
    initials: "ML",
  },
  {
    quote:
      "From API to pixel — Alex owned the full stack and delivered with calm confidence. Highly recommended.",
    name: "Priya Raman",
    role: "CTO, Lumen Studio",
    initials: "PR",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="relative py-28 md:py-36">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 max-w-2xl"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">Kind Words</p>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">
            What people <span className="text-gradient">say</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col rounded-2xl glass-strong p-6 transition-smooth hover:shadow-card-hover"
            >
              <Quote className="h-8 w-8 text-primary opacity-40" />
              <p className="mt-4 flex-1 text-base leading-relaxed text-foreground/90">"{t.quote}"</p>
              <div className="mt-6 flex items-center gap-3 border-t border-white/5 pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-primary text-sm font-bold text-primary-foreground shadow-glow">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
