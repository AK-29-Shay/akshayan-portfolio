import { PORTFOLIO_DATA } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-slate-200 bg-slate-50/70 dark:border-[#1b1e2b] dark:bg-[#0c0d14]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium text-cyan-800 dark:text-cyan-400">
              04. Experience
            </p>
            <h2
              id="experience-heading"
              className="mt-3 text-balance text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-slate-50"
            >
              Hands-on engineering roles
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Practical delivery across startup product engineering, frontend frameworks, REST APIs, and full-system testing.
            </p>
          </div>

          <div className="lg:col-span-8">
            <ol className="relative space-y-10 border-l border-slate-200 pl-6 sm:pl-8 dark:border-[#24283b]">
              {PORTFOLIO_DATA.experience.map((item) => (
                <li key={item.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-cyan-700 bg-[#f8fafc] sm:-left-[37px] dark:border-cyan-400 dark:bg-[#0c0d14]"
                  />

                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-lg font-bold tracking-tight text-slate-950 dark:text-slate-50">
                      {item.role}
                    </h3>
                    {item.period && (
                      <p className="font-mono text-xs tabular-nums text-cyan-800 whitespace-nowrap shrink-0 dark:text-cyan-400">
                        {item.period}
                      </p>
                    )}
                  </div>

                  <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
                    {item.company}
                    <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
                      ·
                    </span>
                    <span>{item.modeOrLocation}</span>
                  </p>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700 sm:text-[15px] dark:text-slate-300">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <ul
                    aria-label={`${item.company} technologies`}
                    className="mt-4 flex flex-wrap gap-x-2.5 gap-y-1.5 font-mono text-xs text-slate-500 dark:text-slate-400"
                  >
                    {item.stack.map((tech, idx) => (
                      <li key={tech} className="inline-flex items-center gap-2.5">
                        <span>{tech}</span>
                        {idx < item.stack.length - 1 && (
                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                            ·
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
