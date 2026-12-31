import { useEffect, useState } from 'react';
import { Check, Coffee, Copy, Link2, Share2, Sparkles, X } from 'lucide-react';
import {
  MODE_CONTENT,
  MODES_ORDER,
  type GreetingMode,
} from '../data/greetings';
import { copyTextToClipboard, shareOrCopyLink } from '../utils/share';

interface GreetingCardProps {
  name: string;
  mode: GreetingMode;
  shareUrl: string;
  onNameChange: (name: string) => void;
  onModeChange: (mode: GreetingMode) => void;
}

export function GreetingCard({
  name,
  mode,
  shareUrl,
  onNameChange,
  onModeChange,
}: GreetingCardProps) {
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const content = MODE_CONTENT[mode];
  const displayName = name.trim();

  useEffect(() => {
    if (!shareFeedback) {
      return;
    }
    const timer = window.setTimeout(() => setShareFeedback(null), 2400);
    return () => window.clearTimeout(timer);
  }, [shareFeedback]);

  useEffect(() => {
    if (!copiedLink) {
      return;
    }
    const timer = window.setTimeout(() => setCopiedLink(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copiedLink]);

  const handleShare = async () => {
    const result = await shareOrCopyLink({ url: shareUrl, name, mode });
    if (result.method === 'web-share') {
      setShareFeedback('Ulashildi');
    } else if (result.method === 'clipboard') {
      setShareFeedback('Havola nusxalandi');
    } else if (result.method === 'error') {
      setShareFeedback('Nusxalab bo‘lmadi');
    }
  };

  const handleCopyOnly = async () => {
    const ok = await copyTextToClipboard(shareUrl);
    if (ok) {
      setCopiedLink(true);
    }
  };

  return (
    <article className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white/90 shadow-lg shadow-stone-900/5 backdrop-blur-sm dark:border-stone-800/90 dark:bg-[#151820]/90 dark:shadow-black/30">
      {/* Top warm glow strip */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-amber-500/70 via-orange-400/70 to-amber-300/60"
      />

      <div className="space-y-5 p-4 sm:space-y-6 sm:p-7">
        {/* Mode switcher */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
              Kim uchun tabrik?
            </span>
            <span className="font-mono text-[11px] text-amber-700 dark:text-amber-300">
              {content.badge}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Tabrik rejimi"
            className="grid grid-cols-2 gap-1.5 sm:grid-cols-4"
          >
            {MODES_ORDER.map((itemMode) => {
              const active = itemMode === mode;
              return (
                <button
                  key={itemMode}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onModeChange(itemMode)}
                  className={`rounded-xl px-3 py-2 text-xs font-medium transition sm:text-sm ${
                    active
                      ? 'bg-stone-900 text-amber-200 shadow-sm dark:bg-amber-400 dark:text-stone-950'
                      : 'border border-stone-200 bg-stone-50/80 text-stone-700 hover:border-stone-300 hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900/70 dark:text-stone-300 dark:hover:border-stone-700 dark:hover:bg-stone-800'
                  }`}
                >
                  {MODE_CONTENT[itemMode].label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main letter body */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-800 dark:text-amber-300">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {displayName
                ? `${displayName}, Yangi 2027-yil muborak`
                : 'Yangi 2027-yil muborak'}
            </span>
          </div>

          <h2 className="text-xl leading-snug font-semibold tracking-tight text-stone-900 sm:text-2xl dark:text-stone-50">
            {content.headline}
          </h2>

          {/* Real-life humor callout */}
          <div className="rounded-xl border border-amber-500/20 bg-amber-50/80 p-3.5 text-sm leading-relaxed text-stone-700 dark:border-amber-400/15 dark:bg-amber-500/[0.07] dark:text-stone-200">
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300">
              <Coffee className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Kichik, lekin muhim tilak</span>
            </div>
            <p>{content.realityLine}</p>
          </div>

          {/* Human warmth paragraphs */}
          <div className="space-y-3 text-sm leading-relaxed text-stone-700 sm:text-[15px] dark:text-stone-300">
            {content.warmMessage.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="border-t border-stone-200/80 pt-3.5 dark:border-stone-800/80">
            <p className="text-sm font-medium text-stone-900 dark:text-stone-100">
              {content.closingToast}
            </p>
            <p className="mt-1 font-mono text-[11px] text-stone-500 dark:text-stone-400">
              — Svet o‘chmaydigan kun · 31.12.2026 → 2027
            </p>
          </div>
        </div>

        {/* Name & Share bar */}
        <div className="space-y-2.5 rounded-xl border border-stone-200/90 bg-stone-50/80 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-900/60">
          <label
            htmlFor="recipient-name"
            className="block text-xs font-medium text-stone-600 dark:text-stone-300"
          >
            Do‘stingiz yoki o‘zingizning ismingizni yozib ulashing:
          </label>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative min-w-0 flex-1">
              <input
                id="recipient-name"
                type="text"
                value={name}
                maxLength={40}
                onChange={(event) => onNameChange(event.target.value)}
                placeholder="Masalan: Aziz, Malika..."
                className="w-full rounded-xl border border-stone-300 bg-white py-2 pr-8 pl-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus:border-amber-400"
              />
              {name && (
                <button
                  type="button"
                  onClick={() => onNameChange('')}
                  aria-label="Ismni tozalash"
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded-md p-1 text-stone-400 transition hover:text-stone-700 dark:hover:text-stone-200"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex shrink-0 gap-1.5">
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-semibold text-stone-950 transition hover:bg-amber-400 sm:flex-initial sm:text-sm"
              >
                {shareFeedback ? (
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{shareFeedback ?? 'Ulashish'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyOnly}
                title="Havolani nusxalash"
                aria-label="Havolani nusxalash"
                className="inline-flex items-center justify-center rounded-xl border border-stone-300 bg-white px-2.5 py-2 text-stone-700 transition hover:border-stone-400 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:border-stone-600 dark:hover:bg-stone-800"
              >
                {copiedLink ? (
                  <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <div className="flex min-w-0 items-center gap-1.5 text-[11px] text-stone-500 dark:text-stone-400">
            <Link2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="min-w-0 truncate font-mono" title={shareUrl}>
              {shareUrl}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
