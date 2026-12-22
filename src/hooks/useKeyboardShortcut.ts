import { useEffect } from 'react';

interface ShortcutOptions {
  key: string;
  mod?: boolean;
  onTrigger: (event: KeyboardEvent) => void;
  enabled?: boolean;
  ignoreInInputs?: boolean;
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  );
}

export function useKeyboardShortcut({
  key,
  mod = false,
  onTrigger,
  enabled = true,
  ignoreInInputs = false,
}: ShortcutOptions) {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (ignoreInInputs && isEditableElement(event.target)) return;

      const keyMatches = event.key.toLowerCase() === key.toLowerCase();
      if (!keyMatches) return;

      if (mod) {
        if (!(event.metaKey || event.ctrlKey) || event.altKey) return;
      } else if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      onTrigger(event);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [key, mod, onTrigger, enabled, ignoreInInputs]);
}
