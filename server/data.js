// Generate realistic mock audit data
function randomBetween(min, max) {
  return Math.round(min + Math.random() * (max - min));
}

function generateMetricScore(value, unit, goodThreshold, poorThreshold) {
  let score;
  if (value <= goodThreshold) score = randomBetween(90, 100);
  else if (value >= poorThreshold) score = randomBetween(0, 49);
  else score = randomBetween(50, 89);

  const displayValue = unit === 'ms'
    ? (value < 1000 ? `${value} мс` : `${(value / 1000).toFixed(1)} с`)
    : value.toFixed(3);

  return { value, score, displayValue };
}

function generateMetrics() {
  const fcp = randomBetween(800, 4500);
  const lcp = randomBetween(1200, 7000);
  const tbt = randomBetween(50, 1500);
  const cls = parseFloat((Math.random() * 0.5).toFixed(3));
  const si = randomBetween(1000, 6000);
  const tti = randomBetween(1500, 8000);

  return {
    firstContentfulPaint: generateMetricScore(fcp, 'ms', 1800, 3000),
    largestContentfulPaint: generateMetricScore(lcp, 'ms', 2500, 4000),
    totalBlockingTime: generateMetricScore(tbt, 'ms', 200, 600),
    cumulativeLayoutShift: generateMetricScore(cls, '', 0.1, 0.25),
    speedIndex: generateMetricScore(si, 'ms', 3400, 5800),
    timeToInteractive: generateMetricScore(tti, 'ms', 3800, 7300),
  };
}

const accessibilityIssuePool = [
  { id: 'color-contrast', title: 'Элементы имеют недостаточный цветовой контраст', description: 'Текст с низким контрастом трудно или невозможно прочитать многим пользователям.', impact: 'serious' },
  { id: 'image-alt', title: 'У изображений отсутствует атрибут [alt]', description: 'Информативные элементы должны иметь краткий описательный альтернативный текст.', impact: 'critical' },
  { id: 'link-name', title: 'Ссылки не имеют распознаваемого имени', description: 'Текст ссылки должен быть понятен для программ чтения с экрана.', impact: 'serious' },
  { id: 'heading-order', title: 'Заголовки расположены не в последовательном порядке', description: 'Правильно упорядоченные заголовки передают структуру страницы программам чтения с экрана.', impact: 'moderate' },
  { id: 'meta-viewport', title: 'Используется [user-scalable="no"] в <meta name="viewport">', description: 'Отключение масштабирования — проблема доступности.', impact: 'critical' },
  { id: 'button-name', title: 'У кнопок отсутствует доступное имя', description: 'Когда у кнопки нет доступного имени, программы чтения с экрана озвучивают её как «кнопка».', impact: 'critical' },
  { id: 'html-lang', title: 'У элемента <html> отсутствует атрибут [lang]', description: 'Указание языка помогает программам чтения с экрана правильно озвучивать текст.', impact: 'serious' },
  { id: 'aria-roles', title: 'ARIA-роли недействительны', description: 'Недействительные ARIA-роли могут помешать вспомогательным технологиям читать контент.', impact: 'moderate' },
  { id: 'tabindex', title: 'Значение [tabindex] больше 0', description: 'Значение больше 0 подразумевает явный порядок навигации.', impact: 'minor' },
  { id: 'form-label', title: 'Элементы формы не имеют связанных меток', description: 'Метки обеспечивают правильное озвучивание элементов формы вспомогательными технологиями.', impact: 'serious' },
];

