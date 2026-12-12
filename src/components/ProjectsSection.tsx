import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Pause,
  Play,
} from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'AI & Media', 'Frontend'];

const RIBBON_ITEMS = [
  'Selected Works',
  'Full-Stack Engineering',
  'React & Next.js',
  'Node.js & MySQL',
  'AI & Stripe Flows',
  'Interactive UI',
];

const AUTO_ADVANCE_MS = 5500;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 72 : -72,
    opacity: 0,
    scale: 0.97,
    clipPath:
      direction >= 0 ? 'inset(0% 0% 0% 14% round 16px)' : 'inset(0% 14% 0% 0% round 16px)',
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    clipPath: 'inset(0% 0% 0% 0% round 16px)',
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -56 : 56,
    opacity: 0,
    scale: 0.98,
    clipPath:
      direction >= 0 ? 'inset(0% 12% 0% 0% round 16px)' : 'inset(0% 0% 0% 12% round 16px)',
  }),
};

function MarqueeProjectCard({
  project,
  onSelectProject,
}: {
  project: ProjectItem;
  onSelectProject: (project: ProjectItem) => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="group/mcard relative w-[300px] shrink-0 overflow-hidden rounded-2xl border border-[#F6F2EA]/15 bg-[#23070C]/90 p-3 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E63946]/80 hover:bg-[#2E0910] hover:shadow-[0_24px_60px_rgba(230,57,70,0.18)] sm:w-[370px]">
      <button
        type="button"
        onClick={() => onSelectProject(project)}
        className="block w-full text-left focus-visible:outline-2 focus-visible:outline-[#E7C6B5]"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#160406]">
          {!failed ? (
            <img
              src={project.cover}
              alt={`${project.title} preview`}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/mcard:scale-[1.06]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#2B0A0F]">
              <Layers className="h-6 w-6 text-[#E7C6B5]" aria-hidden="true" />
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160406]/85 via-transparent to-transparent opacity-55 transition-opacity duration-300 group-hover/mcard:opacity-30"
          />
          <span className="font-mono-tabular absolute top-3 left-3 rounded bg-[#160406]/80 px-2 py-0.5 text-[10px] font-semibold text-[#E7C6B5] backdrop-blur-sm">
            {project.index}
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3 px-1">
          <div className="min-w-0">
            <h3 className="truncate font-editorial text-2xl font-semibold tracking-tight text-[#F6F2EA] transition-colors group-hover/mcard:text-[#F3D7C7]">
              {project.title}
            </h3>
            <p className="truncate text-[11px] text-[#C7B9AE]">
              {project.subtitle} · {project.tech.slice(0, 3).join(' · ')}
            </p>
          </div>

          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F6F2EA]/20 text-[#E7C6B5] transition-all duration-200 group-hover/mcard:border-[#E63946] group-hover/mcard:bg-[#E63946] group-hover/mcard:text-white">
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </button>
    </div>
  );
}

function ArchiveSlidePreview({
  project,
  onSelectProject,
  shouldSuppressClick,
}: {
  project: ProjectItem;
  onSelectProject: (project: ProjectItem) => void;
  shouldSuppressClick: () => boolean;
}) {
  const [failed, setFailed] = useState(false);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [5, -5]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(px);
    pointerY.set(py);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div className="perspective-1200">
      <motion.button
        type="button"
        onClick={() => {
          if (!shouldSuppressClick()) onSelectProject(project);
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY }}
        className="group/stageimg relative block w-full overflow-hidden rounded-xl border border-[#F6F2EA]/15 bg-[#120305] text-left shadow-[0_24px_60px_rgba(0,0,0,0.45)] focus-visible:outline-2 focus-visible:outline-[#E7C6B5]"
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          {!failed ? (
            <motion.img
              src={project.cover}
              alt={`${project.title} — ${project.subtitle}`}
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              initial={{ scale: 1.07 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/stageimg:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2B0A0F] to-[#120406] p-6 text-center">
              <Layers className="h-8 w-8 text-[#E7C6B5]" aria-hidden="true" />
              <p className="mt-2 font-editorial text-2xl font-semibold text-[#F6F2EA]">
                {project.title}
              </p>
            </div>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160406]/85 via-[#160406]/10 to-transparent opacity-65 transition-opacity duration-300 group-hover/stageimg:opacity-35"
          />

          <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
            <span className="font-mono-tabular rounded bg-[#160406]/80 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#F3D7C7] backdrop-blur-sm">
              CASE {project.index} · {project.category.toUpperCase()}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F2EA]/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#160406] translate-y-1 opacity-0 transition-all duration-300 group-hover/stageimg:translate-y-0 group-hover/stageimg:opacity-100">
              <span>Inspect Case</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </span>
          </div>
        </div>
      </motion.button>
    </div>
  );
}

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isDraggingRef = useRef(false);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isStageHovered, setIsStageHovered] = useState(false);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const safeIndex = activeIndex < filteredProjects.length ? activeIndex : 0;
  const activeProject = filteredProjects[safeIndex] ?? PROJECTS[0];

  const rowOneProjects = [PROJECTS[0], PROJECTS[1], PROJECTS[2], PROJECTS[3]];
  const rowTwoProjects = [PROJECTS[4], PROJECTS[5], PROJECTS[6], PROJECTS[0]];

  const goToSlide = useCallback(
    (nextIdx: number, explicitDir?: number) => {
      const total = filteredProjects.length;
      if (total === 0) return;
      const wrapped = ((nextIdx % total) + total) % total;
      const computedDir =
        explicitDir ?? (wrapped === safeIndex ? 1 : wrapped > safeIndex ? 1 : -1);
      setDirection(computedDir);
      setActiveIndex(wrapped);
    },
    [filteredProjects.length, safeIndex]
  );

  const handleCategoryChange = (category: ProjectCategory) => {
    setActiveCategory(category);
    setDirection(1);
    setActiveIndex(0);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.projects-header-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !isAutoPlaying || isStageHovered || filteredProjects.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % filteredProjects.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isStageHovered, filteredProjects.length]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-20 -mt-8 rounded-t-[2rem] border-t border-[#F6F2EA]/12 bg-[linear-gradient(180deg,#1B0509_0%,#130306_100%)] pt-16 pb-28 text-[#F6F2EA] sm:rounded-t-[2.75rem] lg:pt-20 lg:pb-36"
    >
      {/* Kinetic Editorial Text Ribbon */}
      <div
        aria-hidden="true"
        className="marquee-pause-zone mb-14 overflow-hidden border-y border-[#F6F2EA]/10 bg-[#1E060A] py-3.5"
      >
        <div className="animate-marquee-slow flex w-max items-center gap-8 whitespace-nowrap">
          {[...RIBBON_ITEMS, ...RIBBON_ITEMS, ...RIBBON_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E7C6B5]"
            >
              <span>{item}</span>
              <span className="text-[#E63946]">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Section Header */}
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="projects-header-reveal flex flex-col gap-6 border-b border-[#F6F2EA]/15 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-tabular text-xs font-medium uppercase tracking-[0.2em] text-[#E7C6B5]">
              03 · Selected Works
            </p>
            <h2 className="mt-2 font-editorial text-5xl font-semibold uppercase tracking-tight text-[#F6F2EA] sm:text-7xl [text-wrap:balance]">
              Featured Projects
            </h2>
          </div>

          <p className="max-w-xs text-xs leading-relaxed text-[#D6CEC5]">
            Hover any showcase card to pause the stream, or step through the interactive
            case archive below.
          </p>
        </div>
      </div>

      {/* Dual-Direction Kinetic Projects Marquee (Opposing Streams with Edge Mask Fade) */}
      <div
        className="mt-10 space-y-5 overflow-hidden py-2"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
        }}
      >
        {/* Row 1: Glides Left */}
        <div className="marquee-pause-zone overflow-hidden">
          <div className="animate-marquee-left flex w-max gap-5 px-3">
            {[...rowOneProjects, ...rowOneProjects].map((project, idx) => (
              <MarqueeProjectCard
                key={`r1-${project.id}-${idx}`}
                project={project}
                onSelectProject={onSelectProject}
              />
            ))}
          </div>
        </div>

        {/* Row 2: Glides Right */}
        <div className="marquee-pause-zone overflow-hidden">
          <div className="animate-marquee-right flex w-max gap-5 px-3">
            {[...rowTwoProjects, ...rowTwoProjects].map((project, idx) => (
              <MarqueeProjectCard
                key={`r2-${project.id}-${idx}`}
                project={project}
                onSelectProject={onSelectProject}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Complete Case Archive — Interactive Sliding Spotlight & Index Rail */}
      <div className="mx-auto mt-20 max-w-7xl px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F6F2EA]/12 pb-6">
          <div className="flex items-baseline gap-4">
            <h3 className="font-editorial text-3xl font-semibold tracking-tight text-[#F3D7C7] sm:text-4xl">
              Complete Case Archive
            </h3>
            <span className="font-mono-tabular text-xs font-semibold tracking-widest text-[#E7C6B5]/80">
              {String(safeIndex + 1).padStart(2, '0')} /{' '}
              {String(filteredProjects.length).padStart(2, '0')}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 rounded-full border border-[#F6F2EA]/20 bg-[#23060B] p-1"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                const count =
                  category === 'All'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === category).length;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={`relative min-h-[36px] rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isActive ? 'text-white' : 'text-[#D6CEC5] hover:text-[#F6F2EA]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="projectFilterPill"
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0 rounded-full bg-[#E63946]"
                      />
                    )}
                    <span className="relative z-10">
                      {category} ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            {filteredProjects.length > 1 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsAutoPlaying((prev) => !prev)}
                  aria-label={isAutoPlaying ? 'Pause archive auto-slide' : 'Play archive auto-slide'}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F6F2EA]/20 bg-[#23060B] text-[#E7C6B5] transition-colors hover:border-[#E63946] hover:text-white"
                >
                  {isAutoPlaying ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(safeIndex - 1, -1)}
                  aria-label="Previous project slide"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F6F2EA]/20 bg-[#23060B] text-[#F6F2EA] transition-all hover:border-[#E63946] hover:bg-[#E63946] hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(safeIndex + 1, 1)}
                  aria-label="Next project slide"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F6F2EA]/20 bg-[#23060B] text-[#F6F2EA] transition-all hover:border-[#E63946] hover:bg-[#E63946] hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Interactive Split Stage: Index Rail + Directional Sliding Case Stage */}
        <div
          onMouseEnter={() => setIsStageHovered(true)}
          onMouseLeave={() => setIsStageHovered(false)}
          onKeyDown={(e) => {
            if (filteredProjects.length <= 1) return;
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
              e.preventDefault();
              goToSlide(safeIndex + 1, 1);
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
              e.preventDefault();
              goToSlide(safeIndex - 1, -1);
            }
          }}
          className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch"
        >
          {/* Left: Sliding Index Selector Rail */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#F6F2EA]/12 bg-[#1D0509]/85 p-3 sm:p-4 lg:col-span-5">
            <div className="divide-y divide-[#F6F2EA]/10">
              {filteredProjects.map((project, idx) => {
                const isSelected = idx === safeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    className={`group/rail relative flex w-full items-center justify-between gap-4 overflow-hidden px-3.5 py-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#E7C6B5] ${
                      isSelected ? 'text-[#F6F2EA]' : 'text-[#C7B9AE] hover:text-[#F6F2EA]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="archiveActiveRow"
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0 rounded-xl border border-[#E63946]/35 bg-gradient-to-r from-[#3D0A11]/85 via-[#2C070D]/70 to-transparent"
                      />
                    )}

                    {isSelected && (
                      <motion.span
                        layoutId="archiveActiveIndicator"
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute top-3 bottom-3 left-0 w-1 rounded-r-full bg-[#E63946]"
                      />
                    )}

                    <div className="relative z-10 flex min-w-0 items-baseline gap-4 pl-1.5">
                      <span
                        className={`font-mono-tabular text-xs font-semibold transition-colors ${
                          isSelected ? 'text-[#E63946]' : 'text-[#E7C6B5]/65'
                        }`}
                      >
                        {project.index}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-editorial text-2xl font-semibold tracking-tight transition-transform duration-300 group-hover/rail:translate-x-1">
                          {project.title}
                        </p>
                        <p className="truncate text-[11px] uppercase tracking-[0.14em] text-[#E7C6B5]/75">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    <ArrowRight
                      className={`relative z-10 h-4 w-4 shrink-0 transition-all duration-300 ${
                        isSelected
                          ? 'translate-x-0 text-[#E63946] opacity-100'
                          : '-translate-x-2 text-[#E7C6B5] opacity-0 group-hover/rail:translate-x-0 group-hover/rail:opacity-75'
                      }`}
                      aria-hidden="true"
                    />

                    {isSelected &&
                      isAutoPlaying &&
                      !isStageHovered &&
                      filteredProjects.length > 1 && (
                        <motion.span
                          key={`progress-${activeProject.id}-${safeIndex}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
                          style={{ transformOrigin: 'left center' }}
                          className="absolute right-3 bottom-0 left-3 h-[2px] rounded-full bg-gradient-to-r from-[#E63946] to-[#F3D7C7]"
                        />
                      )}
                  </button>
                );
              })}
            </div>

            {/* Bottom Scrubber Track */}
            {filteredProjects.length > 1 && (
              <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#F6F2EA]/10 px-2 pt-4">
                <span className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#C7B9AE]">
                  {isAutoPlaying && !isStageHovered ? 'Auto-sliding' : 'Manual browse'}
                </span>
                <div className="flex items-center gap-1.5">
                  {filteredProjects.map((project, idx) => {
                    const isSelected = idx === safeIndex;
                    return (
                      <button
                        key={`dot-${project.id}`}
                        type="button"
                        onClick={() => goToSlide(idx)}
                        aria-label={`Jump to ${project.title}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          isSelected
                            ? 'w-7 bg-[#E63946]'
                            : 'w-2 bg-[#F6F2EA]/25 hover:bg-[#F6F2EA]/55'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right: 3D Sliding Case Spotlight Stage (supports horizontal drag & button slides) */}
          <div className="relative overflow-hidden rounded-2xl border border-[#F6F2EA]/15 bg-gradient-to-br from-[#2B080E] via-[#1C0509] to-[#120305] p-5 sm:p-7 lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#8B1E24]/30 blur-3xl"
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.article
                key={`${activeCategory}-${activeProject.id}`}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                drag={filteredProjects.length > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragStart={() => {
                  isDraggingRef.current = true;
                }}
                onDragEnd={(_, info) => {
                  window.setTimeout(() => {
                    isDraggingRef.current = false;
                  }, 120);
                  if (info.offset.x < -55 || info.velocity.x < -300) {
                    goToSlide(safeIndex + 1, 1);
                  } else if (info.offset.x > 55 || info.velocity.x > 300) {
                    goToSlide(safeIndex - 1, -1);
                  }
                }}
                className="relative z-10 flex h-full cursor-grab flex-col justify-between active:cursor-grabbing"
              >
                <div>
                  <ArchiveSlidePreview
                    project={activeProject}
                    onSelectProject={onSelectProject}
                    shouldSuppressClick={() => isDraggingRef.current}
                  />

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#E63946]">
                      {activeProject.index} · {activeProject.subtitle}
                    </span>
                    <span className="text-xs text-[#C7B9AE]">
                      {activeProject.tech.join(' · ')}
                    </span>
                  </div>

                  <h4 className="mt-2 font-editorial text-4xl font-semibold tracking-tight text-[#F6F2EA] sm:text-5xl">
                    {activeProject.title}
                  </h4>

                  <p className="mt-3 text-sm leading-relaxed text-[#D6CEC5]">
                    {activeProject.summary}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[#F6F2EA]/10 pt-4 sm:grid-cols-2">
                    {activeProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#C7B9AE]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E63946]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#F6F2EA]/12 pt-5">
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={activeProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#F6F2EA] px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#160406] whitespace-nowrap shrink-0 transition-transform duration-150 hover:scale-[1.03]"
                    >
                      <span>Live Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onSelectProject(activeProject)}
                      className="inline-flex min-h-[42px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E7C6B5] transition-colors hover:text-white"
                    >
                      <span>Case Details</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  {filteredProjects.length > 1 && (
                    <span className="hidden text-[11px] text-[#C7B9AE]/70 sm:inline">
                      Swipe or click index to slide
                    </span>
                  )}
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

