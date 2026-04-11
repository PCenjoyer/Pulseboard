// Real audits via Google PageSpeed Insights API (Lighthouse under the hood).

const PSI_ENDPOINT = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed';
const CATEGORIES = ['performance', 'accessibility', 'seo', 'best-practices'];

let auditIdCounter = 1;

function toPercent(score) {
  if (score == null) return 0;
  return Math.round(score * 100);
}

function formatMs(ms) {
  if (ms == null || Number.isNaN(ms)) return '—';
  return ms < 1000 ? `${Math.round(ms)} мс` : `${(ms / 1000).toFixed(1)} с`;
}

function buildMetric(audit, { isUnitless = false } = {}) {
  if (!audit) {
    return { value: 0, score: 0, displayValue: '—' };
  }
  const value = isUnitless
    ? Number((audit.numericValue ?? 0).toFixed(3))
    : Math.round(audit.numericValue ?? 0);
  const displayValue = audit.displayValue
    || (isUnitless ? value.toFixed(3) : formatMs(value));
  return {
    value,
    score: toPercent(audit.score),
    displayValue,
  };
}

function mapImpact(score) {
  if (score === 0) return 'serious';
  if (score != null && score < 0.5) return 'moderate';
  return 'minor';
}

function mapPerfImpact(savingsMs) {
  if (savingsMs >= 1000) return 'high';
  if (savingsMs >= 300) return 'medium';
  return 'low';
}

function mapGenericImpact(score) {
  if (score === 0) return 'high';
  if (score != null && score < 0.5) return 'medium';
  return 'low';
}

function extractAccessibilityIssues(lhr) {
  const category = lhr.categories?.accessibility;
  if (!category) return [];
  return category.auditRefs
    .map((ref) => ({ ref, audit: lhr.audits[ref.id] }))
    .filter(({ audit }) => audit && audit.score !== null && audit.score < 1)
    .map(({ audit }) => ({
      id: audit.id,
      title: audit.title,
      description: (audit.description || '').replace(/\s*\[Learn.*?\]\(.*?\)\.?/g, '').trim(),
      impact: mapImpact(audit.score),
      elements: audit.details?.items?.length ?? 1,
    }));
}

function extractRecommendations(lhr, auditId) {
  const recs = [];
  const seen = new Set();

  const perfCategory = lhr.categories?.performance;
  if (perfCategory) {
    for (const ref of perfCategory.auditRefs) {
      const audit = lhr.audits[ref.id];
      if (!audit || seen.has(audit.id)) continue;
      if (ref.group !== 'load-opportunities') continue;
      const savingsMs = audit.details?.overallSavingsMs ?? 0;
      if (savingsMs <= 0 && (audit.score == null || audit.score >= 0.9)) continue;
      seen.add(audit.id);
      recs.push({
        category: 'performance',
        title: audit.title,
        description: (audit.description || '').replace(/\s*\[Learn.*?\]\(.*?\)\.?/g, '').trim(),
        impact: mapPerfImpact(savingsMs),
        savings: savingsMs > 0 ? formatMs(savingsMs) : undefined,
      });
    }
  }

  const categoryMap = {
    accessibility: 'accessibility',
    seo: 'seo',
    'best-practices': 'bestPractices',
  };

  for (const [lhKey, appKey] of Object.entries(categoryMap)) {
    const category = lhr.categories?.[lhKey];
    if (!category) continue;
    for (const ref of category.auditRefs) {
      const audit = lhr.audits[ref.id];
      if (!audit || seen.has(audit.id)) continue;
      if (audit.score === null || audit.score >= 1) continue;
      seen.add(audit.id);
      recs.push({
        category: appKey,
        title: audit.title,
        description: (audit.description || '').replace(/\s*\[Learn.*?\]\(.*?\)\.?/g, '').trim(),
        impact: mapGenericImpact(audit.score),
      });
    }
  }

  return recs.slice(0, 15).map((rec, i) => ({ ...rec, id: `rec-${auditId}-${i}` }));
}

async function fetchPageSpeed(url) {
  const params = new URLSearchParams({ url, strategy: 'mobile' });
  for (const c of CATEGORIES) params.append('category', c);
  if (process.env.PAGESPEED_API_KEY) {
    params.set('key', process.env.PAGESPEED_API_KEY);
  }

  const res = await fetch(`${PSI_ENDPOINT}?${params.toString()}`);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`PageSpeed Insights API error (${res.status}): ${text.slice(0, 300)}`);
  }
  const data = await res.json();
  if (!data.lighthouseResult) {
    throw new Error('PageSpeed Insights returned no lighthouseResult');
  }
  return data.lighthouseResult;
}

async function generateAudit(url, timestamp) {
  const lhr = await fetchPageSpeed(url);
  const id = String(auditIdCounter++);

  const scores = {
    performance: toPercent(lhr.categories?.performance?.score),
    accessibility: toPercent(lhr.categories?.accessibility?.score),
    seo: toPercent(lhr.categories?.seo?.score),
    bestPractices: toPercent(lhr.categories?.['best-practices']?.score),
  };

  const metrics = {
    firstContentfulPaint: buildMetric(lhr.audits['first-contentful-paint']),
    largestContentfulPaint: buildMetric(lhr.audits['largest-contentful-paint']),
    totalBlockingTime: buildMetric(lhr.audits['total-blocking-time']),
    cumulativeLayoutShift: buildMetric(lhr.audits['cumulative-layout-shift'], { isUnitless: true }),
    speedIndex: buildMetric(lhr.audits['speed-index']),
    timeToInteractive: buildMetric(lhr.audits['interactive']),
  };

  return {
    id,
    url,
    timestamp: timestamp || new Date().toISOString(),
    scores,
    metrics,
    accessibilityIssues: extractAccessibilityIssues(lhr),
    recommendations: extractRecommendations(lhr, id),
  };
}

// In-memory cache of audits. Populated only by real runs via POST /api/audits.
const audits = [];

export { audits, generateAudit };
