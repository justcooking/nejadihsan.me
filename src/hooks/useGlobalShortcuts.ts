import { useEffect } from 'react';
import { CONTACT_EMAIL } from '../config/site';
import { usePreferences } from '../context/PreferencesContext';
import { useToast } from '../components/ui/ToastProvider';

interface UseGlobalShortcutsOptions {
  isCommandPaletteOpen: boolean;
  onToggleCommandPalette: () => void;
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tagName = target.tagName;
  if (tagName === 'INPUT' || tagName === 'TEXTAREA' || tagName === 'SELECT') {
    return true;
  }
  if (target.isContentEditable) return true;
  return target.closest('[contenteditable="true"]') !== null;
}

export function useGlobalShortcuts({
  isCommandPaletteOpen,
  onToggleCommandPalette,
}: UseGlobalShortcutsOptions): void {
  const { theme, toggleTheme, calmMode, toggleCalmMode } = usePreferences();
  const { showToast } = useToast();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onToggleCommandPalette();
        return;
      }

      if (isCommandPaletteOpen) return;
      if (event.defaultPrevented) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (
        isEditableElement(event.target) ||
        isEditableElement(document.activeElement)
      ) {
        return;
      }

      const key = event.key.toLowerCase();

      if (key === 't') {
        event.preventDefault();
        const nextTheme = theme === 'dark' ? 'warm' : 'dark';
        toggleTheme();
        showToast(
          nextTheme === 'warm'
            ? 'Theme: Warm Parchment'
            : 'Theme: Cinema-Dark'
        );
        return;
      }

      if (key === 'm') {
        event.preventDefault();
        const nextCalm = !calmMode;
        toggleCalmMode();
        showToast(
          nextCalm
            ? 'Calm Mode: Protected (Motion Off)'
            : 'Motion Physics: Active'
        );
        return;
      }

      if (key === 'c') {
        event.preventDefault();
        void navigator.clipboard
          ?.writeText(CONTACT_EMAIL)
          .then(() => {
            showToast('Copied email to clipboard');
          })
          .catch(() => {
            window.location.href = `mailto:${CONTACT_EMAIL}`;
          });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isCommandPaletteOpen,
    onToggleCommandPalette,
    theme,
    toggleTheme,
    calmMode,
    toggleCalmMode,
    showToast,
  ]);
}
