# Abinaya.dev — Award-Worthy Personal Portfolio Website

A personal portfolio built for **Abinaya M**, a 5th-semester Computer Science & Engineering student (Honors) at Dr. T. Thimmaiah Institute of Technology.

Featuring a **purple + black dark mode** and **purple + white light mode**, 3D interactive particle effects with Three.js, GSAP scroll-triggered animations, Framer Motion UI transitions, sound effects, and an interactive skills network.

---

## 🚀 Live Demo & Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run Oxlint (0 warnings, 0 errors)
npm run lint

# Production build & TypeScript check
npm run build
```

---

## 🛠️ Advanced Tech Stack

- **Framework**: React 19 + Vite 8 + TypeScript
- **Styling**: Tailwind CSS + Custom CSS Variables Design System
- **3D Graphics**: Three.js (interactive particle galaxy with mouse parallax)
- **Animation Engines**: GSAP + ScrollTrigger + Framer Motion
- **Icons**: Lucide React + custom vector icons
- **Audio Synthesis**: Web Audio API (zero-latency sound engine with mute toggle)
- **Delight & Celebration**: Canvas Confetti

---

## 📁 Project Architecture

```
portfolio-new/
├── public/
│   ├── assets/
│   │   ├── abinaya m (hons degree).pdf   # Official Resume
│   │   ├── certificates/                 # NPTEL, Cisco, Deloitte, Infosys
│   │   ├── icons/                        # Tech stack logos
│   │   └── images/                       # Project screenshots & profile photo
│   └── favicon.svg
├── src/
│   ├── animations/                       # GSAP and Framer Motion variants
│   │   └── variants.ts
│   ├── components/                       # Reusable UI components
│   │   ├── Footer.tsx
│   │   ├── Icons.tsx
│   │   ├── Loader.tsx
│   │   ├── Navbar.tsx
│   │   ├── ThreeCanvas.tsx               # 3D interactive galaxy
│   │   └── UIElements.tsx                # Custom Cursor, Progress Bar, Back-To-Top
│   ├── context/                          # State management
│   │   ├── ThemeContext.tsx
│   │   └── theme-context.ts
│   ├── data/                             # Portfolio data
│   │   └── portfolio.ts
│   ├── hooks/                            # Custom hooks
│   │   ├── useAnimations.ts              # Cursor, Scroll, Typewriter
│   │   └── useTheme.ts
│   ├── sections/                         # Portfolio sections
│   │   ├── Hero.tsx                      # 3D Avatar, Typewriter, Orbitals
│   │   ├── About.tsx                     # Story, Metrics, 3D Cards, Timeline
│   │   ├── Skills.tsx                    # Category Filters + Interactive Network Hub
│   │   ├── Projects.tsx                  # 3D Tilt Cards + Project Modal
│   │   ├── Certificates.tsx              # Industry Credentials + In-App PDF Viewer
│   │   ├── Achievements.tsx              # Milestones & Honors
│   │   ├── ResumeDownload.tsx            # Candidate Showcase + Confetti CTA
│   │   └── Contact.tsx                   # Glassmorphic Form + 1-Click Copy
│   ├── styles/                           # Global styles & design system
│   │   └── globals.css
│   ├── types/                            # TypeScript interfaces
│   │   └── portfolio.ts
│   ├── utilities/                        # Audio engine & confetti
│   │   └── helpers.ts
│   ├── App.tsx
│   └── main.tsx
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## ✨ Key Features & Sections

1. **Interactive 3D Three.js Galaxy**:
   - 1,400 glowing dynamic particles floating in a cylindrical wave with interactive mouse parallax.
   - Automatically adapts colors and opacity between Dark (obsidian + neon purple) and Light (wisteria + crisp white).

2. **Animated Hero**:
   - Status beacon badge: *"Available for Internships & Roles"*.
   - Dynamic typewriter with role rotations.
   - Profile photo surrounded by rotating dashed orbital rings and floating holographic badges.
   - Cinematic mouse wheel scroll indicator.

3. **About Me**:
   - Verified engineering credentials card.
   - Interactive metrics counter (Projects, Certifications, 5th Sem Honors).
   - 4 glass cards with 3D tilt hover effects.
   - Academic & Growth timeline with glowing milestone nodes.

4. **Skills (Grid + Network View)**:
   - Category filtering: *Languages, Web, Databases & Tools, Core CS*.
   - **Interactive Network Hub View**: bezier curves connecting Python, Java, Web, and Core CS with interactive mouse parallax.

5. **Featured Projects**:
   - Filterable projects: *Smart Blood Donor System (Flask/SQL)*, *Inventory Management (Java/JDBC)*, *Airlines Reservation (Java/Swing)*.
   - Interactive 3D tilt and cursor spotlights.
   - **Details Modal**: In-depth architecture breakdown, features checklist, and live/repo links.

6. **Certificates & Experience**:
   - NPTEL Data Analytics, Cisco Networking Academy, Deloitte Technology Job Simulation, Infosys Springboard DSA.
   - **In-App PDF Viewer Modal** with direct download and tab viewing.

7. **Achievements & Honors**:
   - Dedicated recognition cards highlighting academic honors, elite certifications, and competitive milestones.

8. **Recruiter-Focused Resume Download**:
   - Document mockup sheet with hover preview.
   - One-click copy link and celebration confetti on download.

9. **Contact & Communication**:
   - Glassmorphic message form with validation.
   - 1-click email copy button with toast notification.
   - Response time guarantee badge.

10. **Theme Switcher & Audio Effects**:
    - Smooth 90° rotating Sun/Moon animation.
    - Web Audio API haptic feedback for clicks, toggles, and successes (with a mute toggle in navbar).
