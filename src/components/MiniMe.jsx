import { useEffect, useState, useRef } from 'react';

/**
 * MiniMe - Animated explorer sprite character that walks along the island trail.
 * Position is represented as percentage coordinates ({ x, y }) matching the responsive map.
 */
export default function MiniMe({ position, isWalking, targetPosition, onWalkComplete, reducedMotion }) {
  const [currentPos, setCurrentPos] = useState(position);
  const startPosRef = useRef(position);

  // Animate walking smoothly between current position and target position
  useEffect(() => {
    if (!isWalking || reducedMotion || !targetPosition) {
      if (reducedMotion && onWalkComplete) {
        onWalkComplete();
      }
      return;
    }

    const duration = 1600;
    const startTime = performance.now();
    const startPos = { ...startPosRef.current };

    let animationFrameId;

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease in-out quadratic for natural walking pace
      const eased = progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;

      const nextX = startPos.x + (targetPosition.x - startPos.x) * eased;
      const nextY = startPos.y + (targetPosition.y - startPos.y) * eased;

      setCurrentPos({ x: nextX, y: nextY });

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        startPosRef.current = targetPosition;
        if (onWalkComplete) {
          onWalkComplete();
        }
      }
    }

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isWalking, targetPosition, reducedMotion, onWalkComplete]);

  if (reducedMotion) return null;

  return (
    <div
      className={`mini-me-character ${isWalking ? 'is-walking' : 'is-idle'}`}
      style={{
        position: 'absolute',
        left: `${currentPos.x}%`,
        top: `${currentPos.y}%`,
        width: '44px',
        height: '44px',
        transform: 'translate(-50%, -85%) translateZ(32px)',
        transformStyle: 'preserve-3d',
        zIndex: 40,
        pointerEvents: 'none',
        willChange: 'left, top',
      }}
      aria-hidden="true"
    >
      <div className="mini-me-shadow" />
      <img
        src="/sprite.svg"
        alt="Nithish Explorer Character"
        className="mini-me-sprite"
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.45))',
        }}
      />
      {isWalking && (
        <div className="mini-me-dust" />
      )}
    </div>
  );
}
