export interface MetricScore {
  value: number;
  score: number; // 0-100
  displayValue: string;
}

export interface AuditMetrics {
  firstContentfulPaint: MetricScore;
  largestContentfulPaint: MetricScore;
  totalBlockingTime: MetricScore;
  cumulativeLayoutShift: MetricScore;
  speedIndex: MetricScore;
  timeToInteractive: MetricScore;
}

export interface AccessibilityIssue {
  id: string;
  title: string;
  description: string;
  impact: 'critical' | 'serious' | 'moderate' | 'minor';
  elements: number;
}

export interface AuditScores {
  performance: number;
  accessibility: number;
  seo: number;
  bestPractices: number;
}

export interface AuditResult {
  id: string;
  url: string;
  timestamp: string;
  scores: AuditScores;
  metrics: AuditMetrics;
  accessibilityIssues: AccessibilityIssue[];
  recommendations: Recommendation[];
}

export interface Recommendation {
  id: string;
  category: keyof AuditScores;
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  savings?: string;
}

export interface HistoryEntry {
  timestamp: string;
  scores: AuditScores;
  metrics: Pick<AuditMetrics, 'firstContentfulPaint' | 'largestContentfulPaint' | 'cumulativeLayoutShift'>;
}

export interface CompareResult {
  urlA: AuditResult;
  urlB: AuditResult;
}

export type ScoreRating = 'good' | 'needs-improvement' | 'poor';
