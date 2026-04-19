import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTypedText } from "@/hooks/useTypedText";
import SpotlightCursor from "@/components/SpotlightCursor";
import TechSphere from "@/components/TechSphere";

const Hero = () => {
  const containerRef = useRef<HTMLElement>(null);
  const typed = useTypedText({
    words: ["Full Stack Developer", "UI/UX Enthusiast", "Problem Solver"],
  });

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative isolate flex min-h-screen items-center overflow-hidden pt-32 md:pt-24"
    >
      {/* Background layers */}
      <div className="absolute inset-0 -z-10 grid-bg" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-aurora animate-aurora-shift" aria-hidden />
      <SpotlightCursor containerRef={containerRef} />

      <div className="container relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-muted-foreground"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Available for new projects
            <span className="ml-1 inline-block h-2 w-2 rounded-full bg-primary shadow-glow animate-pulse-glow" />
          </motion.div>

          <h1 className="font-display text-5xl font-bold leading-[1.05] sm:text-6xl md:text-7xl">
            Hi, I'm <span className="text-gradient">Vishal Kumar</span>
          </h1>

          <div className="mt-5 flex h-10 items-center text-2xl font-medium text-muted-foreground sm:text-3xl">
            <span className="text-foreground/90">{typed}</span>
            <span className="ml-1 inline-block h-7 w-[3px] bg-primary animate-blink" aria-hidden />
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            I craft fast, accessible, and beautifully animated web experiences — from pixel-perfect
            interfaces to scalable backend systems.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="group rounded-full bg-gradient-primary text-primary-foreground shadow-glow transition-smooth hover:shadow-glow-strong"
            >
              <a href="#projects">
                View My Work
                <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/15 bg-white/5 backdrop-blur transition-smooth hover:border-primary/50 hover:bg-white/10"
            >
              <a href="#" download>
                <Download className="mr-1 h-4 w-4" />
                Download Resume
              </a>
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-muted-foreground">
            <div>
              <div className="font-display text-2xl font-bold text-foreground">Fresher</div>
              <div className="text-xs uppercase tracking-wider">Experience</div>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <div className="font-display text-2xl font-bold text-foreground">20+</div>
              <div className="text-xs uppercase tracking-wider">Projects</div>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <div className="font-display text-2xl font-bold text-foreground">10+</div>
              <div className="text-xs uppercase tracking-wider">Contributions</div>
            </div>
          </div>
        </motion.div>

        {/* Interactive draggable tech sphere */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative mx-auto hidden w-full max-w-md lg:block"
        >
          <TechSphere size={460} />
          <p className="mt-4 text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Drag to explore my stack
          </p>
        </motion.div>
      </div>

    </section>
  );
};

export default Hero;
