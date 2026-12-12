import { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'hero', num: '01', label: 'Introduction' },
  { id: 'story', num: '02', label: 'Architecture' },
  { id: 'projects', num: '03', label: 'Projects' },
  { id: 'skills', num: '04', label: 'Capabilities' },
  { id: 'about', num: '05', label: 'About' },
  { id: 'contact', num: '06', label: 'Contact' },
];

export default function SectionRail() {
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const current = SECTIONS.find((s) => s.id === activeId) ?? SECTIONS[0];

  return (
    <>
      {/* Left Vertical Section Indicator (Video 00:00) */}
      <aside
        aria-hidden="true"
        className="pointer-events-none fixed top-1/2 left-5 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 mix-blend-difference xl:flex"
      >
        <span className="font-mono-tabular text-[11px] font-medium text-white/80">
          {current.num}
        </span>
        <span className="h-16 w-px bg-white/30" />
        <span className="[writing-mode:vertical-rl] rotate-180 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">
          {current.label}
        </span>
      </aside>

      {/* Right Edge Interactive Section Dots (Video 00:00–00:02) */}
      <nav
        aria-label="Section progress"
        className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 mix-blend-difference lg:flex"
      >
        {SECTIONS.map((sec) => {
          const isActive = sec.id === activeId;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              aria-label={`Jump to ${sec.label}`}
              className="group flex h-5 w-5 items-center justify-center"
            >
              <span
                className={`block rounded-full transition-all duration-200 ${
                  isActive
                    ? 'h-2.5 w-2.5 bg-white'
                    : 'h-1.5 w-1.5 border border-white/60 bg-transparent group-hover:border-white'
                }`}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}
