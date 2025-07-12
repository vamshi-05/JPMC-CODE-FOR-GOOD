const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middlewares/auth');
const {register,login,getUserProfile} = require('../controllers/auth.controller');

router.post('/register', register);
router.post('/login', login);
router.get('/profile', verifyToken, getUserProfile);
module.exports = router;
