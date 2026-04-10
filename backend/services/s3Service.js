const { S3Client, PutObjectCommand, GetObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
const fs = require('fs');

const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId:     process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
  }
});

const uploadBuffer = async (buffer, key, contentType = 'image/png') => {
  const command = new PutObjectCommand({
    Bucket:      process.env.S3_BUCKET_NAME,
    Key:         key,
    Body:        buffer,
    ContentType: contentType
  });
  await s3.send(command);
  return key;
};

const uploadFile = async (filePath, key, contentType) => {
  const buffer = fs.readFileSync(filePath);
  return uploadBuffer(buffer, key, contentType);
};

const getSignedDownloadUrl = async (key, expiresInSeconds = 3600) => {
  const command = new GetObjectCommand({
    Bucket: process.env.S3_BUCKET_NAME,
    Key:    key
  });
  return getSignedUrl(s3, command, { expiresIn: expiresInSeconds });
};

module.exports = { uploadBuffer, uploadFile, getSignedDownloadUrl };