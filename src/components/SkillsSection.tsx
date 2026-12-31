import { useState } from 'react';
import { PORTFOLIO_DATA, type SkillCategoryId } from '../data/portfolioData';

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('all');

  const visibleGroups =
    activeCategory === 'all'
      ? PORTFOLIO_DATA.skillGroups
      : PORTFOLIO_DATA.skillGroups.filter((group) => group.id === activeCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-slate-200 bg-slate-50/70 dark:border-[#1b1e2b] dark:bg-[#0c0d14]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-medium text-cyan-800 dark:text-cyan-400">
              02. Technical Skills
            </p>
            <h2
              id="skills-heading"
              className="mt-3 text-balance text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-slate-50"
            >
              Tools and technologies I work with
            </h2>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1 dark:border-[#222534] dark:bg-[#11121a]"
          >
            {PORTFOLIO_DATA.skillFilters.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(filter.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-cyan-800 text-white dark:bg-cyan-400 dark:text-[#081217]'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-[#1b1e2b] dark:hover:text-slate-100'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`mt-10 grid gap-5 ${
            visibleGroups.length === 1 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleGroups.map((group) => (
            <article
              key={group.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300 dark:border-[#222534] dark:bg-[#11121a] dark:hover:border-[#32374f]"
            >
              <h3 className="text-base font-semibold tracking-tight text-slate-950 dark:text-slate-100">
                {group.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {group.description}
              </p>

              {/* Clean typographic list with understated hairline separators (no progress bars) */}
              <ul
                aria-label={`${group.title} skills`}
                className="mt-5 flex flex-wrap gap-x-2.5 gap-y-2 border-t border-slate-100 pt-5 font-mono text-xs text-slate-800 dark:border-[#1e2130] dark:text-slate-200"
              >
                {group.items.map((skill, idx) => (
                  <li key={skill} className="inline-flex items-center gap-2.5">
                    <span>{skill}</span>
                    {idx < group.items.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="text-slate-300 dark:text-slate-600"
                      >
                        ·
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
