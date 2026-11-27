import { useState, useCallback } from 'react';
import DistrictMarker from '../components/DistrictMarker';
import MiniMe from '../components/MiniMe';
import SkipToList from '../components/SkipToList';
import BackToMap from '../components/BackToMap';
import content from '../content/content.json';

/**
 * CityMap - Homepage illustrated as a cyber city treasure map.
 * Clicking a district triggers the mini-me walk animation, then transitions to that district page.
 */
export default function CityMap({ onDistrictSelect, onSkipListToggle, skipListVisible }) {
  const [miniMePosition, setMiniMePosition] = useState({ x: 60, y: 700 });
  const [isWalking, setIsWalking] = useState(false);
  const [targetPosition, setTargetPosition] = useState(null);

  // District marker positions on the city map (x, y in pixels)
  const districtPositions = {
    about: { x: 180, y: 580 },
    skills: { x: 320, y: 480 },
    projects: { x: 480, y: 520 },
    internship: { x: 680, y: 460 },
    education: { x: 520, y: 650 },
    achievements: { x: 820, y: 600 },
    certifications: { x: 700, y: 720 },
    contact: { x: 900, y: 680 },
  };

  const handleDistrictClick = useCallback((districtId) => {
    const pos = districtPositions[districtId];
    if (!pos) return;

    setIsWalking(true);
    setTargetPosition(pos);

    // After walk completes (~1.8s), trigger district selection
    setTimeout(() => {
      setMiniMePosition(pos);
      setIsWalking(false);
      setTargetPosition(null);
      onDistrictSelect(districtId);
    }, 1900);
  }, [onDistrictSelect]);

  return (
    <div className="page-wrapper" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Skip to list link */}
      <a
        href="#"
        className="skip-to-list"
        onClick={(e) => {
          e.preventDefault();
          onSkipListToggle();
        }}
      >
        Skip to section list
      </a>

      {/* City map SVG */}
      <div
        className="city-map-container"
        style={{
          width: '100%',
          height: '100vh',
          minHeight: '600px',
          position: 'relative',
          background: '#0a0a0f',
        }}
      >
        <img
          src="/city-map.svg"
          alt="Cyber city map illustration"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />

        {/* Mini-me sprite */}
        <MiniMe
          position={miniMePosition}
          isWalking={isWalking}
          targetPosition={targetPosition}
          onWalkComplete={() => {}}
          reducedMotion={false}
        />

        {/* District markers */}
        {content.districts.map((district) => {
          const pos = districtPositions[district.id];
          return (
            <DistrictMarker
              key={district.id}
              district={district}
              onClick={handleDistrictClick}
              isActive={false}
              style={{ left: pos.x, top: pos.y }}
            />
          );
        })}
      </div>

      {/* Skip list menu */}
      {skipListVisible && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 100,
          background: 'rgba(10, 10, 15, 0.95)',
          padding: '2rem',
          border: '1px solid #00f3ff',
          borderRadius: '8px',
          maxWidth: '400px',
          width: '90%',
          maxHeight: '80vh',
          overflowY: 'auto',
        }}>
          <SkipToList districts={content.districts} onNavigate={handleDistrictClick} />
        </div>
      )}
    </div>
  );
}
