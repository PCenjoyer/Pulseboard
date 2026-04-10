import { useState, lazy, Suspense } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useHistory } from '@/hooks/useAudits';
import UrlInput from '@/components/UrlInput/UrlInput';
import ErrorMessage from '@/components/ErrorMessage/ErrorMessage';
import Skeleton from '@/components/Skeleton/Skeleton';
import styles from './History.module.css';

const TimelineChart = lazy(() => import('./TimelineChart'));
const MetricTimelineChart = lazy(() => import('./MetricTimelineChart'));

export default function HistoryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialUrl = searchParams.get('url') ?? '';
  const [url, setUrl] = useState(initialUrl);

  const { data: history, isLoading, error } = useHistory(url);

  const handleSubmit = (newUrl: string) => {
    setUrl(newUrl);
    setSearchParams({ url: newUrl });
  };

  return (
    <div className={styles.page}>
      <section className={styles.inputSection}>
        <p className={styles.inputLabel}>Введите URL для просмотра истории производительности</p>
        <UrlInput
          onSubmit={handleSubmit}
          placeholder="https://example.com"
          buttonLabel="Показать историю"
        />
      </section>

      {url && <p className={styles.urlDisplay}>{url}</p>}

      {isLoading && (
        <div className={styles.chartsGrid}>
          <Skeleton variant="card" height={350} />
          <Skeleton variant="card" height={350} />
        </div>
      )}

      {error && <ErrorMessage message="Не удалось загрузить историю. Убедитесь, что для этого URL проводился аудит." />}

      {history && history.length === 0 && (
        <div className={styles.emptyState}>
          <p className={styles.emptyText}>История недоступна</p>
          <p className={styles.emptyHint}>Сначала запустите аудит для этого URL на Дашборде</p>
        </div>
      )}

      {history && history.length > 0 && (
        <>
          <section className={styles.chartSection} aria-label="Временная шкала баллов">
            <h2 className={styles.sectionTitle}>Динамика баллов</h2>
            <div className={styles.chartCard}>
              <Suspense fallback={<Skeleton variant="card" height={350} />}>
                <TimelineChart history={history} />
              </Suspense>
            </div>
          </section>

          <section className={styles.chartSection} aria-label="Графики метрик">
            <h2 className={styles.sectionTitle}>Core Web Vitals во времени</h2>
            <div className={styles.chartsGrid}>
              <div className={styles.chartCard}>
                <h3 className={styles.chartTitle}>Первая отрисовка контента</h3>
                <Suspense fallback={<Skeleton variant="card" height={250} />}>
                  <MetricTimelineChart
                    history={history}
                    metricKey="firstContentfulPaint"
                    color="#6366f1"
                    unit="ms"
                  />
                </Suspense>
              </div>
              <div className={styles.chartCard}>
                <h3 className={styles.chartTitle}>Наибольшая отрисовка контента</h3>
                <Suspense fallback={<Skeleton variant="card" height={250} />}>
                  <MetricTimelineChart
                    history={history}
                    metricKey="largestContentfulPaint"
                    color="#f59e0b"
                    unit="ms"
                  />
                </Suspense>
              </div>
              <div className={styles.chartCard}>
                <h3 className={styles.chartTitle}>Совокупное смещение макета</h3>
                <Suspense fallback={<Skeleton variant="card" height={250} />}>
                  <MetricTimelineChart
                    history={history}
                    metricKey="cumulativeLayoutShift"
                    color="#ef4444"
                    unit=""
                  />
                </Suspense>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
