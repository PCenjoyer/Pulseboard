import { render, screen } from '@testing-library/react';
import ScoreGauge from '../ScoreGauge/ScoreGauge';

describe('ScoreGauge', () => {
  it('renders score value and label', () => {
    render(<ScoreGauge score={85} label="Производительность" />);

    expect(screen.getByText('85')).toBeInTheDocument();
    expect(screen.getByText('Производительность')).toBeInTheDocument();
  });

  it('has correct aria attributes for meter role', () => {
    render(<ScoreGauge score={72} label="SEO" />);

    const meter = screen.getByRole('meter');
    expect(meter).toHaveAttribute('aria-valuenow', '72');
    expect(meter).toHaveAttribute('aria-valuemin', '0');
    expect(meter).toHaveAttribute('aria-valuemax', '100');
  });

  it('includes rating in aria-label', () => {
    render(<ScoreGauge score={95} label="Доступность" />);

    const meter = screen.getByRole('meter');
    expect(meter).toHaveAttribute('aria-label', expect.stringContaining('good'));
  });

  it('applies small size class', () => {
    const { container } = render(<ScoreGauge score={60} label="Тест" size="small" />);
    const gaugeDiv = container.firstChild as HTMLElement;
    expect(gaugeDiv.className).toContain('small');
  });
});
