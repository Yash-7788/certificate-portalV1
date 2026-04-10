const path        = require('path');
const fs          = require('fs');
const Event       = require('../models/Event');
const Participant = require('../models/Participant');
const { generateCertificate }                        = require('../services/canvasService');
const { uploadBuffer, getSignedDownloadUrl, uploadFile } = require('../services/s3Service');
const { sendCertEmail }                              = require('../services/mailerService');

const generate = async (req, res) => {
  const { eventId, options } = req.body;

  try {
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const participants = await Participant.find({ event_id: eventId, status: 'pending' });
    if (participants.length === 0) {
      return res.status(400).json({ message: 'No pending participants found' });
    }

    const templateUrl = await getSignedDownloadUrl(event.template_s3_key, 600);
    const eventSlug   = event.event_name.replace(/\s+/g, '_');
    let generated     = 0;

    for (const p of participants) {
      const fullName = `${p.first_name} ${p.last_name}`;
      const certKey  = `certificates/cert_${eventSlug}_${p.first_name}_${p.last_name}_${p._id}.png`;

      const buffer = await generateCertificate(templateUrl, fullName, options || {});
      await uploadBuffer(buffer, certKey, 'image/png');

      p.certificate_s3_key = certKey;
      p.status = 'generated';
      await p.save();
      generated++;
    }

    await Event.findByIdAndUpdate(eventId, { generated_count: generated });

    res.json({ message: 'Certificates generated', generated });
  } catch (err) {
    res.status(500).json({ message: 'Generation failed', error: err.message });
  }
};

const getDownloadLinks = async (req, res) => {
  try {
    const participants = await Participant.find({
      event_id: req.params.eventId,
      status:   'generated'
    });

    const links = await Promise.all(
      participants.map(async (p) => ({
        name:        `${p.first_name} ${p.last_name}`,
        email:       p.email,
        downloadUrl: await getSignedDownloadUrl(p.certificate_s3_key)
      }))
    );

    res.json(links);
  } catch (err) {
    res.status(500).json({ message: 'Failed to get download links', error: err.message });
  }
};

const sendEmail = async (req, res) => {
  const { eventId, email } = req.body;

  try {
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const participant = await Participant.findOne({ event_id: eventId, email });
    if (!participant || !participant.certificate_s3_key) {
      return res.status(404).json({ message: 'Certificate not found for this participant' });
    }

    const downloadUrl = await getSignedDownloadUrl(participant.certificate_s3_key);

    await sendCertEmail({
      firstName:   participant.first_name,
      lastName:    participant.last_name,
      email:       participant.email,
      eventName:   event.event_name,
      downloadUrl
    });

    participant.email_sent    = true;
    participant.email_sent_at = new Date();
    await participant.save();

    res.json({ message: 'Email sent' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to send email', error: err.message });
  }
};

module.exports = { generate, getDownloadLinks, sendEmail };