const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getPizzaOptions } = require('../controllers/pizzaController');

router.get('/options', auth, getPizzaOptions);

module.exports = router;
