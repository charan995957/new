import styles from './OccupancyGrid.module.css';

export function OccupancyCard({ label, value, isTotal }) {
  const cardClass = [styles.card, isTotal ? styles.totalCard : ''].filter(Boolean).join(' ');
  const isLoading = value == null;

  return (
    <div className={cardClass}>
      <span className={styles.label}>{label}</span>
      <span className={isLoading ? styles.loadingValue : styles.value}>
        {isLoading ? '—' : value}
      </span>
    </div>
  );
}
