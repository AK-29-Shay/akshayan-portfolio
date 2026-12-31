import { Github } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ThemeToggle } from './ThemeToggle';

interface FooterProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Footer({ theme, onToggleTheme }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-[#1b1e2b] dark:bg-[#0a0a0f]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p className="text-xs text-slate-600 dark:text-slate-400">
          &copy; 2026 {PORTFOLIO_DATA.profile.name}. Built with React &amp; Tailwind CSS.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={PORTFOLIO_DATA.profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-cyan-800 whitespace-nowrap shrink-0 dark:text-slate-400 dark:hover:text-cyan-300"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </footer>
  );
}
