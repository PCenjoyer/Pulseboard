import { render, screen } from '@testing-library/react';
import MetricCard from '../MetricCard/MetricCard';

describe('MetricCard', () => {
  const metric = {
    value: 1200,
    score: 92,
    displayValue: '1.2 с',
  };

  it('renders metric name and display value', () => {
    render(<MetricCard name="Первая отрисовка контента" metric={metric} />);

    expect(screen.getByText('Первая отрисовка контента')).toBeInTheDocument();
    expect(screen.getByText('1.2 с')).toBeInTheDocument();
  });

  it('shows score out of 100', () => {
    render(<MetricCard name="FCP" metric={metric} />);
    expect(screen.getByText('Балл: 92/100')).toBeInTheDocument();
  });

  it('shows хорошо badge for high scores', () => {
    render(<MetricCard name="FCP" metric={metric} />);
    expect(screen.getByText('хорошо')).toBeInTheDocument();
  });

  it('shows плохо badge for low scores', () => {
    const poorMetric = { value: 5000, score: 20, displayValue: '5.0 с' };
    render(<MetricCard name="FCP" metric={poorMetric} />);
    expect(screen.getByText('плохо')).toBeInTheDocument();
  });

  it('has group role with aria-label', () => {
    render(<MetricCard name="LCP" metric={metric} />);
    expect(screen.getByRole('group')).toHaveAttribute('aria-label', 'Метрика LCP');
  });
});
