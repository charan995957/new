import { OccupancyCard } from './OccupancyCard';
import { WeatherPanel } from '../WeatherPanel/WeatherPanel';
import styles from './OccupancyGrid.module.css';

const AREAS = [
  { key: 'total',           label: 'Total Occupancy',   isTotal: true },
  { key: 'OnshoreTerminal', label: 'Onshore Terminal' },
  { key: 'CRP',             label: 'CRP' },
  { key: 'FPSO',            label: 'FPSO' },
  { key: 'Shorebase',       label: 'Shorebase' },
  { key: 'ISBL',            label: 'ISBL' },
];

export function OccupancyGrid({ occupancyData, weatherData, weatherLoading }) {
  function getValue(key) {
    if (!occupancyData) return null;
    return key === 'total' ? occupancyData.total : (occupancyData.areas?.[key] ?? null);
  }

  return (
    <div className={styles.grid}>
      {AREAS.map(area => (
        <OccupancyCard
          key={area.key}
          label={area.label}
          value={getValue(area.key)}
          isTotal={area.isTotal}
        />
      ))}

      <div className={styles.weatherArea}>
        <WeatherPanel weatherData={weatherData} loading={weatherLoading} />
      </div>
    </div>
  );
}
