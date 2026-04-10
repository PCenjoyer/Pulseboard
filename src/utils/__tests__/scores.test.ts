import {
  getScoreRating,
  getScoreColor,
  computeOverallScore,
  normalizeMetricToScore,
  formatMilliseconds,
  formatDate,
  formatScore,
} from '../scores';

describe('getScoreRating', () => {
  it('returns "good" for scores >= 90', () => {
    expect(getScoreRating(90)).toBe('good');
    expect(getScoreRating(100)).toBe('good');
    expect(getScoreRating(95)).toBe('good');
  });

  it('returns "needs-improvement" for scores 50-89', () => {
    expect(getScoreRating(50)).toBe('needs-improvement');
    expect(getScoreRating(89)).toBe('needs-improvement');
    expect(getScoreRating(70)).toBe('needs-improvement');
  });

  it('returns "poor" for scores < 50', () => {
    expect(getScoreRating(0)).toBe('poor');
    expect(getScoreRating(49)).toBe('poor');
    expect(getScoreRating(25)).toBe('poor');
  });
});

describe('getScoreColor', () => {
  it('returns green for good scores', () => {
    expect(getScoreColor(95)).toBe('var(--color-good)');
  });

  it('returns orange for needs-improvement scores', () => {
    expect(getScoreColor(70)).toBe('var(--color-needs-improvement)');
  });

  it('returns red for poor scores', () => {
    expect(getScoreColor(30)).toBe('var(--color-poor)');
  });
});

describe('computeOverallScore', () => {
  it('computes weighted average of all scores', () => {
    const scores = {
      performance: 100,
      accessibility: 100,
      seo: 100,
      bestPractices: 100,
    };
    expect(computeOverallScore(scores)).toBe(100);
  });

  it('applies correct weights', () => {
    const scores = {
      performance: 80,   // 0.35 * 80 = 28
      accessibility: 60, // 0.30 * 60 = 18
      seo: 40,           // 0.20 * 40 = 8
      bestPractices: 20, // 0.15 * 20 = 3
    };
    // 28 + 18 + 8 + 3 = 57
    expect(computeOverallScore(scores)).toBe(57);
  });

  it('returns 0 for all-zero scores', () => {
    const scores = { performance: 0, accessibility: 0, seo: 0, bestPractices: 0 };
    expect(computeOverallScore(scores)).toBe(0);
  });
});

describe('normalizeMetricToScore', () => {
  it('returns 100 for values at or below good threshold', () => {
    expect(normalizeMetricToScore(1000, 1800, 3000)).toBe(100);
    expect(normalizeMetricToScore(1800, 1800, 3000)).toBe(100);
  });

  it('returns 0 for values at or above poor threshold', () => {
    expect(normalizeMetricToScore(3000, 1800, 3000)).toBe(0);
    expect(normalizeMetricToScore(5000, 1800, 3000)).toBe(0);
  });

  it('returns intermediate score for values between thresholds', () => {
    const score = normalizeMetricToScore(2400, 1800, 3000);
    expect(score).toBe(50);
  });
});

describe('formatMilliseconds', () => {
  it('formats values under 1000 as мс', () => {
    expect(formatMilliseconds(500)).toBe('500 мс');
    expect(formatMilliseconds(999)).toBe('999 мс');
  });

  it('formats values 1000+ as seconds', () => {
    expect(formatMilliseconds(1000)).toBe('1.0 с');
    expect(formatMilliseconds(2500)).toBe('2.5 с');
  });
});

describe('formatScore', () => {
  it('rounds and returns string', () => {
    expect(formatScore(85.7)).toBe('86');
    expect(formatScore(85.3)).toBe('85');
    expect(formatScore(100)).toBe('100');
  });
});

describe('formatDate', () => {
  it('formats ISO date string in Russian', () => {
    const formatted = formatDate('2026-01-15T10:30:00.000Z');
    expect(formatted).toContain('2026');
    expect(formatted).toContain('15');
  });
});
