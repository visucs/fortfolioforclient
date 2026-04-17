import { motion } from "framer-motion";
import {
  Atom,
  Boxes,
  Cloud,
  Code2,
  Container,
  Database,
  GitBranch,
  Layers,
  Server,
  Wind,
} from "lucide-react";

const categories = [
  {
    title: "Frontend",
    items: [
      { name: "React", icon: Atom },
      { name: "TypeScript", icon: Code2 },
      { name: "JavaScript", icon: Code2 },
      { name: "TailwindCSS", icon: Wind },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: Server },
      { name: "Express", icon: Layers },
      { name: "MongoDB", icon: Database },
      { name: "PostgreSQL", icon: Database },
    ],
  },
  {
    title: "Tools & DevOps",
    items: [
      { name: "Git", icon: GitBranch },
      { name: "Docker", icon: Container },
      { name: "AWS", icon: Cloud },
      { name: "Vite", icon: Boxes },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="relative py-28 md:py-36">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 max-w-2xl"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">Skills</p>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">
            Tech Stack <span className="text-gradient">& Skills</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            The tools I reach for when building polished, production-ready products.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: ci * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-2xl glass-strong p-6"
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-display text-xl font-semibold">{cat.title}</h3>
                <span className="text-xs text-muted-foreground">0{ci + 1}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: ci * 0.1 + i * 0.05 }}
                    whileHover={{ y: -3 }}
                    className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm font-medium transition-smooth hover:border-primary/40 hover:bg-primary/10 hover:shadow-glow"
                  >
                    <item.icon className="h-4 w-4 text-primary transition-transform group-hover:scale-110" />
                    {item.name}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
