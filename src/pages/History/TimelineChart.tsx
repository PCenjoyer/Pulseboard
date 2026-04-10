import { memo, useCallback } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Brush,
} from 'recharts';
import type { HistoryEntry } from '@/types';

interface TimelineChartProps {
  history: HistoryEntry[];
}

const SCORE_COLORS = {
  performance: '#6366f1',
  accessibility: '#10b981',
  seo: '#f59e0b',
  bestPractices: '#8b5cf6',
};

function TimelineChart({ history }: TimelineChartProps) {
  const data = history.map((entry) => ({
    date: new Date(entry.timestamp).toLocaleDateString('ru-RU', {
      month: 'short',
      day: 'numeric',
    }),
    ...entry.scores,
  }));

  const formatTooltip = useCallback((value: number) => `${value}/100`, []);

  return (
    <div
      role="img"
      aria-label={`Временная шкала баллов: ${history.length} точек данных для производительности, доступности, SEO и лучших практик`}
    >
      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="date" tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} />
          <YAxis
            domain={[0, 100]}
            tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }}
            width={40}
          />
          <Tooltip
            formatter={formatTooltip}
            contentStyle={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.8125rem',
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: '0.8125rem' }}
          />
          <Line
            type="monotone"
            dataKey="performance"
            stroke={SCORE_COLORS.performance}
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
            name="Производительность"
          />
          <Line
            type="monotone"
            dataKey="accessibility"
            stroke={SCORE_COLORS.accessibility}
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
            name="Доступность"
          />
          <Line
            type="monotone"
            dataKey="seo"
            stroke={SCORE_COLORS.seo}
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
            name="SEO"
          />
          <Line
            type="monotone"
            dataKey="bestPractices"
            stroke={SCORE_COLORS.bestPractices}
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
            name="Лучшие практики"
          />
          {data.length > 5 && (
            <Brush
              dataKey="date"
              height={30}
              stroke="var(--color-primary)"
              fill="var(--color-surface-alt)"
              travellerWidth={8}
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default memo(TimelineChart);
