import { memo } from 'react';
import type { MetricScore } from '@/types';
import { getScoreRating, getScoreColor } from '@/utils';
import styles from './MetricCard.module.css';

interface MetricCardProps {
  name: string;
  metric: MetricScore;
}

const badgeStyles: Record<string, string | undefined> = {
  good: styles.badgeGood,
  'needs-improvement': styles.badgeNeedsImprovement,
  poor: styles.badgePoor,
};

const ratingLabels: Record<string, string> = {
  good: 'хорошо',
  'needs-improvement': 'можно лучше',
  poor: 'плохо',
};

function MetricCard({ name, metric }: MetricCardProps) {
  const rating = getScoreRating(metric.score);

  return (
    <div className={styles.card} role="group" aria-label={`Метрика ${name}`}>
      <div className={styles.header}>
        <span className={styles.name}>{name}</span>
        <span className={`${styles.badge} ${badgeStyles[rating] ?? ''}`}>{ratingLabels[rating]}</span>
      </div>
      <span className={styles.value} style={{ color: getScoreColor(metric.score) }}>
        {metric.displayValue}
      </span>
      <span className={styles.score}>Балл: {metric.score}/100</span>
    </div>
  );
}

export default memo(MetricCard);
