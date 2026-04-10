import type { ScoreRating, AuditScores } from '@/types';

export function getScoreRating(score: number): ScoreRating {
  if (score >= 90) return 'good';
  if (score >= 50) return 'needs-improvement';
  return 'poor';
}

export function getScoreColor(score: number): string {
  if (score >= 90) return 'var(--color-good)';
  if (score >= 50) return 'var(--color-needs-improvement)';
  return 'var(--color-poor)';
}

export function computeOverallScore(scores: AuditScores): number {
  const weights = {
    performance: 0.35,
    accessibility: 0.30,
    seo: 0.20,
    bestPractices: 0.15,
  };

  return Math.round(
    scores.performance * weights.performance +
    scores.accessibility * weights.accessibility +
    scores.seo * weights.seo +
    scores.bestPractices * weights.bestPractices
  );
}

export function normalizeMetricToScore(
  value: number,
  goodThreshold: number,
  poorThreshold: number
): number {
  if (value <= goodThreshold) return 100;
  if (value >= poorThreshold) return 0;

  const range = poorThreshold - goodThreshold;
  const distance = value - goodThreshold;
  return Math.round(100 - (distance / range) * 100);
}

export function formatScore(score: number): string {
  return Math.round(score).toString();
}

export function formatMilliseconds(ms: number): string {
  if (ms < 1000) return `${Math.round(ms)} мс`;
  return `${(ms / 1000).toFixed(1)} с`;
}

export function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
