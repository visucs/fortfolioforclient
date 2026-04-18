import { Github, Linkedin, Mail } from "lucide-react";

// Custom X (Twitter) icon component
const XIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const socials = [
  { icon: Github, href: "https://github.com/visucs", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/vishal-kumar-123b09276/", label: "LinkedIn" },
  { icon: XIcon, href: "https://x.com/visu9294", label: "X" },
  { icon: Mail, href: "mailto:krvisuji92@gmail.com", label: "Email" },
];

const Footer = () => {
  return (
    <footer className="relative border-t border-white/5 py-12">
      <div className="container flex flex-col items-center gap-6 text-center">
        <a href="#home" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary font-display text-sm font-bold text-primary-foreground shadow-glow">
            VK
          </span>
          <span className="font-display text-lg font-semibold">
            Vishal Kumar<span className="text-primary">.</span>
          </span>
        </a>

        <ul className="flex items-center gap-2">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                aria-label={s.label}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-muted-foreground transition-smooth hover:border-primary/40 hover:bg-primary/10 hover:text-primary hover:shadow-glow"
              >
                <s.icon className="h-4 w-4" />
              </a>
            </li>
          ))}
        </ul>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Vishal Kumar. Crafted with care.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
