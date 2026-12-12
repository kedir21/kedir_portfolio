import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#F6F2EA]/15 bg-[#160406] text-[#F6F2EA] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#F6F2EA]/15 bg-[#160406]/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono-tabular text-sm font-semibold text-[#E7C6B5]">
              {project.index}
            </span>
            <h2
              id="project-modal-title"
              className="truncate font-editorial text-3xl font-semibold tracking-tight text-[#F6F2EA]"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F6F2EA]/25 text-[#E4DCD3] transition-colors hover:border-[#F6F2EA] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#F6F2EA]/10 bg-[#0D0204]">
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
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#F6F2EA] px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#160406] whitespace-nowrap shrink-0 transition-transform hover:scale-[1.03]"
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
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#E7C6B5]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
