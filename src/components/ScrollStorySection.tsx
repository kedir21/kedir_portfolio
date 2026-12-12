import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Code2, Cpu, Database, Globe } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface ScrollStorySectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export default function ScrollStorySection({
  onSelectProject,
}: ScrollStorySectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current || !stageRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=155%',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      // Phase 1: Expand & orbit floating 3D browser cards + code fragments + callouts
      tl.fromTo(
        '.story-card-1',
        { x: -30, y: 30, rotateY: 16, rotateZ: -6, scale: 0.92 },
        { x: -190, y: -70, rotateY: 22, rotateZ: -8, scale: 1, duration: 0.45 },
        0
      )
        .fromTo(
          '.story-card-2',
          { x: 30, y: 40, rotateY: -16, rotateZ: 6, scale: 0.92 },
          { x: 195, y: -40, rotateY: -22, rotateZ: 7, scale: 1, duration: 0.45 },
          0
        )
        .fromTo(
          '.story-card-3',
          { x: -20, y: -20, rotateX: 12, rotateZ: 4, scale: 0.92 },
          { x: -170, y: 115, rotateY: 14, rotateZ: 5, scale: 1, duration: 0.45 },
          0
        )
        .fromTo(
          '.story-card-4',
          { x: 20, y: -30, rotateX: -10, rotateZ: -4, scale: 0.92 },
          { x: 185, y: 120, rotateY: -14, rotateZ: -5, scale: 1, duration: 0.45 },
          0
        )
        .fromTo(
          '.story-code-float',
          { opacity: 0.4, y: 40, scale: 0.9 },
          { opacity: 1, y: -28, scale: 1.04, duration: 0.45 },
          0
        )
        .fromTo(
          '.story-callout',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, stagger: 0.06, duration: 0.3 },
          0.08
        )
        .to('.story-spine', { scaleY: 1.12, duration: 0.45 }, 0)

        // Phase 2: Converge orbiting layers into unified flagship composition
        .to(
          '.story-callout',
          { opacity: 0, y: -12, duration: 0.25 },
          0.52
        )
        .to(
          '.story-intro-header',
          { opacity: 0, y: -16, duration: 0.25 },
          0.52
        )
        .to(
          '.story-card-1',
          { x: -115, y: 38, rotateY: 6, rotateZ: -2, scale: 0.94, duration: 0.42 },
          0.56
        )
        .to(
          '.story-card-2',
          { x: 115, y: 38, rotateY: -6, rotateZ: 2, scale: 0.94, duration: 0.42 },
          0.56
        )
        .to(
          '.story-card-3',
          { x: -115, y: 158, rotateY: 4, rotateZ: 1, scale: 0.94, duration: 0.42 },
          0.56
        )
        .to(
          '.story-card-4',
          { x: 115, y: 158, rotateY: -4, rotateZ: -1, scale: 0.94, duration: 0.42 },
          0.56
        )
        .to(
          '.story-code-float',
          { y: 92, scale: 0.96, opacity: 0.95, duration: 0.42 },
          0.56
        )

        // Phase 3: Reveal unified finale headline above converged composition
        .fromTo(
          '.story-converge-header',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.3 },
          0.68
        );
    });

    return () => mm.revert();
  }, []);

  const showcaseProjects = [PROJECTS[0], PROJECTS[1], PROJECTS[2], PROJECTS[3]];

  return (
    <section
      id="story"
      ref={containerRef}
      className="relative bg-[#F6F2EA] text-[#171412]"
    >
      <div
        ref={stageRef}
        className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-6 py-12 lg:px-10 lg:py-14"
      >
        {/* Top Stage Bar */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-300/80 pb-5">
          <div>
            <p className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B1E24]">
              02 · Interactive Architecture
            </p>
            <h2 className="mt-1 font-editorial text-3xl font-semibold tracking-tight text-[#171412] sm:text-4xl">
              The Engineering Craft
            </h2>
          </div>

          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-400 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#171412] transition-colors hover:border-[#8B1E24] hover:bg-[#8B1E24] hover:text-[#F6F2EA]"
          >
            <span>Skip to Projects</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Center 3D Choreography Stage */}
        <div className="perspective-1200 relative my-auto flex flex-1 flex-col items-center justify-center py-10 lg:min-h-[600px]">
          {/* Phase 1 Heading */}
          <div className="story-intro-header mb-6 text-center lg:absolute lg:top-6 lg:inset-x-0 lg:mb-0">
            <p className="font-editorial text-2xl italic text-[#8B1E24] sm:text-3xl">
              Layered in precision — React, Next.js, Node.js &amp; Databases
            </p>
          </div>

          {/* Phase 3 Converged Finale Heading */}
          <div className="story-converge-header pointer-events-none hidden text-center lg:block lg:absolute lg:top-4 lg:inset-x-0 lg:z-30 lg:opacity-0">
            <p className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B1E24]">
              03 · Unified System
            </p>
            <h3 className="mt-1 font-editorial text-4xl font-semibold uppercase tracking-tight text-[#171412] sm:text-5xl">
              Engineered To Perform.
            </h3>
          </div>

          {/* Central Vertical Architectural Axis */}
          <div
            aria-hidden="true"
            className="story-spine pointer-events-none hidden h-[440px] w-px bg-gradient-to-b from-transparent via-[#8B1E24]/45 to-transparent lg:block"
          />

          {/* Orbital / Converging 3D Browser Mockups (Desktop absolute choreography, Mobile clean 2-col grid) */}
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:pointer-events-none lg:absolute lg:inset-0 lg:flex lg:items-center lg:justify-center">
            {showcaseProjects.map((project, idx) => {
              const cardClass = `story-card-${idx + 1}`;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className={`${cardClass} pointer-events-auto group preserve-3d relative overflow-hidden rounded-xl border border-zinc-300 bg-white p-2 text-left shadow-[0_24px_60px_rgba(23,20,18,0.14)] transition-shadow duration-200 hover:border-[#8B1E24] hover:shadow-[0_28px_70px_rgba(139,30,36,0.2)] lg:absolute lg:w-[270px] focus-visible:outline-2 focus-visible:outline-[#8B1E24]`}
                >
                  {/* Mini Browser Chrome */}
                  <div className="flex items-center gap-1.5 border-b border-zinc-200 px-2 pb-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-400" />
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-300" />
                    <span className="font-mono-tabular ml-auto text-[9px] text-zinc-500">
                      {project.index} · {project.category}
                    </span>
                  </div>
                  <div className="mt-1.5 aspect-[16/10] overflow-hidden rounded-lg bg-zinc-100">
                    <img
                      src={project.cover}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between px-1">
                    <p className="truncate font-editorial text-base font-semibold text-[#171412]">
                      {project.title}
                    </p>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8B1E24]">
                      Open →
                    </span>
                  </div>
                </button>
              );
            })}

            {/* Central Floating Code / Architecture Core */}
            <div className="story-code-float pointer-events-auto col-span-1 sm:col-span-2 rounded-xl border border-[#171412]/15 bg-[#171412] p-4 text-[#F6F2EA] shadow-2xl lg:relative lg:z-20 lg:w-[250px]">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#E7C6B5]">
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Core Stack
                </span>
                <span className="font-mono-tabular text-[10px] text-zinc-400">
                  Full-Stack
                </span>
              </div>
              <pre className="mt-2.5 font-mono-tabular text-[11px] leading-relaxed text-zinc-200">
{`export async function build() {
  ui: ['React', 'Next.js'],
  api: ['Node.js', 'REST'],
  db: ['MySQL', 'MongoDB']
}`}
              </pre>
            </div>
          </div>

          {/* Editorial Callout Annotations (Desktop, matching video 00:03–00:04) */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block"
          >
            <div className="story-callout absolute top-24 left-6 flex items-center gap-3">
              <div className="text-right">
                <p className="font-editorial text-lg italic text-[#171412]">
                  Component Architecture
                </p>
                <p className="text-[11px] text-zinc-600">React · Next.js · Tailwind</p>
              </div>
              <span className="h-px w-14 bg-[#8B1E24]/50" />
              <Globe className="h-4 w-4 text-[#8B1E24]" />
            </div>

            <div className="story-callout absolute top-28 right-6 flex items-center gap-3">
              <Cpu className="h-4 w-4 text-[#8B1E24]" />
              <span className="h-px w-14 bg-[#8B1E24]/50" />
              <div>
                <p className="font-editorial text-lg italic text-[#171412]">
                  Intelligent APIs
                </p>
                <p className="text-[11px] text-zinc-600">OpenAI · Stripe · TMDB</p>
              </div>
            </div>

            <div className="story-callout absolute bottom-20 left-6 flex items-center gap-3">
              <div className="text-right">
                <p className="font-editorial text-lg italic text-[#171412]">
                  Relational &amp; Cloud Data
                </p>
                <p className="text-[11px] text-zinc-600">MySQL · MongoDB · Supabase</p>
              </div>
              <span className="h-px w-14 bg-[#8B1E24]/50" />
              <Database className="h-4 w-4 text-[#8B1E24]" />
            </div>

            <div className="story-callout absolute right-6 bottom-24 flex items-center gap-3">
              <Code2 className="h-4 w-4 text-[#8B1E24]" />
              <span className="h-px w-14 bg-[#8B1E24]/50" />
              <div>
                <p className="font-editorial text-lg italic text-[#171412]">
                  Real-Time &amp; Routing
                </p>
                <p className="text-[11px] text-zinc-600">TypeScript · Node.js</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Transition Cue into Projects Gallery */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-300/80 pt-5 text-xs">
          <p className="text-zinc-600">
            Click any interactive preview above to inspect implementation details.
          </p>
          <a
            href="#projects"
            className="font-semibold uppercase tracking-[0.16em] text-[#8B1E24] transition-colors hover:text-[#171412]"
          >
            Continue to Full Gallery ↓
          </a>
        </div>
      </div>
    </section>
  );
}
