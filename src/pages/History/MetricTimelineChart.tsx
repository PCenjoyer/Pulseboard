import { memo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { HistoryEntry } from '@/types';

type MetricKey = keyof HistoryEntry['metrics'];

interface MetricTimelineChartProps {
  history: HistoryEntry[];
  metricKey: MetricKey;
  color: string;
  unit: string;
}

function MetricTimelineChart({ history, metricKey, color, unit }: MetricTimelineChartProps) {
  const data = history.map((entry) => ({
    date: new Date(entry.timestamp).toLocaleDateString('ru-RU', {
      month: 'short',
      day: 'numeric',
    }),
    value: entry.metrics[metricKey].value,
    display: entry.metrics[metricKey].displayValue,
  }));

  return (
    <ResponsiveContainer width="100%" height={250}>
      <AreaChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
        <defs>
          <linearGradient id={`gradient-${metricKey}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.2} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} />
        <YAxis tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} width={50} />
        <Tooltip
          formatter={(value: number) => [
            `${unit === 'ms' ? (value < 1000 ? `${value} мс` : `${(value / 1000).toFixed(1)} с`) : value.toFixed(3)}`,
            metricKey,
          ]}
          contentStyle={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.8125rem',
          }}
        />
        <Area
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          fill={`url(#gradient-${metricKey})`}
          dot={{ r: 3, fill: color }}
          activeDot={{ r: 5 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export default memo(MetricTimelineChart);
