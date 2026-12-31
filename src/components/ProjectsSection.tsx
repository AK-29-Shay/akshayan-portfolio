import { ArrowUpRight, Github, Layers } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

function LinucsPipelineVisual() {
  const nodes = [
    { step: '01', label: 'GitHub Webhook', sub: 'Repo Events', mine: true },
    { step: '02', label: 'AST & Adapters', sub: 'Semgrep · ESLint · Ruff', mine: true },
    { step: '03', label: 'Hybrid LLMs', sub: 'Ollama · Gemini · pgvector', mine: false },
    { step: '04', label: 'Docker Sandbox', sub: 'Fix & Verification', mine: false },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 dark:border-[#222534] dark:bg-[#0d0e16]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-mono font-medium text-slate-700 dark:text-slate-300">
          Pipeline Overview
        </span>
        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
          01–02 My component · 03–04 Team platform
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {nodes.map((node) => (
          <div
            key={node.step}
            className={`rounded-lg border p-3 ${
              node.mine
                ? 'border-cyan-700/35 bg-cyan-50/70 dark:border-cyan-400/35 dark:bg-cyan-400/[0.06]'
                : 'border-slate-200 bg-white dark:border-[#24283b] dark:bg-[#131521]'
            }`}
          >
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span
                className={
                  node.mine
                    ? 'font-semibold text-cyan-800 dark:text-cyan-400'
                    : 'text-slate-500 dark:text-slate-400'
                }
              >
                {node.step}
              </span>
              <span
                className={
                  node.mine
                    ? 'text-cyan-800 dark:text-cyan-300'
                    : 'text-slate-500 dark:text-slate-500'
                }
              >
                {node.mine ? 'Lead scope' : 'Team'}
              </span>
            </div>
            <p className="mt-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
              {node.label}
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
              {node.sub}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectsSection({ onOpenProject }: ProjectsSectionProps) {
  const allProjects: readonly ProjectItem[] = PORTFOLIO_DATA.projects;
  const featuredProject = allProjects.find((p) => p.featured);
  const secondaryProjects = allProjects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-200 dark:border-[#1b1e2b]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-cyan-800 dark:text-cyan-400">
            03. Featured Projects
          </p>
          <h2
            id="projects-heading"
            className="mt-3 text-balance text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-slate-50"
          >
            Selected research and full-stack engineering
          </h2>
        </div>

        {/* Flagship research card */}
        {featuredProject && (
          <article className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 dark:border-[#24283b] dark:bg-[#11121a]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
              <span className="font-mono font-medium text-cyan-800 dark:text-cyan-400">
                {featuredProject.kicker}
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                ·
              </span>
              <span className="font-mono text-slate-600 dark:text-slate-400">
                {featuredProject.status}
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                ·
              </span>
              <span className="font-mono text-slate-600 dark:text-slate-400">
                {featuredProject.roleLabel}
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-3xl">
                <h3 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-slate-50">
                  {featuredProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-600 sm:text-base dark:text-slate-300">
                  {featuredProject.subtitle}
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                  {featuredProject.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenProject(featuredProject)}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-cyan-800 px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-cyan-700 whitespace-nowrap shrink-0 cursor-pointer dark:bg-cyan-400 dark:text-[#081217] dark:hover:bg-cyan-300"
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Architecture Details</span>
                </button>
                <a
                  href={featuredProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-900 transition-colors duration-150 hover:border-cyan-700 hover:text-cyan-800 whitespace-nowrap shrink-0 dark:border-[#2a2e42] dark:text-slate-200 dark:hover:border-cyan-400/70 dark:hover:text-cyan-300"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{featuredProject.githubLabel}</span>
                </a>
              </div>
            </div>

            {/* Clean architectural flow diagram */}
            <div className="mt-8">
              <LinucsPipelineVisual />
            </div>

            {/* Clear separation: My individual component vs Team platform */}
            <div className="mt-8 grid gap-8 border-t border-slate-200 pt-8 md:grid-cols-2 dark:border-[#1e2130]">
              {featuredProject.myComponent && (
                <div>
                  <h4 className="font-mono text-xs font-semibold text-cyan-800 dark:text-cyan-400">
                    {featuredProject.myComponent.heading}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {featuredProject.myComponent.description}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                    {featuredProject.myComponent.points.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-700 dark:bg-cyan-400"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {featuredProject.teamScope && (
                <div>
                  <h4 className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {featuredProject.teamScope.heading}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {featuredProject.teamScope.description}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {featuredProject.teamScope.points.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <ul
              aria-label="L.I.N.U.C.S. technology stack"
              className="mt-8 flex flex-wrap gap-x-2.5 gap-y-2 border-t border-slate-200 pt-6 font-mono text-xs text-slate-600 dark:border-[#1e2130] dark:text-slate-400"
            >
              {featuredProject.techStack.map((tech, idx) => (
                <li key={tech} className="inline-flex items-center gap-2.5">
                  <span>{tech}</span>
                  {idx < featuredProject.techStack.length - 1 && (
                    <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                      ·
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </article>
        )}

        {/* Secondary project card(s): IdeaBridge */}
        {secondaryProjects.length > 0 && (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {secondaryProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300 sm:p-7 md:col-span-2 lg:col-span-2 dark:border-[#222534] dark:bg-[#11121a] dark:hover:border-[#32374f]"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                      <span className="font-mono font-medium text-cyan-800 dark:text-cyan-400">
                        {project.kicker}
                      </span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                        ·
                      </span>
                      <span className="font-mono text-slate-600 dark:text-slate-400">
                        {project.roleLabel}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl dark:text-slate-50">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-[15px] dark:text-slate-300">
                      {project.summary}
                    </p>

                    <ul
                      aria-label={`${project.title} focus areas`}
                      className="mt-5 flex flex-wrap gap-x-2.5 gap-y-1.5 font-mono text-xs text-slate-600 dark:text-slate-400"
                    >
                      {project.techStack.map((item, idx) => (
                        <li key={item} className="inline-flex items-center gap-2.5">
                          <span>{item}</span>
                          {idx < project.techStack.length - 1 && (
                            <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                              ·
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-cyan-800 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-cyan-700 whitespace-nowrap shrink-0 dark:bg-cyan-400 dark:text-[#081217] dark:hover:bg-cyan-300"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-900 transition-colors hover:border-cyan-700 hover:text-cyan-800 whitespace-nowrap shrink-0 dark:border-[#2a2e42] dark:text-slate-200 dark:hover:border-cyan-400/70 dark:hover:text-cyan-300"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{project.githubLabel}</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
