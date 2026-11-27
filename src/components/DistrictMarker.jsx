import { useState } from 'react';

/**
 * DistrictMarker - clickable numbered marker on the city map.
 * Keyboard accessible with visible focus styles and tooltip on hover/focus.
 */
export default function DistrictMarker({ district, onClick, isActive, left, top }) {
  const [isFocused, setIsFocused] = useState(false);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(district.id);
    }
  };

  return (
    <button
      onClick={() => onClick(district.id)}
      onKeyDown={handleKeyDown}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      onMouseEnter={() => setIsFocused(true)}
      onMouseLeave={() => setIsFocused(false)}
      role="button"
      tabIndex={0}
      aria-label={`Go to ${district.name} (District ${district.number})`}
      aria-pressed={isActive}
      style={{
        position: 'absolute',
        left: left ?? 0,
        top: top ?? 0,
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        border: `2px solid ${isActive ? '#ffb400' : '#00f3ff'}`,
        background: isActive ? '#ffb400' : 'transparent',
        color: isActive ? '#0a0a0f' : '#00f3ff',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '14px',
        fontWeight: '700',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: isActive
          ? '0 0 15px rgba(255, 180, 0, 0.6)'
          : '0 0 10px rgba(0, 243, 255, 0.4)',
        transition: 'all 150ms ease',
        zIndex: 10,
        transform: 'translate(-50%, -50%)',
      }}
    >
      {district.number}
      {isFocused && (
        <span
          style={{
            position: 'absolute',
            bottom: '55px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#141421',
            border: '1px solid #00f3ff',
            color: '#00f3ff',
            padding: '4px 8px',
            fontSize: '12px',
            fontFamily: "'JetBrains Mono', monospace",
            whiteSpace: 'nowrap',
            borderRadius: '4px',
            pointerEvents: 'none',
            zIndex: 100,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)',
          }}
        >
          {district.name}
        </span>
      )}
    </button>
  );
}
