import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject?: (project: ProjectItem) => void;
}

export default function ProjectModal({
  project,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  const currentIdx = project
    ? PROJECTS.findIndex((p) => p.id === project.id)
    : -1;

  const handleCycle = (dir: -1 | 1) => {
    if (currentIdx === -1 || !onSelectProject) return;
    const nextIdx = (currentIdx + dir + PROJECTS.length) % PROJECTS.length;
    onSelectProject(PROJECTS[nextIdx]);
  };

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleCycle(1);
      if (e.key === 'ArrowLeft') handleCycle(-1);
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  });

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#F6F2EA]/18 bg-[#1A0508] text-[#F6F2EA] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#F6F2EA]/15 bg-[#1A0508]/95 px-6 py-4 backdrop-blur-sm">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono-tabular text-sm font-semibold text-[#E63946]">
                  {project.index}
                </span>
                <h2
                  id="project-modal-title"
                  className="truncate font-editorial text-3xl font-semibold tracking-tight text-[#F6F2EA]"
                >
                  {project.title}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {onSelectProject && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleCycle(-1)}
                      aria-label="Previous project"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F6F2EA]/20 text-[#E4DCD3] transition-colors hover:border-[#E63946] hover:text-white"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCycle(1)}
                      aria-label="Next project"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F6F2EA]/20 text-[#E4DCD3] transition-colors hover:border-[#E63946] hover:text-white"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F6F2EA]/25 text-[#E4DCD3] transition-colors hover:border-[#F6F2EA] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#F6F2EA]/10 bg-[#120305]">
                  {!imgError ? (
                    <img
                      src={project.cover}
                      alt={`${project.title} preview screenshot`}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <span className="font-editorial text-4xl font-semibold text-[#E7C6B5]">
                        {project.index}
                      </span>
                      <p className="mt-2 text-sm text-[#D6CEC5]">{project.title}</p>
                    </div>
                  )}
                </div>

                <div className="space-y-6 p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F6F2EA]/10 pb-5">
                    <div className="text-xs font-medium text-[#C7B9AE]">
                      <span className="text-[#F6F2EA]">{project.subtitle}</span>
                      <span className="mx-2 text-[#F6F2EA]/30" aria-hidden="true">
                        ·
                      </span>
                      <span>{project.category}</span>
                      <span className="mx-2 text-[#F6F2EA]/30" aria-hidden="true">
                        ·
                      </span>
                      <span>{project.tech.join(' / ')}</span>
                    </div>

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#E63946] px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white whitespace-nowrap shrink-0 transition-transform hover:scale-[1.03]"
                    >
                      <span>Open Live App</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E7C6B5]">
                      Overview
                    </h3>
                    <p className="text-sm leading-relaxed text-[#E4DCD3] sm:text-base">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E7C6B5]">
                      Key Implementation
                    </h3>
                    <ul className="space-y-2.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D6CEC5]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#E63946]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
