const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host:   process.env.SMTP_HOST,
  port:   Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

const sendCertEmail = async ({ firstName, lastName, email, eventName, downloadUrl }) => {
  const fullName = `${firstName} ${lastName}`;

  await transporter.sendMail({
    from:    `"GDG On Campus" <${process.env.SMTP_USER}>`,
    to:      email,
    subject: `Your Certificate for ${eventName}`,
    html: `
      <p>Hi ${fullName},</p>
      <p>Congratulations on participating in <strong>${eventName}</strong>!</p>
      <p>Your certificate is ready. Click the link below to download it:</p>
      <p><a href="${downloadUrl}">Download your certificate</a></p>
      <p>This link expires in 1 hour. If you need a new one, reply to this email.</p>
      <br>
      <p>— GDG On Campus, SRM Institute of Science and Technology</p>
    `
  });
};

module.exports = { sendCertEmail };