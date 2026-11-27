# Cyber City Portfolio

A personal portfolio website for **Nithish K**, B.Tech AI & Data Science student at Sri Eshwar College of Engineering. The site feels like exploring a cyber city — an illustrated map homepage with 8 numbered districts, a walking mini-me character, and district gates that sequence the experience.

## Tech Stack

- **React + Vite** — chosen for component-based structure, fast dev server, and straightforward static deployment to GitHub Pages or Netlify. All content lives in `src/content/content.json` so facts can be edited without touching layout code.
- **Plain CSS** with CSS custom properties for the cyber city design system (no CSS framework).
- **No router dependency** — client-side view switching is handled with React state to keep dependencies minimal.

## Design System

The design follows the [frontend-design skill](https://github.com/anthropics/skills) principles: deliberate, opinionated choices grounded in the cyber city subject matter, avoiding AI-generated defaults.

**Color palette:**
- `--bg-deep: #0a0a0f` — deep space background
- `--bg-panel: #141421` — content panel background
- `--neon-cyan: #00f3ff` — primary accent
- `--neon-magenta: #ff00ff` — secondary accent
- `--neon-amber: #ffb400` — accent for alerts/highlights

**Typography:**
- `--font-mono`: JetBrains Mono / Fira Code / Consolas — for headings, labels, data
- `--font-sans`: Inter / system sans — for body text

## File Structure

```
portfolio/
├── index.html
├── src/
│   ├── content/
│   │   └── content.json        # All editable content
│   ├── components/
│   │   ├── CityMap.jsx         # Illustrated map homepage
│   │   ├── DistrictMarker.jsx  # Clickable district markers
│   │   ├── MiniMe.jsx          # Walking sprite character
│   │   ├── Gate.jsx            # End-of-page district navigation
│   │   ├── SkipToList.jsx      # Text menu for accessibility
│   │   └── BackToMap.jsx       # Return to map button
│   ├── pages/
│   │   ├── About.jsx           # District 1: Start Gate
│   │   ├── Skills.jsx          # District 2: Skill Tower
│   │   ├── Projects.jsx        # District 3: Project Quarter
│   │   ├── Internship.jsx      # District 4: Internship Plaza
│   │   ├── Education.jsx       # District 5: Education Block
│   │   ├── Achievements.jsx    # District 6: Achievement Arena
│   │   ├── Certifications.jsx  # District 7: Certification Hall
│   │   └── Contact.jsx         # District 8: Treasure Vault
│   ├── App.jsx                 # View state management
│   ├── main.jsx                # Entry point
│   └── index.css               # Cyber city styles
├── public/
│   ├── city-map.svg            # Placeholder city artwork
│   └── sprite-minime.svg       # Placeholder mini-me sprite
├── CONTENT_TODO.md             # Unresolved content items
├── README.md                   # This file
├── package.json
└── vite.config.js
```

## Getting Started

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

The site will be available at `http://localhost:5173`.

### Build for production

```bash
npm run build
```

Output goes to `dist/`, ready for static hosting.

### Deploy

**GitHub Pages:**
```bash
# Add to package.json scripts:
"deploy": "gh-pages -d dist"
npm install --save-dev gh-pages
npm run build
npm run deploy
```

**Netlify:**
Connect your GitHub repo, set build command to `npm run build`, publish directory to `dist`.

## How to Swap Assets

| Asset | File | Replace with |
|-------|------|--------------|
| City map | `public/city-map.svg` | Your illustrated cyber city SVG |
| Mini-me sprite | `public/sprite-minime.svg` | Your character SVG (40×40) |
| Photo | In `About.jsx` | Your photo image |
| Resume | `public/assets/resume.pdf` | Your PDF resume |
| Content facts | `src/content/content.json` | Edit names, URLs, scores, etc. |

## Accessibility

- All districts reachable by keyboard with visible focus styles
- Semantic HTML (`nav`, `main`, `section`, ordered headings)
- Alt text on images; decorative images marked `aria-hidden`
- WCAG AA contrast on content panels
- "Skip to list" text menu as a text equivalent for the map
- Reduced motion: walking animation replaced with instant fade

## Performance

- Target under 2 seconds on mid-range phone over 4G
- SVG assets (scalable, small)
- Lazy-load images when real photos are added
- CSS transforms for sprite animation (no heavy libraries)

## Definition of Done

- [x] Every district opens via mini-me animation
- [x] Every section page ends with a gate to the next district in order
- [x] All content comes from `content.json`
- [x] Works with keyboard only and with reduced motion
- [ ] Loads and reads well on a 375px phone (needs testing with real assets)
- [x] No phone number on the site
- [x] `CONTENT_TODO.md` lists every unresolved fact
