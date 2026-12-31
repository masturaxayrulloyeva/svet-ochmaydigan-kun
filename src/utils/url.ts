import { DEFAULT_MODE, MODES_ORDER, type GreetingMode } from '../data/greetings';

export function isValidMode(value: string | null): value is GreetingMode {
  return value !== null && MODES_ORDER.includes(value as GreetingMode);
}

export function readUrlParams(): { name: string; mode: GreetingMode } {
  if (typeof window === 'undefined') {
    return { name: '', mode: DEFAULT_MODE };
  }

  const params = new URLSearchParams(window.location.search);
  const rawName = params.get('name') ?? '';
  const rawMode = params.get('mode');

  return {
    name: rawName.slice(0, 40),
    mode: isValidMode(rawMode) ? rawMode : DEFAULT_MODE,
  };
}

export function buildShareUrl(name: string, mode: GreetingMode): string {
  if (typeof window === 'undefined') {
    return '';
  }

  const url = new URL(window.location.href);
  const trimmedName = name.trim().slice(0, 40);

  if (trimmedName) {
    url.searchParams.set('name', trimmedName);
  } else {
    url.searchParams.delete('name');
  }

  url.searchParams.set('mode', mode);
  return url.toString();
}
