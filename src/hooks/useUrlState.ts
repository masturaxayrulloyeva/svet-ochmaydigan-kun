import { useCallback, useEffect, useMemo, useState } from 'react';
import { getShareUrl, isLocalhostUrl, readNameParam } from '../utils/url';

export function useUrlState() {
  const [name, setNameState] = useState<string>(() => readNameParam());

  const setName = useCallback((nextName: string) => {
    setNameState(nextName.slice(0, 40));
  }, []);

  const shareUrl = useMemo(() => getShareUrl(name), [name]);
  const isLocalShareUrl = useMemo(() => isLocalhostUrl(shareUrl), [shareUrl]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const browserUrl = new URL(window.location.href);
    const trimmedName = name.trim().slice(0, 40);

    browserUrl.searchParams.delete('mode');
    if (trimmedName) {
      browserUrl.searchParams.set('name', trimmedName);
    } else {
      browserUrl.searchParams.delete('name');
    }

    const nextHref = browserUrl.toString();
    if (window.location.href !== nextHref) {
      window.history.replaceState(null, '', nextHref);
    }
  }, [name]);

  useEffect(() => {
    const onPopState = () => {
      setNameState(readNameParam());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return {
    name,
    setName,
    shareUrl,
    isLocalShareUrl,
  };
}
