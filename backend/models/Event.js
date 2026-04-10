const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  event_name:         { type: String, required: true },
  template_s3_key:    { type: String, required: true },
  total_participants: { type: Number, default: 0 },
  generated_count:    { type: Number, default: 0 },
  created_by:         { type: mongoose.Schema.Types.ObjectId, ref: 'Admin', required: true },
  createdAt:          { type: Date, default: Date.now }
});

module.exports = mongoose.model('Event', eventSchema);