import { useOccupancy } from '../hooks/useOccupancy';
import { useWeather } from '../hooks/useWeather';
import { Header } from '../components/Header/Header';
import { OccupancyGrid } from '../components/OccupancyGrid/OccupancyGrid';
import styles from './Dashboard.module.css';

export function Dashboard() {
  const { data: occupancyData, loading: occLoading, error: occError, refresh: refreshOccupancy } = useOccupancy();
  const { data: weatherData, loading: weatherLoading, error: weatherError, refresh: refreshWeather } = useWeather();

  async function handleRefresh() {
    await Promise.all([refreshOccupancy(), refreshWeather()]);
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <Header onRefresh={handleRefresh} />

        {(occError || weatherError) && (
          <div className={styles.errorBanner}>
            {occError && <span>Occupancy error: {occError}</span>}
            {weatherError && <span>Weather error: {weatherError}</span>}
          </div>
        )}

        <OccupancyGrid
          occupancyData={occupancyData}
          weatherData={weatherData}
          weatherLoading={weatherLoading}
        />
      </div>
    </div>
  );
}
