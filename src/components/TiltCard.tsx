import { type MouseEvent, type ReactNode, useRef, useState } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltCard({ children, className = '', maxTilt = 4.5 }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg) translateZ(0px)');
  const [sheen, setSheen] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);

    setTransform(`rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px) translateZ(8px)`);
    setSheen({ x: px * 100, y: py * 100 });
  };

  const handleMouseLeave = () => {
    setTransform('rotateX(0deg) rotateY(0deg) translateY(0px) translateZ(0px)');
    setSheen({ x: 50, y: 50 });
  };

  return (
    <div className="tilt-stage h-full">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transform }}
        className={`tilt-card relative h-full ${className}`}
      >
        {children}
        <div
          aria-hidden="true"
          className="tilt-sheen absolute inset-0 rounded-[inherit]"
          style={{
            background: `radial-gradient(circle at ${sheen.x}% ${sheen.y}%, rgba(216,173,56,0.12), transparent 55%)`,
          }}
        />
      </div>
    </div>
  );
}
