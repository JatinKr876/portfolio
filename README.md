# JATIN KUMAR — Enter The Digital Universe

A cinematic, multi-page personal portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **HTML5 Canvas**.

## Features
- **3-Second Space Time-Travel Intro**: Smooth 3D starfield warp opening sequence (`sessionStorage` persisted).
- **Doctor Strange-Inspired Portal System**: Animated Canvas portals with rotating geometric rings and flying sparks, plus dimensional gate transitions between routes.
- **Dynamic Theme & Dark/Light Mode**: Switch between Mystic Portal, Cosmic Nebula, Quantum Cyber, Time Stone, and Scarlet Red themes, plus Dark/Light mode toggle.
- **Multi-Page Architecture**: Dedicated routes for Home (`/`), About (`/about`), Skills (`/skills`), Projects (`/projects`), Experience (`/experience`), Certificates (`/certificates`), and Contact (`/contact`), configured with `vercel.json` for seamless SPA routing.
- **Interactive Home Showcase**: Hero with animated name reveal, Education timeline, `RESUME/CV` section with downloadable PDF, and folder-organized Event Gallery.

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```

## Deploy to Vercel via GitHub
1. Create a new repository on GitHub (e.g. `portfolio`).
2. Push this project to your GitHub repository:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git branch -M main
   git push -u origin main
   ```
3. Go to [vercel.com](https://vercel.com), import your GitHub repository, and deploy (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
