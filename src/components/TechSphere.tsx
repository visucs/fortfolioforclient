import { useEffect, useRef, useState } from "react";
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiPython,
  SiPostgresql,
  SiMongodb,
  SiDocker,
  SiKubernetes,
  SiGooglecloud,
  SiVercel,
  SiNextdotjs,
  SiTailwindcss,
  SiGit,
  SiGithub,
  SiFigma,
  SiRedis,
  SiGraphql,
  SiFirebase,
  SiVuedotjs,
  SiAngular,
  SiRust,
  SiGo,
  SiCplusplus,
  SiNvidia,
  SiSupabase,
  SiPrisma,
  SiNetlify,
  SiExpress,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";

type TechItem = {
  Icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
  label: string;
};

const TECHS: TechItem[] = [
  { Icon: SiReact, color: "#61DAFB", label: "React" },
  { Icon: SiTypescript, color: "#3178C6", label: "TypeScript" },
  { Icon: SiJavascript, color: "#F7DF1E", label: "JavaScript" },
  { Icon: SiNodedotjs, color: "#3C873A", label: "Node.js" },
  { Icon: SiPython, color: "#3776AB", label: "Python" },
  { Icon: SiPostgresql, color: "#4169E1", label: "PostgreSQL" },
  { Icon: SiMongodb, color: "#47A248", label: "MongoDB" },
  { Icon: SiDocker, color: "#2496ED", label: "Docker" },
  { Icon: SiKubernetes, color: "#326CE5", label: "Kubernetes" },
  { Icon: FaAws, color: "#FF9900", label: "AWS" },
  { Icon: SiGooglecloud, color: "#4285F4", label: "GCP" },
  { Icon: SiVercel, color: "#FFFFFF", label: "Vercel" },
  { Icon: SiNextdotjs, color: "#FFFFFF", label: "Next.js" },
  { Icon: SiTailwindcss, color: "#38BDF8", label: "Tailwind" },
  { Icon: SiGit, color: "#F05032", label: "Git" },
  { Icon: SiGithub, color: "#FFFFFF", label: "GitHub" },
  { Icon: SiFigma, color: "#F24E1E", label: "Figma" },
  { Icon: SiRedis, color: "#DC382D", label: "Redis" },
  { Icon: SiGraphql, color: "#E10098", label: "GraphQL" },
  { Icon: SiFirebase, color: "#FFCA28", label: "Firebase" },
  { Icon: SiVuedotjs, color: "#42B883", label: "Vue" },
  { Icon: SiAngular, color: "#DD0031", label: "Angular" },
  { Icon: SiRust, color: "#DEA584", label: "Rust" },
  { Icon: SiGo, color: "#00ADD8", label: "Go" },
  { Icon: SiCplusplus, color: "#00599C", label: "C++" },
  { Icon: SiNvidia, color: "#76B900", label: "NVIDIA" },
  { Icon: SiSupabase, color: "#3ECF8E", label: "Supabase" },
  { Icon: SiPrisma, color: "#FFFFFF", label: "Prisma" },
  { Icon: SiNetlify, color: "#00C7B7", label: "Netlify" },
  { Icon: SiExpress, color: "#FFFFFF", label: "Express" },
];

// Distribute N points evenly on a unit sphere using the Fibonacci lattice
const fibonacciSphere = (n: number) => {
  const points: { x: number; y: number; z: number }[] = [];
  const phi = Math.PI * (Math.sqrt(5) - 1); // golden angle
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2; // 1 -> -1
    const radius = Math.sqrt(1 - y * y);
    const theta = phi * i;
    const x = Math.cos(theta) * radius;
    const z = Math.sin(theta) * radius;
    points.push({ x, y, z });
  }
  return points;
};

interface TechSphereProps {
  size?: number;
  autoSpeed?: number; // radians per frame
}

const TechSphere = ({ size = 420, autoSpeed = 0.0035 }: TechSphereProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const basePoints = useRef(fibonacciSphere(TECHS.length));

  // Rotation state stored in refs to avoid re-renders inside RAF
  const rotation = useRef({ x: -0.2, y: 0 });
  const velocity = useRef({ x: 0, y: autoSpeed });
  const dragging = useRef(false);
  const lastPointer = useRef({ x: 0, y: 0 });

  const [, forceTick] = useState(0);

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      if (!dragging.current) {
        // Apply inertia / autorotate
        rotation.current.x += velocity.current.x;
        rotation.current.y += velocity.current.y;

        // Friction toward auto speed
        velocity.current.x *= 0.95;
        const targetY = autoSpeed;
        velocity.current.y += (targetY - velocity.current.y) * 0.04;
      }
      forceTick((n) => (n + 1) % 1000000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [autoSpeed]);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    lastPointer.current = { x: e.clientX, y: e.clientY };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const dx = e.clientX - lastPointer.current.x;
    const dy = e.clientY - lastPointer.current.y;
    lastPointer.current = { x: e.clientX, y: e.clientY };
    const sensitivity = 0.005;
    rotation.current.y += dx * sensitivity;
    rotation.current.x += -dy * sensitivity;
    velocity.current.y = dx * sensitivity;
    velocity.current.x = -dy * sensitivity;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    dragging.current = false;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const radius = size / 2 - 28;
  const cx = Math.cos(rotation.current.x);
  const sx = Math.sin(rotation.current.x);
  const cy = Math.cos(rotation.current.y);
  const sy = Math.sin(rotation.current.y);

  return (
    <div
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="relative mx-auto touch-none select-none"
      style={{ width: size, height: size, cursor: dragging.current ? "grabbing" : "grab" }}
      aria-label="Interactive tech stack sphere — drag to rotate"
      role="img"
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute inset-8 rounded-full bg-gradient-primary opacity-20 blur-3xl"
        aria-hidden
      />
      {/* Faint sphere outline */}
      <div
        className="pointer-events-none absolute inset-6 rounded-full border border-primary/15"
        aria-hidden
      />

      {basePoints.current.map((p, i) => {
        // Rotate around Y then X
        const x1 = p.x * cy + p.z * sy;
        const z1 = -p.x * sy + p.z * cy;
        const y2 = p.y * cx - z1 * sx;
        const z2 = p.y * sx + z1 * cx;

        // Perspective projection
        const perspective = 2.4;
        const scale = perspective / (perspective - z2);
        const screenX = x1 * radius * scale;
        const screenY = y2 * radius * scale;

        const depth = (z2 + 1) / 2; // 0 (back) -> 1 (front)
        const opacity = 0.25 + depth * 0.75;
        const iconSize = 20 + depth * 22;

        const tech = TECHS[i];
        return (
          <div
            key={tech.label}
            className="pointer-events-none absolute left-1/2 top-1/2 flex items-center justify-center"
            style={{
              transform: `translate3d(${screenX}px, ${screenY}px, 0) translate(-50%, -50%)`,
              opacity,
              filter: `blur(${(1 - depth) * 0.6}px)`,
              zIndex: Math.round(depth * 100),
              transition: dragging.current ? "none" : "filter 120ms linear",
            }}
            title={tech.label}
          >
            <tech.Icon
              className="drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]"
              style={{
                color: tech.color,
                width: iconSize,
                height: iconSize,
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

export default TechSphere;
