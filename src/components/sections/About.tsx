import { motion, useMotionValue, useSpring, useTransform, type Variants } from "framer-motion";
import { GraduationCap, Rocket, GitPullRequest } from "lucide-react";
import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import profileImg from "@/assets/vishal-profile.jpg";

const stats = [
  { icon: GraduationCap, label: "Experience", value: "Fresher" },
  { icon: Rocket, label: "Projects Built", value: "20+" },
  { icon: GitPullRequest, label: "Contributions", value: "10+" },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

const About = () => {
  const tiltRef = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 150, damping: 18, mass: 0.4 });
  const sy = useSpring(py, { stiffness: 150, damping: 18, mass: 0.4 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-12, 12]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [10, -10]);
  const imgX = useTransform(sx, [-0.5, 0.5], [-12, 12]);
  const imgY = useTransform(sy, [-0.5, 0.5], [-12, 12]);

  // Specular highlight — raw cursor position (in %) for snappy tracking
  const hx = useMotionValue(50);
  const hy = useMotionValue(50);
  const hxs = useSpring(hx, { stiffness: 220, damping: 22, mass: 0.3 });
  const hys = useSpring(hy, { stiffness: 220, damping: 22, mass: 0.3 });
  const glareOpacity = useMotionValue(0);
  const glareOpacitySpring = useSpring(glareOpacity, { stiffness: 180, damping: 22 });
  const glareBackground = useTransform(
    [hxs, hys] as const,
    ([x, y]) =>
      `radial-gradient(circle at ${x}% ${y}%, hsl(var(--primary) / 0.55) 0%, hsl(var(--primary) / 0.18) 22%, transparent 55%)`
  );
  const glareScreenOpacity = useTransform(glareOpacitySpring, (v) => v * 0.45);

  const handleMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    px.set(nx - 0.5);
    py.set(ny - 0.5);
    hx.set(nx * 100);
    hy.set(ny * 100);
    glareOpacity.set(1);
  };

  const handleLeave = () => {
    px.set(0);
    py.set(0);
    glareOpacity.set(0);
  };

  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="mb-14 max-w-2xl"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">About</p>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">
            Crafting digital products with <span className="text-gradient">obsessive detail</span>
          </h2>
        </motion.div>

        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Profile image with glowing ring + parallax tilt */}
          <motion.div
            ref={tiltRef}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ rotateX, rotateY, transformPerspective: 1000, transformStyle: "preserve-3d" }}
            className="relative mx-auto aspect-square w-full max-w-md will-change-transform"
          >
            <div className="absolute -inset-6 rounded-full bg-gradient-primary opacity-30 blur-3xl animate-pulse-glow" />
            <div className="absolute inset-0 rounded-full border border-primary/40 glow-ring" />
            <div className="absolute inset-3 overflow-hidden rounded-full glass-strong">
              <motion.img
                src={profileImg}
                alt="Vishal Kumar — full-stack developer portrait"
                className="h-full w-full object-cover"
                style={{ x: imgX, y: imgY, scale: 1.08 }}
                loading="lazy"
              />
              {/* Specular highlight overlay — soft warm glow */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0 mix-blend-soft-light"
                style={{ background: glareBackground, opacity: glareOpacitySpring }}
              />
              {/* Brighter screen-blend pass for the actual specular hotspot */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0 mix-blend-screen"
                style={{ background: glareBackground, opacity: glareScreenOpacity }}
              />
            </div>
            {/* Floating tag */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              style={{ transform: "translateZ(40px)" }}
              className="absolute bottom-6 -right-2 glass-strong rounded-full px-4 py-2 text-xs font-medium shadow-card"
            >
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-primary shadow-glow" />
              Open to work
            </motion.div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
          >
            <h3 className="font-display text-2xl font-semibold sm:text-3xl">
              I'm Vishal Kumar — a full-stack developer who loves turning ideas into real products.
            </h3>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              I work across the full stack — React, Next.js, Node.js, MongoDB — and I'm studying Computer
              Science with an AI specialisation. I care about writing clean code, building fast interfaces,
              and creating software that actually solves problems.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              My goal is to build startups and products that make a real difference. I'm always learning,
              always building, and always looking for the next problem worth solving.
            </p>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid gap-5 sm:grid-cols-3">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl glass-strong p-6 transition-smooth hover:shadow-card-hover"
            >
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-primary opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30" />
              <div className="relative flex items-start justify-between">
                <div>
                  <div className="font-display text-4xl font-bold text-gradient-primary">{s.value}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10">
                  <s.icon className="h-5 w-5 text-primary" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
