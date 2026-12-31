import { PORTFOLIO_DATA } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-slate-200 dark:border-[#1b1e2b]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial heading & metadata summary */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium text-cyan-800 dark:text-cyan-400">
              01. About
            </p>
            <h2
              id="about-heading"
              className="mt-3 text-balance text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-slate-50"
            >
              {PORTFOLIO_DATA.about.heading}
            </h2>

            <dl className="mt-8 space-y-5 border-t border-slate-200 pt-6 dark:border-[#1e2130]">
              {PORTFOLIO_DATA.about.focusAreas.map((item) => (
                <div key={item.title}>
                  <dt className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {item.title}
                  </dt>
                  <dd className="mt-1 text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-200">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Crisp 2-paragraph biography */}
          <div className="flex flex-col justify-center space-y-6 lg:col-span-7">
            {PORTFOLIO_DATA.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="max-w-2xl text-[15px] leading-[1.75] text-slate-700 sm:text-base dark:text-slate-300"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
