import { useCallback, useState } from 'react';
import { AmbientSnow } from './components/AmbientSnow';
import { FooterNote } from './components/FooterNote';
import { GreetingCard } from './components/GreetingCard';
import { HeaderBar } from './components/HeaderBar';
import { ReservePanel } from './components/ReservePanel';
import { TerminalIntro } from './components/TerminalIntro';
import { useTheme } from './hooks/useTheme';
import { useUrlState } from './hooks/useUrlState';

type AppStage = 'terminal' | 'card';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { name, mode, setName, setMode, shareUrl } = useUrlState();
  const [stage, setStage] = useState<AppStage>('terminal');

  const handleFinishTerminal = useCallback(() => {
    setStage('card');
  }, []);

  const handleReplayTerminal = useCallback(() => {
    setStage('terminal');
  }, []);

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip">
      {/* Subtle warm lamp glow background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_rgba(245,158,11,0.14),_transparent_58%)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(251,191,36,0.10),_transparent_55%)]"
      />

      <AmbientSnow theme={theme} />

      <HeaderBar
        theme={theme}
        onToggleTheme={toggleTheme}
        showReplayTerminal={stage === 'card'}
        onReplayTerminal={handleReplayTerminal}
      />

      <main className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-3 py-4 sm:px-6 sm:py-6">
        {stage === 'terminal' ? (
          <TerminalIntro
            name={name}
            mode={mode}
            onFinish={handleFinishTerminal}
          />
        ) : (
          <div className="space-y-4 sm:space-y-5">
            <GreetingCard
              name={name}
              mode={mode}
              shareUrl={shareUrl}
              onNameChange={setName}
              onModeChange={setMode}
            />
            <ReservePanel name={name} mode={mode} />
          </div>
        )}
      </main>

      <FooterNote />
    </div>
  );
}
