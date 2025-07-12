const express = require('express');
const router = express.Router();
const authRoutes = require('./auth.route');
const issueRoutes = require('./issue.route');
const {verifyToken} = require('../middlewares/auth');
const historyRoutes = require('./history.route');

router.use('/auth', authRoutes);
router.use('/issues',verifyToken, issueRoutes);
router.use('/history', historyRoutes);


module.exports = router;