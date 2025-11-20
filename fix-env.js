const fs = require('fs');
const path = require('path');

const envPath = path.join(process.cwd(), '.env.local');
const content = 'GOOGLE_GENERATIVE_AI_API_KEY=AIzaSyCSMWPlP7VHpkRo1e0EjNYY1esIa9z2WHk';

try {
    fs.writeFileSync(envPath, content, 'utf8');
    console.log('Successfully wrote .env.local');
} catch (e) {
    console.error('Error writing file:', e);
}
