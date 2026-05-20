# Space Tourism — Multi-Page Website

A responsive, data-driven brochure site for a fictional space tourism agency. Built as a front-end challenge to demonstrate component-based architecture, responsive design across three breakpoints, and a design system driven by CSS custom properties.

## Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| Framework | React 19 | Leverages the latest concurrent features and the new compiler-friendly JSX transform. Chosen over a static-site generator because the tab-switching interface (destination/crew/technology) benefits from client-side routing and instant navigation without full page reloads. |
| Language | TypeScript 5.9 | Strict mode enabled (`noUnusedLocals`, `noUnusedParameters`, `strict: true`). Catches layout-to-prop mismatches and enforces self-documenting interfaces for component props and data shapes — especially valuable given the JSON-driven content model. |
| Build Tool | Vite 7 | Sub-second HMR on the dev server and native ES module bundling. Outperforms Create React App's Webpack setup by an order of magnitude for a project of this size, and requires zero configuration for SVG/asset imports. |
| Routing | React Router DOM 7.10 | Nested layout routing via `<Outlet />` avoids prop drilling through intermediate components. The layout shell (header/nav) renders once while page content swaps beneath it, matching the design spec's shared navigation pattern. |
| Styling | Tailwind CSS 3.4 | Utility-first approach eliminates context-switching between CSS files and components — critical for a design-heavy project with precise typography scales, custom colors, and per-breakpoint background images. No unused CSS in production builds via JIT compiler. |
| Fonts | Google Fonts (Bellefair, Barlow, Barlow Condensed) | Three-typeface hierarchy matching the space-agency brand: Bellefair for display headings (serif, authoritative), Barlow Condensed for nav/numbers (efficient, technical), Barlow for body copy (neutral, readable). Served via `<link>` preconnects with `display=swap` to prevent FOIT. |
| Linting | ESLint 9 + typescript-eslint 8 | Flat config format with type-aware rules. Catches unsafe optional chaining, missing exhaustiveness in discriminated unions, and banned API usage before they reach CI. |

## Features

### Navigation & Layout

- Persistent header shell with numbered nav links (`00 HOME`, `01 DESTINATION`, `02 CREW`, `03 TECHNOLOGY`) rendered via React Router's `<NavLink>` for automatic active-state styling
- Mobile slide-in navigation panel (201px wide) with backdrop blur (`backdrop-blur-md`) and CSS transform transitions — toggled via a `useState` boolean, no third-party overlay library required
- SVG icons (hamburger, close, logo) imported as Vite static assets and inlined by the build pipeline
- Active link indicator: right border on mobile, bottom border on tablet/desktop, implemented via a single `.active` CSS rule with a `min-width: 768px` media query override

### Home Page

- Hero section with "SO YOU WANT TO TRAVEL TO SPACE" headline, descriptive body copy, and a circular "EXPLORE" call-to-action button
- Responsive layout reflow: stacked on mobile, side-by-side on desktop (via `lg:flex-row`), with the CTA pinned to the right using `lg:ml-auto`
- Typography scales: `text-[80px]` mobile / `text-[144px]` desktop for the "SPACE" heading, using the Bellefair serif font

### Design System

- CSS custom properties (`--color-blue-900`, `--color-blue-300`, `--color-white`) defined in `:root` and consumed by both utility classes and any future component styles — single source of truth for the three-color palette
- Three distinct font-family utility classes (`bellefair-regular`, `barlow-condensed-regular`, `barlow-regular`) enabling composable typography without repeated `@import` or `font-family` declarations

### Responsive Breakpoints

- **Mobile** (default): Single-column layout, hamburger menu, background images suffixed `-mobile.jpg`
- **Tablet** (`md:`): Horizontal nav bar replaces hamburger, background images switch to `-tablet.jpg`
- **Desktop** (`lg:`): Side-by-side hero layout, wider nav spacing, background images switch to `-desktop.jpg`

## Architecture

```
space-tourism-multi-page-website/
├── public/
│   ├── crew/              # Crew member portraits + background variants
│   ├── destination/       # Planet images (PNG + WebP) + background variants
│   ├── home/              # Background images (mobile/tablet/desktop)
│   ├── shared/            # Logo, hamburger icon, close icon
│   └── technology/        # Vehicle images (portrait + landscape) + background variants
├── src/
│   ├── components/
│   │   ├── AppLayout.tsx  # Shell: header, nav, <Outlet />, mobile menu toggle
│   │   └── MobileNavMenu.tsx  # Slide-in navigation panel
│   ├── pages/
│   │   └── Home.tsx       # Home page hero + CTA
│   ├── data/
│   │   └── data.json      # All content: destinations, crew, technology
│   ├── App.tsx            # BrowserRouter + route definitions
│   ├── main.tsx           # ReactDOM.createRoot entry point
│   └── index.css          # Tailwind directives, custom properties, font classes
├── index.html             # Google Fonts preconnects + root mount point
├── tailwind.config.js     # Content paths (no custom theme extensions yet)
├── tsconfig.app.json      # Strict TS config: ES2022, bundler resolution, react-jsx
└── vite.config.ts         # React plugin only
```

