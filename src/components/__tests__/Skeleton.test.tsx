import { render, screen } from '@testing-library/react';
import Skeleton from '../Skeleton/Skeleton';

describe('Skeleton', () => {
  it('renders with loading status', () => {
    render(<Skeleton />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('has sr-only text for screen readers', () => {
    render(<Skeleton />);
    expect(screen.getByText('Загрузка...')).toBeInTheDocument();
  });

  it('applies custom width and height', () => {
    render(<Skeleton width={200} height={100} />);
    const el = screen.getByRole('status');
    expect(el).toHaveStyle({ width: '200px', height: '100px' });
  });
});
