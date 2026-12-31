import { useEffect, useState } from 'react';
import { Github, Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? 'border-slate-200/90 bg-white/85 backdrop-blur-md dark:border-[#222534] dark:bg-[#0a0a0f]/85'
          : 'border-slate-200/60 bg-[#f8fafc]/80 backdrop-blur-sm dark:border-[#222534]/60 dark:bg-[#0a0a0f]/80'
      }`}
    >
      {/* Strict 3-zone top bar: Brand wordmark — 5 nav links — 1 primary action */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="text-base font-bold tracking-tight text-slate-950 transition-colors hover:text-cyan-700 whitespace-nowrap shrink-0 dark:text-slate-50 dark:hover:text-cyan-400"
        >
          {PORTFOLIO_DATA.profile.shortWordmark}
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {PORTFOLIO_DATA.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-slate-600 transition-colors duration-150 hover:text-slate-950 whitespace-nowrap shrink-0 dark:text-slate-400 dark:hover:text-slate-50"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-cyan-700 transition-transform duration-150 group-hover:scale-x-100 dark:bg-cyan-400"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action on desktop, menu trigger on mobile */}
        <div className="flex items-center shrink-0">
          <a
            href={PORTFOLIO_DATA.profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 rounded-lg bg-slate-950 px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-cyan-800 whitespace-nowrap shrink-0 dark:bg-cyan-400 dark:text-[#081217] dark:hover:bg-cyan-300"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 text-slate-800 transition-colors hover:border-cyan-700/60 hover:text-cyan-800 md:hidden cursor-pointer dark:border-[#222534] dark:text-slate-200 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 md:hidden dark:border-[#222534] dark:bg-[#0d0e16]"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {PORTFOLIO_DATA.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-11 items-center border-b border-slate-100 text-sm font-medium text-slate-700 transition-colors hover:text-cyan-800 dark:border-[#1c1f2c] dark:text-slate-300 dark:hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <a
              href={PORTFOLIO_DATA.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-slate-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-cyan-800 whitespace-nowrap shrink-0 dark:bg-cyan-400 dark:text-[#081217] dark:hover:bg-cyan-300"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub Profile</span>
            </a>

            <ThemeToggle theme={theme} onToggle={onToggleTheme} className="min-h-10" />
          </div>
        </div>
      )}
    </header>
  );
}
