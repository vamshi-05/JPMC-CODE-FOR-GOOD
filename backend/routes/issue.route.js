const multer = require('multer');
const upload = multer({ dest: 'uploads/' });
const { createIssue,getIssues } = require('./controllers/issue.controller');

router.post('/', upload.array('files'), createIssue);
router.get('/', getIssues);