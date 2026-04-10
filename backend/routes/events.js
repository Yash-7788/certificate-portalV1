const express  = require('express');
const router   = express.Router();
const protect  = require('../middleware/authMiddleware');
const upload   = require('../middleware/uploadMiddleware');
const { uploadEvent, getEvent } = require('../controllers/eventController');

router.post('/upload', protect, upload.fields([
  { name: 'csv',      maxCount: 1 },
  { name: 'template', maxCount: 1 }
]), uploadEvent);

router.get('/:id', protect, getEvent);

module.exports = router;