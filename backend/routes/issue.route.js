const multer = require('multer');
const express = require('express');
const router = express.Router();
const upload = multer({ dest: 'uploads/' });
const { createIssue,getIssues } = require('../controllers/issue.controller');

router.post('/', upload.array('files'), createIssue);
router.get('/', getIssues);

module.exports = router;