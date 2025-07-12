const express = require('express');
const router = express.Router();
const authRoutes = require('./auth.route');
const historyRoutes = require('./history.route');

router.use('/auth', authRoutes);
router.use('/history', historyRoutes);


module.exports = router;