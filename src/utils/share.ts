import { MODE_CONTENT, type GreetingMode } from '../data/greetings';

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export interface ShareResult {
  method: 'web-share' | 'clipboard' | 'cancelled' | 'error';
}

export async function shareOrCopyLink(params: {
  url: string;
  name: string;
  mode: GreetingMode;
}): Promise<ShareResult> {
  const { url, name, mode } = params;
  const trimmed = name.trim();
  const title = trimmed
    ? `${trimmed} uchun — Svet o‘chmaydigan kun (2027)`
    : 'Svet o‘chmaydigan kun — 2027';
  const text = `${MODE_CONTENT[mode].headline} ${MODE_CONTENT[mode].closingToast}`;

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text, url });
      return { method: 'web-share' };
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return { method: 'cancelled' };
      }
      // Fall through to clipboard copy if share failed
    }
  }

  const copied = await copyTextToClipboard(url);
  return { method: copied ? 'clipboard' : 'error' };
}

export function formatGreetingForCopy(params: {
  name: string;
  mode: GreetingMode;
  intention?: string;
}): string {
  const { name, mode, intention } = params;
  const content = MODE_CONTENT[mode];
  const greetingLine = name.trim()
    ? `Salom, ${name.trim()}! Yangi 2027-yil muborak bo‘lsin.`
    : 'Yangi 2027-yil muborak bo‘lsin!';

  const lines = [
    `Svet o‘chmaydigan kun — 2027`,
    '',
    greetingLine,
    content.headline,
    '',
    content.realityLine,
    '',
    ...content.warmMessage,
    '',
    content.closingToast,
  ];

  if (intention && intention.trim()) {
    lines.push('', `2027 niyati: ${intention.trim()}`);
  }

  return lines.join('\n');
}
