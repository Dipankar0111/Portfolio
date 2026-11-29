<div align="center">

# DIPANKAR // PORTFOLIO

**Editorial Dark Portfolio · Raw WebGL2 Particle Portrait · 3D Scroll Wireframes**

Built with **React 19**, **Vite 6**, **Tailwind CSS v4**, and **Raw WebGL2 (GLSL 300 es)** — engineered for 60fps interactive depth without heavy 3D runtime overhead.

[![Live Repo](https://img.shields.io/badge/GitHub-Dipankar0111%2FPortfolio-EAE6DF?style=for-the-badge&logo=github&logoColor=050505&labelColor=050505)](https://github.com/Dipankar0111/Portfolio)
[![WebGL2](https://img.shields.io/badge/Engine-Raw_WebGL2_GLSL_300_es-10B981?style=for-the-badge&labelColor=050505)](#webgl2-animation--3d-motion-pipeline)
[![React 19](https://img.shields.io/badge/React-19-EAE6DF?style=for-the-badge&logo=react&logoColor=EAE6DF&labelColor=050505)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8&labelColor=050505)](https://tailwindcss.com/)

</div>

---

## Visual & Design System

| Token | Value | Usage |
| :--- | :--- | :--- |
| **Obsidian Canvas** | `#050505` / `#0B0B0B` | Full-bleed canvas & frosted elevated cards |
| **Warm Ivory** | `#F2EFE9` / `#EAE6DF` | `DIPANKAR` display wordmark, CTA pills, particle highlights |
| **Accent Cyan / Emerald / Gold** | `#38BDF8` / `#10B981` / `#EAB308` | Orbital rings, active status indicators, podium & medal tiers |
| **Display Serif** | `Bodoni Moda` (`700`, `900`) | Edge-to-edge hero wordmark & section headings |
| **Body Sans** | `Inter` (`400`–`700`) | High-readability summaries, project cards, & credentials |
| **UI Monospace** | `IBM Plex Mono` (`400`–`600`) | Navbar, status tags, PR task IDs, & micro-labels |

---

## WebGL2 Animation & 3D Motion Pipeline

### 1. Hero Particle Portrait & Tilted Orbital Rings (`src/components/ValenteHero.jsx`)

The hero layers a transparent WebGL2 `<canvas>` (`z-20`) in front of the oversized `Bodoni Moda` wordmark (`z-10`), rendering up to **160,000 depth-mapped light points** (`gl.POINTS`) surrounded by **two tilted 3D wireframe orbital rings** (`gl.LINE_LOOP`).

```mermaid
flowchart LR
    A["public/portrait.jpg"] --> B["Offscreen Canvas (420px wide)"]
    B --> C["Crimson Backdrop & Frame Keying"]
    C --> D["Unsharp Facial Contrast & Hair Preservation"]
    D --> E["3D Head & Shoulders Depth Envelope"]
    E --> F["Ordered Stipple Point Cloud (160k pts)"]
    F --> G["WebGL2 Vertex & Fragment Shaders"]
    H["Pointer Move, Velocity & Click"] --> I["Spring-Damper Physics + Ripple Buffer + Orbital Spin"]
    I --> G
    G --> J["Interactive 3D Stipple Portrait + 2 Orbital Rings"]
```

- **Intro Cloud Assembly (`~1.85s`):** Particles initialize on scattered 3D spherical coordinates (`aScatterPos`) and ease-out into the portrait relief (`aTargetPos`).
- **Z-Axis Depth Breathing & Head-Turn:** Points gently oscillate along `z` while damped pointer tracking drives 3D perspective rotation (`rotateY ±14°`, `rotateX ±8°`).
- **Two Tilted 3D Wireframe Orbital Rings:** Counter-rotating ivory and cyan-blue wireframe rings inclined in 3D space, reacting softly to mouse velocity.
- **Dynamic Point-Light Relighting:** The cursor acts as a virtual 3D point light illuminating per-particle depth normals (`aNormal`).
- **Hole-Punch Repulsion & Elastic Wobble Heal:** Particles inside `holeRadius = 0.21` are pushed outward and back in `z`, snapping back via an underdamped spring-damper loop (`stiffness = 0.088`, `damping = 0.855`).
- **Click Ripple Shockwaves:** Pointer clicks spawn radial waves through a 4-slot `uRipples[4]` ring buffer.

### 2. Scroll-Linked 3D Wireframe Artifacts (`src/components/AmbientWireframes.jsx`)

A fixed, `pointer-events-none` `<canvas>` (`z-0`) renders lightweight 3D projected wireframe meshes that skip off-screen sections and pause when hidden:

- **Near `02 // Skills`:** Rotating 3D icosahedron mesh representing modular software systems.
- **Near `03 // S&AI Open-Source Contributions`:** Orbiting 3D node-and-edge commit graph / branching tree.
- **Near `04 // Projects`:** Rotating 3D spatial wireframe cube & grid nodding to the Three.js simulator in `SURAAG AI`.
- **Near `05 // Quantitative Research`:** Undulating 3D mathematical sine/alpha surface wave mesh.

### 3. Interactive 3D Card Tilt, Timeline & Contact

- **`TiltCard` (`src/components/TiltCard.jsx`):** `perspective(1000px)` cursor tilt (`max ±4.5°`), radial specular border highlight, and `translateZ(12px)` inner elevation (`.tilt-elevate`) across PR cards, Project cards, WorldQuant BRAIN cards, and Achievement cards.
- **`EducationTimeline` (`src/components/EducationTimeline.jsx`):** Scroll-linked spine fill, continuous `animate-timeline-beam` light pulse, `IntersectionObserver` reveals, `animate-ping` orbital nodes, and auto-cycling milestone spotlight.
- **`ContactPanel` (`src/components/ContactPanel.jsx`):** One-click email copy (`sahookumar657@gmail.com`), production channel cards, quick-fill topic pills, and pre-filled `mailto:` note composer.

---

## 9-Section Portfolio Map

| Section | Anchor | Highlights |
| :--- | :--- | :--- |
| **00 // Editorial Hero** | `#hero` | Frosted navbar, `DIPANKAR` Bodoni wordmark, 160k-point WebGL2 portrait, orbital rings |
| **01 // About Me** | `#about` | B.Tech CSE (AI & ML) at NST ADYPU ('30), dev trajectory, GitHub/Codeforces/LinkedIn |
| **02 // Skills** | `#skills` | Infinite tech marquee (`animate-marquee`) + 4-column matrix (`LANG`, `WEB_DEV`, `TOOLS`, `INTERESTS`) with proof links |
| **03 // S&AI Open-Source Contributions** | `#sai-contributions` | [`S-AI-Projects/git-flight-rules`](https://github.com/S-AI-Projects/git-flight-rules) — PR #67 (`R12-T037`), PR #70 (`R12-T040`), PR #69 (`R12-T039`) |
| **04 // Projects** | `#projects` | `SURAAG AI`, `AIO (All-In-One)`, `Abhyas`, `Nirman` with 3D tilt, `Live` badges, & tech stacks |
| **05 // Quantitative Research** | `#worldquant` | WorldQuant BRAIN Consultant Contributor + Gold, Silver, & Bronze Challenge® PDF certificates |
| **06 // Achievements & Competitions** | `#achievements` | Vanguard Hackathon 3rd Place (`Team Syndicate IX`), SIH 2026, Codeforces, VESTRA PDF, Project Archon PDF |
| **07 // Campus Clubs** | `#clubs` | `NST - SDC (Software Development Club)` & `Orators Club` |
| **08 // Education** | `#education` | Scroll-driven animated timeline (`2026–2030`, `2025`, `2023`) |
| **09 // Contact** | `#contact` | Copyable email, production channels, topic chips, & pre-filled note composer |

---

## Project Architecture

```text
portfolllio/
├── public/
│   ├── achievements/
│   │   └── vanguard-winners.jpg        # Vanguard Hackathon 3rd Place banner
│   ├── certificates/
│   │   ├── archon.pdf                  # Project Archon (NST-SDC) certificate
│   │   ├── vestra-certificate.pdf      # VESTRA: The Last Market certificate
│   │   ├── worldquant-gold.pdf         # WorldQuant Challenge® Gold Level
│   │   ├── worldquant-silver.pdf       # WorldQuant Challenge® Silver Level
│   │   └── worldquant-bronze.pdf       # WorldQuant Challenge® Bronze Level
│   └── portrait.jpg                    # Source portrait processed into WebGL2 point cloud
├── src/
│   ├── components/
│   │   ├── AmbientWireframes.jsx       # Scroll-linked 3D wireframe background meshes
│   │   ├── ContactPanel.jsx            # Split-panel email copy & mailto composer
│   │   ├── EducationTimeline.jsx       # Scroll-driven timeline with light beam & orbital nodes
│   │   ├── Icons.jsx                   # Crisp inline SVG brand & UI icons
│   │   ├── PortfolioSections.jsx       # Modular 9-section layout (01–09)
│   │   ├── TiltCard.jsx                # Hardware-accelerated 3D perspective tilt wrapper
│   │   └── ValenteHero.jsx             # Raw WebGL2 GLSL 300 es engine + orbital rings
│   ├── data/
│   │   └── portfolio.js                # Central CONFIG, skills, PRs, projects, & credentials
│   ├── App.jsx                         # Root composition
│   ├── index.css                       # Tailwind v4, typography, marquee & beam keyframes
│   └── main.jsx                        # React 19 entry point
├── index.html                          # Google Fonts (Bodoni Moda, Inter, IBM Plex Mono)
├── package.json
└── vite.config.js                      # Vite + React + @tailwindcss/vite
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

<div align="center">

**Kumar Dipankar Sahoo** · B.Tech CSE (AI & ML), Newton School of Technology, ADYPU (2026–2030)

[GitHub](https://github.com/Dipankar0111) · [LinkedIn](https://www.linkedin.com/in/kumar-dipankar-sahoo-6805a6422) · [Codeforces](https://codeforces.com/profile/Kumar_Sahoo1) · [WorldQuant BRAIN](https://platform.worldquantbrain.com/profile/performance)

</div>
