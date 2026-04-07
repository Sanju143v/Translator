const http = require('http');

const data = JSON.stringify({
    fullName: 'Final Test',
    email: 'final@test.com',
    password: 'password123',
    confirmPassword: 'password123'
});

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/auth/signup',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

console.log('Testing Signup on port 3000...');

const req = http.request(options, (res) => {
    let responseData = '';
    res.on('data', (chunk) => { responseData += chunk; });
    res.on('end', () => {
        console.log('Response Status:', res.statusCode);
        try {
            const parsed = JSON.parse(responseData);
            console.log('Response Data:', JSON.stringify(parsed, null, 2));
        } catch (e) {
            console.log('Raw Response:', responseData);
        }
    });
});

req.on('error', (error) => {
    console.error('Request Error:', error.message);
});

req.write(data);
req.end();
