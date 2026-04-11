import { useState, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { useAudits, useRunAudit } from '@/hooks/useAudits';
import { computeOverallScore, formatDate } from '@/utils';
import type { AuditResult } from '@/types';
import UrlInput from '@/components/UrlInput/UrlInput';
import ScoreGauge from '@/components/ScoreGauge/ScoreGauge';
import MetricCard from '@/components/MetricCard/MetricCard';
import RecommendationList from '@/components/RecommendationList/RecommendationList';
import ErrorMessage from '@/components/ErrorMessage/ErrorMessage';
import Skeleton from '@/components/Skeleton/Skeleton';
import styles from './Dashboard.module.css';

const ScoreChart = lazy(() => import('./ScoreChart'));

const METRIC_LABELS: Record<string, string> = {
  firstContentfulPaint: 'Первая отрисовка контента',
  largestContentfulPaint: 'Наибольшая отрисовка контента',
  totalBlockingTime: 'Общее время блокировки',
  cumulativeLayoutShift: 'Совокупное смещение макета',
  speedIndex: 'Индекс скорости',
  timeToInteractive: 'Время до интерактивности',
};

export default function Dashboard() {
  const [selectedAudit, setSelectedAudit] = useState<AuditResult | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const { data: audits, isLoading, error } = useAudits({ enabled: hasSearched });
  const runAudit = useRunAudit();

  const handleRunAudit = (url: string) => {
    setHasSearched(true);
    runAudit.mutate(url, {
      onSuccess: (result) => setSelectedAudit(result),
    });
  };

  const recentAudits = audits?.slice(0, 10) ?? [];

  return (
    <div className={styles.page}>
      <section className={styles.inputSection}>
        <p className={styles.inputLabel}>Введите URL для анализа производительности, доступности и SEO</p>
        <UrlInput onSubmit={handleRunAudit} isLoading={runAudit.isPending} />
        {runAudit.isError && (
          <ErrorMessage message={runAudit.error?.message ?? 'Ошибка аудита'} />
        )}
      </section>

      {selectedAudit && (
        <>
          <div className={styles.overallBanner}>
            <ScoreGauge score={computeOverallScore(selectedAudit.scores)} label="Общий" />
            <div className={styles.overallInfo}>
              <p className={styles.overallUrl}>{selectedAudit.url}</p>
              <p className={styles.overallDate}>{formatDate(selectedAudit.timestamp)}</p>
            </div>
          </div>

          <section className={styles.section} aria-label="Баллы по категориям">
            <h2 className={styles.sectionTitle}>Баллы по категориям</h2>
            <div className={styles.scores}>
              <ScoreGauge score={selectedAudit.scores.performance} label="Производительность" />
              <ScoreGauge score={selectedAudit.scores.accessibility} label="Доступность" />
              <ScoreGauge score={selectedAudit.scores.seo} label="SEO" />
              <ScoreGauge score={selectedAudit.scores.bestPractices} label="Лучшие практики" />
            </div>
          </section>

          <section className={styles.section} aria-label="Метрики производительности">
            <h2 className={styles.sectionTitle}>Метрики производительности</h2>
            <div className={styles.metricsGrid}>
              {Object.entries(selectedAudit.metrics).map(([key, metric]) => (
                <MetricCard
                  key={key}
                  name={METRIC_LABELS[key] ?? key}
                  metric={metric}
                />
              ))}
            </div>
          </section>

          <section className={styles.section} aria-label="Диаграмма распределения баллов">
            <h2 className={styles.sectionTitle}>Распределение баллов</h2>
            <div className={styles.chartContainer}>
              <Suspense fallback={<Skeleton variant="card" height={300} />}>
                <ScoreChart scores={selectedAudit.scores} />
              </Suspense>
            </div>
          </section>

          <section className={styles.section} aria-label="Рекомендации">
            <h2 className={styles.sectionTitle}>
              Рекомендации ({selectedAudit.recommendations.length})
            </h2>
            <RecommendationList recommendations={selectedAudit.recommendations} />
          </section>
        </>
      )}

      {!selectedAudit && !runAudit.isPending && (
        <section className={styles.section}>
          {hasSearched ? (
            <>
              <h2 className={styles.sectionTitle}>Недавние аудиты</h2>
              {isLoading ? (
                <div className={styles.metricsGrid}>
                  {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} variant="card" />
                  ))}
                </div>
              ) : error ? (
                <ErrorMessage message="Не удалось загрузить аудиты. Убедитесь, что API-сервер запущен." />
              ) : recentAudits.length === 0 ? (
                <div className={styles.emptyState}>
                  <div className={styles.emptyIcon} aria-hidden="true">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                      <polyline points="13 2 13 9 20 9" />
                    </svg>
                  </div>
                  <p className={styles.emptyText}>Аудитов пока нет</p>
                  <p className={styles.emptyHint}>Введите URL выше, чтобы запустить первый аудит производительности</p>
                </div>
              ) : (
                <div className={styles.recentList} role="list" aria-label="Недавние аудиты">
                  {recentAudits.map((audit) => (
                    <Link
                      key={audit.id}
                      to={`/history?url=${encodeURIComponent(audit.url)}`}
                      className={styles.recentItem}
                      role="listitem"
                    >
                      <div>
                        <p className={styles.recentUrl}>{audit.url}</p>
                        <p className={styles.recentDate}>{formatDate(audit.timestamp)}</p>
                      </div>
                      <div className={styles.recentScores}>
                        <ScoreGauge score={audit.scores.performance} label="Произв." size="small" />
                        <ScoreGauge score={audit.scores.accessibility} label="Доступ." size="small" />
                        <ScoreGauge score={audit.scores.seo} label="SEO" size="small" />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon} aria-hidden="true">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                  <polyline points="13 2 13 9 20 9" />
                </svg>
              </div>
              <p className={styles.emptyText}>Добро пожаловать в Pulseboard</p>
              <p className={styles.emptyHint}>Введите URL выше, чтобы запустить первый аудит производительности</p>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
