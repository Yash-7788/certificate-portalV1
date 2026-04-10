const mongoose = require('mongoose');

const participantSchema = new mongoose.Schema({
  event_id:              { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  first_name:            { type: String, required: true },
  last_name:             { type: String, required: true },
  email:                 { type: String, required: true, lowercase: true },
  certificate_s3_key:    { type: String, default: null },
  status:                { type: String, enum: ['pending', 'generated'], default: 'pending' },
  email_sent:            { type: Boolean, default: false },
  email_sent_at:         { type: Date, default: null },
  createdAt:             { type: Date, default: Date.now }
});

module.exports = mongoose.model('Participant', participantSchema);