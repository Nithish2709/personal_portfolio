import { useState, useCallback, useMemo, useRef } from 'react';
import MiniMe from './MiniMe';
import { SVG_LOCATIONS } from '../constants/mapCoordinates';
import content from '../content/content.json';

/**
 * AnimatedTreasureMap - 3D Floating Animation of the Exact Treasure Island Map.
 * Features:
 * - Continuous 3D floating & levitation animation (gentle pitch, yaw, and vertical bob)
 * - Dynamic synchronized 3D ground shadow that pulses as the island hovers
 * - Interactive 3D mouse parallax tilt & ambient lantern candlelight sheen
 * - 3D Pop-out depth layers for markers, walking Mini-Me, and landmark animations
 * - Live animated flowing waterfall, glowing skull eyes, sparkling treasure chest,
 *   waving pirate flags, crawling red adventure trail, and rolling ocean ripples
 */
export default function AnimatedTreasureMap({
  onLocationSelect,
  reducedMotion,
  onWalkStatusChange,
}) {
  const [miniMePos, setMiniMePos] = useState({ x: 31.6, y: 29.2 });
  const [isWalking, setIsWalking] = useState(false);
  const [targetPos, setTargetPos] = useState(null);
  const [hoveredLoc, setHoveredLoc] = useState(null);

  // 3D Parallax & Lantern Light State
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [lanternPos, setLanternPos] = useState({ x: 50, y: 50 });
  const [zoomTransform, setZoomTransform] = useState({ scale: 1, x: 0, y: 0, rotX: 0, rotY: 0 });

  const containerRef = useRef(null);

  const locationsList = useMemo(() => {
    return content.locations.map((loc) => {
      const pageData = content[loc.id] || {};
      const coords = SVG_LOCATIONS[loc.id] || { x: 600, y: 300, pctX: 50, pctY: 50 };
      return {
        ...loc,
        subtitle: pageData.subtitle || '',
        ...coords,
      };
    });
  }, []);

  // Handle Interactive 3D Mouse Parallax
  const handleMouseMove = useCallback(
    (e) => {
      if (reducedMotion || isWalking || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;

      const pctX = (clientX / rect.width) * 100;
      const pctY = (clientY / rect.height) * 100;

      // 3D tilt angles based on cursor offset
      const tiltX = ((clientY / rect.height) - 0.5) * -10;
      const tiltY = ((clientX / rect.width) - 0.5) * 10;

      setTilt({ x: tiltX, y: tiltY });
      setLanternPos({ x: pctX, y: pctY });
    },
    [reducedMotion, isWalking]
  );

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
    setLanternPos({ x: 50, y: 50 });
  }, []);

  // Handle Location Selection with 3D Cinematic Travel
  const handleLocationClick = useCallback(
    (locId) => {
      if (isWalking) return;
      const target = SVG_LOCATIONS[locId];
      if (!target) return;

      const locInfo = content.locations.find((l) => l.id === locId);
      if (onWalkStatusChange) {
        onWalkStatusChange(`Traveling to ${locInfo?.name || 'destination'}...`);
      }

      if (reducedMotion) {
        setMiniMePos({ x: target.pctX, y: target.pctY });
        onLocationSelect(locId);
        return;
      }

      // 3D Cinematic dive & bank towards clicked landmark
      const zoomX = (50 - target.pctX) * 0.4;
      const zoomY = (50 - target.pctY) * 0.4;
      const rotX = (target.pctY - 50) * 0.15;
      const rotY = (50 - target.pctX) * 0.15;

      setZoomTransform({ scale: 1.18, x: zoomX, y: zoomY, rotX, rotY });
      setIsWalking(true);
      setTargetPos({ x: target.pctX, y: target.pctY });

      setTimeout(() => {
        setMiniMePos({ x: target.pctX, y: target.pctY });
        setIsWalking(false);
        setTargetPos(null);
        setZoomTransform({ scale: 1, x: 0, y: 0, rotX: 0, rotY: 0 });
        if (onWalkStatusChange) onWalkStatusChange('');
        onLocationSelect(locId);
      }, 1650);
    },
    [isWalking, reducedMotion, onLocationSelect, onWalkStatusChange]
  );

  return (
    <div
      ref={containerRef}
      className="floating-island-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Dynamic 3D Ground Shadow beneath the floating island */}
      <div className="floating-island-ground-shadow" aria-hidden="true" />

      {/* The 3D Floating Island Body */}
      <div
        className={`floating-island-card ${isWalking ? 'is-cinematic-travel' : ''}`}
        style={{
          transform: isWalking
            ? `scale(${zoomTransform.scale}) translate3d(${zoomTransform.x}%, ${zoomTransform.y}%, 80px) rotateX(${zoomTransform.rotX}deg) rotateY(${zoomTransform.rotY}deg)`
            : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        {/* Dynamic lantern candlelight reflection */}
        <div
          className="lantern-light-overlay"
          style={{
            background: `radial-gradient(circle 420px at ${lanternPos.x}% ${lanternPos.y}%, rgba(255, 235, 185, 0.24) 0%, rgba(255, 215, 130, 0.08) 50%, transparent 80%)`,
          }}
          aria-hidden="true"
        />

        {/* Ambient atmospheric drifting fog */}
        <div className="ambient-map-fog" aria-hidden="true" />

        {/* The Exact Illustrated Island Map Artwork Base */}
        <img
          src="/treasure-map.jpg"
          alt="Authentic Illustrated 3D Floating Treasure Island Map"
          className="exact-map-artwork-image"
        />

        {/* Live Vector SVG Animation Overlay perfectly mapped over the artwork */}
        <svg
          className="exact-map-svg-overlays"
          viewBox="0 0 1200 622.5"
          preserveAspectRatio="none"
          role="img"
          aria-label="Interactive animated elements overlay"
        >
          <defs>
            <linearGradient id="liveWaterfallGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="60%" stopColor="#bae6fd" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.9" />
            </linearGradient>

            <filter id="purpleGlowPulse" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* ========================================================
              1. ANIMATED OCEAN WATER SHIMMER & SURF WAVES
              ======================================================== */}
          <g className="live-ocean-ripples" aria-hidden="true">
            <path d="M 235 185 Q 285 175 335 195 Q 375 210 415 190" className="live-ocean-wave wave-1" />
            <path d="M 250 215 Q 305 200 355 220" className="live-ocean-wave wave-2" />
            <path d="M 855 140 Q 915 125 975 145 T 1075 150" className="live-ocean-wave wave-1" />
            <path d="M 885 165 Q 945 155 1005 170" className="live-ocean-wave wave-2" />
            <path d="M 400 580 Q 480 565 560 585 T 720 575" className="live-ocean-wave wave-2" />
            <path d="M 750 590 Q 830 575 910 595 T 1060 585" className="live-ocean-wave wave-1" />
          </g>

          {/* ========================================================
              2. CRAWLING MARCHING ADVENTURE TRAIL
              ======================================================== */}
          <g className="live-adventure-trail" aria-hidden="true">
            <path
              d="M 379 182 C 450 145 540 105 649 88 C 700 135 735 190 759 238 C 730 268 700 285 675 304 C 740 330 810 338 881 330"
              className="crawling-red-path"
            />
            <path
              d="M 379 182 C 345 250 330 350 309 461 C 375 450 450 445 530 470 C 640 460 740 490 830 530 C 860 545 885 545 906 539"
              className="crawling-red-path"
            />
          </g>

          {/* ========================================================
              3. FLOWING CASCADE (Location 4: Hidden Waterfall)
              ======================================================== */}
          <g className="live-waterfall-streams" transform="translate(675, 304)" aria-hidden="true">
            <path d="M -8 -45 C -7 -20 -9 -5 -8 10" className="falling-water-stream stream-fast" />
            <path d="M -2 -48 C -1 -25 -2 -8 -1 12" className="falling-water-stream stream-mid" />
            <path d="M 5 -46 C 4 -22 6 -6 5 10" className="falling-water-stream stream-slow" />
            <ellipse cx="0" cy="12" rx="22" ry="7" className="lagoon-mist-splash" />
            <ellipse cx="0" cy="12" rx="14" ry="4" className="lagoon-water-ripple" />
          </g>

          {/* ========================================================
              4. GLOWING SKULL EYES (Location 5: Skull Rock)
              ======================================================== */}
          <g className="live-skull-eyes" transform="translate(881, 330)" aria-hidden="true">
            <circle cx="-10" cy="-15" r="4.2" className="skull-eye-ember" filter="url(#purpleGlowPulse)" />
            <circle cx="6"   cy="-14" r="4.2" className="skull-eye-ember" filter="url(#purpleGlowPulse)" />
          </g>

          {/* ========================================================
              5. FLUTTERING WATCHTOWER FLAG (Location 6: Pirate's Lookout)
              ======================================================== */}
          <g className="live-lookout-flag" transform="translate(309, 412)" aria-hidden="true">
            <path
              d="M 0 0 C 8 -4 14 2 20 -1 C 15 5 8 2 0 4 Z"
              fill="#18181b"
              className="fluttering-flag-mesh"
            />
          </g>

          {/* ========================================================
              6. MYSTICAL CAVERN TORCH (Location 7: Cave of Whispers)
              ======================================================== */}
          <g className="live-cave-torch" transform="translate(530, 475)" aria-hidden="true">
            <ellipse cx="0" cy="6" rx="15" ry="7" className="cave-torch-pulse" />
          </g>

          {/* ========================================================
              7. SPARKLING GOLD & PULSING 'X' (Location 8: Treasure Cove)
              ======================================================== */}
          <g className="live-treasure-cove" transform="translate(906, 539)" aria-hidden="true">
            <circle cx="2" cy="2" r="18" className="red-x-pulse-aura" />
            <g className="chest-glint glint-a" transform="translate(-40, -15)">
              <path d="M 0 -7 Q 1 -1 7 0 Q 1 1 0 7 Q -1 1 -7 0 Q -1 -1 0 -7 Z" fill="#fef08a" />
            </g>
            <g className="chest-glint glint-b" transform="translate(-25, -28)">
              <path d="M 0 -5 Q 1 -1 5 0 Q 1 1 0 5 Q -1 1 -5 0 Q -1 -1 0 -5 Z" fill="#fbbf24" />
            </g>
            <g className="chest-glint glint-c" transform="translate(-55, -24)">
              <path d="M 0 -6 Q 1 -1 6 0 Q 1 1 0 6 Q -1 1 -6 0 Q -1 -1 0 -6 Z" fill="#fde047" />
            </g>
          </g>

          {/* ========================================================
              8. DRIFTING COMPASS NEEDLE & SHIP SWELL
              ======================================================== */}
          <g className="live-compass-needle" transform="translate(130, 245)" aria-hidden="true">
            <path d="M 0 0 L -3.5 -22 L 0 -42 L 3.5 -22 Z" fill="#b91c1c" className="compass-needle-tip" />
            <circle cx="0" cy="0" r="3" fill="#fde047" stroke="#451a03" strokeWidth="1" />
          </g>

          <g className="live-galleon-rock" transform="translate(955, 105)" aria-hidden="true">
            <ellipse cx="0" cy="36" rx="32" ry="5" className="ship-water-wake" />
            <path d="M 14 -58 Q 22 -62 30 -59 Q 22 -55 14 -56 Z" fill="#18181b" className="flag-wind-flutter" />
          </g>

          <g className="live-serpent-splash" transform="translate(1090, 275)" aria-hidden="true">
            <ellipse cx="-18" cy="12" rx="11" ry="3" className="serpent-splash-circle" />
            <ellipse cx="6"   cy="12" rx="13" ry="3.5" className="serpent-splash-circle" />
          </g>

          {/* ========================================================
              9. 3D POP-OUT INTERACTIVE NUMBERED HOTSPOTS (1 TO 8)
              ======================================================== */}
          <g className="live-landmarks-layer">
            {locationsList.map((loc) => {
              const isHovered = hoveredLoc === loc.id;
              return (
                <g
                  key={loc.id}
                  className={`svg-landmark-spot ${isHovered ? 'spot-hovered' : ''}`}
                  transform={`translate(${loc.x}, ${loc.y})`}
                  onClick={() => handleLocationClick(loc.id)}
                  onMouseEnter={() => setHoveredLoc(loc.id)}
                  onMouseLeave={() => setHoveredLoc(null)}
                  tabIndex={0}
                  role="button"
                  aria-label={`Explore Location ${loc.number}: ${loc.name} (${loc.subtitle})`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleLocationClick(loc.id);
                    }
                  }}
                >
                  <circle cx="0" cy="0" r="22" className="landmark-pulse-ring" />
                  <circle cx="0" cy="0" r="14" className="landmark-coin-face" />
                  <circle cx="0" cy="0" r="11.5" className="landmark-coin-inner" />
                  <text
                    x="0"
                    y="4.5"
                    textAnchor="middle"
                    className="landmark-coin-text"
                  >
                    {loc.number === 8 ? '✕' : loc.number}
                  </text>

                  {isHovered && (
                    <g className="svg-floating-tooltip" transform="translate(0, -32)" pointerEvents="none">
                      <rect
                        x="-85"
                        y="-42"
                        width="170"
                        height="44"
                        rx="6"
                        className="svg-tooltip-bg"
                      />
                      <polygon points="0,0 -6,-6 6,-6" className="svg-tooltip-arrow" />
                      <text x="0" y="-24" textAnchor="middle" className="svg-tooltip-title">
                        #{loc.number} {loc.name}
                      </text>
                      <text x="0" y="-10" textAnchor="middle" className="svg-tooltip-subtitle">
                        {loc.subtitle} · Travel &rarr;
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </g>
        </svg>

        {/* Mini-Me Explorer Character - Standing & Walking in 3D */}
        <MiniMe
          position={miniMePos}
          isWalking={isWalking}
          targetPosition={targetPos}
          reducedMotion={reducedMotion}
          onWalkComplete={() => {}}
        />
      </div>
    </div>
  );
}
