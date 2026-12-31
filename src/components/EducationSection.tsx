import { PORTFOLIO_DATA } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-slate-200 dark:border-[#1b1e2b]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium text-cyan-800 dark:text-cyan-400">
              05. Education
            </p>
            <h2
              id="education-heading"
              className="mt-3 text-balance text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-slate-50"
            >
              Academic background
            </h2>
          </div>

          <div className="lg:col-span-8">
            {PORTFOLIO_DATA.education.map((edu) => (
              <article
                key={edu.degree}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-[#222534] dark:bg-[#11121a]"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                  <span className="font-mono font-medium text-cyan-800 dark:text-cyan-400">
                    {edu.shortName}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-700 sm:text-base dark:text-slate-300">
                  {edu.institution}
                </p>
                <p className="mt-2 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                  {edu.schedule}
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5 text-sm leading-relaxed text-slate-700 dark:border-[#1e2130] dark:text-slate-300">
                  {edu.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
