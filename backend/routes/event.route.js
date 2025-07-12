// routes/event.route.js
const express = require('express');
const { verifyToken } = require('../middlewares/auth');
const { getAllEvents, registerForEvent } = require('../controllers/event.controller');

const router = express.Router();

// logged‑in users only
router.get('/', getAllEvents);
router.post('/register', verifyToken, registerForEvent); // New route for event registration


module.exports = router;
