import { describe, it, expect } from 'vitest';
import { generateDailyChallenge } from '../daily-challenges';

describe('daily-challenges', () => {
  describe('generateDailyChallenge', () => {
    it('same date always generates same challenge (deterministic)', () => {
      const date = new Date('2024-06-15');
      const challenge1 = generateDailyChallenge(date);
      const challenge2 = generateDailyChallenge(date);

      expect(challenge1.id).toBe(challenge2.id);
      expect(challenge1.title).toBe(challenge2.title);
      expect(challenge1.xpReward).toBe(challenge2.xpReward);
      expect(challenge1.objective).toBe(challenge2.objective);
      expect(challenge1.target).toBe(challenge2.target);
    });

    it('different dates generate different challenges (probabilistic)', () => {
      const date1 = new Date('2024-01-01');
      const date2 = new Date('2024-01-02');
      const date3 = new Date('2024-06-15');

      const c1 = generateDailyChallenge(date1);
      const c2 = generateDailyChallenge(date2);
      const c3 = generateDailyChallenge(date3);

      // At minimum, the IDs should be different (date-based)
      expect(c1.id).not.toBe(c2.id);
      expect(c2.id).not.toBe(c3.id);

      // At least some of the challenges should differ in content
      const titles = new Set([c1.title, c2.title, c3.title]);
      expect(titles.size).toBeGreaterThanOrEqual(2);
    });

    it('generated challenge has required fields (id, title, xpReward)', () => {
      const challenge = generateDailyChallenge(new Date('2024-03-20'));

      expect(challenge.id).toBeDefined();
      expect(typeof challenge.id).toBe('string');
      expect(challenge.id.startsWith('daily-')).toBe(true);

      expect(challenge.title).toBeDefined();
      expect(typeof challenge.title).toBe('string');
      expect(challenge.title.length).toBeGreaterThan(0);

      expect(challenge.xpReward).toBeDefined();
      expect(typeof challenge.xpReward).toBe('number');

      expect(challenge.description).toBeDefined();
      expect(challenge.objective).toBeDefined();
      expect(challenge.target).toBeDefined();
      expect(challenge.progress).toBe(0);
      expect(challenge.completed).toBe(false);
    });

    it('challenge XP reward is within expected range (25-100)', () => {
      // Test across many dates to cover different templates
      for (let d = 1; d <= 60; d++) {
        const date = new Date(2024, 0, d);
        const challenge = generateDailyChallenge(date);
        expect(challenge.xpReward).toBeGreaterThanOrEqual(25);
        expect(challenge.xpReward).toBeLessThanOrEqual(100);
      }
    });

    it('challenge date field matches input date', () => {
      const challenge = generateDailyChallenge(new Date('2024-07-04'));
      expect(challenge.date).toBe('2024-07-04');
    });
  });
});
