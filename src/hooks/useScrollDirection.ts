import { useEffect, useState } from "react";

export function useScrollDirection() {
  const [direction, setDirection] = useState<"up" | "down">("up");
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;

    const update = () => {
      const current = window.scrollY;
      if (Math.abs(current - last) > 6) {
        setDirection(current > last ? "down" : "up");
        last = current;
      }
      setScrollY(current);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return { direction, scrollY };
}
