# Abhay Soni — Full-Stack & AI Developer Portfolio

> Personal engineering portfolio and interactive showcase for **Abhay Soni** — B.Tech CSE (AI) student at **Newton School of Technology, Rishihood University**, built around a *learning by building* philosophy.

<p align="left">
  <a href="https://abhaysoni.dpdns.org" target="_blank">
    <img src="https://img.shields.io/badge/Live%20Site-abhaysoni.dpdns.org-1C2E1E?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Live Portfolio" />
  </a>
  <a href="https://github.com/abhi-og" target="_blank">
    <img src="https://img.shields.io/badge/GitHub-@abhi--og-141412?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
  </a>
  <a href="https://www.linkedin.com/in/abhay-soni-650b13410" target="_blank">
    <img src="https://img.shields.io/badge/LinkedIn-Abhay%20Soni-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
  <a href="mailto:abhispacesoni@gmail.com">
    <img src="https://img.shields.io/badge/Email-abhispacesoni%40gmail.com-2D4A30?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" />
  </a>
</p>

---

## Architecture & Interactive Experience

Designed with tactile motion, high-contrast typography, and smooth ombre gradient transitions across five core sections, tied together with **Lenis** heavy-inertia smooth scrolling.

### 1. Cursor-Tracked Hero (`HeroSection.jsx`)
- **Direct Cursor Frame Scrubbing:** On desktop (`≥ 1024px`), horizontal cursor movement directly scrubs `hero-video.mp4` frames via `fastSeek` / `seeked` event synchronization so the subject follows your pointer across the viewport. On mobile (`< 1024px`), it falls back seamlessly to native looping autoplay.
- **Typewriter Headline:** Custom React hook (`useTypewriter.js`) animating `"building modern\nweb & AI software."`.
- **Interactive Service Picker:** Multi-select inquiry pills (`AI Integration`, `Digital`, `Full-Stack Dev`, `Other`) with spring-animated check states and a live status banner that syncs directly with the Contact section.

### 2. Editorial Intro (`IntroSection.jsx`)
- Introduces Abhay's **learning by building** approach alongside a floating portrait card and seamless gradient fades into the adjacent sections.

### 3. 3D Interactive Project Bookshelf (`ProjectsSection.jsx`)
- **Tactile 3D Bookshelf:** Projects sit on a shelf as standing spines; selecting any spine or clicking the navigation arrows / quick-jump pills pulls the book forward in 3D perspective (`preserve-3d`).
- **Project Dossier Modal:** Clicking the pulled book or **Open Project Dossier** opens an editorial two-column spread detailing architecture, technical highlights, stack tags, live demos, and GitHub links.

| Vol. | Project | Category | Summary | Links |
| :--- | :--- | :--- | :--- | :--- |
| **01** | **Prescripto** | AI / Healthcare Tech | AI clinical workspace built in a 36h IEEE Hackathon (Team Logiccoders) for prescription OCR, drug interaction safety, generic matching & dosage adherence. | [GitHub](https://github.com/Logic-Coders-Prescripto/PrescriptoPlus) |
| **02** | **JEE Daily Sheet** | Web App / EdTech | Dual-role student & parent preparation tracker with PCM chapter checklists, PYQ logs, daily study hours & local offline sync. | [GitHub](https://github.com/abhi-og/jee-tracker) · [Live](https://abhi-og.github.io/jee-tracker/student-tracker.html) |
| **03** | **GazeMouse** | Desktop / Computer Vision | Minimalist macOS eye-tracking cursor control powered by webcam iris tracking (`MediaPipe FaceLandmarker`), `PyAutoGUI`, and `PyQt6`. | [GitHub](https://github.com/abhi-og/gazemouse) |
| **04** | **Codeforces LeetCode Theme** | Chrome Extension (MV3) | Transforms Codeforces into a LeetCode Dark split-screen IDE with multi-language editor, sample testcase runner, live stopwatch & Easy/Med/Hard pills. | [GitHub](https://github.com/abhi-og/codeforces-leetcode-theme) |
| **05** | **PadPlay** | Chrome Extension (MV3) | Maps any USB/Bluetooth controller via the Gamepad API into keyboard & mouse events—even inside cross-origin game `<iframe>`s. | [GitHub](https://github.com/abhi-og/PadPlay) |

### 4. Pinned Scroll Card Deck (`JourneySection.jsx`)
- A `300vh` sticky scroll track (`useScroll` + `useTransform`) where solid, layered-shadow milestone cards glide in alternately from the right and left:
  - **Card 01 — Foundation & Systems:** B.Tech CSE & AI at Newton School of Technology, Rishihood University.
  - **Card 02 — High-Intensity Sprints:** 36-hour IEEE Hackathon delivery with Team Logiccoders (*Prescripto*).
  - **Card 03 — Hardware-Software Bridge:** Embedded C++, microcontrollers, and sensor fusion loops with the **Newtonbotics** robotics club.

### 5. Topic-Aware Contact (`ContactSection.jsx`)
- Displays the visitor's selected service topics from the Hero section, pre-fills a structured `mailto:` inquiry draft, and provides one-click email copying.

---

## Tech Stack

- **Core:** React 19, Vite 6
- **Styling:** Tailwind CSS 3, PostCSS
- **Animation & Smooth Scroll:** `motion` / `framer-motion`, `lenis`
- **Icons:** `lucide-react`, custom SVG social icons (`src/icons.jsx`)
- **Hosting:** Cloudflare Workers Static Assets (`wrangler.jsonc`)

---

## Project Structure

```text
├── index.html                 # App entry HTML & Inter typography
├── package.json               # Dependencies & Vite scripts
├── wrangler.jsonc             # Cloudflare Workers static assets config (./dist)
├── tailwind.config.js         # Tailwind CSS configuration
├── public/
│   ├── hero-video.mp4         # Interactive cursor-scrubbed hero video
│   └── abhay-photo.jpg        # Intro portrait image
└── src/
    ├── main.jsx               # React root mount
    ├── App.jsx                # Lenis smooth scroll setup & page composition
    ├── HeroSection.jsx        # Cursor-tracked video hero & service selector
    ├── IntroSection.jsx       # Philosophy intro & floating portrait
    ├── ProjectsSection.jsx    # 3D interactive bookshelf & dossier modal
    ├── JourneySection.jsx     # Pinned 3-card alternating scroll deck
    ├── ContactSection.jsx     # Topic-synced email & social contact hub
    ├── useTypewriter.js       # Custom typewriter animation hook
    ├── icons.jsx              # GitHub & LinkedIn SVG icons
    └── index.css              # Global Tailwind layers & typography setup
```

---

## Local Development

```bash
# 1. Clone the repository
git clone https://github.com/abhi-og/abhay-soni-portfolio.git
cd abhay-soni-portfolio

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Production Build & Preview

```bash
# Build static assets into ./dist
npm run build

# Preview the production bundle locally
npm run preview
```

---

## Author

**Abhay Soni**  
B.Tech in Computer Science & AI · Newton School of Technology, Rishihood University  
- Live: [abhaysoni.dpdns.org](https://abhaysoni.dpdns.org)  
- GitHub: [@abhi-og](https://github.com/abhi-og)  
- LinkedIn: [Abhay Soni](https://www.linkedin.com/in/abhay-soni-650b13410)  
- Email: [abhispacesoni@gmail.com](mailto:abhispacesoni@gmail.com)
