# Vuddemarri Chandra Vamshi — Developer Portfolio

A modern, recruiter-focused developer portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Three.js / React Three Fiber**. Designed for fast technical evaluation by hiring managers alongside deep interactive exploration.

## Key Features

- **Recruiter 60-Second Mode** — Toggleable executive view displaying a condensed snapshot of skills, verified flagship projects, internships, education, and direct PDF resume download.
- **Interactive Role Competency & Proof Matrix** — Maps target roles (*Full-Stack Developer*, *Frontend / UI Engineer*, *AI & Data Foundations*, *Hardware & IoT Prototyping*) directly to verified internship and project evidence, plus a 1-click **Copy Recruiter Pitch** action.
- **Dual Resume Viewer** — Switch between the embedded official single-page PDF viewer and a mobile-friendly digital ATS sheet.
- **Simulated CLI Devtools (`~`)** — Accessible terminal drawer supporting `help`, `about`, `skills`, `projects`, `projects --filter=<category>`, `experience`, `education`, `contact`, `resume`, `recruiter`, `clear`, and `sudo hire`.
- **Command Palette (`Ctrl+K` / `Cmd+K`)** — Keyboard-first quick navigation and actions across all portfolio sections.
- **3D Visuals & Controlled Dark/Light Aesthetic** — Interactive 3D tilt portrait card, lazy-loaded `Background3D` constellation (`React.lazy` + `Suspense`), cursor spotlight glow, and full light/dark theme support.
- **Direct Contact Form** — Client-validated inquiry form wired to `chandravamshi0306@gmail.com` via FormSubmit with mailto fallback.

## Tech Stack

- **Framework:** React `^18.3.1`, TypeScript `^5.7.2`, Vite `^6.0.3`
- **Styling:** Tailwind CSS `^3.4.17`, `clsx`, `tailwind-merge`
- **3D & Motion:** `three`, `@react-three/fiber`, `@react-three/drei`, `framer-motion`
- **Icons:** `lucide-react`

## Project Structure

```text
vamshi-portfolio/
├── public/
│   └── assets/
│       ├── projects/          # Flagship project screenshots
│       ├── portrait.jpg       # Hero & recruiter profile photo
│       └── resume.pdf         # Official downloadable resume
├── src/
│   ├── components/            # UI sections, 3D cards, RecruiterMode, CLI, CommandPalette
│   ├── context/               # ThemeContext (dark/light persistence)
│   ├── data/portfolio.ts      # Single source of truth for profile, projects & credentials
│   ├── types/index.ts         # TypeScript interfaces
│   ├── App.tsx                # Main layout & lazy-loaded 3D background
│   └── index.css              # Tailwind setup & custom glassmorphism utilities
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

## Run Locally

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

   Opens on `http://localhost:3000`.

3. **Create a production build**

   ```bash
   npm run build
   ```

4. **Preview the production build**

   ```bash
   npm run preview
   ```

## Contact

- **Name:** Vuddemarri Chandra Vamshi
- **Email:** [chandravamshi0306@gmail.com](mailto:chandravamshi0306@gmail.com)
- **GitHub:** [github.com/vamshi-9967](https://github.com/vamshi-9967)
- **LinkedIn:** [linkedin.com/in/vamshi9967](https://www.linkedin.com/in/vamshi9967)
- **Live Demo:** [https://vamshi-portfolio-three.vercel.app](https://vamshi-portfolio-three.vercel.app)
