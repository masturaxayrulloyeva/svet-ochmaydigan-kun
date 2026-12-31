import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, SkipForward } from 'lucide-react';
import { buildTerminalLogs } from '../data/greetings';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface TerminalIntroProps {
  name: string;
  onFinish: () => void;
}

export function TerminalIntro({ name, onFinish }: TerminalIntroProps) {
  const reducedMotion = usePrefersReducedMotion();
  const logs = useMemo(() => buildTerminalLogs(name), [name]);
  const [visibleCount, setVisibleCount] = useState<number>(() =>
    reducedMotion ? logs.length : 1,
  );

  useEffect(() => {
    if (reducedMotion) {
      setVisibleCount(logs.length);
      return;
    }

    if (visibleCount >= logs.length) {
      const autoTimer = window.setTimeout(() => {
        onFinish();
      }, 1350);
      return () => window.clearTimeout(autoTimer);
    }

    const timer = window.setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + 1, logs.length));
    }, 520);

    return () => window.clearTimeout(timer);
  }, [visibleCount, logs.length, onFinish, reducedMotion]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === 'Escape') {
        event.preventDefault();
        onFinish();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onFinish]);

  const isComplete = visibleCount >= logs.length;

  return (
    <section
      aria-label="Yangi yil terminal holati"
      className="mx-auto w-full max-w-2xl"
    >
      <div className="overflow-hidden rounded-2xl border border-stone-300/80 bg-stone-950 text-stone-100 shadow-xl shadow-stone-900/10 dark:border-stone-800 dark:bg-[#12141a] dark:shadow-black/40">
        {/* Window chrome */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800/90 bg-stone-900/90 px-3 py-2.5 sm:px-4">
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-stone-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <span className="truncate font-mono text-[11px] text-stone-400 sm:text-xs">
              svet-status — 31.12.2026
            </span>
          </div>

          <button
            type="button"
            onClick={onFinish}
            className="inline-flex items-center gap-1 rounded-lg border border-stone-700 bg-stone-800/80 px-2.5 py-1 font-mono text-[11px] text-stone-200 transition hover:border-amber-400/50 hover:text-amber-200"
          >
            <SkipForward className="h-3 w-3" aria-hidden="true" />
            <span>Skip</span>
          </button>
        </div>

        {/* Log body */}
        <div className="space-y-2.5 px-3 py-4 font-mono text-xs leading-relaxed sm:px-5 sm:py-6 sm:text-sm">
          <p className="text-stone-400">
            <span className="text-amber-400">~</span> ./svet-ochmaydigan-kun --year 2027
          </p>

          <div className="space-y-2 pt-1" role="log" aria-live="polite">
            {logs.slice(0, visibleCount).map((entry, idx) => {
              const colorClass =
                entry.tone === 'ok'
                  ? 'text-emerald-300'
                  : entry.tone === 'warm'
                    ? 'text-amber-200'
                    : 'text-stone-300';

              return (
                <div
                  key={`${entry.time}-${idx}`}
                  className="flex items-start gap-2 break-words"
                >
                  <span className="shrink-0 text-stone-500">[{entry.time}]</span>
                  <span className={`min-w-0 ${colorClass}`}>{entry.text}</span>
                </div>
              );
            })}
          </div>

          {!isComplete && !reducedMotion && (
            <div className="pt-1 text-stone-500">
              <span className="inline-block h-3.5 w-2 animate-pulse rounded-[2px] bg-amber-400/80 align-middle" />
            </div>
          )}
        </div>

        {/* Action footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-800/90 bg-stone-900/60 px-3 py-3 sm:px-5">
          <p className="text-[11px] text-stone-400 sm:text-xs">
            Darhol o‘tish uchun{' '}
            <kbd className="rounded bg-stone-800 px-1.5 py-0.5 font-mono text-[10px] text-stone-200">
              Enter
            </kbd>{' '}
            yoki{' '}
            <kbd className="rounded bg-stone-800 px-1.5 py-0.5 font-mono text-[10px] text-stone-200">
              Esc
            </kbd>{' '}
            bosing
          </p>

          <button
            type="button"
            onClick={onFinish}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-1.5 text-xs font-semibold text-stone-950 transition hover:bg-amber-300"
          >
            <span>{isComplete ? 'Kartani ochish' : 'Hozir ochish'}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
