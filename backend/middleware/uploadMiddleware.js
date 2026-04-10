const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  if (file.fieldname === 'csv') {
    file.mimetype === 'text/csv' || file.originalname.endsWith('.csv')
      ? cb(null, true)
      : cb(new Error('CSV file required for participant list'), false);
  } else if (file.fieldname === 'template') {
    ['image/png', 'image/jpeg'].includes(file.mimetype)
      ? cb(null, true)
      : cb(new Error('PNG or JPG required for certificate template'), false);
  } else {
    cb(new Error('Unexpected field'), false);
  }
};

const upload = multer({ storage, fileFilter, limits: { fileSize: 20 * 1024 * 1024 } });

module.exports = upload;