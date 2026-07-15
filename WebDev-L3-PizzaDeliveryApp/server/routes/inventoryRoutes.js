const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');
const { getAllInventory, updateStock, updateThreshold } = require('../controllers/inventoryController');

router.get('/', auth, adminAuth, getAllInventory);
router.put('/:id', auth, adminAuth, updateStock);
router.put('/:id/threshold', auth, adminAuth, updateThreshold);

module.exports = router;
