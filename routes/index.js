const express = require('express');
const router = express.Router();

// The High-Level Design Controller (To be created next)
const homeController = require('../controllers/home_controller');

console.log('Routes are synchronized with the Mount of Assembly');

router.get('/', homeController.home);

module.exports = router;