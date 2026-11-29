# Kumar Dipankar Sahoo — Developer & S&AI Portfolio

Personal developer portfolio and Statistics & AI (S&AI) open-source submission showcasing full-stack web builds, Three.js 3D simulations, quantitative alpha research, and verified Git engineering contributions.

---

## Key Visual & 3D Architecture

### 1. Hero 3D Particle & Orbital Ring Motion
- **Depth-Parallax Stipple Portrait:** Interactive monochrome particle cloud rendered on HTML5 Canvas / WebGL2 with subtle Z-axis breathing and cursor-driven `rotateX` / `rotateY` perspective tilt.
- **3D Wireframe Orbital Rings:** Dual tilted wireframe rings rotating around the portrait in 3D space, dynamically responding to cursor velocity.

### 2. Scroll-Linked Ambient 3D Wireframe Layer
A lightweight, non-blocking fixed `<canvas>` (`pointer-events-none`) renders section-aware 3D geometric artifacts that shift and rotate with scroll position:
- **02 // Skills:** Rotating 3D icosahedron mesh representing modular software systems.
- **03 // S&AI Open-Source Contributions:** Orbiting 3D node-and-edge commit graph structure.
- **04 // Projects:** Spatial 3D wireframe cube/grid referencing the Three.js crime-scene simulator in **SURAAG AI**.
- **05 // Quantitative Research:** Undulating 3D mathematical sine/alpha surface wave mesh.

### 3. Interactive 3D Card Tilt & Multi-Layer Parallax
- Hardware-accelerated `perspective(1000px)` hover tilt (`max 4–6°`) with cursor-tracking specular border highlights across Project cards, S&AI Pull Request cards, and Achievement cards.
- Elevated inner layers (`translateZ(12px)`) for headers, tags, and tech stack pills.

### 4. Performance & Accessibility Guarantees
- All decorative 3D canvases use `pointer-events-none` so every button, repository link, PR link, certificate, and form control remains 100% interactive.
- Off-screen WebGL/Canvas render loops are throttled via `IntersectionObserver` and `requestAnimationFrame` to sustain smooth 60fps performance across desktop and mobile devices.

---

## Portfolio Sections

1. **01 // About Me** — Academic background (B.Tech CSE — AI & ML, Newton School of Technology, ADYPU, Batch of 2030) and software engineering trajectory (`Python`, `HTML5`, `CSS3`, `JavaScript`, `Go`, `Apache Superset`).
2. **02 // Skills** — Categorized technical matrix (`LANGUAGES`, `FRONTEND & WEB`, `TOOLS & PLATFORMS`, `CORE INTERESTS`) with proficiency tags and direct proof links.
3. **03 // S&AI Open-Source Contributions** — Contributions to [`S-AI-Projects/git-flight-rules`](https://github.com/S-AI-Projects/git-flight-rules) (`@Dipankar0111`):
   - **PR #67 (`R12-T037`)** — Precondition clarification, three-way divergence diagnosis, and isolated verification (`work/R12-T037/check.py`) for `git rm --cached`.
   - **PR #70 (`R12-T040`)** — Worked state-prediction exercise and bare-remote verification (`work/R12-T040/check.py`) for local and remote tag deletion.
   - **PR #69 (`R12-T039`)** — Prerequisite checklist, diff visibility workflows, and isolated pathspec stashing verification (`work/R12-T039/check.py`) for `git stash push <pathspec>...`.
4. **04 // Projects** —
   - **[SURAAG AI](https://suraag-sih.vercel.app/)** (`Three.js`, `JavaScript`, `HTML5`, `CSS3`) — 3D crime-scene reconstruction simulator & investigation platform (Team Syndicate IX, Smart India Hackathon).
   - **[AIO (All-In-One)](https://aio-five-sand.vercel.app/)** (`JavaScript`, `Groq API`, `HTML5`, `CSS3`) — Groq-powered AI assistant, Snap-to-Notes pipeline, to-do list, notepad, and calendar workspace.
   - **[Abhyas](https://abhyas-gilt.vercel.app/)** (`HTML5`, `CSS3`, `JavaScript`) — Consolidated chapter notes and chapter-wise mock test platform.
   - **[Nirman (Trip With Me)](https://nirman-five.vercel.app/)** (`HTML5`, `CSS3`) — Pure semantic HTML5 and CSS3 travel showcase website.
5. **05 // Quantitative Research** — [WorldQuant BRAIN](https://platform.worldquantbrain.com/profile/performance) FASTEXPR alpha signal research (Gold, Silver, and Bronze accomplishment levels).
6. **06 // Achievements & Competitions** — Vanguard Hackathon 3rd Place Winner (Campus-Wide, Team Syndicate IX), Smart India Hackathon 2026, Codeforces, VESTRA: The Last Market — Earth 2080, and Project Archon.
7. **07 // Campus Clubs** — Active member of **NST - SDC (Software Development Club)** and **Orators Club**.
8. **08 // Education** — Scroll-linked animated academic timeline (`2026–2030`, `2025`, `2023`).
9. **09 // Contact** — Direct emails, verified developer profiles, and interactive contact form.

---

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **3D & Graphics:** Raw WebGL2, Three.js, HTML5 Canvas
- **Deployment:** Vercel

---

## Local Setup

```bash
# Clone the repository
git clone https://github.com/Dipankar0111/Portfolio.git
cd Portfolio

# Install dependencies
npm install

# Start development server
npm run dev

# Build production bundle
npm run build
```
