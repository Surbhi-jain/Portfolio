# Surbhi Jain — Senior Backend Engineer Portfolio

A premium, cinematic developer portfolio built with Next.js 15, featuring scroll-driven animations, glassmorphism design, and production-grade architecture storytelling.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **shadcn/ui** (Button, Badge, GlassCard)
- **Framer Motion** — page transitions, hover effects, section reveals
- **GSAP + ScrollTrigger** — scroll-based storytelling, architecture flow
- **Lenis** — buttery smooth scrolling
- **React CountUp** — animated achievement counters
- **Lucide Icons** + custom brand SVGs

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Deploy

```bash
npm run build
npm start
```

Deploy to [Vercel](https://vercel.com) — zero config required. Push to GitHub and import the repo.

## Project Structure

```
src/
├── app/                  # Next.js App Router (layout, page, globals)
├── components/
│   ├── effects/          # Cursor, particles, gradients, noise
│   ├── layout/           # Navbar, loading screen, scroll progress
│   ├── providers/        # Lenis smooth scroll, page transitions
│   ├── sections/         # Hero, About, Experience, Projects, etc.
│   └── ui/               # shadcn-style reusable components
├── data/                 # Content layer (experience, projects, skills)
├── hooks/                # useScrollSpy, useGsapReveal, useMagnetic
└── lib/                  # Utils, constants, theme tokens
```

## Architecture Decisions

1. **Feature-based folders** — sections, effects, and data are isolated for scalability.
2. **Data layer separation** — all content lives in `src/data/` for easy updates without touching UI.
3. **Lazy-loaded sections** — below-the-fold sections use `next/dynamic` to reduce initial bundle.
4. **Dual animation engine** — Framer Motion for UI micro-interactions; GSAP ScrollTrigger for scroll choreography.
5. **Lenis + GSAP sync** — smooth scroll integrated with ScrollTrigger via GSAP ticker.
6. **Accessibility first** — skip link, keyboard nav, `prefers-reduced-motion` support, ARIA labels.
7. **No React Three Fiber** — CSS/canvas particles keep bundle lean without sacrificing visual quality.

## Customization

- Update content in `src/data/` and `src/lib/constants.ts`
- Replace `public/resume.pdf` with your latest resume
- Adjust theme colors in `src/app/globals.css`

## License

Private — © Surbhi Jain
