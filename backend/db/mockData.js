const occupancy = {
  total: 150,
  areas: {
    OnshoreTerminal: 0,
    CRP: 36,
    FPSO: 114,
    Shorebase: 0,
    ISBL: 0,
  },
};

const weather = {
  OnshoreTerminal: {
    Location: 'OnshoreTerminal',
    Temperature: 32.0,
    Visibility: 20.0,
    WindSpeed: 3.0,
    Pressure: 999.0,
    RecordedAt: new Date().toISOString(),
  },
  CRP: {
    Location: 'CRP',
    Temperature: 29.5,
    Visibility: 8.5,
    WindSpeed: 18.3,
    Pressure: 1010.8,
    RecordedAt: new Date().toISOString(),
  },
  FPSO: {
    Location: 'FPSO',
    Temperature: 28.8,
    Visibility: 6.2,
    WindSpeed: 22.4,
    Pressure: 1009.3,
    RecordedAt: new Date().toISOString(),
  },
};

module.exports = { occupancy, weather };
