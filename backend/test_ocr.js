require('dotenv').config();
const { processImageWithGemini } = require('./src/controllers/aiController');
const fs = require('fs');
const path = require('path');

// Create a dummy image
const dummyPath = path.join(__dirname, 'dummy.jpg');
fs.writeFileSync(dummyPath, Buffer.from('dummy image data', 'utf8'));

processImageWithGemini(dummyPath)
    .then(console.log)
    .catch(console.error)
    .finally(() => fs.unlinkSync(dummyPath));
