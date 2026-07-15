const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');
const { adminLogin, getDashboardStats } = require('../controllers/adminController');

router.post('/login', [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
], adminLogin);

router.get('/dashboard', auth, adminAuth, getDashboardStats);

module.exports = router;
