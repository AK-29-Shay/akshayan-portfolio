import { useState } from 'react';
import { ArrowDownRight, Download, Github } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ThemeToggle } from './ThemeToggle';

interface HeroSectionProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function HeroSection({ theme, onToggleTheme }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip border-b border-slate-200 dark:border-[#1b1e2b]"
    >
      {/* Subtle ambient background luminance (compositor safe, non-distracting) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[110px] dark:bg-cyan-400/[0.09]"
      />

      <div className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8 lg:pb-20 lg:pt-14">
        {/* Top utility row: clean location metadata + accessible dual-theme toggle */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 sm:mb-12">
          <p className="font-mono text-xs text-slate-600 dark:text-slate-400">
            {PORTFOLIO_DATA.profile.location}
          </p>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>

        {/* Balanced split hero layout */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: primary typography and CTAs */}
          <div className="reveal-hero flex flex-col justify-center lg:col-span-7">
            <p className="mb-4 text-sm font-medium text-cyan-800 dark:text-cyan-400">
              {PORTFOLIO_DATA.profile.greeting}
            </p>

            <h1
              id="hero-heading"
              className="text-balance text-[clamp(2.35rem,5vw,4.15rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-slate-950 dark:text-slate-50"
            >
              {PORTFOLIO_DATA.profile.name}
            </h1>

            <p className="mt-4 text-lg font-medium text-slate-700 sm:text-xl dark:text-slate-300">
              {PORTFOLIO_DATA.profile.role}
            </p>

            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              {PORTFOLIO_DATA.profile.pitch}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:mt-10">
              <a
                href="#projects"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-cyan-800 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-cyan-700 whitespace-nowrap shrink-0 dark:bg-cyan-400 dark:text-[#081217] dark:hover:bg-cyan-300"
              >
                <span>View My Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PORTFOLIO_DATA.profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors duration-150 hover:border-cyan-700 hover:text-cyan-800 whitespace-nowrap shrink-0 dark:border-[#2a2e42] dark:bg-[#11121a] dark:text-slate-100 dark:hover:border-cyan-400/70 dark:hover:text-cyan-300"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub Profile</span>
              </a>

              {PORTFOLIO_DATA.profile.resumeUrl && (
                <a
                  href={PORTFOLIO_DATA.profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors duration-150 hover:border-cyan-700 hover:text-cyan-800 whitespace-nowrap shrink-0 dark:border-[#2a2e42] dark:bg-[#11121a] dark:text-slate-100 dark:hover:border-cyan-400/70 dark:hover:text-cyan-300"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              )}

              <a
                href="#contact"
                className="inline-flex min-h-11 items-center px-3 py-2 text-sm font-medium text-slate-600 underline decoration-slate-300 underline-offset-4 transition-colors duration-150 hover:text-cyan-800 hover:decoration-cyan-700 whitespace-nowrap shrink-0 dark:text-slate-400 dark:decoration-slate-600 dark:hover:text-cyan-300 dark:hover:decoration-cyan-400"
              >
                Contact me
              </a>
            </div>
          </div>

          {/* Right column: attached portrait framed cleanly without alteration */}
          <div className="reveal-hero-delay relative flex items-stretch justify-center lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-sm lg:max-w-md">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-3xl bg-gradient-to-br from-cyan-500/20 via-transparent to-slate-400/10 blur-xl dark:from-cyan-400/20 dark:via-transparent dark:to-cyan-500/5"
              />
              <figure className="relative h-full overflow-hidden rounded-2xl border border-slate-300/80 bg-slate-200 dark:border-[#272b3d] dark:bg-[#13151f]">
                {!imageError ? (
                  <img
                    src={PORTFOLIO_DATA.profile.photoPath}
                    alt={PORTFOLIO_DATA.profile.photoAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full min-h-[340px] w-full aspect-[4/4.6] object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full min-h-[340px] w-full aspect-[4/4.6] flex-col items-center justify-center bg-slate-100 p-8 text-center dark:bg-[#141724]">
                    <span className="font-mono text-4xl font-semibold tracking-tight text-cyan-800 dark:text-cyan-400">
                      AI
                    </span>
                    <span className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300">
                      {PORTFOLIO_DATA.profile.name}
                    </span>
                  </div>
                )}
              </figure>
            </div>
          </div>
        </div>

        {/* Full-width 3-column highlight strip separated by clean hairlines */}
        <div className="mt-12 grid gap-6 border-t border-slate-200 pt-8 sm:grid-cols-3 sm:gap-8 lg:mt-16 dark:border-[#1e2130]">
          {PORTFOLIO_DATA.highlights.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <p className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                {item.label}
              </p>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
