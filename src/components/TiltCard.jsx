import { useRef, useState } from 'react';

export default function TiltCard({ children, className = '' }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, hovered: false });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 9; // max ±4.5 deg
    const rx = (0.5 - py) * 9;
    setTilt({ rx, ry, mx: px * 100, my: py * 100, hovered: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, hovered: false });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
        transition: tilt.hovered ? 'transform 120ms ease-out' : 'transform 380ms ease-out',
      }}
      className={`tilt-preserve relative ${className}`}
    >
      {/* Specular cursor highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-lg transition-opacity duration-300"
        style={{
          opacity: tilt.hovered ? 1 : 0,
          background: `radial-gradient(420px circle at ${tilt.mx}% ${tilt.my}%, rgba(242, 239, 233, 0.08), transparent 60%)`,
        }}
      />
      {children}
    </div>
  );
}
