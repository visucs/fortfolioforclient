import { useEffect, useRef } from "react";

/**
 * Mouse-follow spotlight glow for the hero section.
 * Pass a ref to the container the spotlight should track.
 */
const SpotlightCursor = ({ containerRef }: { containerRef: React.RefObject<HTMLElement> }) => {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const dot = dotRef.current;
    if (!container || !dot) return;

    const onMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      dot.style.transform = `translate3d(${x - 250}px, ${y - 250}px, 0)`;
      dot.style.opacity = "1";
    };
    const onLeave = () => {
      dot.style.opacity = "0";
    };

    container.addEventListener("mousemove", onMove);
    container.addEventListener("mouseleave", onLeave);
    return () => {
      container.removeEventListener("mousemove", onMove);
      container.removeEventListener("mouseleave", onLeave);
    };
  }, [containerRef]);

  return (
    <div
      ref={dotRef}
      aria-hidden
      className="pointer-events-none absolute left-0 top-0 h-[500px] w-[500px] rounded-full opacity-0 transition-opacity duration-300"
      style={{
        background:
          "radial-gradient(circle, hsl(var(--primary) / 0.18) 0%, hsl(var(--primary) / 0.05) 35%, transparent 70%)",
        filter: "blur(20px)",
      }}
    />
  );
};

export default SpotlightCursor;
