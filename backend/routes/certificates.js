const express  = require('express');
const router   = express.Router();
const protect  = require('../middleware/authMiddleware');
const { generate, getDownloadLinks, sendEmail } = require('../controllers/certController');

router.post('/generate', protect, generate);
router.get('/:eventId/links', protect, getDownloadLinks);
router.post('/send-email', protect, sendEmail);

module.exports = router;