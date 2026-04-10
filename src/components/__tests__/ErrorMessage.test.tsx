import { render, screen } from '@testing-library/react';
import ErrorMessage from '../ErrorMessage/ErrorMessage';

describe('ErrorMessage', () => {
  it('renders the error message', () => {
    render(<ErrorMessage message="Что-то пошло не так" />);
    expect(screen.getByText('Что-то пошло не так')).toBeInTheDocument();
  });

  it('has alert role for screen readers', () => {
    render(<ErrorMessage message="Ошибка" />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });
});
