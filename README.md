# Akshayan Ilankovan — Developer Portfolio

A clean, responsive, static personal developer portfolio built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.

## Features

- **Dark & Light Mode** — Defaults to dark mode (`#0a0a0f`) with a crisp cyan accent and a persistent Light / Dark toggle (`localStorage`).
- **Centralized Content** — All profile copy, skills, projects, experience, and education live in a single typed file: `src/data/portfolioData.ts`.
- **Featured Research Spotlight** — Highlights **L.I.N.U.C.S.** (*In progress*, SLIIT Group RP-27-IT-103) with a clear separation between individual scope (repository intelligence & context-aware security detection) and the 4-member team platform, plus an interactive architecture modal.
- **Filterable Skills** — Grouped skills across Languages, Frontend, Backend & Databases, AI & Security, and Testing & DevOps with interactive category filters (no arbitrary percentage bars).
- **Accessible Contact Workflow** — One-click email copying, direct GitHub link, optional LinkedIn link (hidden until configured), and a validated client-side inquiry form that prepares a pre-filled `mailto:` draft.
- **Responsive & Accessible** — Mobile-first layout down to `360px`, sticky navigation with mobile drawer, keyboard `ESC` handling, skip-to-content link, and `prefers-reduced-motion` support.
- **Zero Backend Required** — Purely static site with no database, login, API keys, or server dependencies.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- Lucide React
- Fonts: Plus Jakarta Sans & JetBrains Mono

## Getting Started

```bash
# Install dependencies
npm install

# Start the local development server
npm run dev

# Type-check the project
npm run lint

# Create a production build
npm run build

# Preview the production build locally
npm run preview
```

## Customization

Edit **`src/data/portfolioData.ts`** to update your content without touching UI components. Look for the `TODO` comments to plug in:

1. Your **LinkedIn URL** (`profile.linkedinUrl` — automatically appears in the Contact section once added).
2. Direct repository and live demo URLs for **L.I.N.U.C.S.** and **IdeaBridge** (and richer details for IdeaBridge when ready).

To replace the profile photo, update `public/assets/aistudio/` or point `profile.photoPath` in `src/data/portfolioData.ts` to your new image.

## Deployment

### Vercel (Recommended)

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Keep the default Vite settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy** (no environment variables needed).

## Contact

- **GitHub:** [github.com/AK-29-Shay](https://github.com/AK-29-Shay)
- **Email:** akshayan2906@gmail.com

## License

© 2026 Akshayan Ilankovan.
