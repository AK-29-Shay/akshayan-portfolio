import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  theme: 'dark' | 'light';
  onToggle: () => void;
  className?: string;
}

export function ThemeToggle({ theme, onToggle, className = '' }: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-150 hover:border-cyan-700/50 hover:text-cyan-800 whitespace-nowrap shrink-0 cursor-pointer dark:border-[#222534] dark:bg-[#11121a] dark:text-slate-300 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300 ${className}`}
    >
      {isDark ? (
        <Sun className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
      ) : (
        <Moon className="h-3.5 w-3.5 text-cyan-700" aria-hidden="true" />
      )}
      <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
    </button>
  );
}
