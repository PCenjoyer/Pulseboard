import { memo } from 'react';
import type { Recommendation } from '@/types';
import styles from './RecommendationList.module.css';

interface RecommendationListProps {
  recommendations: Recommendation[];
}

const impactStyles: Record<string, string | undefined> = {
  high: styles.impactHigh,
  medium: styles.impactMedium,
  low: styles.impactLow,
};

function RecommendationList({ recommendations }: RecommendationListProps) {
  if (recommendations.length === 0) {
    return <p>Нет рекомендаций — отличная работа!</p>;
  }

  return (
    <ul className={styles.list} role="list" aria-label="Рекомендации">
      {recommendations.map((rec) => (
        <li key={rec.id} className={styles.item}>
          <span
            className={`${styles.impact} ${impactStyles[rec.impact] ?? ''}`}
            aria-label={`Влияние: ${rec.impact}`}
          />
          <div className={styles.body}>
            <p className={styles.title}>{rec.title}</p>
            <p className={styles.description}>{rec.description}</p>
            <p className={styles.category}>{rec.category.replace(/([A-Z])/g, ' $1').trim()}</p>
          </div>
          {rec.savings && <span className={styles.savings}>-{rec.savings}</span>}
        </li>
      ))}
    </ul>
  );
}

export default memo(RecommendationList);
