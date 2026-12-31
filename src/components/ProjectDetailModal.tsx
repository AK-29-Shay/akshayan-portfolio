import { useEffect, useRef } from 'react';
import { Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="animate-modal relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-[#2a2e42] dark:bg-[#11121a]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-[#1e2130]">
          <div>
            <p className="font-mono text-xs font-medium text-cyan-800 dark:text-cyan-400">
              {project.kicker}
              <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
                ·
              </span>
              {project.status}
            </p>
            <h3
              id="project-modal-title"
              className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-slate-50"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {project.subtitle}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:border-cyan-700 hover:text-cyan-800 cursor-pointer dark:border-[#2a2e42] dark:text-slate-300 dark:hover:border-cyan-400/70 dark:hover:text-cyan-300"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <h4 className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
              Problem &amp; Goal
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-[15px] dark:text-slate-300">
              {project.problem}
            </p>
          </div>

          {project.architectureLayers && (
            <div>
              <h4 className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
                System Pipeline Breakdown
              </h4>
              <div className="mt-3 space-y-3">
                {project.architectureLayers.map((layer) => {
                  const isMine = layer.owner === 'my-component';
                  return (
                    <div
                      key={layer.stage}
                      className={`rounded-xl border p-4 ${
                        isMine
                          ? 'border-cyan-700/35 bg-cyan-50/70 dark:border-cyan-400/35 dark:bg-cyan-400/[0.06]'
                          : 'border-slate-200 bg-slate-50 dark:border-[#222534] dark:bg-[#0d0e16]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-950 dark:text-slate-100">
                          <span className="mr-2 font-mono text-xs text-cyan-800 dark:text-cyan-400">
                            {layer.stage}
                          </span>
                          {layer.title}
                        </p>
                        <span
                          className={`font-mono text-[11px] font-medium ${
                            isMine
                              ? 'text-cyan-800 dark:text-cyan-300'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {isMine ? 'My component' : 'Team platform'}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {layer.summary}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div>
            <h4 className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
              Technologies
            </h4>
            <ul className="mt-2.5 flex flex-wrap gap-x-2.5 gap-y-1.5 font-mono text-xs text-slate-700 dark:text-slate-300">
              {project.techStack.map((tech, idx) => (
                <li key={tech} className="inline-flex items-center gap-2.5">
                  <span>{tech}</span>
                  {idx < project.techStack.length - 1 && (
                    <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                      ·
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-[#1e2130]">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-cyan-800 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-cyan-700 whitespace-nowrap shrink-0 dark:bg-cyan-400 dark:text-[#081217] dark:hover:bg-cyan-300"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{project.githubLabel}</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-10 items-center rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 cursor-pointer dark:border-[#2a2e42] dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-slate-100"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
