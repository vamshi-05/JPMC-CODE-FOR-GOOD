const express = require('express');
const router = express.Router();
const { getUserEvents } = require('../controllers/history.controller');
const { authenticate } = require('../middlewares/auth');

router.get('/registered', authenticate, getUserEvents);

module.exports = router;