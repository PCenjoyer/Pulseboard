import { memo } from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import type { AuditScores } from '@/types';

interface ScoreChartProps {
  scores: AuditScores;
}

function ScoreChart({ scores }: ScoreChartProps) {
  const data = [
    { category: 'Производительность', score: scores.performance },
    { category: 'Доступность', score: scores.accessibility },
    { category: 'SEO', score: scores.seo },
    { category: 'Лучшие практики', score: scores.bestPractices },
  ];

  return (
    <div role="img" aria-label={`Диаграмма баллов: Производительность ${scores.performance}, Доступность ${scores.accessibility}, SEO ${scores.seo}, Лучшие практики ${scores.bestPractices}`}>
      <ResponsiveContainer width="100%" height={300}>
        <RadarChart data={data}>
          <PolarGrid stroke="var(--color-border)" />
          <PolarAngleAxis
            dataKey="category"
            tick={{ fill: 'var(--color-text-secondary)', fontSize: 13 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }}
          />
          <Radar
            dataKey="score"
            stroke="var(--color-primary)"
            fill="var(--color-primary)"
            fillOpacity={0.2}
            strokeWidth={2}
          />
          <Tooltip
            contentStyle={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.875rem',
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default memo(ScoreChart);
