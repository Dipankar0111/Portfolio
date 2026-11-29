import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    if (!media.matches) return;
    setEnabled(true);

    const pos = { x: -100, y: -100, rx: -100, ry: -100 };
    let hovered = false;
    let pressed = false;
    let visible = false;
    let rafId = 0;

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      visible = true;
      const target = e.target;
      hovered = Boolean(
        target?.closest?.('a, button, input, textarea, [role="button"]')
      );
    };

    const onDown = () => {
      pressed = true;
    };

    const onUp = () => {
      pressed = false;
    };

    const onLeave = () => {
      visible = false;
    };

    const render = () => {
      rafId = requestAnimationFrame(render);
      pos.rx += (pos.x - pos.rx) * 0.18;
      pos.ry += (pos.y - pos.ry) * 0.18;

      const dot = dotRef.current;
      const ring = ringRef.current;
      if (!dot || !ring) return;

      const opacity = visible ? '1' : '0';
      dot.style.opacity = opacity;
      ring.style.opacity = opacity;

      const dotScale = pressed ? 0.7 : hovered ? 0.5 : 1;
      dot.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${dotScale})`;

      const ringScale = pressed ? 0.8 : hovered ? 1.5 : 1;
      ring.style.transform = `translate3d(${pos.rx}px, ${pos.ry}px, 0) translate(-50%, -50%) scale(${ringScale})`;
      ring.style.borderColor = hovered
        ? 'rgba(242, 239, 233, 0.85)'
        : 'rgba(242, 239, 233, 0.42)';
      ring.style.backgroundColor = hovered
        ? 'rgba(242, 239, 233, 0.08)'
        : 'transparent';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Inner precision dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-1.5 w-1.5 rounded-full bg-[#F2EFE9] opacity-0 transition-opacity duration-150"
      />
      {/* Outer magnetic orbital ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9998] h-8 w-8 rounded-full border border-[#F2EFE9]/45 opacity-0 transition-[opacity,border-color,background-color] duration-200"
      />
    </>
  );
}
