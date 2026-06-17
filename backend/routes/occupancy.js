const router = require('express').Router();
const { getOccupancy } = require('../controllers/occupancyController');

router.get('/', getOccupancy);

module.exports = router;
