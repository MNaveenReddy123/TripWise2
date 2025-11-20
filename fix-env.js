const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '.env.local' });

const envPath = path.join(process.cwd(), '.env.local');
const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY || 'YOUR_API_KEY_HERE';
const content = `GOOGLE_GENERATIVE_AI_API_KEY=${apiKey}`;

try {
    fs.writeFileSync(envPath, content, 'utf8');
    console.log('Successfully wrote .env.local');
} catch (e) {
    console.error('Error writing file:', e);
}
