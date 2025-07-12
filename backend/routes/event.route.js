// routes/event.route.js
const express = require('express');
const { verifyToken } = require('../middlewares/auth');
const { getAllEvents } = require('../controllers/event.controller');

const router = express.Router();

// logged‑in users only
router.get('/', getAllEvents);


module.exports = router;
