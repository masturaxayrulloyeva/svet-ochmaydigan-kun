import { Lightbulb, Moon, Sun, Terminal } from 'lucide-react';
import { type Theme } from '../hooks/useTheme';

interface HeaderBarProps {
  theme: Theme;
  onToggleTheme: () => void;
  showReplayTerminal: boolean;
  onReplayTerminal: () => void;
}

export function HeaderBar({
  theme,
  onToggleTheme,
  showReplayTerminal,
  onReplayTerminal,
}: HeaderBarProps) {
  return (
    <header className="relative z-10 mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-2 px-3 pt-4 pb-2 sm:px-6 sm:pt-6">
      <div className="flex min-w-0 items-center gap-2">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/12 text-amber-600 dark:border-amber-400/25 dark:bg-amber-400/12 dark:text-amber-300">
          <Lightbulb className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <h1 className="truncate text-sm font-semibold tracking-tight text-stone-900 sm:text-base dark:text-stone-100">
              Svet o‘chmaydigan kun
            </h1>
            <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-700 dark:text-amber-300">
              2027
            </span>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        {showReplayTerminal && (
          <button
            type="button"
            onClick={onReplayTerminal}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300/80 bg-white/80 px-2.5 py-1.5 text-xs font-medium text-stone-700 transition hover:border-stone-400 hover:bg-white dark:border-stone-700/80 dark:bg-stone-900/80 dark:text-stone-200 dark:hover:border-stone-600 dark:hover:bg-stone-800"
            title="Terminal kirishini qayta ko‘rish"
          >
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Log</span>
          </button>
        )}

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Yorug‘ temaga o‘tish' : 'Qorong‘i temaga o‘tish'}
          title="Temani almashtirish (T)"
          className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300/80 bg-white/80 px-2.5 py-1.5 text-xs font-medium text-stone-700 transition hover:border-stone-400 hover:bg-white dark:border-stone-700/80 dark:bg-stone-900/80 dark:text-stone-200 dark:hover:border-stone-600 dark:hover:bg-stone-800"
        >
          {theme === 'dark' ? (
            <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
          ) : (
            <Moon className="h-3.5 w-3.5 text-stone-600" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">{theme === 'dark' ? 'Yorug‘' : 'Tungi'}</span>
          <kbd className="hidden rounded border border-stone-300 bg-stone-100 px-1 py-0.2 font-mono text-[10px] text-stone-500 sm:inline dark:border-stone-700 dark:bg-stone-800 dark:text-stone-400">
            T
          </kbd>
        </button>
      </div>
    </header>
  );
}
