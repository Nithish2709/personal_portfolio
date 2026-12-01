import { useState, useEffect, useRef, useCallback } from 'react';
import Canvas3D from './components/Canvas3D';
import UIOverlay from './components/UIOverlay';
import WaypointCard from './components/WaypointCard';
import PortfolioSections from './components/PortfolioSections';
import LoadingScreen from './components/LoadingScreen';
import './styles/treasureIsland.css';

/**
 * Treasure Island - Main Application Container.
 * Manages 3D scene, scroll-driven camera journey, waypoints, and portfolio sections.
 */
export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeWaypoint, setActiveWaypoint] = useState(null);
  const [hoveredWaypoint, setHoveredWaypoint] = useState(null);
  const canvasRef = useRef(null);

  // Handle scroll progress across the island flyover
  const handleScroll = useCallback(() => {
    if (!canvasRef.current) return;
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;

    // First viewport height is the 3D island overview & initial sweep
    const progress = Math.min(scrollY / (windowHeight * 1.5), 1.0);
    canvasRef.current.setScrollProgress(progress);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Handle Waypoint Selection & Camera Fly
  const handleSelectWaypoint = useCallback((wp) => {
    setActiveWaypoint(wp);
    if (canvasRef.current) {
      canvasRef.current.flyToWaypoint(wp);
    }
  }, []);

  // Handle Overview / Reset Camera View
  const handleResetView = useCallback(() => {
    setActiveWaypoint(null);
    if (canvasRef.current) {
      canvasRef.current.flyToOverview();
    }
  }, []);

  // Explore button on card: scrolls down to the corresponding portfolio section
  const handleExploreSection = useCallback(() => {
    setActiveWaypoint(null);
    const targetElement = document.getElementById('about');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="treasure-island-app">
      {/* 1. Loading Screen with rotating antique compass */}
      <LoadingScreen isLoading={isLoading} />

      {/* 2. Vintage Paper Grain & Aged Vignette Overlay */}
      <div className="paper-grain-overlay" aria-hidden="true" />

      {/* 3. Three.js 3D Interactive Scene */}
      <Canvas3D
        ref={canvasRef}
        onWaypointClick={handleSelectWaypoint}
        onWaypointHover={setHoveredWaypoint}
        onReady={() => setIsLoading(false)}
      />

      {/* 4. Antique UI Overlays (Title banner, Quote, Legend, Compass) */}
      <UIOverlay
        onSelectWaypoint={handleSelectWaypoint}
        activeWaypoint={activeWaypoint}
        hoveredWaypoint={hoveredWaypoint}
        onResetView={handleResetView}
      />

      {/* 5. Waypoint Information Popup Card */}
      {activeWaypoint && (
        <WaypointCard
          waypoint={activeWaypoint}
          onClose={() => setActiveWaypoint(null)}
          onExplore={handleExploreSection}
        />
      )}

      {/* 6. Scrollable Portfolio Sections (About, Projects, Skills, Contact) */}
      <PortfolioSections onFlyToWaypoint={handleSelectWaypoint} />
    </div>
  );
}
