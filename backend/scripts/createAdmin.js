require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');
const Admin    = require('../models/Admin');

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const existing = await Admin.findOne({ email: 'admin@gdg.com' });
  if (existing) {
    console.log('Admin already exists');
    process.exit(0);
  }

  const hash = await bcrypt.hash('gdg@admin123', 12);
  await Admin.create({
    name:     'GDG Admin',
    email:    'admin@gdg.com',
    password: hash
  });

  console.log('Admin created — email: admin@gdg.com  password: gdg@admin123');
  console.log('Change the password after first login!');
  process.exit(0);
};

run().catch(err => { console.error(err); process.exit(1); });