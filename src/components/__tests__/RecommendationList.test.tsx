import { render, screen } from '@testing-library/react';
import RecommendationList from '../RecommendationList/RecommendationList';
import type { Recommendation } from '@/types';

describe('RecommendationList', () => {
  const recommendations: Recommendation[] = [
    {
      id: 'rec-1',
      category: 'performance',
      title: 'Минифицируйте JavaScript',
      description: 'Минификация JS уменьшает размер данных.',
      impact: 'high',
      savings: '320 мс',
    },
    {
      id: 'rec-2',
      category: 'accessibility',
      title: 'Добавьте alt-текст',
      description: 'Изображения должны иметь alt-атрибуты.',
      impact: 'medium',
    },
  ];

  it('renders all recommendations', () => {
    render(<RecommendationList recommendations={recommendations} />);

    expect(screen.getByText('Минифицируйте JavaScript')).toBeInTheDocument();
    expect(screen.getByText('Добавьте alt-текст')).toBeInTheDocument();
  });

  it('shows savings when present', () => {
    render(<RecommendationList recommendations={recommendations} />);
    expect(screen.getByText('-320 мс')).toBeInTheDocument();
  });

  it('shows empty message when no recommendations', () => {
    render(<RecommendationList recommendations={[]} />);
    expect(screen.getByText(/отличная работа/i)).toBeInTheDocument();
  });

  it('has list role with label', () => {
    render(<RecommendationList recommendations={recommendations} />);
    expect(screen.getByRole('list', { name: 'Рекомендации' })).toBeInTheDocument();
  });
});
