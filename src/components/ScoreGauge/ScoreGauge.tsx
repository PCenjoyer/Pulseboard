import { memo } from 'react';
import { getScoreColor, getScoreRating } from '@/utils';
import styles from './ScoreGauge.module.css';

interface ScoreGaugeProps {
  score: number;
  label: string;
  size?: 'default' | 'small';
}

const RADIUS = 50;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function ScoreGauge({ score, label, size = 'default' }: ScoreGaugeProps) {
  const offset = CIRCUMFERENCE - (score / 100) * CIRCUMFERENCE;
  const color = getScoreColor(score);
  const rating = getScoreRating(score);

  return (
    <div
      className={`${styles.gauge} ${size === 'small' ? styles.small : ''}`}
      role="meter"
      aria-valuenow={score}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`${label}: ${score} из 100, оценка ${rating}`}
    >
      <div className={styles.ring}>
        <svg className={styles.ringSvg} viewBox="0 0 120 120" aria-hidden="true">
          <circle className={styles.ringBg} cx="60" cy="60" r={RADIUS} />
          <circle
            className={styles.ringFill}
            cx="60"
            cy="60"
            r={RADIUS}
            stroke={color}
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
          />
        </svg>
        <span className={styles.scoreValue} style={{ color }} aria-hidden="true">
          {Math.round(score)}
        </span>
      </div>
      <span className={styles.label}>{label}</span>
    </div>
  );
}

export default memo(ScoreGauge);
