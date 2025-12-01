const express = require('express');
const controller = require('../controllers/weather.controller');
const router = express.Router();

router.get('/', controller.getByCity); // Akses: /api/weather?city=NamaKota

module.exports = router;