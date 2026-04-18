import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useScrollDirection } from "@/hooks/useScrollDirection";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const { direction, scrollY } = useScrollDirection();
  const [open, setOpen] = useState(false);
  const hidden = direction === "down" && scrollY > 120;
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
      >
        <nav
          className={`glass-strong flex w-full max-w-6xl items-center justify-between rounded-2xl px-5 py-3 transition-shadow ${
            scrollY > 20 ? "shadow-card" : ""
          }`}
        >
          <a href="#home" className="group flex items-center gap-2">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary font-display text-sm font-bold text-primary-foreground shadow-glow">
              VK
              <span className="absolute inset-0 rounded-xl bg-gradient-primary opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-70" />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              Vishal<span className="text-primary">.</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active === l.href ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active === l.href && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-white/5 ring-1 ring-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Button asChild size="sm" className="rounded-full bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90">
              <a href="#contact">Hire Me</a>
            </Button>
          </div>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" aria-label="Open menu" className="rounded-full">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="glass-strong border-l-white/10 bg-background/80">
              <SheetTitle className="font-display">Menu</SheetTitle>
              <ul className="mt-8 flex flex-col gap-2">
                {links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-4 py-3 text-base font-medium transition-colors hover:bg-white/5"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
                <li className="mt-4">
                  <Button
                    asChild
                    className="w-full rounded-full bg-gradient-primary text-primary-foreground shadow-glow"
                    onClick={() => setOpen(false)}
                  >
                    <a href="#contact">Hire Me</a>
                  </Button>
                </li>
              </ul>
            </SheetContent>
          </Sheet>
        </nav>
      </motion.header>
    </AnimatePresence>
  );
};

export default Navbar;