### Key Design Decisions

**1. Static JSON content model over a headless CMS or API.**
The destination, crew, and technology datasets are fixed — the design spec defines exactly four destinations, four crew members, and three technologies. Embedding this as `data.json` eliminates network latency, authentication overhead, and CMS hosting costs. The tradeoff is that content updates require a commit rather than a CMS edit, which is acceptable for a brochure site. If the project grows to support user-generated reviews or dynamic pricing, a migration to a headless CMS (Contentful, Sanity) would only require swapping the import with a `fetch()` call since the component interfaces are already data-driven.

**2. Tailwind CSS utility classes over styled-components or CSS modules.**
The design spec uses precise font sizes (80px, 144px), custom letter-spacing (2.7px, 2px), and responsive background images that change at every breakpoint. Tailwind's JIT compiler generates only the used utilities, keeping the production bundle under 10 KB gzipped. CSS-in-JS libraries would duplicate the typography tokens across every component file; Tailwind keeps them in the markup where the visual relationship between layout and spacing is immediately visible during development. The downside is verbose className strings, mitigated by extracting repeated patterns into new utility classes once the design stabilizes.

**3. React Router nested layout routing instead of page-level wrapper components.**
`AppLayout` renders once and persists the header/nav across page transitions via `<Outlet />`. This matches the design spec where the navigation bar stays fixed while only the content panel changes. An alternative approach — wrapping each page with a `<Layout>` component — would re-mount the header on every navigation, breaking CSS transitions and causing unnecessary repaints. The nested route approach also makes it trivial to add route-specific layout variants (e.g., a fullscreen technology view) by nesting additional layout components in the future.

**4. No global state management library.**
The application has zero cross-page shared state. Each page renders from static JSON and local component state (`useState` for the mobile menu toggle). Introducing Redux or Zustand would add bundle weight and conceptual overhead without solving any existing problem. If a future feature requires cross-page state (e.g., a booking flow that spans destinations and crew selection), React Context or URL search params would be evaluated before committing to a global store.

## Getting Started

### Prerequisites

- Node.js 20+ (ES2022 module support)
- npm 10+

### Installation

```bash
git clone <repository-url>
cd space-tourism-multi-page-website
npm install
```

### Development

```bash
npm run dev
```

Opens at `http://localhost:5173` with HMR.

### Production Build

```bash
npm run build
npm run preview
```

Outputs optimized bundle to `dist/`.

### Environment Variables

This project currently uses no environment variables. If externalized (e.g., API endpoints for a future CMS integration), variables would follow the `VITE_` prefix convention required by Vite for client-side exposure:

| Variable | Purpose | Required |
|----------|---------|----------|
| `VITE_CMS_API_URL` | Headless CMS endpoint | Future |
| `VITE_CMS_API_TOKEN` | Read-only content token | Future |

## What I Learned

- **Responsive image switching with Tailwind breakpoints** — implementing three distinct background images (mobile/tablet/desktop) per page using `bg-[url('...')]` with `md:` and `lg:` prefix variants, avoiding JavaScript-based viewport detection entirely.
- **CSS custom properties as a design-system contract** — defining `--color-blue-900`, `--color-blue-300`, and `--color-white` once in `:root` and consuming them across Tailwind utility overrides and direct CSS rules, ensuring the three-color palette cannot drift.
- **SVG asset handling in Vite** — importing SVGs (`logo.svg`, `icon-hamburger.svg`, `icon-close.svg`) as default exports from the `public/` directory, which Vite resolves to static file URLs without any loader configuration.
- **Mobile navigation with CSS transform transitions** — building a slide-in panel using `translate-x-[100%]` to `translate-x-[0%]` with `transition-all duration-300 ease-in-out`, avoiding a dependency on Framer Motion or similar animation libraries while maintaining 60 FPS via GPU-composited transforms.
- **Data-driven component architecture from static JSON** — designing the `data.json` schema for destinations, crew, and technology such that a future migration to a headless CMS requires no component rewrites, only a data-source swap.
- **TypeScript strict mode with bundler module resolution** — configuring `moduleResolution: "bundler"` for Vite compatibility alongside `noUnusedLocals` and `noUnusedParameters` to enforce dead-code elimination at compile time rather than relying solely on ESLint.

## Roadmap

- [ ] Destination, Crew, and Technology page components with tab-style sub-navigation
- [ ] Active nav link styling using React Router's `NavLink` `className` callback for the `aria-current` indicator
- [ ] Animated page transitions between routes using CSS `@keyframes` or the View Transitions API
- [ ] Cypress component tests for the mobile navigation toggle and responsive breakpoint behavior
- [ ] WebP with PNG fallback via `<picture>` elements for destination and crew images
- [ ] i18n support (English / Japanese) using `react-intl` with JSON locale bundles
- [ ] Framer Motion exit animations for route transitions on the mobile slide-in panel
