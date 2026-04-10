import styles from './Skeleton.module.css';

interface SkeletonProps {
  variant?: 'text' | 'circle' | 'card' | 'gauge';
  width?: string | number;
  height?: string | number;
}

export default function Skeleton({ variant = 'text', width, height }: SkeletonProps) {
  const variantClass = styles[variant] ?? '';

  return (
    <div
      className={`${styles.skeleton} ${variantClass}`}
      style={{ width, height }}
      role="status"
      aria-label="Загрузка..."
    >
      <span className="sr-only">Загрузка...</span>
    </div>
  );
}
