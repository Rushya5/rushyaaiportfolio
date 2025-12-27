import { useEffect, useState } from 'react';

interface TrailPoint {
  x: number;
  y: number;
  id: number;
}

const CursorTrail = () => {
  const [trail, setTrail] = useState<TrailPoint[]>([]);

  useEffect(() => {
    let animationId: number;
    let lastTime = 0;
    const trailLength = 8;

    const updateTrail = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastTime > 16) { // Throttle to ~60fps
        setTrail(prevTrail => {
          const newPoint = { x: e.clientX, y: e.clientY, id: now };
          const newTrail = [newPoint, ...prevTrail.slice(0, trailLength - 1)];
          return newTrail;
        });
        lastTime = now;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      animationId = requestAnimationFrame(() => updateTrail(e));
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  return (
    <>
      {trail.map((point, index) => (
        <div
          key={point.id}
          className="cursor-trail"
          style={{
            left: point.x - 10,
            top: point.y - 10,
            opacity: (trail.length - index) / trail.length * 0.6,
            transform: `scale(${(trail.length - index) / trail.length})`,
            background: `radial-gradient(circle, hsl(217 91% 60% / ${0.8 - index * 0.1}), hsl(262 83% 58% / ${0.4 - index * 0.05}))`,
          }}
        />
      ))}
    </>
  );
};

export default CursorTrail;