import { useCallback, useEffect, useState } from 'react';
import CaveOfWhirlpool from './pages/CaveOfWhirlpool';
import HiddenWaterfall from './pages/HiddenWaterfall';
import Home from './pages/Home';
import JunglePass from './pages/JunglePass';
import ParrotPoint from './pages/ParrotPoint';
import PirateLookout from './pages/PirateLookout';
import ShipwreckShores from './pages/ShipwreckShores';
import SkullRock from './pages/SkullRock';
import TreasureCove from './pages/TreasureCove';

const ROUTES = {
  '/about': ShipwreckShores,
  '/skills': ParrotPoint,
  '/projects': JunglePass,
  '/internship': HiddenWaterfall,
  '/achievements': SkullRock,
  '/education': PirateLookout,
  '/certifications': CaveOfWhirlpool,
  '/contact': TreasureCove,
};

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed || '/';
}

export default function App() {
  const [route, setRoute] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to) => {
    const nextPath = normalizePath(to);
    if (nextPath !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute(nextPath);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const ActivePage = ROUTES[route];
  if (ActivePage) {
    return <ActivePage onNavigate={navigate} />;
  }

  return <Home onNavigate={navigate} />;
}
