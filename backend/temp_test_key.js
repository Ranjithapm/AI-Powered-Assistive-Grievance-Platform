require('dotenv').config();
const key = process.env.GEMINI_API_KEY;
fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${key}`)
  .then(r => r.json())
  .then(data => {
    if (data.error) {
       console.error("API Error:", data.error.message);
    } else {
       console.log("Successfully fetched models. Count:", data.models?.length);
       console.log("Available models:", data.models.map(m => m.name).join(', '));
    }
  })
  .catch(console.error);
