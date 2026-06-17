import { useState } from 'react';
import styles from './WeatherPanel.module.css';

const TABS = [
  { key: 'OnshoreTerminal', label: 'Onshore Terminal' },
  { key: 'CRP',             label: 'CRP' },
  { key: 'FPSO',            label: 'FPSO' },
];

function SubField({ label, value }) {
  return (
    <div className={styles.subField}>
      <span className={styles.subLabel}>{label}</span>
      <span className={styles.subValue}>{value}</span>
    </div>
  );
}

function WeatherDisplay({ data, locationLabel }) {
  return (
    <div className={styles.display}>
      <div className={styles.tempLarge}>{data.Temperature}°C</div>
      <div className={styles.sensorLabel}>Live {locationLabel} Sensors</div>
      <div className={styles.subGrid}>
        <SubField label="S.Temp"     value={`${data.Temperature}°C`} />
        <SubField label="Visibility" value={`${data.Visibility} km`} />
        <SubField label="Wind Speed" value={`${data.WindSpeed} km/h`} />
        <SubField label="Pressure"   value={`${data.Pressure} hPa`} />
      </div>
    </div>
  );
}

export function WeatherPanel({ weatherData, loading }) {
  const [activeTab, setActiveTab] = useState('OnshoreTerminal');
  const activeTabDef = TABS.find(t => t.key === activeTab);
  const current = weatherData?.[activeTab];

  return (
    <div className={styles.panel}>
      <div className={styles.panelHeader}>
        <span className={styles.panelTitle}>Weather Conditions</span>
        <span className={styles.flagIcon}>🌡️</span>
      </div>

      <div className={styles.tabs}>
        {TABS.map(tab => (
          <button
            key={tab.key}
            className={[styles.tab, activeTab === tab.key ? styles.tabActive : ''].filter(Boolean).join(' ')}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading && !current && (
        <div className={styles.placeholder}>Loading…</div>
      )}

      {current && (
        <WeatherDisplay data={current} locationLabel={activeTabDef.label} />
      )}

      {!loading && !current && (
        <div className={styles.placeholder}>No data available</div>
      )}
    </div>
  );
}
