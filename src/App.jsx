import { useState, useCallback, useEffect } from 'react';
import CityMap from './components/CityMap';
import BackToMap from './components/BackToMap';
import Gate from './components/Gate';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Internship from './pages/Internship';
import Education from './pages/Education';
import Achievements from './pages/Achievements';
import Certifications from './pages/Certifications';
import Contact from './pages/Contact';
import content from './content/content.json';

// Map district IDs to page components
const PAGE_COMPONENTS = {
  about: About,
  skills: Skills,
  projects: Projects,
  internship: Internship,
  education: Education,
  achievements: Achievements,
  certifications: Certifications,
  contact: Contact,
};

// District order for gate navigation
const DISTRICT_ORDER = content.districts.map((d) => d.id);

export default function App() {
  const [currentView, setCurrentView] = useState('map'); // 'map' or district id
  const [skipListVisible, setSkipListVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const handleDistrictSelect = useCallback((districtId) => {
    setCurrentView(districtId);
    setSkipListVisible(false);
  }, []);

  const handleBackToMap = useCallback(() => {
    setCurrentView('map');
    setSkipListVisible(false);
  }, []);

  const handleGateNext = useCallback((currentDistrictId) => {
    const currentIndex = DISTRICT_ORDER.indexOf(currentDistrictId);
    if (currentIndex >= 0 && currentIndex < DISTRICT_ORDER.length - 1) {
      setCurrentView(DISTRICT_ORDER[currentIndex + 1]);
    }
  }, []);

  const handleSkipListToggle = useCallback(() => {
    setSkipListVisible((prev) => !prev);
  }, []);

  // Detect reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e) => setReducedMotion(e.matches);
    setReducedMotion(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Page component for current view
  const PageComponent = PAGE_COMPONENTS[currentView];

  // Find current district info for gate
  const currentDistrict = content.districts.find((d) => d.id === currentView);
  const isFinal = currentView === 'contact';

  return (
    <div className="app-container">
      {currentView === 'map' ? (
        <CityMap
          onDistrictSelect={handleDistrictSelect}
          onSkipListToggle={handleSkipListToggle}
          skipListVisible={skipListVisible}
        />
      ) : (
        <div className="page-wrapper page-fade" style={{ position: 'relative' }}>
          <BackToMap onBack={handleBackToMap} />
          <PageComponent />
          <Gate
            district={currentDistrict}
            onNext={() => handleGateNext(currentView)}
            isFinal={isFinal}
          />
        </div>
      )}
    </div>
  );
}
