import { memo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { AuditResult } from '@/types';

interface CompareChartProps {
  auditA: AuditResult;
  auditB: AuditResult;
}

function CompareChart({ auditA, auditB }: CompareChartProps) {
  const data = [
    {
      category: 'Производительность',
      [auditA.url]: auditA.scores.performance,
      [auditB.url]: auditB.scores.performance,
    },
    {
      category: 'Доступность',
      [auditA.url]: auditA.scores.accessibility,
      [auditB.url]: auditB.scores.accessibility,
    },
    {
      category: 'SEO',
      [auditA.url]: auditA.scores.seo,
      [auditB.url]: auditB.scores.seo,
    },
    {
      category: 'Лучшие практики',
      [auditA.url]: auditA.scores.bestPractices,
      [auditB.url]: auditB.scores.bestPractices,
    },
  ];

  return (
    <div
      role="img"
      aria-label={`Столбчатая диаграмма сравнения баллов между ${auditA.url} и ${auditB.url}`}
    >
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="category" tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} />
          <Tooltip
            contentStyle={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.8125rem',
            }}
          />
          <Legend wrapperStyle={{ fontSize: '0.75rem' }} />
          <Bar dataKey={auditA.url} fill="#6366f1" radius={[4, 4, 0, 0]} />
          <Bar dataKey={auditB.url} fill="#f59e0b" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default memo(CompareChart);
