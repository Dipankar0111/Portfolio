<div align="center">

# DIPANKAR // PORTFOLIO

**Editorial Dark Portfolio & Raw WebGL2 Interactive Particle Portrait**

Built with **React 19**, **Vite 6**, **Tailwind CSS v4**, and **Raw WebGL2 (GLSL 300 es)** — zero Three.js overhead in the hero.

[![Live Repo](https://img.shields.io/badge/GitHub-Dipankar0111%2FPortfolio-EAE6DF?style=for-the-badge&logo=github&logoColor=050505&labelColor=050505)](https://github.com/Dipankar0111/Portfolio)
[![WebGL2](https://img.shields.io/badge/Engine-Raw_WebGL2_GLSL_300_es-10B981?style=for-the-badge&labelColor=050505)](#webgl2-animation--physics-pipeline)
[![React 19](https://img.shields.io/badge/React-19-EAE6DF?style=for-the-badge&logo=react&logoColor=EAE6DF&labelColor=050505)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8&labelColor=050505)](https://tailwindcss.com/)

</div>

---

## Visual & Design System

| Token | Value | Usage |
| :--- | :--- | :--- |
| **Obsidian Canvas** | `#050505` / `#0B0B0B` | Full-bleed background & elevated section cards |
| **Warm Ivory** | `#F2EFE9` / `#EAE6DF` | `DIPANKAR` display wordmark, CTA pills, particle highlights |
| **Muted Metadata** | `#9A968E` / `#A39F96` | Monospace index labels, subtitles, secondary descriptions |
| **Display Serif** | `Bodoni Moda` (`700`, `900`) | Edge-to-edge hero wordmark & section headings |
| **Body Sans** | `Inter` (`400`–`700`) | High-readability summaries, project descriptions, credentials |
| **UI Monospace** | `IBM Plex Mono` (`400`–`600`) | Navbar, status badges (`ACTIVE`, `VERIFIED`, `RANKED`), micro-labels |

---

## WebGL2 Animation & Physics Pipeline

The hero section (`src/components/ValenteHero.jsx`) layers a full-bleed transparent `<canvas>` (`z-20`) directly in front of the oversized `Bodoni Moda` wordmark (`z-10`), rendering up to **160,000 depth-mapped light points** (`gl.POINTS`).

```mermaid
flowchart LR
    A["public/portrait.jpg"] --> B["Offscreen Canvas (420px wide)"]
    B --> C["Crimson Backdrop & Frame Keying"]
    C --> D["Unsharp Facial Contrast & Hair Preservation"]
    D --> E["3D Head & Shoulders Depth Envelope"]
    E --> F["Ordered Stipple Point Cloud (160k pts)"]
    F --> G["WebGL2 Vertex & Fragment Shaders"]
    H["Pointer Move & Click"] --> I["CPU Spring-Damper Physics + Ripple Ring Buffer"]
    I --> G
    G --> J["120fps Interactive Stipple Portrait"]
```

### 5 Real-Time Interactive Behaviors

1. **Intro Cloud Assembly (`~1.85s`)** — Particles initialize on scattered 3D spherical coordinates (`aScatterPos`) and smoothly interpolate via cubic ease-out into their exact portrait relief (`aTargetPos`).
2. **Cursor Head-Turn (3D Parallax)** — Normalized pointer coordinates are exponentially damped (`0.075` factor) and drive a 3D rotation matrix (`rotateY` up to `±14°`, `rotateX` up to `±8°`) around the portrait's center pivot.
3. **Dynamic Point-Light Relighting** — The damped cursor acts as a virtual 3D light source in the vertex shader, computing diffuse shading against per-particle depth normals (`aNormal`) to relight cheekbones, glasses, and hair in real time.
4. **Hole-Punch Repulsion & Elastic Wobble Heal** — Moving the cursor inside `holeRadius = 0.21` pushes nearby particles radially outward and backward in `z`. When the pointer moves away, an underdamped spring-damper loop (`stiffness = 0.088`, `damping = 0.855`) snaps them back with an elastic wobble.
5. **Click Ripple Shockwaves** — Clicking anywhere on the hero canvas pushes `(worldX, worldY, startTime)` into a 4-slot `uRipples[4]` ring buffer, propagating radial `z`-displacement and luminance pulses across the portrait.

---

## Portfolio Sections & Content Map

| Section | Anchor | Highlights |
| :--- | :--- | :--- |
| **00 // Editorial Hero** | `#hero` | Fixed frosted navbar, `DIPANKAR` Bodoni wordmark, WebGL2 portrait, status strip |
| **01 // About Me** | `#about` | Bio, B.Tech CSE (AI & ML) status at NST ADYPU ('30), quick-action brand buttons |
| **02 // Stack & Craft** | `#skills` | Infinite CSS tech marquee (`animate-marquee`) + 4-column matrix with direct proof links |
| **03 // S&AI Contributions** | `#sai-contributions` | `S&AI-Projects` repository header + 3 structured Pull Request cards |
| **04 // Shipped Work** | `#projects` | `SURAAG AI`, `AIO`, `Abhyas`, `Nirman` with animated hover bars, live badges, & stacks |
| **05 // Experience & Societies** | `#achievements` | WorldQuant BRAIN, SIH 2026, Codeforces, Project Archon, VESTRA, NST-SDC & Orators Club |
| **06 // Education** | `#education` | B.Tech CSE (AI & ML), Class 11–12, Class 10 (Top 10) |
| **07 // Contact** | `#contact` | Personal & College Email, GitHub, LinkedIn, Codeforces, WorldQuant BRAIN |

---

## Project Architecture

```text
portfolllio/
├── public/
│   └── portrait.jpg                # Source portrait processed into WebGL2 point cloud
├── src/
│   ├── components/
│   │   ├── Icons.jsx               # Custom crisp SVG brand & UI icons
│   │   ├── PortfolioSections.jsx   # Modular sections 01–07 with hover & marquee animations
│   │   └── ValenteHero.jsx         # Raw WebGL2 GLSL 300 es engine + spring-damper physics
│   ├── data/
│   │   └── portfolio.js            # Central CONFIG, skills matrix, PRs, projects, & contact data
│   ├── App.jsx                     # Root composition
│   ├── index.css                   # Tailwind v4 imports, typography classes, marquee keyframes
│   └── main.jsx                    # React 19 entry point
├── index.html                      # Google Fonts (Bodoni Moda, Inter, IBM Plex Mono)
├── package.json
└── vite.config.js                  # Vite + React + @tailwindcss/vite
```

---

## Local Setup & Commands

```bash
# 1. Clone the repository
git clone https://github.com/Dipankar0111/Portfolio.git
cd Portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Build production bundle
npm run build
```

---

## Customization

All identity, hero settings, skills, projects, and links live in [`src/data/portfolio.js`](src/data/portfolio.js):

- **`CONFIG`** — Update `brandName`, `roleSubtitle`, `wordmark`, `particleCount`, or point `portraitUrl` / `depthMapUrl` to your own image in `public/`.
- **`SKILLS_MATRIX`** — Edit the 4 columns (`LANG`, `WEB_DEV`, `TOOLS`, `INTERESTS`) and their proof URLs.
- **`SAI_CONTRIBUTIONS`** — Drop in your `S&AI-Projects` repository URL and PR Task IDs / links.
- **`PROJECTS` & `ACHIEVEMENTS`** — Add or update live demos, GitHub repos, and verification PDFs.

---

<div align="center">

**Kumar Dipankar Sahoo** · B.Tech CSE (AI & ML), Newton School of Technology, ADYPU (2026–2030)

[GitHub](https://github.com/Dipankar0111) · [LinkedIn](https://www.linkedin.com/in/kumar-dipankar-sahoo-6805a6422) · [Codeforces](https://codeforces.com/profile/Kumar_Sahoo1) · [WorldQuant BRAIN](https://platform.worldquantbrain.com/profile/performance)

</div>
