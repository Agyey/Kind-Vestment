import { create } from 'zustand';
import type { CoachMessage, Portfolio } from '@/types';

interface CoachContext {
  firedEventIds: string[];
  simulationDate: string;
  portfolio: Portfolio;
  coachMessages: CoachMessage[];
}

interface CoachState {
  activeMessage: CoachMessage | null;
  messageQueue: CoachMessage[];
  dismissedIds: string[];
  messageHistory: CoachMessage[];

  evaluateCoachTriggers: (context: CoachContext) => void;
  dismissMessage: () => void;
  clearAll: () => void;
}

export const useCoachStore = create<CoachState>()((set, get) => ({
  activeMessage: null,
  messageQueue: [],
  dismissedIds: [],
  messageHistory: [],

  evaluateCoachTriggers: (context: CoachContext) => {
    const { dismissedIds, activeMessage, messageQueue } = get();
    const newMessages: CoachMessage[] = [];

    for (const msg of context.coachMessages) {
      // Skip already dismissed or already queued/active
      if (dismissedIds.includes(msg.id)) continue;
      if (activeMessage?.id === msg.id) continue;
      if (messageQueue.some((m) => m.id === msg.id)) continue;

      let triggered = false;

      switch (msg.triggerType) {
        case 'event': {
          // Check if any fired event headline contains the trigger condition substring
          triggered = context.firedEventIds.some((headline) =>
            headline.toLowerCase().includes(msg.triggerCondition.toLowerCase()),
          );
          break;
        }

        case 'portfolio-check': {
          const { portfolio } = context;
          const positions = portfolio.positions;
          const positionCount = positions.length;
          const totalPositionsValue = positions.reduce(
            (sum, p) => sum + p.marketValue,
            0,
          );
          const totalValue = portfolio.totalValue;

          switch (msg.triggerCondition) {
            case 'single-stock': {
              // All invested value in one stock
              if (
                positionCount === 1 &&
                totalPositionsValue > 0
              ) {
                triggered = true;
              }
              break;
            }
            case 'high-cash': {
              // Cash > 70% of total value
              if (totalValue > 0 && portfolio.cash / totalValue > 0.7) {
                triggered = true;
              }
              break;
            }
            case 'no-diversification': {
              // Less than 2 positions
              if (positionCount < 2 && totalPositionsValue > 0) {
                triggered = true;
              }
              break;
            }
            default:
              break;
          }
          break;
        }

        case 'time-based': {
          // Trigger condition matches the simulation date
          if (context.simulationDate === msg.triggerCondition) {
            triggered = true;
          }
          break;
        }
      }

      if (triggered) {
        newMessages.push(msg);
      }
    }

    if (newMessages.length === 0) return;

    set((state) => {
      const updatedQueue = [...state.messageQueue, ...newMessages];
      if (!state.activeMessage && updatedQueue.length > 0) {
        const [next, ...rest] = updatedQueue;
        return {
          activeMessage: next,
          messageQueue: rest,
          messageHistory: [...state.messageHistory, next],
        };
      }
      return { messageQueue: updatedQueue };
    });
  },

  dismissMessage: () => {
    set((state) => {
      const dismissedId = state.activeMessage?.id;
      const newDismissed = dismissedId
        ? [...state.dismissedIds, dismissedId]
        : state.dismissedIds;

      if (state.messageQueue.length > 0) {
        const [next, ...rest] = state.messageQueue;
        return {
          activeMessage: next,
          messageQueue: rest,
          dismissedIds: newDismissed,
          messageHistory: [...state.messageHistory, next],
        };
      }

      return {
        activeMessage: null,
        dismissedIds: newDismissed,
      };
    });
  },

  clearAll: () => {
    set({
      activeMessage: null,
      messageQueue: [],
      dismissedIds: [],
      messageHistory: [],
    });
  },
}));
