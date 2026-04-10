import { useState, useCallback, type FormEvent } from 'react';
import styles from './UrlInput.module.css';

interface UrlInputProps {
  onSubmit: (url: string) => void;
  isLoading?: boolean;
  placeholder?: string;
  buttonLabel?: string;
}

function isValidUrl(str: string): boolean {
  try {
    const url = new URL(str);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export default function UrlInput({
  onSubmit,
  isLoading = false,
  placeholder = 'https://example.com',
  buttonLabel = 'Запустить аудит',
}: UrlInputProps) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      const trimmed = url.trim();
      if (!trimmed) {
        setError('Пожалуйста, введите URL');
        return;
      }
      if (!isValidUrl(trimmed)) {
        setError('Введите корректный URL (например, https://example.com)');
        return;
      }
      setError('');
      onSubmit(trimmed);
    },
    [url, onSubmit]
  );

  return (
    <div>
      <form className={styles.form} onSubmit={handleSubmit} role="search" aria-label="Аудит URL">
        <div className={styles.inputWrapper}>
          <svg
            className={styles.icon}
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </svg>
          <input
            className={styles.input}
            type="url"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              if (error) setError('');
            }}
            placeholder={placeholder}
            aria-label="URL сайта"
            aria-invalid={!!error}
            aria-describedby={error ? 'url-error' : undefined}
          />
        </div>
        <button className={styles.button} type="submit" disabled={isLoading}>
          {isLoading ? 'Анализ...' : buttonLabel}
        </button>
      </form>
      {error && (
        <p id="url-error" className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
