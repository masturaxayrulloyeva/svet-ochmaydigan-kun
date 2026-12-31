import { type FormEvent, useEffect, useState } from 'react';
import {
  BatteryCharging,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  Feather,
  RotateCcw,
} from 'lucide-react';
import {
  CHECKLIST_ITEMS,
  REDUCTION_INTENTIONS,
  type ChecklistItem,
  type GreetingMode,
} from '../data/greetings';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { copyTextToClipboard, formatGreetingForCopy } from '../utils/share';

interface ReservePanelProps {
  name: string;
  mode: GreetingMode;
}

type ChecklistState = Record<ChecklistItem['id'], boolean>;

const DEFAULT_CHECKLIST: ChecklistState = {
  'save-files': false,
  'hotspot-battery': false,
  'ten-min-break': false,
};

export function ReservePanel({ name, mode }: ReservePanelProps) {
  const [checklist, setChecklist] = useLocalStorage<ChecklistState>(
    'svet-2027-checklist',
    DEFAULT_CHECKLIST,
  );
  const [intention, setIntention] = useLocalStorage<string>(
    'svet-2027-intention',
    REDUCTION_INTENTIONS[0],
  );
  const [customInput, setCustomInput] = useState('');
  const [copiedGreeting, setCopiedGreeting] = useState(false);

  useEffect(() => {
    if (!copiedGreeting) {
      return;
    }
    const timer = window.setTimeout(() => setCopiedGreeting(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copiedGreeting]);

  const completedCount = CHECKLIST_ITEMS.filter((item) => checklist[item.id]).length;
  const allCompleted = completedCount === CHECKLIST_ITEMS.length;

  const toggleItem = (id: ChecklistItem['id']) => {
    setChecklist((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const resetChecklist = () => {
    setChecklist(DEFAULT_CHECKLIST);
  };

  const handleCopyGreeting = async () => {
    const text = formatGreetingForCopy({ name, mode, intention });
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedGreeting(true);
    }
  };

  const handleSaveCustomIntention = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = customInput.trim().slice(0, 70);
    if (!cleaned) {
      return;
    }
    setIntention(cleaned);
    setCustomInput('');
  };

  return (
    <section
      aria-labelledby="reserve-panel-title"
      className="rounded-2xl border border-stone-200/90 bg-white/85 p-4 shadow-sm backdrop-blur-sm sm:p-6 dark:border-stone-800/90 dark:bg-[#151820]/85"
    >
      {/* Panel Header + 1-click copy greeting */}
      <div className="flex flex-col gap-3 border-b border-stone-200/80 pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-stone-800/80">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <BatteryCharging
              className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
              aria-hidden="true"
            />
            <h3
              id="reserve-panel-title"
              className="text-sm font-semibold text-stone-900 sm:text-base dark:text-stone-100"
            >
              Svet o‘chsa rezerv
            </h3>
          </div>
          <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
            Tabrikni saqlab oling va kichik zaxira rejasini belgilab qo‘ying.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopyGreeting}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-stone-900 px-3.5 py-2 text-xs font-medium text-stone-50 transition hover:bg-stone-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-200 dark:hover:bg-amber-400/25"
        >
          {copiedGreeting ? (
            <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{copiedGreeting ? 'Tabrik nusxalandi' : 'Tabrikni nusxalash'}</span>
        </button>
      </div>

      {/* Content grid */}
      <div className="mt-4 grid gap-5 md:grid-cols-2">
        {/* 3-step checklist */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-xs font-semibold tracking-wide text-stone-700 uppercase dark:text-stone-300">
              3 qadamli tezkor checklist
            </h4>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] text-stone-500 dark:text-stone-400">
                {completedCount}/{CHECKLIST_ITEMS.length}
              </span>
              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={resetChecklist}
                  title="Qayta boshlash"
                  aria-label="Checklistni tozalash"
                  className="rounded p-0.5 text-stone-400 transition hover:text-stone-700 dark:hover:text-stone-200"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <ul className="space-y-2">
            {CHECKLIST_ITEMS.map((item) => {
              const checked = Boolean(checklist[item.id]);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => toggleItem(item.id)}
                    className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left transition ${
                      checked
                        ? 'border-emerald-500/30 bg-emerald-500/[0.07] dark:border-emerald-400/25 dark:bg-emerald-400/[0.08]'
                        : 'border-stone-200 bg-stone-50/70 hover:border-stone-300 dark:border-stone-800 dark:bg-stone-900/50 dark:hover:border-stone-700'
                    }`}
                  >
                    {checked ? (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <Circle
                        className="mt-0.5 h-4 w-4 shrink-0 text-stone-400 dark:text-stone-500"
                        aria-hidden="true"
                      />
                    )}
                    <span className="min-w-0">
                      <span
                        className={`block text-xs font-medium sm:text-sm ${
                          checked
                            ? 'text-stone-500 line-through dark:text-stone-400'
                            : 'text-stone-800 dark:text-stone-100'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-relaxed text-stone-500 dark:text-stone-400">
                        {item.detail}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {allCompleted && (
            <p className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-800 dark:text-emerald-300">
              Hammasi tayyor. Endi xotirjam bir piyola issiq choy ichsangiz ham bo‘ladi.
            </p>
          )}
        </div>

        {/* 2027 1 reduction intention */}
        <div className="space-y-3">
          <div className="flex items-center gap-1.5">
            <Feather
              className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
              aria-hidden="true"
            />
            <h4 className="text-xs font-semibold tracking-wide text-stone-700 uppercase dark:text-stone-300">
              2027 uchun 1 ta kamaytirish niyati
            </h4>
          </div>

          <div className="rounded-xl border border-amber-500/25 bg-amber-50/70 p-3 dark:border-amber-400/20 dark:bg-amber-400/[0.06]">
            <span className="block font-mono text-[10px] uppercase tracking-wider text-amber-700 dark:text-amber-300">
              Saqlangan niyat
            </span>
            <p className="mt-1 text-sm font-medium text-stone-900 dark:text-stone-100">
              {intention || 'Hali tanlanmagan'}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {REDUCTION_INTENTIONS.map((preset) => {
              const selected = intention === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setIntention(preset)}
                  className={`rounded-lg px-2.5 py-1.5 text-left text-xs transition ${
                    selected
                      ? 'bg-stone-900 text-amber-200 dark:bg-amber-400 dark:text-stone-950'
                      : 'border border-stone-200 bg-stone-50 text-stone-700 hover:border-stone-300 hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900/60 dark:text-stone-300 dark:hover:border-stone-700'
                  }`}
                >
                  {preset}
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSaveCustomIntention} className="flex gap-1.5 pt-1">
            <input
              type="text"
              value={customInput}
              maxLength={70}
              onChange={(event) => setCustomInput(event.target.value)}
              placeholder="Yoki o‘zingiznikini yozing..."
              aria-label="2027 uchun shaxsiy kamaytirish niyati"
              className="min-w-0 flex-1 rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs text-stone-900 placeholder:text-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus:border-amber-400"
            />
            <button
              type="submit"
              disabled={!customInput.trim()}
              className="shrink-0 rounded-xl border border-stone-300 bg-stone-100 px-3 py-1.5 text-xs font-medium text-stone-800 transition hover:bg-stone-200 disabled:cursor-not-allowed disabled:opacity-45 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:hover:bg-stone-700"
            >
              Saqlash
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
