import React, { useEffect, useState } from 'react';

interface ConfettiBurstProps {
  triggerKey: number;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  angle: number;
  distance: number;
  size: number;
}

const COLORS = ['#3fb950', '#58a6ff', '#a371f7', '#f78166', '#d29922'];

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ triggerKey }) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (triggerKey === 0) return;
    const batch: Particle[] = Array.from({ length: 24 }).map((_, i) => ({
      id: triggerKey * 100 + i,
      x: 50 + (Math.random() - 0.5) * 20,
      y: 35 + (Math.random() - 0.5) * 15,
      color: COLORS[i % COLORS.length],
      angle: (Math.PI * 2 * i) / 24 + (Math.random() - 0.5) * 0.3,
      distance: 60 + Math.random() * 140,
      size: 5 + Math.random() * 5,
    }));
    setParticles(batch);
    const t = setTimeout(() => setParticles([]), 900);
    return () => clearTimeout(t);
  }, [triggerKey]);

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((p) => {
        const tx = Math.cos(p.angle) * p.distance;
        const ty = Math.sin(p.angle) * p.distance;
        return (
          <span
            key={p.id}
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              transform: `translate(${tx}px, ${ty}px) scale(0)`,
              opacity: 0,
              transition: 'transform 750ms cubic-bezier(0.16, 1, 0.3, 1), opacity 750ms ease-out',
            }}
            className="absolute rounded-full animate-ping"
          />
        );
      })}
    </div>
  );
};
