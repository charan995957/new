const { getPool } = require('../config/db');
const mockData = require('../db/mockData');

async function getOccupancy(req, res, next) {
  if (process.env.USE_MOCK === 'true') {
    return res.json(mockData.occupancy);
  }

  try {
    const pool = await getPool();
    const result = await pool.request().query(`
      SELECT Area, COUNT(*) AS Count
      FROM PersonnelLog
      WHERE IsOnboard = 1
      GROUP BY Area
    `);

    const areas = {
      OnshoreTerminal: 0,
      CRP: 0,
      FPSO: 0,
      Shorebase: 0,
      ISBL: 0,
    };

    result.recordset.forEach(row => {
      if (Object.prototype.hasOwnProperty.call(areas, row.Area)) {
        areas[row.Area] = row.Count;
      }
    });

    const total = Object.values(areas).reduce((sum, n) => sum + n, 0);

    res.json({ total, areas });
  } catch (err) {
    next(err);
  }
}

module.exports = { getOccupancy };
