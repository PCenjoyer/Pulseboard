import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import UrlInput from '../UrlInput/UrlInput';

describe('UrlInput', () => {
  it('renders input and button', () => {
    render(<UrlInput onSubmit={() => {}} />);

    expect(screen.getByLabelText('URL сайта')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /запустить аудит/i })).toBeInTheDocument();
  });

  it('calls onSubmit with valid URL', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();
    render(<UrlInput onSubmit={onSubmit} />);

    const input = screen.getByLabelText('URL сайта');
    await user.type(input, 'https://example.com');
    await user.click(screen.getByRole('button', { name: /запустить аудит/i }));

    expect(onSubmit).toHaveBeenCalledWith('https://example.com');
  });

  it('does not call onSubmit for empty submission', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();
    render(<UrlInput onSubmit={onSubmit} />);

    await user.click(screen.getByRole('button', { name: /запустить аудит/i }));

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('shows loading state', () => {
    render(<UrlInput onSubmit={() => {}} isLoading />);

    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    expect(button).toHaveTextContent('Анализ...');
  });

  it('uses custom button label', () => {
    render(<UrlInput onSubmit={() => {}} buttonLabel="Показать историю" />);
    expect(screen.getByRole('button')).toHaveTextContent('Показать историю');
  });
});
