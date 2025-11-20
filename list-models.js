const apiKey = 'AIzaSyCSMWPlP7VHpkRo1e0EjNYY1esIa9z2WHk';
const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

fetch(url)
    .then(res => res.json())
    .then(data => {
        if (data.error) {
            console.error('Error:', JSON.stringify(data.error, null, 2));
        } else {
            console.log('Available Models:');
            data.models.forEach(m => {
                if (m.supportedGenerationMethods && m.supportedGenerationMethods.includes('generateContent')) {
                    console.log(m.name);
                }
            });
        }
    })
    .catch(err => console.error('Fetch error:', err));
