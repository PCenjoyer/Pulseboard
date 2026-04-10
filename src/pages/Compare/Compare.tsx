import { useState, useRef, useCallback, useEffect, lazy, Suspense, type FormEvent } from 'react';
import { useCompare } from '@/hooks/useAudits';
import { formatDate } from '@/utils';
import type { AuditResult, AuditScores } from '@/types';
import ScoreGauge from '@/components/ScoreGauge/ScoreGauge';
import MetricCard from '@/components/MetricCard/MetricCard';
import ErrorMessage from '@/components/ErrorMessage/ErrorMessage';
import Skeleton from '@/components/Skeleton/Skeleton';
import styles from './Compare.module.css';

const CompareChart = lazy(() => import('./CompareChart'));

const METRIC_LABELS: Record<string, string> = {
  firstContentfulPaint: 'Первая отрисовка контента',
  largestContentfulPaint: 'Наибольшая отрисовка контента',
  totalBlockingTime: 'Общее время блокировки',
  cumulativeLayoutShift: 'Совокупное смещение макета',
  speedIndex: 'Индекс скорости',
  timeToInteractive: 'Время до интерактивности',
};

function ScoreDiff({ label, scoreA, scoreB }: { label: string; scoreA: number; scoreB: number }) {
  const diff = scoreA - scoreB;
  const diffClass = diff > 0 ? styles.diffPositive : diff < 0 ? styles.diffNegative : styles.diffNeutral;
  const arrow = diff > 0 ? '+' : diff < 0 ? '' : '=';

  return (
    <div className={styles.diffBar} role="group" aria-label={`Сравнение: ${label}`}>
      <span className={styles.diffLabel}>{label}</span>
      <div className={styles.diffValues}>
        <span className={styles.diffScore}>{scoreA}</span>
        <span className={`${styles.diffArrow} ${diffClass}`} aria-label={`разница: ${diff}`}>
          {diff !== 0 ? `${arrow}${diff}` : '='}
        </span>
        <span className={styles.diffScore}>{scoreB}</span>
      </div>
    </div>
  );
}

function AuditPanel({ audit, panelRef }: { audit: AuditResult; panelRef: React.RefObject<HTMLDivElement | null> }) {
  return (
    <div className={styles.panel} ref={panelRef}>
      <div className={styles.panelHeader}>
        <p className={styles.panelUrl}>{audit.url}</p>
        <p className={styles.panelDate}>{formatDate(audit.timestamp)}</p>
      </div>
      <div className={styles.scoresRow}>
        <ScoreGauge score={audit.scores.performance} label="Произв." size="small" />
        <ScoreGauge score={audit.scores.accessibility} label="Доступ." size="small" />
        <ScoreGauge score={audit.scores.seo} label="SEO" size="small" />
        <ScoreGauge score={audit.scores.bestPractices} label="Практ." size="small" />
      </div>
      <div className={styles.metricsGrid}>
        {Object.entries(audit.metrics).map(([key, metric]) => (
          <MetricCard key={key} name={METRIC_LABELS[key] ?? key} metric={metric} />
        ))}
      </div>
    </div>
  );
}

export default function ComparePage() {
  const [urlA, setUrlA] = useState('');
  const [urlB, setUrlB] = useState('');
  const [submitA, setSubmitA] = useState('');
  const [submitB, setSubmitB] = useState('');

  const panelARef = useRef<HTMLDivElement>(null);
  const panelBRef = useRef<HTMLDivElement>(null);
  const isSyncing = useRef(false);

  const { data: result, isLoading, error } = useCompare(submitA, submitB);

  // Synchronized scrolling
  const handleScroll = useCallback((source: 'A' | 'B') => {
    if (isSyncing.current) return;
    isSyncing.current = true;

    const from = source === 'A' ? panelARef.current : panelBRef.current;
    const to = source === 'A' ? panelBRef.current : panelARef.current;

    if (from && to) {
      to.scrollTop = from.scrollTop;
    }

    requestAnimationFrame(() => {
      isSyncing.current = false;
    });
  }, []);

  useEffect(() => {
    const panelA = panelARef.current;
    const panelB = panelBRef.current;

    const onScrollA = () => handleScroll('A');
    const onScrollB = () => handleScroll('B');

    panelA?.addEventListener('scroll', onScrollA, { passive: true });
    panelB?.addEventListener('scroll', onScrollB, { passive: true });

    return () => {
      panelA?.removeEventListener('scroll', onScrollA);
      panelB?.removeEventListener('scroll', onScrollB);
    };
  }, [handleScroll, result]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (urlA.trim() && urlB.trim()) {
      setSubmitA(urlA.trim());
      setSubmitB(urlB.trim());
    }
  };

  const scoreKeys: Array<{ key: keyof AuditScores; label: string }> = [
    { key: 'performance', label: 'Производительность' },
    { key: 'accessibility', label: 'Доступность' },
    { key: 'seo', label: 'SEO' },
    { key: 'bestPractices', label: 'Лучшие практики' },
  ];

  return (
    <div className={styles.page}>
      <form className={styles.inputSection} onSubmit={handleSubmit}>
        <p className={styles.inputLabel}>Сравните производительность двух URL бок о бок</p>
        <div className={styles.inputRow}>
          <div className={styles.inputGroup}>
            <label className={styles.inputGroupLabel} htmlFor="url-a">
              URL A
            </label>
            <input
              id="url-a"
              className={styles.input}
              type="url"
              value={urlA}
              onChange={(e) => setUrlA(e.target.value)}
              placeholder="https://example.com"
              required
            />
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.inputGroupLabel} htmlFor="url-b">
              URL B
            </label>
            <input
              id="url-b"
              className={styles.input}
              type="url"
              value={urlB}
              onChange={(e) => setUrlB(e.target.value)}
              placeholder="https://another-site.com"
              required
            />
          </div>
          <button className={styles.compareButton} type="submit" disabled={isLoading}>
            {isLoading ? 'Сравнение...' : 'Сравнить'}
          </button>
        </div>
      </form>

      {error && <ErrorMessage message="Сравнение не удалось. Убедитесь, что для обоих URL проводился аудит." />}

      {result && (
        <div className={styles.comparison} aria-label="Результаты сравнения">
          <section>
            <h2 className={styles.sectionTitle}>Разница в баллах</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)', marginTop: 'var(--space-md)' }}>
              {scoreKeys.map(({ key, label }) => (
                <ScoreDiff
                  key={key}
                  label={label}
                  scoreA={result.urlA.scores[key]}
                  scoreB={result.urlB.scores[key]}
                />
              ))}
            </div>
          </section>

          <section>
            <h2 className={styles.sectionTitle}>Визуальное сравнение</h2>
            <div className={styles.chartCard} style={{ marginTop: 'var(--space-md)' }}>
              <Suspense fallback={<Skeleton variant="card" height={300} />}>
                <CompareChart auditA={result.urlA} auditB={result.urlB} />
              </Suspense>
            </div>
          </section>

          <section>
            <h2 className={styles.sectionTitle}>Детальное сравнение</h2>
            <div className={styles.sideBySide} style={{ marginTop: 'var(--space-md)' }}>
              <AuditPanel audit={result.urlA} panelRef={panelARef} />
              <AuditPanel audit={result.urlB} panelRef={panelBRef} />
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
