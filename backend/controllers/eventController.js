const path    = require('path');
const fs      = require('fs');
const Event   = require('../models/Event');
const Participant = require('../models/Participant');
const { parseCSV }    = require('../services/csvService');
const { uploadFile }  = require('../services/s3Service');

const uploadEvent = async (req, res) => {
  try {
    if (!req.files?.csv || !req.files?.template) {
      return res.status(400).json({ message: 'CSV and template image are both required' });
    }
    if (!req.body.event_name) {
      return res.status(400).json({ message: 'Event name is required' });
    }

    const csvPath      = req.files.csv[0].path;
    const templatePath = req.files.template[0].path;
    const templateExt  = path.extname(req.files.template[0].originalname);
    const eventSlug    = req.body.event_name.replace(/\s+/g, '_').toLowerCase();
    const templateKey  = `templates/${eventSlug}_${Date.now()}${templateExt}`;

    await uploadFile(
      templatePath,
      templateKey,
      req.files.template[0].mimetype
    );

    const participants = await parseCSV(csvPath);

    if (participants.length === 0) {
      return res.status(400).json({ message: 'CSV is empty or has no valid rows' });
    }

    const event = await Event.create({
      event_name:         req.body.event_name,
      template_s3_key:    templateKey,
      total_participants: participants.length,
      created_by:         req.admin.id
    });

    const participantDocs = participants.map(p => ({
      event_id:   event._id,
      first_name: p.first_name,
      last_name:  p.last_name,
      email:      p.email
    }));

    await Participant.insertMany(participantDocs);

    fs.unlinkSync(csvPath);
    fs.unlinkSync(templatePath);

    res.status(201).json({
      message:      'Event created successfully',
      eventId:      event._id,
      eventName:    event.event_name,
      participants: participants.length
    });
  } catch (err) {
    res.status(500).json({ message: 'Upload failed', error: err.message });
  }
};

const getEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json(event);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { uploadEvent, getEvent };