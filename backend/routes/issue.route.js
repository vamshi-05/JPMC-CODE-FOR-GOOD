const express = require('express');
const multer = require('multer');
const router = express.Router();
const { createIssue, getIssues } = require('../controllers/issue.controller');

// Use in-memory storage
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post('/', upload.array('images'), createIssue);
router.get('/', getIssues);

module.exports = router;
