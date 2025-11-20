const fs = require('fs');
const path = require('path');

const envPath = path.join(process.cwd(), '.env.local');

try {
    if (fs.existsSync(envPath)) {
        const content = fs.readFileSync(envPath, 'utf8');
        console.log('File exists.');
        console.log('Content length:', content.length);
        console.log('Content preview:', content.substring(0, 50) + '...');

        const match = content.match(/GOOGLE_GENERATIVE_AI_API_KEY=(.*)/);
        if (match) {
            console.log('Key found:', match[1].trim());
        } else {
            console.log('Key NOT found in content.');
        }
    } else {
        console.log('File .env.local does NOT exist.');
    }
} catch (e) {
    console.error('Error reading file:', e);
}
