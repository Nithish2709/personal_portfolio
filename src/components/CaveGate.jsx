import { useState, useCallback } from 'react';

/**
 * CaveGate - End-of-section navigation connecting to the next island location.
 * Big arched pirate cavern at the bottom of each page.
 * Clicking walks mini-me into the cavern, then opens the next island stop.
 * Final location (Treasure Cove) has no gate.
 */
export default function CaveGate({ location, onNext, isFinal, reducedMotion }) {
  const [isWalkingIntoCave, setIsWalkingIntoCave] = useState(false);

  const handleGateClick = useCallback(() => {
    if (reducedMotion) {
      onNext();
      return;
    }
    setIsWalkingIntoCave(true);
    setTimeout(() => {
      setIsWalkingIntoCave(false);
      onNext();
    }, 1200);
  }, [onNext, reducedMotion]);

  if (isFinal || !location) {
    return null;
  }

  return (
    <div className="cave-gate">
      <svg
        className="cave-svg"
        viewBox="0 0 240 140"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Cave entrance arch"
      >
        <path
          d="M 20 120 Q 120 20 220 120 L 240 120 L 240 140 L 0 140 L 0 120 Z"
          fill="#1a150d"
          stroke="#100a05"
          strokeWidth="4"
        />
        <path
          d="M 40 120 Q 120 40 200 120 L 200 130 Q 120 60 40 130 Z"
          fill="#0d0a05"
        />
        <path
          d="M 20 120 Q 120 20 220 120"
          fill="none"
          stroke="#4a3f2e"
          strokeWidth="3"
        />
        {isWalkingIntoCave && (
          <g className="me-walking">
            <circle cx="120" cy="105" r="7" fill="#f0e68c" />
            <path
              d="M 120 105 L 170 120"
              stroke="#2c2415"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        )}
      </svg>
      <h3 className="accent">Next: {location.name} &rarr;</h3>
      <p>Location {location.number} of the island awaits your arrival.</p>
      <button
        className="cave-button"
        type="button"
        onClick={handleGateClick}
        disabled={isWalkingIntoCave}
      >
        {isWalkingIntoCave ? 'Entering Cavern...' : `Enter ${location.name}`}
      </button>
    </div>
  );
}
