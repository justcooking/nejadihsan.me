import { Suspense, lazy, useCallback, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { TelemetryFooter } from './components/layout/TelemetryFooter';
import { SmoothScrollProvider } from './components/providers/SmoothScrollProvider';
import {
  EngineeringNotes,
  type EngineeringNoteId,
} from './components/sections/EngineeringNotes';
import { ContactSection } from './components/sections/ContactSection';
import { FirstPrinciples } from './components/sections/FirstPrinciples';
import { Hero } from './components/sections/Hero';
import { ProjectsBento } from './components/sections/ProjectsBento';
import { ScrollTachometer } from './components/ui/ScrollTachometer';
import { ToastProvider } from './components/ui/ToastProvider';
import { PreferencesProvider } from './context/PreferencesContext';
import { useGlobalShortcuts } from './hooks/useGlobalShortcuts';

const CommandPalette = lazy(() =>
  import('./components/ui/CommandPalette').then((mod) => ({
    default: mod.CommandPalette,
  }))
);

function PortfolioShell() {
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const [hasMountedCommand, setHasMountedCommand] = useState<boolean>(false);
  const [expandedNoteId, setExpandedNoteId] =
    useState<EngineeringNoteId | null>('fail-closed-media');

  const openCommandPalette = useCallback(() => {
    setHasMountedCommand(true);
    setCommandOpen(true);
  }, []);

  const toggleCommandPalette = useCallback(() => {
    setHasMountedCommand(true);
    setCommandOpen((prev) => !prev);
  }, []);

  useGlobalShortcuts({
    isCommandPaletteOpen: commandOpen,
    onToggleCommandPalette: toggleCommandPalette,
  });

  return (
    <div className="relative flex min-h-svh flex-col bg-canvas text-ink">
      {/* Subtle radial-masked dot grid */}
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none fixed inset-0 z-0"
      />

      {/* Lightweight zero-image SVG noise/grain overlay */}
      <div
        aria-hidden="true"
        className="bg-noise-overlay fixed inset-0 z-50"
      />

      <Navbar onOpenCommandPalette={openCommandPalette} />
      <ScrollTachometer />

      <main className="relative z-10 flex-1">
        <Hero onOpenCommandPalette={openCommandPalette} />
        <ProjectsBento />
        <FirstPrinciples />
        <EngineeringNotes
          expandedNoteId={expandedNoteId}
          onExpandedNoteChange={setExpandedNoteId}
        />
        <ContactSection />
      </main>

      <div className="relative z-10">
        <TelemetryFooter />
      </div>

      {hasMountedCommand && (
        <Suspense fallback={null}>
          <CommandPalette
            open={commandOpen}
            onOpenChange={setCommandOpen}
            onOpenEngineeringNote={setExpandedNoteId}
          />
        </Suspense>
      )}
    </div>
  );
}

export function App() {
  return (
    <PreferencesProvider>
      <ToastProvider>
        <SmoothScrollProvider>
          <PortfolioShell />
        </SmoothScrollProvider>
      </ToastProvider>
    </PreferencesProvider>
  );
}

export default App;
