const express  = require('express');
const router   = express.Router();
const protect  = require('../middleware/authMiddleware');
const { getParticipants, verifyParticipants } = require('../controllers/participantController');

router.get('/:eventId/list', protect, getParticipants);
router.post('/verify', protect, verifyParticipants);

module.exports = router;