const { getPool, sql } = require('../config/db');
const mockData = require('../db/mockData');

const VALID_LOCATIONS = ['OnshoreTerminal', 'CRP', 'FPSO'];

async function getWeatherByLocation(req, res, next) {
  const { location } = req.params;
  if (!VALID_LOCATIONS.includes(location)) {
    return res.status(400).json({
      error: 'Invalid location. Must be OnshoreTerminal, CRP, or FPSO.',
    });
  }

  if (process.env.USE_MOCK === 'true') {
    const data = mockData.weather[location];
    return data
      ? res.json(data)
      : res.status(404).json({ error: 'No weather data found for this location.' });
  }

  try {
    const pool = await getPool();
    const result = await pool
      .request()
      .input('location', sql.NVarChar, location)
      .query(`
        SELECT TOP 1
          Location, Temperature, Visibility, WindSpeed, Pressure, RecordedAt
        FROM WeatherReadings
        WHERE Location = @location
        ORDER BY RecordedAt DESC
      `);

    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'No weather data found for this location.' });
    }

    res.json(result.recordset[0]);
  } catch (err) {
    next(err);
  }
}

async function getAllWeather(req, res, next) {
  if (process.env.USE_MOCK === 'true') {
    return res.json(mockData.weather);
  }

  try {
    const pool = await getPool();
    const result = await pool.request().query(`
      SELECT Location, Temperature, Visibility, WindSpeed, Pressure, RecordedAt
      FROM (
        SELECT *,
          ROW_NUMBER() OVER (PARTITION BY Location ORDER BY RecordedAt DESC) AS rn
        FROM WeatherReadings
      ) ranked
      WHERE rn = 1
    `);

    const weather = {};
    result.recordset.forEach(row => {
      weather[row.Location] = row;
    });

    res.json(weather);
  } catch (err) {
    next(err);
  }
}

module.exports = { getWeatherByLocation, getAllWeather };