const recommendationPool = [
  { category: 'performance', title: 'Устраните ресурсы, блокирующие рендеринг', description: 'Ресурсы блокируют первую отрисовку страницы. Рассмотрите встраивание критичного JS/CSS и отложенную загрузку остального.', impact: 'high', savings: '1,2 с' },
  { category: 'performance', title: 'Оптимизируйте размер изображений', description: 'Используйте изображения подходящего размера для экономии трафика и ускорения загрузки.', impact: 'high', savings: '850 мс' },
  { category: 'performance', title: 'Минифицируйте JavaScript', description: 'Минификация JavaScript-файлов уменьшает размер передаваемых данных и время разбора скриптов.', impact: 'medium', savings: '320 мс' },
  { category: 'performance', title: 'Включите сжатие текста', description: 'Текстовые ресурсы следует отдавать со сжатием (gzip, deflate или brotli) для минимизации сетевого трафика.', impact: 'medium', savings: '480 мс' },
  { category: 'performance', title: 'Сократите неиспользуемый JavaScript', description: 'Уменьшите объём неиспользуемого JavaScript и отложите загрузку скриптов до момента их использования.', impact: 'high', savings: '1,8 с' },
  { category: 'accessibility', title: 'Добавьте alt-текст ко всем изображениям', description: 'Информативные элементы должны иметь краткий описательный альтернативный текст.', impact: 'high' },
  { category: 'accessibility', title: 'Обеспечьте достаточный цветовой контраст', description: 'Цвета фона и текста должны иметь достаточный коэффициент контрастности.', impact: 'high' },
  { category: 'accessibility', title: 'Используйте семантические HTML-элементы', description: 'Замените общие div/span элементы на семантические: nav, main, article, aside.', impact: 'medium' },
  { category: 'seo', title: 'Добавьте мета-описание', description: 'Мета-описания могут отображаться в результатах поиска как краткое содержание страницы.', impact: 'medium' },
  { category: 'seo', title: 'Документ имеет корректный hreflang', description: 'Ссылки hreflang указывают поисковым системам, какую версию страницы показывать для заданного языка или региона.', impact: 'low' },
  { category: 'seo', title: 'Убедитесь, что ссылки доступны для индексации', description: 'Поисковые системы используют атрибуты href ссылок для индексации сайтов.', impact: 'medium' },
  { category: 'bestPractices', title: 'Используйте современные форматы изображений', description: 'Форматы WebP и AVIF часто обеспечивают лучшее сжатие по сравнению с PNG или JPEG.', impact: 'medium', savings: '620 мс' },
  { category: 'bestPractices', title: 'Избегайте устаревших API', description: 'Устаревшие API будут удалены из браузеров в будущем.', impact: 'low' },
];

function pickRandom(arr, count) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

let auditIdCounter = 1;

function generateAudit(url, timestamp) {
  const metrics = generateMetrics();
  const metricScores = Object.values(metrics).map((m) => m.score);
  const avgMetricScore = Math.round(metricScores.reduce((a, b) => a + b, 0) / metricScores.length);

  const scores = {
    performance: Math.min(100, Math.max(0, avgMetricScore + randomBetween(-5, 5))),
    accessibility: randomBetween(45, 100),
    seo: randomBetween(60, 100),
    bestPractices: randomBetween(55, 100),
  };

  const issueCount = scores.accessibility < 70 ? randomBetween(3, 6) : randomBetween(0, 3);
  const accessibilityIssues = pickRandom(accessibilityIssuePool, issueCount).map((issue) => ({
    ...issue,
    elements: randomBetween(1, 12),
  }));

  const recommendations = pickRandom(recommendationPool, randomBetween(3, 7)).map((rec, i) => ({
    ...rec,
    id: `rec-${auditIdCounter}-${i}`,
  }));

  return {
    id: String(auditIdCounter++),
    url,
    timestamp: timestamp || new Date().toISOString(),
    scores,
    metrics,
    accessibilityIssues,
    recommendations,
  };
}

// Pre-generate some audits
const sampleUrls = [
  'https://example.com',
  'https://react.dev',
  'https://github.com',
  'https://developer.mozilla.org',
  'https://web.dev',
];

const audits = [];

for (const url of sampleUrls) {
  const count = randomBetween(5, 10);
  for (let i = 0; i < count; i++) {
    const daysAgo = count - i;
    const timestamp = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString();
    audits.push(generateAudit(url, timestamp));
  }
}

module.exports = { audits, generateAudit };
