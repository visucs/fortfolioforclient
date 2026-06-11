import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "StudyNotion",
    description:
      "A full-stack ed-tech platform where students can enroll in coding courses, track progress, and instructors can create & sell content — built with MERN stack and Razorpay payments.",
    tech: ["React", "Node.js", "MongoDB", "Express", "Razorpay", "Cloudinary"],
    image:
      "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80",
    live: "https://studynotion-one-kappa.vercel.app/",
    github: "https://github.com/visucs/studynotion",
  },
  {
    title: "Nimbus Analytics",
    description:
      "A real-time analytics dashboard with custom charting, multi-tenant auth, and a streaming data pipeline.",
    tech: ["React", "Node.js", "PostgreSQL", "Redis"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    live: "#",
    github: "#",
  },
  {
    title: "Lumen Commerce",
    description:
      "Headless commerce platform with PWA storefront, Stripe checkout, and a modular admin panel.",
    tech: ["Next.js", "TypeScript", "MongoDB", "Stripe"],
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
    live: "#",
    github: "#",
  },
  {
    title: "Atlas Chat",
    description:
      "End-to-end encrypted team chat with rich presence, threaded replies, and AI smart-reply.",
    tech: ["React", "Express", "Socket.io", "OpenAI"],
    image:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=1200&q=80",
    live: "#",
    github: "#",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative py-28 md:py-36">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-wrap items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">Work</p>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">
              Featured <span className="text-gradient">Projects</span>
            </h2>
          </div>
          <Button asChild variant="ghost" className="rounded-full text-sm hover:bg-white/5">
            <a href="#">
              View all projects
              <ArrowUpRight className="ml-1 h-4 w-4" />
            </a>
          </Button>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl glass-strong shadow-card transition-smooth hover:shadow-card-hover"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={p.image}
                  alt={`${p.title} project preview`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <div className="absolute inset-0 bg-primary/0 transition-colors duration-500 group-hover:bg-primary/10" />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-xs text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex gap-2">
                  <Button
                    asChild
                    size="sm"
                    className="rounded-full bg-gradient-primary text-primary-foreground hover:opacity-90"
                  >
                    <a href={p.live} target="_blank" rel="noreferrer">
                      <ExternalLink className="mr-1 h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="rounded-full border-white/15 bg-white/5 hover:border-primary/50 hover:bg-white/10"
                  >
                    <a href={p.github} target="_blank" rel="noreferrer">
                      <Github className="mr-1 h-3.5 w-3.5" />
                      GitHub
                    </a>
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
