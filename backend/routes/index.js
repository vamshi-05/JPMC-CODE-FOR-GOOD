const express = require('express');
const router = express.Router();
const authRoutes = require('./auth.route');
const issueRoutes = require('./issue.route');
const {verifyToken} = require('../middlewares/auth');

router.use('/auth', authRoutes);
router.use('/issues',verifyToken, issueRoutes);


module.exports = router;