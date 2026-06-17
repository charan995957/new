require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const occupancyRoutes = require('./routes/occupancy');
const weatherRoutes = require('./routes/weather');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());

app.use('/api/occupancy', occupancyRoutes);
app.use('/api/weather', weatherRoutes);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/health/db', async (req, res) => {
  const { getPool } = require('./config/db');
  try {
    const pool = await getPool();
    const result = await pool.request().query('SELECT 1 AS connected');
    res.json({ status: 'connected', result: result.recordset });
  } catch (err) {
    res.status(500).json({
      status: 'failed',
      message: err.message,
      code: err.code,
      server: process.env.DB_SERVER,
      port: process.env.DB_PORT,
      database: process.env.DB_DATABASE,
      user: process.env.DB_USER,
    });
  }
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`KGD6 backend running on port ${PORT}`);
});
