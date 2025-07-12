const express = require('express');
const router = express.Router();
const { getUserEvents } = require('../controllers/history.controller');
const { verifyToken } = require('../middlewares/auth');

router.get('/', verifyToken, getUserEvents);

module.exports = router;