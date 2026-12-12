import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectItem, SKILLS, SkillItem } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface SkillsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const GROUPS: Array<'All' | SkillItem['category']> = [
  'All',
  'Frontend',
  'Backend & Data',
  'Tooling',
];

function SkillEmblem({ id }: { id: string }) {
  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M9 16V8l7.5 9.5M15.5 8v4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path
            d="M6.5 9.5C7.5 6.8 9.4 5.5 12 5.5c3.5 0 4.3 2.6 6 3 1.2.3 2.2-.2 3-1.2-1 2.7-2.9 4-5.5 4-3.5 0-4.3-2.6-6-3-1.2-.3-2.2.2-3 1.2Zm-3 6C4.5 12.8 6.4 11.5 9 11.5c3.5 0 4.3 2.6 6 3 1.2.3 2.2-.2 3-1.2-1 2.7-2.9 4-5.5 4-3.5 0-4.3-2.6-6-3-1.2-.3-2.2.2-3 1.2Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
          <path d="M10.5 10.5v4.8c0 1.2-.7 1.9-1.8 1.9-.6 0-1.1-.2-1.5-.6M16.8 11.2c-.4-.5-1-.8-1.7-.8-1.1 0-1.8.6-1.8 1.5 0 .9.7 1.3 1.8 1.7 1.1.4 1.9.8 1.9 1.9 0 1-.8 1.7-2 1.7-.9 0-1.7-.3-2.2-.9" strokeLinecap="round" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8Z" strokeLinejoin="round" />
          <path d="M9.5 15V9l5 6V9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'mysql':
    case 'mongodb':
    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" />
          <path d="M4.5 6.5v11c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-11" />
          <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="7" cy="6" r="2.2" />
          <circle cx="17" cy="12" r="2.2" />
          <circle cx="7" cy="18" r="2.2" />
          <path d="M7 8.2v7.6M9 7.2c3.2 1.4 4.8 2.8 5.8 4.2" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function SkillsSection({ onSelectProject }: SkillsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [group, setGroup] = useState<'All' | SkillItem['category']>('All');
  const [activeSkill, setActiveSkill] = useState<SkillItem>(SKILLS[0]);

  const visibleSkills =
    group === 'All' ? SKILLS : SKILLS.filter((s) => s.category === group);

  const matchingProjects = PROJECTS.filter((p) =>
    activeSkill.projectIds.includes(p.id)
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.skill-tile', {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [group]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative z-30 -mt-8 rounded-t-[2rem] border-t border-[#6E141E]/15 bg-[linear-gradient(180deg,#EFE6DA_0%,#E7DDD0_100%)] pt-20 pb-28 text-[#22060A] sm:rounded-t-[2.75rem] lg:pt-28 lg:pb-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header + Interactive Grouping Tabs */}
        <div className="flex flex-col gap-6 border-b border-[#6E141E]/15 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.2em] text-[#8B1E24]">
              04 · Technical Stack
            </p>
            <h2 className="mt-2 font-editorial text-5xl font-semibold uppercase tracking-tight text-[#22060A] sm:text-7xl">
              Core Technologies
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by domain"
            className="flex flex-wrap items-center gap-1 rounded-full border border-[#6E141E]/18 bg-[#E3D6C7] p-1"
          >
            {GROUPS.map((item) => {
              const isActive = group === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setGroup(item)}
                  className={`min-h-[36px] rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#7A1622] text-[#F6F2EA]'
                      : 'text-[#4F393D] hover:text-[#22060A]'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Skills Matrix + Context Panel */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:col-span-8">
            {visibleSkills.map((skill) => {
              const isSelected = activeSkill.id === skill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setActiveSkill(skill)}
                  className={`skill-tile group relative flex flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-200 hover:-translate-y-1 ${
                    isSelected
                      ? 'border-[#6E141E] bg-[#6E141E] text-[#F6F2EA] shadow-[0_20px_50px_rgba(110,20,30,0.24)]'
                      : 'border-[#6E141E]/14 bg-white/85 text-[#22060A] hover:border-[#8B1E24]/50 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`transition-transform duration-200 group-hover:scale-110 ${
                        isSelected ? 'text-[#F3D7C7]' : 'text-[#8B1E24]'
                      }`}
                    >
                      <SkillEmblem id={skill.id} />
                    </span>
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${
                        isSelected ? 'text-[#F3D7C7]/85' : 'text-[#6A4C50]'
                      }`}
                    >
                      {skill.category}
                    </span>
                  </div>

                  <div className="mt-7">
                    <h3 className="font-editorial text-2xl font-semibold tracking-tight">
                      {skill.name}
                    </h3>
                    <p
                      className={`mt-1 text-xs ${
                        isSelected ? 'text-[#E7C6B5]' : 'text-[#5E4448]'
                      }`}
                    >
                      {skill.projectIds.length > 0
                        ? `Featured in ${skill.projectIds.length} ${
                            skill.projectIds.length === 1 ? 'project' : 'projects'
                          }`
                        : 'Core stack capability'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Selected Skill Context Card */}
          <aside className="rounded-2xl border border-[#6E141E]/25 bg-[#24060B] p-7 text-[#F6F2EA] shadow-[0_24px_60px_rgba(36,6,11,0.22)] lg:col-span-4 lg:sticky lg:top-24">
            <p className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E7C6B5]">
              {activeSkill.category}
            </p>
            <h3 className="mt-2 font-editorial text-4xl font-semibold text-[#F6F2EA]">
              {activeSkill.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#D6CEC5]">
              {activeSkill.summary}
            </p>

            <div className="mt-6 border-t border-[#F6F2EA]/12 pt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C7B9AE]">
                Projects Using {activeSkill.name}
              </p>

              {matchingProjects.length > 0 ? (
                <ul className="mt-3 space-y-2">
                  {matchingProjects.map((proj) => (
                    <li key={proj.id}>
                      <button
                        type="button"
                        onClick={() => onSelectProject(proj)}
                        className="flex w-full items-center justify-between rounded-lg border border-[#F6F2EA]/15 bg-[#360911]/70 px-3.5 py-2.5 text-left text-xs font-semibold text-[#F6F2EA] transition-colors hover:border-[#E63946] hover:bg-[#520E18]"
                      >
                        <span>
                          <span className="font-mono-tabular mr-2 text-[#E7C6B5]">
                            {proj.index}
                          </span>
                          {proj.title}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#E7C6B5]" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-xs text-[#C7B9AE]">
                  Available across full-stack architecture and backend workflows.
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
