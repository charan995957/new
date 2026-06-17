const router = require('express').Router();
const { getWeatherByLocation, getAllWeather } = require('../controllers/weatherController');

router.get('/', getAllWeather);
router.get('/:location', getWeatherByLocation);

module.exports = router;
