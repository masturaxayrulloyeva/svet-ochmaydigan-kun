import { useCallback, useEffect, useMemo, useState } from 'react';
import { type GreetingMode } from '../data/greetings';
import { buildShareUrl, readUrlParams } from '../utils/url';

export function useUrlState() {
  const [initial] = useState(() => readUrlParams());
  const [name, setNameState] = useState<string>(initial.name);
  const [mode, setModeState] = useState<GreetingMode>(initial.mode);

  const setName = useCallback((nextName: string) => {
    setNameState(nextName.slice(0, 40));
  }, []);

  const setMode = useCallback((nextMode: GreetingMode) => {
    setModeState(nextMode);
  }, []);

  const shareUrl = useMemo(() => buildShareUrl(name, mode), [name, mode]);

  useEffect(() => {
    if (typeof window === 'undefined' || !shareUrl) {
      return;
    }
    const current = window.location.href;
    if (current !== shareUrl) {
      window.history.replaceState(null, '', shareUrl);
    }
  }, [shareUrl]);

  useEffect(() => {
    const onPopState = () => {
      const next = readUrlParams();
      setNameState(next.name);
      setModeState(next.mode);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return {
    name,
    mode,
    setName,
    setMode,
    shareUrl,
  };
}
