# 🏴‍☠️ Treasure Island — 3D Portfolio Adventure

An interactive, fully animated 3D landing page and portfolio built with **Three.js**, **GSAP**, and **React**. It recreates the classic hand-drawn pirate treasure island map as a living, explorable 3D world with procedural geometry, shader-driven ocean waves, landmark animations, and scroll-driven camera flights.

---

## 🌟 Visual Style & Features

* **Painterly Stylized 3D Aesthetic**: Low-poly warm parchment palette matching authentic antique cartography.
* **100% Procedural 3D Geometry**: Every element (island terrain, mountains, palm trees, skull rock, waterfall, pirate ships, watchtower, sea serpent, and treasure chest) is built in code using Three.js primitives and buffers — **no external 3D model files required**.
* **Living Shader Ocean**:
  * Multi-octave wave vertex displacement.
  * Depth-based color gradients from shallow turquoise (`#14b8a6`) to deep ocean navy (`#0a2b42`).
  * Dynamic shoreline surf wash and specular sun sparkle reflections.
* **Live Landmark Animations**:
  * 🌊 **Hidden Waterfall**: Animated falling water stream texture with mist particle system.
  * 💀 **Skull Rock**: Giant stone skull with pulsing mystical violet/amber ember eye sockets.
  * 🦜 **Parrot Point**: Scarlet Macaw perched on the volcanic summit with flapping wings and circular flight loops.
  * 🏴‍☠️ **Pirate Watchtower**: Coastal timber tower with a waving black Jolly Roger flag and smoking brazier.
  * ⛵ **Two Pirate Ships**: Wrecked galleon tilted on the reef and a 3-masted ship bobbing on ocean waves.
  * 🐉 **Sea Serpent**: Multi-humped animated sea monster undulating through the eastern waters.
  * 💰 **Treasure Cove**: Iron-bound chest with an animated opening/closing lid, gold glow, and a pulsing red **'✕'**.
  * 🔴 **Marching Red Trail**: Dynamic 3D dashed path with animated marching-ants offset connecting stops 1 to 8.
  * ☁️ **Atmospheric Sky**: Low-poly clouds drifting across the island.
* **Scroll-Driven Camera**:
  * High-overhead map overview in the hero section.
  * Sweeping, curved camera flights as the user scrolls, leading into detailed portfolio sections.
* **Interactive Waypoints**:
  * 8 clickable numbered markers with soft golden hover glows.
  * Clicking any marker flies the 3D camera directly to that landmark and opens a parchment card.
* **Performance Optimized**:
  * Target 60 FPS on mid-range devices.
  * Instanced vegetation (`InstancedMesh`) for palm trees.
  * Automatic render pausing when the browser tab is hidden (`visibilitychange`).

---

## 🗺️ The 8 Island Waypoints

| # | Location | Theme | Content Focus |
|---|---|---|---|
| **1** | **Shipwreck Shores** | West Reef Wreckage | Origin & Journey |
| **2** | **Parrot Point** | Volcanic Summit | Technical Skills & Frameworks |
| **3** | **Jungle Pass** | Treetop Suspension Trail | AI Project (SchemeOrchestra) |
| **4** | **Hidden Waterfall** | Central Cascade & Lagoon | Internship (XYlofy AI Analytics) |
| **5** | **Skull Rock** | East Sea Cliff Skull | Coding Achievements (LeetCode/Rank) |
| **6** | **Pirate's Lookout** | Coastal Timber Tower | Education Timeline |
| **7** | **Cave of Whispers** | Southern Cavern | Professional Certifications |
| **8** | **Treasure Cove** | South-East Beach Chest | Contact & Resume Download |

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 3. Build for Production
```bash
npm run build
```
Outputs a static bundle to `dist/`, ready for deployment to **Vercel**, **Netlify**, or **GitHub Pages**.

### 4. Run Linter
```bash
npm run lint
```

---

## 🛠️ Customization Guide

You can customize the project by editing the modular configuration files:

### 1. Waypoint Text & Coordinates
Edit [`src/constants/waypointData.js`](file:///c:/Users/knith/Downloads/All_projects/port/portfolio/src/constants/waypointData.js):
* `WAYPOINTS`: Change landmark names, titles, camera angles, coordinates, and descriptions.
* `PROJECTS_DATA`: Edit project names, taglines, technologies, and GitHub / Live links.

### 2. Ocean & Terrain Colors
* **Ocean Shader**: In [`src/3d/Ocean.js`](file:///c:/Users/knith/Downloads/All_projects/port/portfolio/src/3d/Ocean.js), adjust `uDeepColor`, `uShallowColor`, and `uFoamColor`.
* **Island Terrain**: In [`src/3d/IslandGeometry.js`](file:///c:/Users/knith/Downloads/All_projects/port/portfolio/src/3d/IslandGeometry.js), customize `sandColor`, `jungleColor`, and `mountainStone`.

### 3. Typography & Styling
Edit [`src/styles/treasureIsland.css`](file:///c:/Users/knith/Downloads/All_projects/port/portfolio/src/styles/treasureIsland.css):
* Fonts used: `Cinzel` (display headings), `IM Fell English` (antique quotes & titles), and `Crimson Text` (body text).
* Color variables in `:root` (`--parchment`, `--ink-dark`, `--accent-red`, `--accent-gold`).

---

## 📁 File Structure

```
portfolio/
├── index.html                           # Google Fonts & entry HTML
├── package.json                         # Three.js, GSAP, React, Vite
├── README.md                            # Documentation & customization guide
├── src/
│   ├── main.jsx                         # App mount
│   ├── App.jsx                          # Main controller & scroll listener
│   ├── 3d/
│   │   ├── IslandScene.js               # Core Three.js renderer, lighting, loop
│   │   ├── IslandGeometry.js            # Procedural island mesh (sand, jungle, peaks)
│   │   ├── Ocean.js                     # Custom shader ocean with waves & foam
│   │   ├── Vegetation.js                # Instanced swaying palm trees
│   │   ├── Landmarks.js                 # Procedural skull, waterfall, ships, serpent, chest
│   │   ├── DashedTrail.js               # Marching-ants 3D trail & markers (1-8)
│   │   └── CameraController.js          # GSAP curved camera flight & controls
│   ├── components/
│   │   ├── Canvas3D.jsx                 # Three.js React canvas wrapper
│   │   ├── UIOverlay.jsx                # Title banner, Quote scroll, Legend, Compass
│   │   ├── WaypointCard.jsx             # Parchment popup card
│   │   ├── PortfolioSections.jsx        # About, Projects, Skills, Contact sections
│   │   └── LoadingScreen.jsx            # Rotating compass loading screen
│   ├── constants/
│   │   └── waypointData.js              # Waypoint details and project metadata
│   └── styles/
│       └── treasureIsland.css           # Complete antique parchment styling
```
