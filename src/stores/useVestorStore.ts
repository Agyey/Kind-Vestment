import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { VestorEmotion } from '@/types/mascot';
import { type VestorTrigger, getVestorReaction } from '@/lib/vestor-triggers';

interface VestorState {
  currentEmotion: VestorEmotion;
  isSpeaking: boolean;
  speechText: string;
  isVisible: boolean;
  accessories: string[];
  // E3-S06: Customization
  activeAccessory: string;
  colorTheme: string;
  // E3-S08: Accessibility — disable Vestor entirely
  disabled: boolean;

  setEmotion: (emotion: VestorEmotion) => void;
  speak: (text: string, duration?: number) => void;
  show: () => void;
  hide: () => void;
  triggerReaction: (event: VestorTrigger) => void;
  setActiveAccessory: (accessory: string) => void;
  setColorTheme: (theme: string) => void;
  setDisabled: (disabled: boolean) => void;
}

// Emotions that auto-revert to neutral/happy after a delay
const AUTO_REVERT: Partial<Record<VestorEmotion, { to: VestorEmotion; delay: number }>> = {
  excited:     { to: 'neutral', delay: 3000 },
  celebrating: { to: 'happy',   delay: 5000 },
  shocked:     { to: 'worried', delay: 2500 },
  cheering:    { to: 'happy',   delay: 4000 },
  confused:    { to: 'neutral', delay: 3000 },
  proud:       { to: 'happy',   delay: 4000 },
  winking:     { to: 'happy',   delay: 2000 },
};

let emotionTimer: ReturnType<typeof setTimeout> | null = null;
let speechTimer: ReturnType<typeof setTimeout> | null = null;

export const useVestorStore = create<VestorState>()(
  persist(
  (set, get) => ({
  currentEmotion: 'neutral',
  isSpeaking: false,
  speechText: '',
  isVisible: true,
  accessories: [],
  activeAccessory: 'visor',
  colorTheme: 'default',
  disabled: false,

  setEmotion: (emotion: VestorEmotion) => {
    // Clear any pending auto-revert
    if (emotionTimer) {
      clearTimeout(emotionTimer);
      emotionTimer = null;
    }

    set({ currentEmotion: emotion });

    // Schedule auto-revert if applicable
    const revert = AUTO_REVERT[emotion];
    if (revert) {
      emotionTimer = setTimeout(() => {
        set({ currentEmotion: revert.to });
        emotionTimer = null;
      }, revert.delay);
    }
  },

  speak: (text: string, duration?: number) => {
    // Clear any pending speech dismiss
    if (speechTimer) {
      clearTimeout(speechTimer);
      speechTimer = null;
    }

    set({ isSpeaking: true, speechText: text });

    // Auto-dismiss: typing time + 3s read time
    const typingTime = (text.length / 30) * 1000; // 30 chars/sec
    const readTime = 3000;
    const totalDuration = duration ?? typingTime + readTime;

    speechTimer = setTimeout(() => {
      set({ isSpeaking: false, speechText: '' });
      speechTimer = null;
    }, totalDuration);
  },

  show: () => set({ isVisible: true }),

  hide: () => {
    set({ isVisible: false, isSpeaking: false, speechText: '' });
    if (speechTimer) {
      clearTimeout(speechTimer);
      speechTimer = null;
    }
  },

  triggerReaction: (event: VestorTrigger) => {
    const reaction = getVestorReaction(event);
    const store = get();

    // Show Vestor if hidden
    if (!store.isVisible) {
      set({ isVisible: true });
    }

    // Set emotion + speak
    store.setEmotion(reaction.emotion);
    store.speak(reaction.message);
  },

  setActiveAccessory: (accessory: string) => set({ activeAccessory: accessory }),
  setColorTheme: (theme: string) => set({ colorTheme: theme }),
  setDisabled: (disabled: boolean) => set({ disabled }),
}),
  {
    name: 'kind-invest-vestor',
    partialize: (state) => ({
      activeAccessory: state.activeAccessory,
      colorTheme: state.colorTheme,
      disabled: state.disabled,
    }),
  },
));
