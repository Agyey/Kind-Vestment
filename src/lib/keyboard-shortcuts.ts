// E11-S06: Keyboard Shortcuts — global shortcut registry and hook

import { useEffect, useCallback } from 'react';

export interface KeyboardShortcut {
  key: string;
  modifiers?: ('ctrl' | 'meta' | 'shift' | 'alt')[];
  description: string;
  action: () => void;
  /** If true, shortcut is ignored when user is typing in an input/textarea */
  ignoreInInput?: boolean;
}

const registry: KeyboardShortcut[] = [];

export function registerShortcut(shortcut: KeyboardShortcut): () => void {
  registry.push(shortcut);
  return () => {
    const idx = registry.indexOf(shortcut);
    if (idx !== -1) registry.splice(idx, 1);
  };
}

export function getRegisteredShortcuts(): KeyboardShortcut[] {
  return [...registry];
}

function isInputElement(el: EventTarget | null): boolean {
  if (!el || !(el instanceof HTMLElement)) return false;
  const tag = el.tagName.toLowerCase();
  return tag === 'input' || tag === 'textarea' || tag === 'select' || el.isContentEditable;
}

function matchesShortcut(e: KeyboardEvent, shortcut: KeyboardShortcut): boolean {
  const key = e.key.toLowerCase();
  const shortcutKey = shortcut.key.toLowerCase();

  if (key !== shortcutKey) return false;

  const mods = shortcut.modifiers ?? [];
  const needsCtrl = mods.includes('ctrl');
  const needsMeta = mods.includes('meta');
  const needsShift = mods.includes('shift');
  const needsAlt = mods.includes('alt');

  // Cmd/Ctrl unified: accept either ctrlKey or metaKey when ctrl or meta is specified
  const cmdOrCtrl = needsCtrl || needsMeta;
  if (cmdOrCtrl && !(e.ctrlKey || e.metaKey)) return false;
  if (!cmdOrCtrl && (e.ctrlKey || e.metaKey)) return false;

  if (needsShift !== e.shiftKey) return false;
  if (needsAlt !== e.altKey) return false;

  return true;
}

function handleKeyDown(e: KeyboardEvent): void {
  for (const shortcut of registry) {
    if (shortcut.ignoreInInput !== false && isInputElement(e.target)) {
      // Only allow modifier-based shortcuts in inputs
      if (!shortcut.modifiers?.length) continue;
    }

    if (matchesShortcut(e, shortcut)) {
      e.preventDefault();
      e.stopPropagation();
      shortcut.action();
      return;
    }
  }
}

/**
 * Hook that registers the global keyboard listener on mount.
 * Call once in a top-level layout or provider.
 */
export function useKeyboardShortcuts(): void {
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, []);
}

/**
 * Hook to register a shortcut for the lifetime of a component.
 */
export function useShortcut(
  key: string,
  action: () => void,
  options: {
    modifiers?: KeyboardShortcut['modifiers'];
    description?: string;
    ignoreInInput?: boolean;
  } = {},
): void {
  const stableAction = useCallback(action, [action]);

  useEffect(() => {
    return registerShortcut({
      key,
      modifiers: options.modifiers,
      description: options.description ?? '',
      action: stableAction,
      ignoreInInput: options.ignoreInInput,
    });
  }, [key, stableAction, options.modifiers, options.description, options.ignoreInInput]);
}

/** Format a shortcut for display: "Ctrl+K", "B", etc. */
export function formatShortcutLabel(shortcut: KeyboardShortcut): string {
  const parts: string[] = [];
  const mods = shortcut.modifiers ?? [];

  if (mods.includes('ctrl') || mods.includes('meta')) {
    parts.push(typeof navigator !== 'undefined' && /Mac|iPod|iPhone|iPad/.test(navigator.userAgent) ? '\u2318' : 'Ctrl');
  }
  if (mods.includes('shift')) parts.push('Shift');
  if (mods.includes('alt')) parts.push('Alt');

  const keyLabel = shortcut.key.length === 1 ? shortcut.key.toUpperCase() : shortcut.key;
  parts.push(keyLabel);

  return parts.join('+');
}
