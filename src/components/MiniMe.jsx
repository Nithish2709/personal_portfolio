import { useEffect, useRef, useState } from 'react';

/**
 * MiniMe - swappable sprite character that walks along a dotted path.
 * The sprite asset (public/sprite-minime.svg) can be replaced later.
 * Position is controlled by the parent; walking animation is internal.
 */
export default function MiniMe({ position, isWalking, targetPosition, onWalkComplete, reducedMotion }) {
  const currentPosRef = useRef(position);
  const [walkProgress, setWalkProgress] = useState(0);

  useEffect(() => {
    currentPosRef.current = position;
  }, [position]);

  useEffect(() => {
    if (!isWalking || reducedMotion || !targetPosition) {
      setWalkProgress(0);
      if (reducedMotion && onWalkComplete) onWalkComplete();
      return;
    }

    const duration = 1800;
    const start = performance.now();
    const startPos = { ...currentPosRef.current };

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);

      const x = startPos.x + (targetPosition.x - startPos.x) * progress;
      const y = startPos.y + (targetPosition.y - startPos.y) * progress;
      currentPosRef.current = { x, y };
      setWalkProgress(progress);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else if (onWalkComplete) {
        onWalkComplete();
      }
    }

    const raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [isWalking, targetPosition, reducedMotion, onWalkComplete]);

  if (reducedMotion) return null;

  return (
    <div
      style={{
        position: 'absolute',
        left: currentPosRef.current.x,
        top: currentPosRef.current.y,
        width: '40px',
        height: '40px',
        zIndex: 50,
        pointerEvents: 'none',
        transform: 'translate(-50%, -50%)',
        willChange: 'left, top',
      }}
    >
      <img
        src="/sprite-minime.svg"
        alt="Mini-me character"
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          animation: isWalking ? 'walkCycle 0.4s steps(4) infinite' : 'none',
        }}
      />
      {isWalking && targetPosition && (
        <div
          className="walking-path"
          style={{
            width: `${walkProgress * 100}%`,
            transition: 'width 1.8s linear',
          }}
        />
      )}
    </div>
  );
}
