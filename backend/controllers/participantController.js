const Participant = require('../models/Participant');

const getParticipants = async (req, res) => {
  try {
    const participants = await Participant.find({ event_id: req.params.eventId });
    res.json(participants);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const verifyParticipants = async (req, res) => {
  try {
    const participants = await Participant.find({ event_id: req.body.eventId });

    const verified   = participants.filter(p => p.first_name && p.last_name && p.email);
    const notFound   = participants.filter(p => !p.first_name || !p.last_name || !p.email);

    res.json({
      total:     participants.length,
      verified:  verified.length,
      notFound:  notFound.length,
      participants: participants.map(p => ({
        _id:        p._id,
        first_name: p.first_name,
        last_name:  p.last_name,
        email:      p.email,
        status:     p.status
      }))
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { getParticipants, verifyParticipants };