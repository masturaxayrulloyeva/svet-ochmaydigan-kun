export function readNameParam(): string {
  if (typeof window === 'undefined') {
    return '';
  }

  const params = new URLSearchParams(window.location.search);
  return (params.get('name') ?? '').slice(0, 40);
}

export function getShareUrl(name: string): string {
  const configuredBase = import.meta.env.VITE_SHARE_URL?.trim();
  const fallbackBase =
    typeof window !== 'undefined'
      ? `${window.location.origin}${import.meta.env.BASE_URL}`
      : '';

  const baseRaw = configuredBase || fallbackBase;
  if (!baseRaw) {
    return '';
  }

  try {
    const url = new URL(baseRaw);
    url.search = '';
    url.hash = '';

    const trimmedName = name.trim().slice(0, 40);
    if (trimmedName) {
      url.searchParams.set('name', trimmedName);
    }

    return url.toString();
  } catch {
    return baseRaw;
  }
}

export function isLocalhostUrl(urlString: string): boolean {
  if (!urlString) {
    return false;
  }

  try {
    const { hostname } = new URL(urlString);
    return hostname === 'localhost' || hostname === '127.0.0.1';
  } catch {
    return urlString.includes('localhost') || urlString.includes('127.0.0.1');
  }
}
