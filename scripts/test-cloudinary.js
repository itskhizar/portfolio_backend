const { v2: cloudinary } = require('cloudinary');
require('dotenv').config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'da8iwndzu',
  api_key: process.env.CLOUDINARY_API_KEY || '253618236271969',
  api_secret: process.env.CLOUDINARY_API_SECRET || 'Q-8o3DSeYRluMRhONRVrJhlGUsE',
});

async function main() {
  console.log('Cloud Name:', process.env.CLOUDINARY_CLOUD_NAME);
  console.log('API Key:', process.env.CLOUDINARY_API_KEY);
  try {
    const sampleBase64 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
    const uploadRes = await cloudinary.uploader.upload(sampleBase64, { folder: 'portfolio-test' });
    console.log('SUCCESS! Secure URL:', uploadRes.secure_url);
    console.log('Public ID:', uploadRes.public_id);
  } catch (err) {
    console.error('ERROR:', err);
  }
}

main();
