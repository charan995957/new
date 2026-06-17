import { useState } from 'react';
import { useLiveClock } from '../../hooks/useLiveClock';
import { useTheme } from '../../context/ThemeContext';
import styles from './Header.module.css';

export function Header({ onRefresh }) {
  const clock = useLiveClock();
  const { isDark, toggle } = useTheme();
  const [refreshing, setRefreshing] = useState(false);

  async function handleRefresh() {
    setRefreshing(true);
    await onRefresh();
    setTimeout(() => setRefreshing(false), 800);
  }

  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <div className={styles.logo}>R</div>
        <div className={styles.brandText}>
          <span className={styles.title}>RELIANCE KGD6</span>
          <span className={styles.subtitle}>
            Real-time live occupancy monitoring across operational areas.
          </span>
        </div>
      </div>

      <div className={styles.controls}>
        <span className={styles.clock}>{clock}</span>

        <button
          className={styles.iconBtn}
          onClick={toggle}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? '🌙' : '🌙'}
        </button>

        <button
          className={styles.refreshBtn}
          onClick={handleRefresh}
          disabled={refreshing}
        >
          <span className={refreshing ? styles.spinner : ''}>↺</span>
          {refreshing ? 'Refreshing' : 'Refresh'}
        </button>
      </div>
    </header>
  );
}
