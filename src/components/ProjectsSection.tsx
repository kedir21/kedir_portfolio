import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'AI & Media', 'Frontend'];

function ProjectMedia({
  project,
  aspectClass = 'aspect-[16/10]',
}: {
  project: ProjectItem;
  aspectClass?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative ${aspectClass} w-full overflow-hidden rounded-xl bg-[#1C080B]`}>
      {!failed ? (
        <img
          src={project.cover}
          alt={`${project.title} — ${project.subtitle}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="project-parallax-img h-[108%] w-full -translate-y-[4%] object-cover object-top transition-transform duration-500 ease-out group-hover/card:scale-[1.05]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2B0A0F] to-[#120406] p-6 text-center">
          <Layers className="h-7 w-7 text-[#E7C6B5]" aria-hidden="true" />
          <p className="mt-2 font-editorial text-2xl font-semibold text-[#F6F2EA]">
            {project.title}
          </p>
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#110406]/70 via-transparent to-transparent opacity-40 transition-opacity duration-300 group-hover/card:opacity-20"
      />
    </div>
  );
}

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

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
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.project-reveal-card', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.project-reveal-card',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.project-parallax-img').forEach((img) => {
        gsap.to(img, {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: img.closest('article') ?? img,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [activeCategory]);

  const getSpanClass = (index: number, total: number) => {
    if (total === 7) {
      if (index === 0 || index === 3) return 'lg:col-span-12';
      if (index === 1) return 'lg:col-span-7';
      if (index === 2) return 'lg:col-span-5';
      return 'lg:col-span-4';
    }
    if (total === 2) return 'lg:col-span-6';
    if (total === 3 && index === 0) return 'lg:col-span-12';
    return 'lg:col-span-6';
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-20 -mt-8 rounded-t-[2rem] bg-[#110406] pt-20 pb-24 text-[#F6F2EA] sm:rounded-t-[2.75rem] lg:pt-28 lg:pb-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Editorial Section Header */}
        <div className="projects-header-reveal flex flex-col gap-6 border-b border-[#F6F2EA]/15 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-tabular text-xs font-medium uppercase tracking-[0.2em] text-[#E7C6B5]">
              03 · Selected Works
            </p>
            <h2 className="mt-2 font-editorial text-5xl font-semibold uppercase tracking-tight text-[#F6F2EA] sm:text-7xl [text-wrap:balance]">
              Featured Projects
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-full border border-[#F6F2EA]/20 bg-[#1B070A] p-1"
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
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[36px] rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#F6F2EA] text-[#160406]'
                      : 'text-[#C7B9AE] hover:text-[#F6F2EA]'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Gallery (Hover focus highlights target card) */}
        <div className="group/gallery mt-12 grid grid-cols-1 gap-7 lg:grid-cols-12">
          {filteredProjects.map((project, idx) => {
            const spanClass = getSpanClass(idx, filteredProjects.length);
            const isFeatureBanner = spanClass === 'lg:col-span-12';
            const isReversed = idx === 3 && filteredProjects.length === 7;

            if (isFeatureBanner) {
              return (
                <article
                  key={project.id}
                  className={`project-reveal-card group/card ${spanClass} rounded-2xl border border-[#F6F2EA]/15 bg-[#1B070A]/90 p-5 transition-all duration-300 group-hover/gallery:opacity-65 hover:!opacity-100 hover:-translate-y-1 hover:border-[#E7C6B5]/50 sm:p-8`}
                >
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className={`lg:col-span-7 text-left focus-visible:outline-2 focus-visible:outline-[#E7C6B5] ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <ProjectMedia project={project} aspectClass="aspect-[16/9]" />
                    </button>

                    <div
                      className={`flex flex-col justify-between lg:col-span-5 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <span className="font-mono-tabular text-xs font-semibold text-[#E7C6B5]">
                            {project.index} · {project.category}
                          </span>
                          <span className="text-xs text-[#C7B9AE]">
                            {project.tech.join(' · ')}
                          </span>
                        </div>

                        <h3 className="mt-4 font-editorial text-4xl font-semibold tracking-tight text-[#F6F2EA] sm:text-5xl">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="text-left transition-colors hover:text-[#E7C6B5]"
                          >
                            {project.title}
                          </button>
                        </h3>

                        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#E7C6B5]">
                          {project.subtitle}
                        </p>

                        <p className="mt-4 text-sm leading-relaxed text-[#D6CEC5]">
                          {project.summary}
                        </p>

                        <ul className="mt-5 space-y-2 border-t border-[#F6F2EA]/10 pt-4">
                          {project.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-xs leading-relaxed text-[#C7B9AE]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E7C6B5]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#F6F2EA]/10 pt-5">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#F6F2EA] px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#160406] whitespace-nowrap shrink-0 transition-transform duration-150 hover:scale-[1.03]"
                        >
                          <span>Live Project</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>

                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex min-h-[42px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E7C6B5] transition-colors hover:text-white"
                        >
                          <span>Case Details</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={project.id}
                className={`project-reveal-card group/card ${spanClass} flex flex-col justify-between rounded-2xl border border-[#F6F2EA]/15 bg-[#1B070A]/85 p-5 transition-all duration-300 group-hover/gallery:opacity-65 hover:!opacity-100 hover:-translate-y-1.5 hover:border-[#E7C6B5]/50 sm:p-6`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="w-full text-left focus-visible:outline-2 focus-visible:outline-[#E7C6B5]"
                  >
                    <ProjectMedia
                      project={project}
                      aspectClass={
                        spanClass === 'lg:col-span-7' ? 'aspect-[16/10]' : 'aspect-[4/3]'
                      }
                    />
                  </button>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="font-mono-tabular text-xs font-semibold text-[#E7C6B5]">
                      {project.index} · {project.category}
                    </span>
                    <span className="truncate text-[11px] text-[#C7B9AE]">
                      {project.tech.join(' · ')}
                    </span>
                  </div>

                  <h3 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#F6F2EA]">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left transition-colors hover:text-[#E7C6B5]"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#D6CEC5]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#F6F2EA]/10 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E7C6B5] transition-colors hover:text-white"
                  >
                    <span>View Case</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#F6F2EA]/30 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F6F2EA] whitespace-nowrap shrink-0 transition-colors hover:border-[#F6F2EA] hover:bg-[#F6F2EA] hover:text-[#160406]"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
