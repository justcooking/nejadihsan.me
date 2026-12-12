import { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { TelemetryFooter } from './components/layout/TelemetryFooter';
import { SmoothScrollProvider } from './components/providers/SmoothScrollProvider';
import { BeyondTerminal } from './components/sections/BeyondTerminal';
import {
  EngineeringNotes,
  type EngineeringNoteId,
} from './components/sections/EngineeringNotes';
import { FirstPrinciples } from './components/sections/FirstPrinciples';
import { Hero } from './components/sections/Hero';
import { ProjectsBento } from './components/sections/ProjectsBento';
import { CommandPalette } from './components/ui/CommandPalette';
import { ScrollTachometer } from './components/ui/ScrollTachometer';
import { ToastProvider } from './components/ui/ToastProvider';
import { PreferencesProvider } from './context/PreferencesContext';
import { useGlobalShortcuts } from './hooks/useGlobalShortcuts';

function PortfolioShell() {
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const [expandedNoteId, setExpandedNoteId] =
    useState<EngineeringNoteId | null>('fail-closed-media');

  useGlobalShortcuts({ isCommandPaletteOpen: commandOpen });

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

      <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />
      <ScrollTachometer />

      <main className="relative z-10 flex-1">
        <Hero onOpenCommandPalette={() => setCommandOpen(true)} />
        <ProjectsBento />
        <FirstPrinciples />
        <EngineeringNotes
          expandedNoteId={expandedNoteId}
          onExpandedNoteChange={setExpandedNoteId}
        />
        <BeyondTerminal />
      </main>

      <div className="relative z-10">
        <TelemetryFooter />
      </div>

      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onOpenEngineeringNote={setExpandedNoteId}
      />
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
