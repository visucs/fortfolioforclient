
# Alex Johnson — Premium Developer Portfolio

A dark, award-worthy single-page portfolio with glassmorphism, smooth scroll, and rich motion. Built with React + Vite + Tailwind + Framer Motion + Lucide.

## Design System
- **Background:** Near-black `#0a0a0a` with subtle radial gradients
- **Accent:** Electric blue `#4F8EF7` as primary, neon purple `#7C3AED` as secondary accent
- **Typography:** Syne (headings, bold/expressive) + DM Sans (body) via Google Fonts
- **Surfaces:** Glass cards (white/5 bg, white/10 border, backdrop-blur-xl)
- **Effects:** Soft accent glows, gradient text on key headlines, grain/noise overlay
- All tokens added to `index.css` + `tailwind.config.ts` (HSL based)

## Sections (single page, smooth-scroll IDs)

1. **Loading Screen** — Initial fade-out overlay with animated "AJ" monogram and progress bar
2. **Navbar** — Sticky, glass blur, logo "AJ" left, links right (Home/About/Skills/Projects/Contact), hides on scroll-down / shows on scroll-up, mobile slide-in drawer (Sheet)
3. **Hero** — Spotlight cursor glow, animated grid + aurora gradient bg, big headline "Hi, I'm Alex Johnson", typed cycling roles, one-line bio, CTAs ("View My Work" / "Download Resume"), abstract animated 3D-feel orb on the right (CSS gradient blobs + float)
4. **About** — Split layout: glowing-ring profile image left, bio right, 3 stat cards below (2+ Years, 20+ Projects, 10+ Clients) with Lucide icons
5. **Skills** — "Tech Stack & Skills" with 3 categories (Frontend / Backend / Tools & DevOps), each tech as a glowing glass pill with icon and hover lift+glow
6. **Projects** — 3 featured project cards (thumbnail, title, description, tech tags, Live Demo + GitHub buttons), hover lift with accent glow shadow, "View All Projects" CTA
7. **Testimonials** — 3 glass quote cards in responsive grid with avatar, name, role
8. **Contact** — Split: contact info with icons (Email, LinkedIn, GitHub, Twitter) left, glass contact form (Name/Email/Message + Send) right with toast feedback
9. **Footer** — Centered name, copyright, social icon links

## Animations
- Framer Motion scroll-triggered fade/slide-up on every section
- Hover lift + glow on cards & buttons
- Mouse-follow spotlight in hero
- Typed text effect (custom hook, no extra dep)
- Navbar auto hide/show on scroll direction
- Initial loading screen animation

## Component Structure
```
src/
  components/
    LoadingScreen.tsx
    Navbar.tsx
    SpotlightCursor.tsx
    sections/
      Hero.tsx
      About.tsx
      Skills.tsx
      Projects.tsx
      Testimonials.tsx
      Contact.tsx
      Footer.tsx
    ui/ (existing shadcn)
  hooks/
    useTypedText.ts
    useScrollDirection.ts
  pages/Index.tsx  (composes all sections)
```

## Tech & Dependencies
- React + Vite + TypeScript (existing)
- TailwindCSS with extended dark tokens (existing)
- **framer-motion** (add)
- **lucide-react** (existing)
- shadcn components reused: Button, Input, Textarea, Sheet (mobile nav), Sonner (toasts)
- Google Fonts via `<link>` in `index.html`
- Placeholder project images from Unsplash

## Responsiveness
- Mobile-first; breakpoints at md/lg
- Hamburger Sheet drawer on mobile
- Grids collapse to single column; hero stacks; about splits to single column

## Content
Dummy data for Alex Johnson — Full Stack Developer. Resume button links to `#` placeholder. Form is non-functional (toast confirmation only) — backend can be added later.
