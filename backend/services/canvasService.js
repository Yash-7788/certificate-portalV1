const { createCanvas, loadImage } = require('canvas');
const path = require('path');

const generateCertificate = async (templatePath, participantName, options = {}) => {
  const {
    fontFamily = 'serif',
    fontSize   = 72,
    fontColor  = '#FFFFFF',
    textX      = null,
    textY      = null,
  } = options;

  const image = await loadImage(templatePath);
  const canvas = createCanvas(image.width, image.height);
  const ctx = canvas.getContext('2d');

  ctx.drawImage(image, 0, 0);

  ctx.font      = `${fontSize}px ${fontFamily}`;
  ctx.fillStyle = fontColor;
  ctx.textAlign = 'center';

  const x = textX !== null ? textX : image.width / 2;
  const y = textY !== null ? textY : image.height / 2 + 20;

  ctx.fillText(participantName, x, y);

  return canvas.toBuffer('image/png');
};

module.exports = { generateCertificate };