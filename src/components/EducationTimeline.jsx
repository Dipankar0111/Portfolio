import { useEffect, useRef, useState } from 'react';
import { EDUCATION } from '../data/portfolio';
import { GraduationIcon } from './Icons';

const YEARS = ['2026 — 2030', '2025', '2023'];

export default function EducationTimeline() {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleMap, setVisibleMap] = useState({});

  useEffect(() => {
    const updateScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = (vh * 0.72 - rect.top) / Math.max(1, rect.height * 0.85);
      setScrollProgress(Math.max(0, Math.min(1, raw)));
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  useEffect(() => {
    const cards = containerRef.current?.querySelectorAll('[data-edu-idx]');
    if (!cards?.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = entry.target.getAttribute('data-edu-idx');
            setVisibleMap((prev) => ({ ...prev, [idx]: true }));
          }
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  // Gentle auto-cycle spotlight across the 3 milestones
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % EDUCATION.length);
    }, 3600);
    return () => clearInterval(timer);
  }, []);

  return (
    <div ref={containerRef} className="relative py-4">
      {/* Vertical Spine Track (Left on mobile, Center on md+) */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-4 md:left-1/2 md:-translate-x-1/2 w-[2px] bg-[#EAE6DF]/12 overflow-hidden"
      >
        {/* Scroll-driven glowing fill */}
        <div
          className="w-full bg-gradient-to-b from-[#10B981] via-[#EAE6DF] to-[#EAE6DF]/40 transition-[height] duration-150 ease-out"
          style={{ height: `${Math.round(scrollProgress * 100)}%` }}
        />
        {/* Continuously moving light beam */}
        <div className="animate-timeline-beam absolute left-0 right-0 h-24 bg-gradient-to-b from-transparent via-[#EAE6DF] to-transparent shadow-[0_0_16px_#EAE6DF]" />
      </div>

      <div className="space-y-12 md:space-y-16">
        {EDUCATION.map((edu, idx) => {
          const isLeft = idx % 2 === 0;
          const isActive = activeIndex === idx;
          const isVisible = Boolean(visibleMap[String(idx)]);
          const isCurrent = idx === 0;

          return (
            <div
              key={edu.degree}
              data-edu-idx={idx}
              onMouseEnter={() => setActiveIndex(idx)}
              className={`relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${idx * 110}ms` }}
            >
              {/* Orbital Node on Spine */}
              <div
                aria-hidden="true"
                className="absolute left-4 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-10"
              >
                {isActive && (
                  <span className="absolute h-7 w-7 rounded-full border border-[#EAE6DF]/50 animate-ping" />
                )}
                <span
                  className={`h-3.5 w-3.5 rounded-full border-2 transition-all duration-300 ${
                    isCurrent
                      ? 'border-[#10B981] bg-[#10B981] shadow-[0_0_14px_#10B981]'
                      : isActive
                        ? 'border-[#EAE6DF] bg-[#EAE6DF] shadow-[0_0_12px_rgba(234,230,223,0.75)]'
                        : 'border-[#EAE6DF]/45 bg-[#050505]'
                  }`}
                />
              </div>

              {/* Year / Milestone Tag on opposite side (desktop) */}
              <div
                className={`hidden md:flex flex-col ${
                  isLeft ? 'md:order-2 items-start pl-4' : 'md:order-1 items-end pr-4'
                }`}
              >
                <span
                  className={`font-bodoni text-3xl lg:text-4xl font-bold tracking-[-0.02em] transition-colors duration-300 ${
                    isActive ? 'text-[#EAE6DF]' : 'text-[#555555]'
                  }`}
                >
                  {YEARS[idx] || edu.period}
                </span>
                <span className="font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#8A8A8A] mt-1">
                  {isCurrent ? '● In Progress' : '✓ Milestone Completed'}
                </span>
              </div>

              {/* Milestone Card */}
              <div
                className={`pl-12 md:pl-0 ${
                  isLeft ? 'md:order-1 md:pr-4' : 'md:order-2 md:pl-4'
                }`}
              >
                <article
                  className={`relative overflow-hidden rounded-xl border p-6 transition-all duration-300 ${
                    isActive
                      ? 'border-[#EAE6DF]/50 bg-[#0F0F0F] -translate-y-1 shadow-[0_18px_44px_-16px_rgba(234,230,223,0.18)]'
                      : 'border-[#EAE6DF]/15 bg-[#0B0B0B] hover:border-[#EAE6DF]/35'
                  }`}
                >
                  {/* Animated top shimmer bar on active card */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 left-0 h-[2px] bg-gradient-to-r from-[#10B981] via-[#EAE6DF] to-transparent transition-all duration-500 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 text-[#9A968E]">
                      <GraduationIcon className="w-4 h-4 text-[#EAE6DF]" />
                      <span className="font-mono-ui text-[11px] uppercase tracking-[0.1em]">
                        {YEARS[idx]} · {edu.period}
                      </span>
                    </div>
                    {isCurrent && (
                      <span className="inline-flex items-center gap-1.5 rounded border border-[#10B981]/45 bg-[#10B981]/10 px-2 py-0.5 font-mono-ui text-[9px] uppercase tracking-[0.08em] text-[#6EE7B7]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
                        Active
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-semibold text-[#EAE6DF] leading-snug mb-2">
                    {edu.degree}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A39F96]">{edu.institution}</p>
                </article>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
